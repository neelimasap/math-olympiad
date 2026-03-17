"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronUp,
  FileText,
  Home,
  Lightbulb,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Star,
  Sword,
  Trophy,
  Zap,
} from "lucide-react";
import { getAdaptiveQuestions, getLevelOneTrack, getLevelUpMessage } from "@/lib/adaptive";
import { buildCoachExplanation } from "@/lib/mathCoach";
import { topicConfig, type Question, type Topic } from "@/lib/math-questions";
import { useProgress } from "@/hooks/useProgress";
import QuestionReview from "@/components/QuestionReview";
import SkillSheet from "@/components/SkillSheet";
import StudyPlan from "@/components/StudyPlan";
import TopicDetailScreen from "@/components/TopicDetailScreen";

type GameState = "home" | "topic-detail" | "playing" | "result" | "study-plan";
type TopicFilter = Topic | "mixed";

const LIVES = 3;
const SECONDS = 30;
const QUESTIONS_PER_GAME = 10;

const MIXED_CONFIG = {
  name: "Mixed Challenge",
  emoji: "Mix",
  gradient: "from-purple-500 via-pink-500 to-orange-500",
  light: "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200",
  badge: "bg-purple-100 text-purple-700",
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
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
        <Star
          key={i}
          className={`h-9 w-9 ${i <= count ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

function LivesBar({ lives }: { lives: number }) {
  return (
    <div className="flex gap-2">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={`h-3 w-8 rounded-full transition-all duration-300 ${
            i <= lives ? "bg-rose-400" : "bg-white/20"
          }`}
        />
      ))}
    </div>
  );
}

function TimerBar({ timeLeft, total }: { timeLeft: number; total: number }) {
  const pct = timeLeft / total;
  const color = pct > 0.5 ? "bg-emerald-400" : pct > 0.25 ? "bg-amber-400" : "bg-rose-400";

  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-24 overflow-hidden rounded-full bg-white/30">
        <div className={`h-full rounded-full transition-all duration-1000 ${color}`} style={{ width: `${pct * 100}%` }} />
      </div>
      <span className={`text-sm font-bold ${timeLeft <= 5 ? "animate-pulse text-rose-200" : "text-white/80"}`}>
        {timeLeft}s
      </span>
    </div>
  );
}

function HomeMissionCard({
  title,
  body,
  icon,
}: {
  title: string;
  body: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">{icon}</div>
      <p className="text-sm font-black uppercase tracking-wide text-white/80">{title}</p>
      <p className="mt-1 text-sm text-white/75">{body}</p>
    </div>
  );
}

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

  const [showSkillSheet, setShowSkillSheet] = useState(false);
  const [homeSkillTopic, setHomeSkillTopic] = useState<Topic | null>(null);

  const currentQ = questions[qIndex];
  const cfg = filter === "mixed" ? MIXED_CONFIG : topicConfig[filter];
  const coach = currentQ ? buildCoachExplanation(currentQ, answered ? userAnswers[qIndex] ?? null : null) : null;
  const levelOneTrack = currentQ ? getLevelOneTrack(currentQ) : null;

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    setTimeLeft(SECONDS);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          stopTimer();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, [stopTimer]);

  useEffect(() => {
    if (timeLeft === 0 && !answered && gameState === "playing") {
      const timeoutId = window.setTimeout(() => {
        setTimedOut(true);
        setAnswered(true);
        setLives((l) => l - 1);
        setStreak(0);
        setUserAnswers((prev) => {
          const next = [...prev];
          next[qIndex] = null;
          return next;
        });
      }, 0);

      return () => window.clearTimeout(timeoutId);
    }
  }, [answered, gameState, qIndex, timeLeft]);

  useEffect(() => {
    if (lives <= 0 && gameState === "playing") {
      stopTimer();
      setTimeout(() => setGameState("result"), 1200);
    }
  }, [gameState, lives, stopTimer]);

  useEffect(() => () => stopTimer(), [stopTimer]);

  const startGame = useCallback(
    (topic: TopicFilter, qCount = QUESTIONS_PER_GAME) => {
      let pool: Question[];

      if (topic === "mixed") {
        const allTopics: Topic[] = ["number-theory", "fractions", "geometry", "patterns", "counting", "strategies"];
        const perTopic = allTopics.flatMap((item) =>
          getAdaptiveQuestions(item, getMaxLevelForTopic(item), Math.ceil(qCount / 3))
        );
        pool = shuffle(perTopic).slice(0, qCount);
      } else {
        pool = getAdaptiveQuestions(topic, getMaxLevelForTopic(topic), qCount);
      }

      setFilter(topic);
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
    },
    [getMaxLevelForTopic, startTimer]
  );

  const handleAnswer = (idx: number) => {
    if (!currentQ || answered) return;

    stopTimer();
    setSelected(idx);
    setAnswered(true);
    setTimedOut(false);
    setUserAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = idx;
      return next;
    });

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
    if (next >= questions.length || lives <= 0) {
      setGameState("result");
      return;
    }
    setQIndex(next);
    setSelected(null);
    setAnswered(false);
    setShowHint(false);
    setHintUsed(false);
    setTimedOut(false);
    startTimer();
  };

  if (gameState === "study-plan") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3">
          <button onClick={() => setGameState("home")} className="text-gray-600 transition-colors hover:text-gray-900">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-lg font-black text-gray-800">Study Plan</h1>
        </div>
        <StudyPlan onStartPractice={(topic, qCount) => startGame(topic, qCount)} />
      </div>
    );
  }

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

  if (gameState === "home") {
    const accuracyPct =
      progress.totalAttempted > 0 ? Math.round((progress.totalCorrect / progress.totalAttempted) * 100) : 0;

    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#6d28d9_0%,#312e81_45%,#111827_100%)] px-4 py-5">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-5 text-center shadow-2xl backdrop-blur sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(250,204,21,0.15),transparent_24%)]" />
            <div className="relative">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-white/15 shadow-lg">
                <Trophy className="h-8 w-8 text-amber-300" />
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white drop-shadow-lg sm:text-4xl">Math Olympiad</h1>
              <p className="mt-1 text-base font-medium text-purple-100 sm:text-lg">AMC 8 ? MATHCOUNTS ? MOEMS ? Grades 5 and 6</p>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80">
                Train like a puzzle hero. Every question now comes with a clearer coach explanation, more guidance about
                why answers are right or wrong, and clickable strategy cards to explore.
              </p>
            </div>
          </div>

          {progress.totalAttempted > 0 && (
            <div className="mt-4 grid gap-3 rounded-[2rem] border border-white/15 bg-white/10 p-3 text-white backdrop-blur sm:grid-cols-4">
              <div className="rounded-2xl bg-white/8 p-3 text-center">
                <div className="text-3xl font-black">{progress.totalCorrect}</div>
                <div className="text-xs uppercase tracking-wide text-white/60">Correct</div>
              </div>
              <div className="rounded-2xl bg-white/8 p-3 text-center">
                <div className="text-3xl font-black">{accuracyPct}%</div>
                <div className="text-xs uppercase tracking-wide text-white/60">Accuracy</div>
              </div>
              <div className="rounded-2xl bg-white/8 p-3 text-center">
                <div className="text-3xl font-black">{progress.totalAttempted}</div>
                <div className="text-xs uppercase tracking-wide text-white/60">Attempted</div>
              </div>
              <div className="rounded-2xl bg-white/8 p-3 text-center">
                <div className="text-3xl font-black">{progress.streak}</div>
                <div className="text-xs uppercase tracking-wide text-white/60">Day Streak</div>
              </div>
            </div>
          )}

          <div className="mt-4">
            <h2 className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
              Choose Your Challenge
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {(Object.entries(topicConfig) as [Topic, (typeof topicConfig)[Topic]][]).map(([key, topic]) => {
                const accuracy = getAccuracy(key);
                const level = progress.topics[key].currentLevel;

                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedTopic(key);
                      setGameState("topic-detail");
                    }}
                    className={`group rounded-[1.5rem] border-2 border-white/20 bg-gradient-to-br ${topic.gradient} p-3 text-left shadow-xl transition-all duration-200 hover:scale-105 active:scale-95`}
                  >
                    <div className="mb-1 text-2xl sm:text-3xl">{topic.emoji}</div>
                    <div className="text-sm font-bold leading-tight text-white">{topic.name}</div>
                    <div className="mt-1 flex justify-between text-xs text-white/70">
                      <span>Level {level}</span>
                      {accuracy > 0 && <span>{accuracy}%</span>}
                    </div>
                    <div className="mt-2 rounded-2xl bg-white/10 px-2.5 py-2 text-[11px] text-white/80">
                      Tap to open this challenge
                    </div>
                    {accuracy > 0 ? (
                      <div className="mt-2 h-1 rounded-full bg-white/20">
                        <div className="h-1 rounded-full bg-white/80" style={{ width: `${accuracy}%` }} />
                      </div>
                    ) : (
                      <div className="mt-2 flex gap-1">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="h-1 w-4 rounded-full bg-white/30" />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}

              <button
                onClick={() => startGame("mixed")}
                className="col-span-2 flex items-center gap-4 rounded-[1.5rem] border-2 border-white/20 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 p-4 text-left shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 sm:col-span-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[1rem] bg-white/15">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <div>
                  <div className="text-lg font-black text-white">Mixed Challenge</div>
                  <div className="text-sm text-white/75">All 6 topics ? adaptive difficulty ? 10 questions</div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/75">
                    Fast warmup with every topic
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setGameState("study-plan")}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 py-3 font-bold text-white transition-all hover:bg-white/20"
            >
              <BookOpen className="h-5 w-5" />
              8-Week Study Plan
            </button>
            <button
              onClick={() => setHomeSkillTopic("number-theory")}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 py-3 font-bold text-white transition-all hover:bg-white/20"
            >
              <BookOpen className="h-5 w-5" />
              Skills Library
            </button>
            {progress.totalAttempted > 0 && (
              <button
                onClick={() => {
                  if (confirm("Reset all progress?")) resetProgress();
                }}
                className="rounded-2xl bg-white/10 px-4 py-3 font-bold text-white/70 transition-all hover:bg-rose-500/30 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <HomeMissionCard
              title="Today's Mission"
              body="Pick a topic, win stars, and unlock tougher levels by thinking like a detective instead of rushing."
              icon={<Sword className="h-5 w-5 text-amber-200" />}
            />
            <HomeMissionCard
              title="Coach Mode"
              body="Wrong answers are not dead ends anymore. The app now explains what trick fooled you and what to do next time."
              icon={<MessageCircle className="h-5 w-5 text-cyan-200" />}
            />
            <HomeMissionCard
              title="Power Ups"
              body="Use hints, build streaks, and tap the topic chips to learn secret strategies before you play."
              icon={<Sparkles className="h-5 w-5 text-pink-200" />}
            />
          </div>

          <div className="mt-4 rounded-[2rem] border border-white/15 bg-white/10 p-5 text-white backdrop-blur">
            <p className="mb-3 text-sm font-black uppercase tracking-wide text-white">How To Play</p>
            <div className="grid gap-2 text-sm text-white/80 sm:grid-cols-2">
              <span>3 lives. Miss too many and the round ends.</span>
              <span>30 seconds per question, so think fast but not sloppy.</span>
              <span>Hints help, but they cost a tiny score bonus.</span>
              <span>Win streaks to stack bonus points.</span>
              <span>Three correct in a topic unlocks harder levels.</span>
              <span>Every finished question now includes a coach explanation.</span>
            </div>
          </div>
        </div>
        {homeSkillTopic && (
          <SkillSheet topic={homeSkillTopic} onClose={() => setHomeSkillTopic(null)} />
        )}
      </div>
    );
  }

  if (gameState === "result") {
    const stars = getStars(correctCount, questions.length);
    const messages = ["Keep training", "Good effort", "Strong work", "Champion run"];

    return (
      <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col items-center px-4 py-8`}>
        <div className="w-full max-w-md">
          <div className="rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mb-3 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-amber-50">
                <Trophy className="h-10 w-10 text-amber-500" />
              </div>
            </div>
            <h2 className="mb-1 text-2xl font-black text-gray-800">{messages[stars]}</h2>
            <p className="mb-4 text-sm text-gray-500">Review the round and open each question to see the coach explanation.</p>
            <div className="mb-4 flex justify-center">
              <StarRating count={stars} />
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-indigo-50 p-3">
                <div className="text-3xl font-black text-indigo-600">{score}</div>
                <div className="text-xs text-gray-500">Score</div>
              </div>
              <div className="rounded-2xl bg-green-50 p-3">
                <div className="text-3xl font-black text-green-600">
                  {correctCount}/{questions.length}
                </div>
                <div className="text-xs text-gray-500">Correct</div>
              </div>
              <div className="rounded-2xl bg-orange-50 p-3">
                <div className="text-3xl font-black text-orange-500">{bestStreak}</div>
                <div className="text-xs text-gray-500">Best Streak</div>
              </div>
              <div className="rounded-2xl bg-pink-50 p-3">
                <div className="text-3xl font-black text-pink-600">{LIVES - lives}</div>
                <div className="text-xs text-gray-500">Lives Lost</div>
              </div>
            </div>

            {filter !== "mixed" && (
              <div className="mb-4 rounded-2xl bg-gray-50 p-3 text-left">
                <p className="mb-1 text-xs font-bold uppercase text-gray-500">{topicConfig[filter].name} all-time</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-bold">{getAccuracy(filter)}%</span>
                </div>
                <div className="mt-1 flex justify-between text-sm">
                  <span className="text-gray-600">Level</span>
                  <span className="font-bold">
                    {progress.topics[filter].currentLevel === 3
                      ? "Boss"
                      : progress.topics[filter].currentLevel === 2
                      ? "Advanced"
                      : "Starter"}
                  </span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <button
                onClick={() => setShowReview(!showReview)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-gray-200 py-3 font-bold text-gray-700 transition-all hover:bg-gray-50"
              >
                <FileText className="h-5 w-5" />
                {showReview ? "Hide review" : "Review All Answers"}
                {showReview ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              <button
                onClick={() => (filter === "mixed" ? startGame("mixed") : startGame(filter))}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r ${cfg.gradient} py-3 font-bold text-white shadow-lg transition-all hover:scale-105 active:scale-95`}
              >
                <RotateCcw className="h-5 w-5" />
                Play Again
              </button>
              <button
                onClick={() => setGameState("home")}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-100 py-3 font-bold text-gray-700 transition-all hover:bg-gray-200"
              >
                <Home className="h-5 w-5" />
                Choose Topic
              </button>
            </div>
          </div>

          {showReview && <QuestionReview questions={questions} userAnswers={userAnswers} />}
        </div>
      </div>
    );
  }

  if (!currentQ || !coach) return null;

  const isCorrect = selected === currentQ.correct;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col`}>
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              stopTimer();
              setGameState("home");
            }}
            className="text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          {filter !== "mixed" && (
            <button
              onClick={() => setShowSkillSheet(true)}
              className="rounded-xl bg-white/10 p-2 text-white/70 hover:bg-white/20 hover:text-white"
              title="Open skill reference"
            >
              <BookOpen className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="flex flex-col items-center gap-1">
          <LivesBar lives={lives} />
          <TimerBar timeLeft={timeLeft} total={SECONDS} />
        </div>
        <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5">
          <Star className="h-4 w-4 fill-yellow-300 text-yellow-300" />
          <span className="text-sm font-black text-white">{score}</span>
          {streak >= 2 && (
            <span className="ml-1 flex items-center gap-0.5 text-xs font-bold text-orange-200">
              <Zap className="h-3 w-3 fill-orange-200" />
              x{streak}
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
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i === qIndex ? "bg-white/70" : isDone ? (wasCorrect ? "bg-emerald-400" : "bg-rose-400") : "bg-white/25"
                }`}
              />
            );
          })}
        </div>
        <p className="mt-1 text-center text-xs text-white/60">
          Question {qIndex + 1} of {questions.length}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 pb-4">
        <div className="rounded-3xl border-4 border-white/50 bg-white p-5 shadow-2xl">
          <div className="mb-3 flex items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${topicConfig[currentQ.topic].badge}`}>
              {topicConfig[currentQ.topic].emoji} {topicConfig[currentQ.topic].name}
            </span>
            <span className="text-xs text-gray-400">Level {currentQ.level}</span>
            {levelOneTrack && (
              <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${levelOneTrack === "starter" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                {levelOneTrack === "starter" ? "Starter" : "Challenge"}
              </span>
            )}
          </div>

          <p className="text-base font-semibold leading-relaxed text-gray-800">{currentQ.question}</p>

          {!answered && (
            <div className="mt-3 rounded-2xl border border-cyan-200 bg-cyan-50 p-3">
              <p className="text-xs font-black uppercase tracking-wide text-cyan-700">Math Coach Preview</p>
              <p className="mt-1 text-sm text-gray-700">
                I would first figure out what kind of problem this is, then hunt for the fastest smart move instead of
                trying random operations.
              </p>
            </div>
          )}

          {showHint && (
            <div className="mt-3 flex gap-2 rounded-2xl border border-yellow-200 bg-yellow-50 p-3 text-sm text-yellow-900">
              <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>{currentQ.hint}</span>
            </div>
          )}

          {answered && (
            <div className="mt-3 space-y-3">
              {timedOut && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700">
                  Time&apos;s up. The correct answer was <strong>{currentQ.choices[currentQ.correct]}</strong>.
                </div>
              )}

              <div
                className={`rounded-2xl border p-3 text-sm ${
                  isCorrect && !timedOut
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-blue-200 bg-blue-50 text-blue-800"
                }`}
              >
                <p className="mb-1 font-bold">{coach.statusTitle}</p>
                <p>{coach.celebrationLine}</p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-blue-700">Why The Right Answer Works</p>
                <p className="mt-1 text-sm text-gray-700">{coach.whyRight}</p>
              </div>

              <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-rose-700">Why A Wrong Answer Can Trick You</p>
                <p className="mt-1 text-sm text-gray-700">{coach.whyWrong}</p>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-violet-700" />
                  <p className="text-xs font-black uppercase tracking-wide text-violet-700">Math Coach Walkthrough</p>
                </div>
                <p className="mt-2 text-sm text-gray-700">{coach.coachTalk}</p>
                <div className="mt-3 space-y-2">
                  {coach.stepByStep.map((step, index) => (
                    <p key={index} className="text-sm text-gray-700">
                      <span className="mr-2 font-black text-violet-700">{index + 1}.</span>
                      {step}
                    </p>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-100 bg-cyan-50 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-cyan-700">{coach.visual.title}</p>
                <p className="mt-1 text-sm text-gray-700">{coach.visual.caption}</p>
                <div className="mt-3 rounded-xl bg-white/90 p-3 font-mono text-sm text-gray-700 shadow-sm">
                  {coach.visual.lines.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <p className="text-xs font-black uppercase tracking-wide text-amber-700">Next Time Start Here</p>
                <p className="mt-1 text-sm text-gray-700">{coach.nextTimeTip}</p>
              </div>
            </div>
          )}

          {levelUpMsg && answered && (
            <div className="mt-3 rounded-2xl border border-indigo-300 bg-indigo-50 p-3 text-center text-sm font-bold text-indigo-800 animate-pulse">
              {levelUpMsg}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {currentQ.choices.map((choice, i) => {
            let style = "border-2 border-white/60 bg-white text-gray-800 hover:scale-105 hover:bg-white/90";
            if (answered) {
              if (i === currentQ.correct) {
                style = "scale-105 border-2 border-emerald-600 bg-emerald-500 text-white shadow-lg";
              } else if (i === selected && !isCorrect) {
                style = "border-2 border-rose-500 bg-rose-400 text-white";
              } else {
                style = "border-2 border-white/30 bg-white/50 text-white/60";
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={answered}
                className={`rounded-2xl px-3 py-4 text-left text-sm font-semibold shadow-md transition-all duration-200 disabled:cursor-default ${style}`}
              >
                <span className="mr-2 text-xs font-bold opacity-60">{["A", "B", "C", "D"][i]}.</span>
                {choice}
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          {!answered && !showHint && (
            <button
              onClick={() => {
                setShowHint(true);
                setHintUsed(true);
              }}
              className="flex items-center gap-1.5 rounded-2xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-yellow-900 shadow-md transition-all hover:scale-105 hover:bg-yellow-500"
            >
              <Lightbulb className="h-4 w-4" />
              Hint (-2 pts)
            </button>
          )}
          {answered && (
            <button
              onClick={nextQuestion}
              className="flex-1 rounded-2xl bg-white py-3 text-sm font-black text-gray-800 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              {qIndex + 1 >= questions.length || lives <= 0 ? "See Results" : "Next Question"}
            </button>
          )}
        </div>
      </div>
      {showSkillSheet && filter !== "mixed" && (
        <SkillSheet topic={filter} onClose={() => setShowSkillSheet(false)} />
      )}
    </div>
  );
}
