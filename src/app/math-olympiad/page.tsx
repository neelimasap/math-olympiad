"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowLeft, Lightbulb, RotateCcw, Home, Zap, Star, BookOpen, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { topicConfig, type Topic, type Question } from "@/lib/math-questions";
import { getAdaptiveQuestions, getLevelUpMessage } from "@/lib/adaptive";
import { useProgress } from "@/hooks/useProgress";
import StudyPlan from "@/components/StudyPlan";
import TopicDetailScreen from "@/components/TopicDetailScreen";
import QuestionReview from "@/components/QuestionReview";

type GameState = "home" | "topic-detail" | "playing" | "result" | "study-plan";
type TopicFilter = Topic | "mixed";

const LIVES = 3;
const SECONDS = 30;
const QUESTIONS_PER_GAME = 10;

const MIXED_CONFIG = {
  name: "Mixed Challenge",
  emoji: "🌈",
  gradient: "from-purple-500 via-pink-500 to-orange-500",
  light: "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200",
  badge: "bg-purple-100 text-purple-700",
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getStars(correct: number, total: number): number {
  const pct = correct / total;
  if (pct >= 0.8) return 3;
  if (pct >= 0.6) return 2;
  if (pct >= 0.4) return 1;
  return 0;
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3].map((i) => (
        <Star key={i} className={`h-9 w-9 ${i <= count ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
      ))}
    </div>
  );
}

function LivesBar({ lives }: { lives: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3].map((i) => (
        <span key={i} className={`text-2xl transition-all duration-300 ${i <= lives ? "scale-100" : "scale-75 opacity-30 grayscale"}`}>❤️</span>
      ))}
    </div>
  );
}

function TimerBar({ timeLeft, total }: { timeLeft: number; total: number }) {
  const pct = timeLeft / total;
  const color = pct > 0.5 ? "bg-green-400" : pct > 0.25 ? "bg-yellow-400" : "bg-red-400";
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-24 rounded-full bg-white/30 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-1000 ${color}`} style={{ width: `${pct * 100}%` }} />
      </div>
      <span className={`text-sm font-bold ${timeLeft <= 5 ? "text-red-200 animate-pulse" : "text-white/80"}`}>{timeLeft}s</span>
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────────────────────

export default function MathOlympiadPage() {
  const { progress, recordAttempt, getMaxLevelForTopic, getAccuracy, resetProgress } = useProgress();

  const [gameState, setGameState] = useState<GameState>("home");
  const [filter, setFilter] = useState<TopicFilter>("mixed");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(LIVES);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [levelUpMsg, setLevelUpMsg] = useState<string | null>(null);
  const [showReview, setShowReview] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQ = questions[qIndex];
  const cfg = filter === "mixed" ? MIXED_CONFIG : topicConfig[filter];

  const stopTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    setTimeLeft(SECONDS);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => { if (t <= 1) { stopTimer(); return 0; } return t - 1; });
    }, 1000);
  }, [stopTimer]);

  useEffect(() => {
    if (timeLeft === 0 && !answered && gameState === "playing") {
      setTimedOut(true);
      setAnswered(true);
      setLives((l) => l - 1);
      setStreak(0);
      setUserAnswers((prev) => { const next = [...prev]; next[qIndex] = null; return next; });
    }
  }, [timeLeft, answered, gameState, qIndex]);

  useEffect(() => {
    if (lives <= 0 && gameState === "playing") {
      stopTimer();
      setTimeout(() => setGameState("result"), 1200);
    }
  }, [lives, gameState, stopTimer]);

  useEffect(() => () => stopTimer(), [stopTimer]);

  const startGame = useCallback((t: TopicFilter, qCount = QUESTIONS_PER_GAME) => {
    let pool: Question[];
    if (t === "mixed") {
      const allTopics: Topic[] = ["number-theory", "fractions", "geometry", "patterns", "counting", "strategies"];
      const perTopic = allTopics.flatMap((topic) => getAdaptiveQuestions(topic, getMaxLevelForTopic(topic), Math.ceil(qCount / 3)));
      pool = shuffle(perTopic).slice(0, qCount);
    } else {
      pool = getAdaptiveQuestions(t, getMaxLevelForTopic(t), qCount);
    }
    setFilter(t);
    setQuestions(pool);
    setUserAnswers(new Array(pool.length).fill(undefined));
    setQIndex(0);
    setScore(0);
    setLives(LIVES);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setSelected(null);
    setAnswered(false);
    setShowHint(false);
    setHintUsed(false);
    setTimedOut(false);
    setLevelUpMsg(null);
    setShowReview(false);
    setGameState("playing");
    setTimeout(() => startTimer(), 50);
  }, [getMaxLevelForTopic, startTimer]);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    stopTimer();
    setSelected(idx);
    setAnswered(true);
    setTimedOut(false);
    setUserAnswers((prev) => { const next = [...prev]; next[qIndex] = idx; return next; });

    const isCorrect = idx === currentQ.correct;
    if (isCorrect) {
      const pts = currentQ.level * 10 + (streak >= 2 ? 5 : 0) + (hintUsed ? 0 : 2);
      setScore((s) => s + pts);
      setCorrectCount((c) => c + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      setBestStreak((b) => Math.max(b, newStreak));
    } else {
      setLives((l) => l - 1);
      setStreak(0);
    }

    if (filter !== "mixed") {
      const prevLevel = progress.topics[filter].currentLevel;
      recordAttempt(filter, isCorrect);
      const newCorrect = progress.topics[filter].correct + (isCorrect ? 1 : 0);
      const msg = getLevelUpMessage(newCorrect, prevLevel);
      if (msg) setLevelUpMsg(msg);
    }
  };

  const nextQuestion = () => {
    setLevelUpMsg(null);
    const next = qIndex + 1;
    if (next >= questions.length || lives <= 0) { setGameState("result"); return; }
    setQIndex(next);
    setSelected(null);
    setAnswered(false);
    setShowHint(false);
    setHintUsed(false);
    setTimedOut(false);
    startTimer();
  };

  // ── STUDY PLAN ──────────────────────────────────────────────────────────────
  if (gameState === "study-plan") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
          <button onClick={() => setGameState("home")} className="text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="font-black text-gray-800 text-lg">Study Plan</h1>
        </div>
        <StudyPlan onStartPractice={(topic, qCount) => startGame(topic, qCount)} />
      </div>
    );
  }

  // ── TOPIC DETAIL ────────────────────────────────────────────────────────────
  if (gameState === "topic-detail" && selectedTopic) {
    return (
      <TopicDetailScreen
        topic={selectedTopic}
        progress={progress}
        getAccuracy={getAccuracy}
        onStart={(qCount) => startGame(selectedTopic, qCount)}
        onBack={() => setGameState("home")}
      />
    );
  }

  // ── HOME SCREEN ─────────────────────────────────────────────────────────────
  if (gameState === "home") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center px-4 py-8">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {["top-8 left-16", "top-20 right-24", "top-36 left-1/3", "top-12 right-1/2", "top-48 right-12"].map((pos, i) => (
            <span key={i} className={`absolute text-yellow-300 opacity-60 ${pos}`}>✦</span>
          ))}
        </div>

        <div className="relative text-center mb-5">
          <div className="text-7xl mb-3 animate-bounce">🏆</div>
          <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-lg">Math Olympiad</h1>
          <p className="text-lg text-purple-200 font-medium mt-1">AMC 8 · MATHCOUNTS · MOEMS · Grades 5 & 6</p>
        </div>

        {progress.totalAttempted > 0 && (
          <div className="relative w-full max-w-2xl mb-4">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-3 flex justify-around text-center text-white">
              <div><div className="text-2xl font-black">{progress.totalCorrect}</div><div className="text-xs text-white/60">Correct</div></div>
              <div><div className="text-2xl font-black">{Math.round((progress.totalCorrect / progress.totalAttempted) * 100)}%</div><div className="text-xs text-white/60">Accuracy</div></div>
              <div><div className="text-2xl font-black">{progress.totalAttempted}</div><div className="text-xs text-white/60">Attempted</div></div>
              <div><div className="text-2xl font-black">🔥{progress.streak}</div><div className="text-xs text-white/60">Day Streak</div></div>
            </div>
          </div>
        )}

        <div className="relative w-full max-w-2xl">
          <h2 className="text-white/70 text-sm font-semibold uppercase tracking-widest text-center mb-3">Choose Your Challenge</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
            {(Object.entries(topicConfig) as [Topic, typeof topicConfig[Topic]][]).map(([key, t]) => {
              const accuracy = getAccuracy(key);
              const level = progress.topics[key].currentLevel;
              return (
                <button
                  key={key}
                  onClick={() => { setSelectedTopic(key); setGameState("topic-detail"); }}
                  className={`group bg-gradient-to-br ${t.gradient} rounded-3xl p-4 text-left shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white/20`}
                >
                  <div className="text-3xl mb-1">{t.emoji}</div>
                  <div className="text-white font-bold text-sm leading-tight">{t.name}</div>
                  <div className="flex justify-between text-white/60 text-xs mt-1">
                    <span>Lv {level}{level === 3 ? " 🏆" : level === 2 ? " ⭐" : ""}</span>
                    {accuracy > 0 && <span>{accuracy}%</span>}
                  </div>
                  <div className="mt-2 text-white/50 text-xs">📋 Tap for formulas & detail</div>
                  {accuracy > 0 ? (
                    <div className="w-full bg-white/20 rounded-full h-1 mt-2">
                      <div className="bg-white/70 h-1 rounded-full" style={{ width: `${accuracy}%` }} />
                    </div>
                  ) : (
                    <div className="flex gap-0.5 mt-2">{[1,2,3].map((i) => <div key={i} className="h-1 w-4 rounded-full bg-white/30" />)}</div>
                  )}
                </button>
              );
            })}

            <button
              onClick={() => startGame("mixed")}
              className="col-span-2 sm:col-span-3 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-3xl p-4 text-left shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 border-2 border-white/20 flex items-center gap-4"
            >
              <span className="text-5xl">🌈</span>
              <div>
                <div className="text-white font-black text-lg">Mixed Challenge</div>
                <div className="text-white/70 text-sm">All 6 topics · Adaptive difficulty · 10 questions</div>
              </div>
              <div className="ml-auto text-3xl">🎯</div>
            </button>
          </div>
        </div>

        <div className="relative w-full max-w-2xl flex gap-3 mt-1">
          <button
            onClick={() => setGameState("study-plan")}
            className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl py-3 transition-all"
          >
            <BookOpen className="h-5 w-5" /> 8-Week Study Plan
          </button>
          {progress.totalAttempted > 0 && (
            <button
              onClick={() => { if (confirm("Reset all progress?")) resetProgress(); }}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-red-500/30 text-white/70 hover:text-white font-bold rounded-2xl px-4 py-3 transition-all text-sm"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="relative mt-3 w-full max-w-2xl bg-white/10 backdrop-blur rounded-2xl p-4 text-white/80 text-sm">
          <p className="font-bold text-white mb-2">📖 How to Play</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
            <span>❤️ 3 lives — don&apos;t run out!</span>
            <span>⏱️ 30 sec per question</span>
            <span>🔥 Streak bonus for combos</span>
            <span>💡 1 hint per question (−2 pts)</span>
            <span>🏅 Lv1=10pts · Lv3=30pts</span>
            <span>🔓 3 correct → unlock Level 2</span>
            <span>📋 Tap a topic to see formulas</span>
            <span>📊 Review answers after each game</span>
          </div>
        </div>
      </div>
    );
  }

  // ── RESULT SCREEN ───────────────────────────────────────────────────────────
  if (gameState === "result") {
    const stars = getStars(correctCount, questions.length);
    const messages = ["Keep practising! 💪", "Good effort! 🙌", "Well done! 🎉", "CHAMPION! 🏆🌟"];
    return (
      <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col items-center px-4 py-8`}>
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-6 text-center">
            <div className="text-6xl mb-3">{stars === 3 ? "🏆" : stars === 2 ? "🎉" : stars === 1 ? "👍" : "😅"}</div>
            <h2 className="text-2xl font-black text-gray-800 mb-1">{messages[stars]}</h2>
            <div className="flex justify-center mb-4"><StarRating count={stars} /></div>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div className="bg-indigo-50 rounded-2xl p-3">
                <div className="text-3xl font-black text-indigo-600">{score}</div>
                <div className="text-gray-500 text-xs">Score</div>
              </div>
              <div className="bg-green-50 rounded-2xl p-3">
                <div className="text-3xl font-black text-green-600">{correctCount}/{questions.length}</div>
                <div className="text-gray-500 text-xs">Correct</div>
              </div>
              <div className="bg-orange-50 rounded-2xl p-3">
                <div className="text-3xl font-black text-orange-500">🔥{bestStreak}</div>
                <div className="text-gray-500 text-xs">Best Streak</div>
              </div>
              <div className="bg-pink-50 rounded-2xl p-3">
                <div className="text-3xl font-black text-pink-600">{LIVES - lives}</div>
                <div className="text-gray-500 text-xs">Lives Lost</div>
              </div>
            </div>

            {filter !== "mixed" && (
              <div className="bg-gray-50 rounded-2xl p-3 text-left mb-4">
                <p className="text-xs font-bold text-gray-500 mb-1 uppercase">{topicConfig[filter].name} — All-time</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-bold">{getAccuracy(filter)}%</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Level</span>
                  <span className="font-bold">
                    {progress.topics[filter].currentLevel === 3 ? "🏆 Boss" : progress.topics[filter].currentLevel === 2 ? "⭐ Advanced" : "1 — Starter"}
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <button
                onClick={() => setShowReview(!showReview)}
                className="w-full border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <FileText className="h-5 w-5" />
                {showReview ? "Hide" : "Review All Answers & Explanations"}
                {showReview ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              <button
                onClick={() => filter === "mixed" ? startGame("mixed") : startGame(filter)}
                className={`w-full bg-gradient-to-r ${cfg.gradient} text-white font-bold py-3 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2`}
              >
                <RotateCcw className="h-5 w-5" /> Play Again
              </button>
              <button
                onClick={() => setGameState("home")}
                className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
              >
                <Home className="h-5 w-5" /> Choose Topic
              </button>
            </div>
          </div>

          {showReview && (
            <QuestionReview questions={questions} userAnswers={userAnswers} />
          )}
        </div>
      </div>
    );
  }

  // ── PLAYING SCREEN ──────────────────────────────────────────────────────────
  if (!currentQ) return null;
  const isCorrect = selected === currentQ.correct;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col`}>
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <button onClick={() => { stopTimer(); setGameState("home"); }} className="text-white/80 hover:text-white transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex flex-col items-center gap-1">
          <LivesBar lives={lives} />
          <TimerBar timeLeft={timeLeft} total={SECONDS} />
        </div>
        <div className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1.5">
          <Star className="h-4 w-4 fill-yellow-300 text-yellow-300" />
          <span className="text-white font-black text-sm">{score}</span>
          {streak >= 2 && (
            <span className="ml-1 text-orange-300 font-bold text-xs flex items-center gap-0.5">
              <Zap className="h-3 w-3 fill-orange-300" />×{streak}
            </span>
          )}
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex gap-1">
          {questions.map((_, i) => {
            const ans = userAnswers[i];
            const isDone = ans !== undefined && i < qIndex;
            const wasCorrect = isDone && ans === questions[i].correct;
            return (
              <div
                key={i}
                className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                  i === qIndex ? "bg-white/70" :
                  isDone ? (wasCorrect ? "bg-green-400" : "bg-red-400") :
                  "bg-white/25"
                }`}
              />
            );
          })}
        </div>
        <p className="text-white/60 text-xs text-center mt-1">Question {qIndex + 1} of {questions.length}</p>
      </div>

      <div className="flex-1 flex flex-col px-4 pb-4 gap-3">
        <div className="bg-white rounded-3xl shadow-2xl p-5 border-4 border-white/50">
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${topicConfig[currentQ.topic].badge}`}>
              {topicConfig[currentQ.topic].emoji} {topicConfig[currentQ.topic].name}
            </span>
            <span className="text-xs text-gray-400">{"⭐".repeat(currentQ.level)}</span>
          </div>

          <p className="text-gray-800 font-semibold text-base leading-relaxed">{currentQ.question}</p>

          {showHint && (
            <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-3 text-yellow-800 text-sm flex gap-2">
              <span>💡</span><span>{currentQ.hint}</span>
            </div>
          )}

          {answered && (
            <>
              {timedOut && (
                <div className="mt-3 bg-red-50 border border-red-200 rounded-2xl p-3 text-red-700 text-sm font-medium">
                  ⏰ Time&apos;s up! Correct answer: <strong>{currentQ.choices[currentQ.correct]}</strong>
                </div>
              )}
              <div className={`mt-3 rounded-2xl p-3 text-sm ${isCorrect && !timedOut ? "bg-green-50 border border-green-200 text-green-800" : "bg-blue-50 border border-blue-200 text-blue-800"}`}>
                <p className="font-bold mb-1">{isCorrect && !timedOut ? "🎉 Correct!" : timedOut ? "📖 Explanation" : `💡 Answer: ${currentQ.choices[currentQ.correct]}`}</p>
                <p>{currentQ.explanation}</p>
              </div>
            </>
          )}

          {levelUpMsg && answered && (
            <div className="mt-3 bg-indigo-50 border border-indigo-300 rounded-2xl p-3 text-indigo-800 text-sm font-bold text-center animate-pulse">
              {levelUpMsg}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {currentQ.choices.map((choice, i) => {
            let style = "bg-white border-2 border-white/60 text-gray-800 hover:bg-white/90 hover:scale-105";
            if (answered) {
              if (i === currentQ.correct) style = "bg-green-500 border-2 border-green-600 text-white scale-105 shadow-lg";
              else if (i === selected && !isCorrect) style = "bg-red-400 border-2 border-red-500 text-white";
              else style = "bg-white/50 border-2 border-white/30 text-white/60";
            }
            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={answered}
                className={`rounded-2xl px-3 py-4 text-sm font-semibold text-left transition-all duration-200 shadow-md ${style} disabled:cursor-default`}
              >
                <span className="text-xs font-bold mr-2 opacity-60">{["A","B","C","D"][i]}.</span>
                {choice}
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          {!answered && !showHint && (
            <button
              onClick={() => { setShowHint(true); setHintUsed(true); }}
              className="flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold rounded-2xl px-4 py-2.5 text-sm transition-all hover:scale-105 shadow-md"
            >
              <Lightbulb className="h-4 w-4" /> Hint (−2 pts)
            </button>
          )}
          {answered && (
            <button
              onClick={nextQuestion}
              className="flex-1 bg-white text-gray-800 font-black rounded-2xl py-3 shadow-md hover:scale-105 active:scale-95 transition-all text-sm"
            >
              {qIndex + 1 >= questions.length || lives <= 0 ? "See Results 🏆" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
