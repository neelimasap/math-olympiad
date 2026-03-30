"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { SolutionStep } from "@/lib/math-questions";

export default function SolutionOverlay({
  question,
  correctAnswer,
  steps,
  explanation,
  onClose,
}: {
  question: string;
  correctAnswer: string;
  steps?: SolutionStep[];
  explanation: string;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(0);

  // If no authored steps, show a single-step fallback using explanation
  const displaySteps: SolutionStep[] = steps?.length
    ? steps
    : [{ step: "Solution", explanation }];

  const step = displaySteps[idx];
  const isFirst = idx === 0;
  const isLast = idx === displaySteps.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5"
      style={{ background: "rgba(0,0,0,0.65)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white overflow-hidden"
        style={{ boxShadow: "0 8px 0 0 #15803d", border: "2px solid #bbf7d0", maxHeight: "90vh", display: "flex", flexDirection: "column" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-emerald-600 px-4 py-3 flex items-start justify-between flex-shrink-0">
          <div className="flex-1 mr-3">
            <p className="text-[10px] font-black uppercase tracking-wider text-emerald-200 mb-0.5">Worked Solution</p>
            <p className="text-xs text-emerald-100 leading-snug line-clamp-2">{question}</p>
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-white/20 px-2 py-0.5">
              <span className="text-[10px] font-black uppercase text-emerald-200">Answer:</span>
              <span className="text-xs font-black text-white">{correctAnswer}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-all active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress dots */}
        {displaySteps.length > 1 && (
          <div className="flex justify-center gap-1.5 pt-3 px-4 flex-shrink-0">
            {displaySteps.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`cursor-pointer rounded-full transition-all duration-200 ${
                  i === idx ? "w-6 h-2.5 bg-emerald-600" : i < idx ? "w-2.5 h-2.5 bg-emerald-300" : "w-2.5 h-2.5 bg-gray-200"
                }`}
              />
            ))}
          </div>
        )}

        {/* Step content */}
        <div className="px-4 pt-3 pb-2 overflow-y-auto flex-1">
          {displaySteps.length > 1 && (
            <p className="font-baloo text-xs font-black uppercase tracking-wide text-emerald-600 mb-1">
              Step {idx + 1} of {displaySteps.length}
            </p>
          )}
          <h3 className="font-baloo text-lg font-black text-gray-800 mb-2">{step.step}</h3>
          <div
            className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-gray-700 leading-relaxed"
            style={{ border: "2px solid #d1fae5" }}
          >
            {step.explanation}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-2 px-4 pb-5 pt-3 flex-shrink-0">
          {displaySteps.length > 1 && (
            <button
              onClick={() => setIdx((i) => i - 1)}
              disabled={isFirst}
              className={`flex items-center gap-1 rounded-2xl px-4 py-3 text-sm font-black transition-all active:scale-95 ${
                isFirst ? "bg-gray-100 text-gray-300 cursor-default" : "cursor-pointer bg-gray-100 text-gray-700"
              }`}
              style={isFirst ? {} : { boxShadow: "0 3px 0 0 #d1d5db", border: "2px solid #e5e7eb" }}
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
          )}
          <button
            onClick={isLast ? onClose : () => setIdx((i) => i + 1)}
            className="flex-1 cursor-pointer rounded-2xl py-3 text-sm font-black text-white transition-all active:scale-95 flex items-center justify-center gap-1 bg-emerald-600"
            style={isLast
              ? { boxShadow: "0 4px 0 0 #15803d", border: "2px solid #22c55e" }
              : { boxShadow: "0 4px 0 0 #15803d", border: "2px solid #22c55e" }
            }
          >
            {isLast ? "Got it! 🎉" : <>Next <ChevronRight className="h-4 w-4" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
