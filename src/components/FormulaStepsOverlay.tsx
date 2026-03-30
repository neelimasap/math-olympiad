"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface FormulaStep {
  title: string;
  content: string;
  visual?: string; // inline SVG for this step
}

export default function FormulaStepsOverlay({
  label,
  formula,
  steps,
  onClose,
}: {
  label: string;
  formula: string;
  steps: FormulaStep[];
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const step = steps[idx];
  const isFirst = idx === 0;
  const isLast = idx === steps.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white overflow-hidden"
        style={{ boxShadow: "0 8px 0 0 #3730a3", border: "2px solid #c7d2fe", maxHeight: "90vh", display: "flex", flexDirection: "column" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-indigo-600 px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-indigo-200">Step-by-Step</p>
            <p className="font-baloo text-base font-black text-white">{label}</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-all active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 pt-3 px-4 flex-shrink-0">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`cursor-pointer rounded-full transition-all duration-200 ${
                i === idx ? "w-6 h-2.5 bg-indigo-600" : i < idx ? "w-2.5 h-2.5 bg-indigo-300" : "w-2.5 h-2.5 bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Step content — scrollable */}
        <div className="px-4 pt-3 pb-2 overflow-y-auto flex-1">
          <p className="font-baloo text-xs font-black uppercase tracking-wide text-indigo-500 mb-1">
            Step {idx + 1} of {steps.length}
          </p>
          <h3 className="font-baloo text-lg font-black text-gray-800 mb-2">{step.title}</h3>

          <div className="rounded-2xl bg-indigo-50 px-4 py-3 text-sm text-gray-700 leading-relaxed mb-2" style={{ border: "2px solid #e0e7ff" }}>
            {step.content}
          </div>

          {/* Per-step visual */}
          {step.visual && (
            <div
              className="w-full overflow-hidden rounded-2xl mb-2"
              dangerouslySetInnerHTML={{ __html: step.visual }}
            />
          )}

          {/* Formula reminder on last step */}
          {isLast && (
            <div className="rounded-xl bg-emerald-50 px-3 py-2 text-center" style={{ border: "1.5px solid #d1fae5" }}>
              <p className="text-[10px] font-black uppercase text-emerald-600">The Formula</p>
              <p className="font-mono text-sm font-bold text-gray-800">{formula}</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-2 px-4 pb-5 pt-2 flex-shrink-0">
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
          <button
            onClick={isLast ? onClose : () => setIdx((i) => i + 1)}
            className={`flex-1 cursor-pointer rounded-2xl py-3 text-sm font-black text-white transition-all active:scale-95 flex items-center justify-center gap-1 ${
              isLast ? "bg-emerald-500" : "bg-indigo-600"
            }`}
            style={isLast
              ? { boxShadow: "0 4px 0 0 #15803d", border: "2px solid #22c55e" }
              : { boxShadow: "0 4px 0 0 #3730a3", border: "2px solid #4338ca" }
            }
          >
            {isLast ? "Got it! 🎉" : <>Next <ChevronRight className="h-4 w-4" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
