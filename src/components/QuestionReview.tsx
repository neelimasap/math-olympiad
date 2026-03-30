"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle, XCircle } from "lucide-react";
import type { Question } from "@/lib/math-questions";
import { buildCoachExplanation } from "@/lib/mathCoach";
import SolutionOverlay from "@/components/SolutionOverlay";

export default function QuestionReview({
  questions,
  userAnswers,
}: {
  questions: Question[];
  userAnswers: (number | null)[];
}) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [activeSolution, setActiveSolution] = useState<number | null>(null);

  return (
    <>
      <div className="mt-4 space-y-2">
        <h3 className="font-black text-gray-700 text-sm uppercase tracking-wide">Question Review</h3>
        {questions.map((q, i) => {
          const userAns = userAnswers[i];
          const correct = userAns === q.correct;
          const timedOut = userAns === null;
          const isOpen = expanded === i;
          const coach = buildCoachExplanation(q, userAns);

          return (
            <div
              key={q.id}
              className={`overflow-hidden rounded-2xl border ${
                correct ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"
              }`}
            >
              <button
                className="flex w-full items-start gap-3 px-4 py-3 text-left cursor-pointer"
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                <div className="mt-0.5 flex-shrink-0">
                  {correct ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-400" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-semibold leading-snug text-gray-800">{q.question}</p>
                  <p className={`mt-1 text-xs ${correct ? "text-green-600" : "text-red-500"}`}>
                    {timedOut
                      ? "Timed out"
                      : correct
                      ? `Correct: ${q.choices[q.correct]}`
                      : `You chose: ${q.choices[userAns!]} | Correct: ${q.choices[q.correct]}`}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-current/10 px-4 pb-4">
                  {/* Figure if present */}
                  {q.figure && (
                    <div
                      className="mt-3 overflow-hidden rounded-2xl"
                      dangerouslySetInnerHTML={{ __html: q.figure }}
                    />
                  )}

                  <div className="mt-2 rounded-xl bg-white p-3">
                    <p className="mb-1 text-xs font-bold text-gray-500">All choices:</p>
                    <div className="space-y-1">
                      {q.choices.map((c, ci) => (
                        <div
                          key={ci}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1 text-sm ${
                            ci === q.correct
                              ? "bg-green-100 font-bold text-green-800"
                              : ci === userAns && !correct
                              ? "bg-red-100 text-red-700"
                              : "text-gray-600"
                          }`}
                        >
                          <span className="text-xs font-bold opacity-60">{["A", "B", "C", "D"][ci]}.</span>
                          {c}
                          {ci === q.correct && (
                            <span className="ml-auto text-xs font-bold text-green-600">Correct</span>
                          )}
                          {ci === userAns && !correct && ci !== q.correct && (
                            <span className="ml-auto text-xs text-red-500">Your answer</span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* See Solution button — shown for wrong answers */}
                    {!correct && (
                      <button
                        onClick={() => setActiveSolution(i)}
                        className="mt-3 w-full cursor-pointer rounded-2xl bg-emerald-600 py-2.5 text-sm font-black text-white transition-all active:scale-[0.98]"
                        style={{ boxShadow: "0 4px 0 0 #15803d", border: "2px solid #22c55e" }}
                      >
                        👣 See Worked Solution
                      </button>
                    )}

                    <div className="mt-3 rounded-xl bg-blue-50 p-3">
                      <p className="mb-1 text-xs font-bold text-blue-600">Why The Right Answer Works</p>
                      <p className="text-sm text-gray-700">{coach.whyRight}</p>
                    </div>

                    <div className="mt-2 rounded-xl bg-rose-50 p-3">
                      <p className="mb-1 text-xs font-bold text-rose-600">Why A Wrong Answer Happens</p>
                      <p className="text-sm text-gray-700">{coach.whyWrong}</p>
                    </div>

                    <div className="mt-2 rounded-xl bg-violet-50 p-3">
                      <p className="mb-1 text-xs font-bold text-violet-600">Math Coach Walkthrough</p>
                      <p className="text-sm text-gray-700">{coach.coachTalk}</p>
                      <div className="mt-2 space-y-1">
                        {coach.stepByStep.map((step, stepIndex) => (
                          <p key={stepIndex} className="text-sm text-gray-700">
                            <span className="mr-1 font-bold text-violet-700">{stepIndex + 1}.</span>
                            {step}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2 rounded-xl bg-cyan-50 p-3">
                      <p className="mb-1 text-xs font-bold text-cyan-600">{coach.visual.title}</p>
                      <p className="text-sm text-gray-700">{coach.visual.caption}</p>
                      <div className="mt-2 rounded-lg bg-white/90 p-3 font-mono text-sm text-gray-700">
                        {coach.visual.lines.map((line, stepIndex) => (
                          <p key={stepIndex}>{line}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2 rounded-xl bg-yellow-50 p-3">
                      <p className="mb-1 text-xs font-bold text-yellow-600">Try This Next Time</p>
                      <p className="text-sm text-gray-700">{coach.nextTimeTip}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeSolution !== null && (
        <SolutionOverlay
          question={questions[activeSolution].question}
          correctAnswer={questions[activeSolution].choices[questions[activeSolution].correct]}
          steps={questions[activeSolution].solution}
          explanation={questions[activeSolution].explanation}
          onClose={() => setActiveSolution(null)}
        />
      )}
    </>
  );
}
