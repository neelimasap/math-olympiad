"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, CheckCircle, XCircle } from "lucide-react";
import type { Question } from "@/lib/math-questions";

export default function QuestionReview({
  questions,
  userAnswers,
}: {
  questions: Question[];
  userAnswers: (number | null)[];
}) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="mt-4 space-y-2">
      <h3 className="font-black text-gray-700 text-sm uppercase tracking-wide">Question Review</h3>
      {questions.map((q, i) => {
        const userAns = userAnswers[i];
        const correct = userAns === q.correct;
        const timedOut = userAns === null;
        const isOpen = expanded === i;
        return (
          <div key={q.id} className={`rounded-2xl border overflow-hidden ${correct ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
            <button
              className="w-full flex items-start gap-3 px-4 py-3 text-left"
              onClick={() => setExpanded(isOpen ? null : i)}
            >
              <div className="flex-shrink-0 mt-0.5">
                {correct
                  ? <CheckCircle className="h-5 w-5 text-green-500" />
                  : <XCircle className="h-5 w-5 text-red-400" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">{q.question}</p>
                <p className={`text-xs mt-1 ${correct ? "text-green-600" : "text-red-500"}`}>
                  {timedOut
                    ? "⏰ Timed out"
                    : correct
                    ? `✓ ${q.choices[q.correct]}`
                    : `✗ You chose: ${q.choices[userAns!]} → Correct: ${q.choices[q.correct]}`}
                </p>
              </div>
              <div className="flex-shrink-0">
                {isOpen ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
              </div>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 border-t border-current/10">
                <div className="bg-white rounded-xl p-3 mt-2">
                  <p className="text-xs font-bold text-gray-500 mb-1">All choices:</p>
                  <div className="space-y-1">
                    {q.choices.map((c, ci) => (
                      <div
                        key={ci}
                        className={`text-sm flex items-center gap-2 px-2 py-1 rounded-lg ${
                          ci === q.correct
                            ? "bg-green-100 text-green-800 font-bold"
                            : ci === userAns && !correct
                            ? "bg-red-100 text-red-700"
                            : "text-gray-600"
                        }`}
                      >
                        <span className="text-xs opacity-60 font-bold">{["A","B","C","D"][ci]}.</span>
                        {c}
                        {ci === q.correct && <span className="ml-auto text-green-600 text-xs font-bold">✓ Correct</span>}
                        {ci === userAns && !correct && ci !== q.correct && <span className="ml-auto text-red-500 text-xs">Your answer</span>}
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 bg-blue-50 rounded-xl p-3">
                    <p className="text-xs font-bold text-blue-600 mb-1">Explanation</p>
                    <p className="text-sm text-gray-700">{q.explanation}</p>
                  </div>
                  {q.hint && (
                    <div className="mt-2 bg-yellow-50 rounded-xl p-3">
                      <p className="text-xs font-bold text-yellow-600 mb-1">💡 Hint Strategy</p>
                      <p className="text-sm text-gray-700">{q.hint}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
