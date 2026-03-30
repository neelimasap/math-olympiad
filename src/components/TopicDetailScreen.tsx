"use client";

import { useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { topicConfig, type Topic } from "@/lib/math-questions";
import { TOPIC_DETAIL, getFormulaGuide, getSubtopicGuide } from "@/lib/topic-detail";
import type { ProgressState } from "@/hooks/useProgress";
import FormulaVisualOverlay from "@/components/FormulaVisualOverlay";
import FormulaStepsOverlay from "@/components/FormulaStepsOverlay";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3 rounded-2xl bg-white overflow-hidden" style={{ border: "2px solid #e5e7eb", boxShadow: "0 3px 0 0 #d1d5db" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left"
      >
        <span className="font-baloo text-sm font-black text-gray-700">{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

export default function TopicDetailScreen({
  topic,
  progress,
  getAccuracy,
  onStart,
  onBack,
}: {
  topic: Topic;
  progress: ProgressState;
  getAccuracy: (t: Topic) => number;
  onStart: (qCount: number) => void;
  onBack: () => void;
}) {
  const cfg = topicConfig[topic];
  const detail = TOPIC_DETAIL[topic];
  const accuracy = getAccuracy(topic);
  const tp = progress.topics[topic];
  const level = tp.currentLevel;
  const [qCount, setQCount] = useState(10);
  // tp and level used in header badges
  const [activeSubtopic, setActiveSubtopic] = useState(detail.subtopics[0]);
  const [activeFormulaLabel, setActiveFormulaLabel] = useState<string | null>(null);
  const [showWhy, setShowWhy] = useState(false);
  const [visualFormula, setVisualFormula] = useState<{ label: string; visual: string } | null>(null);
  const [stepsFormula, setStepsFormula] = useState<{ label: string; formula: string; steps: import("@/components/FormulaStepsOverlay").FormulaStep[] } | null>(null);
  const activeGuide = getSubtopicGuide(topic, activeSubtopic);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col`}>
      {/* Header + topic in one row */}
      <div className="flex items-center justify-between px-4 pt-safe pt-4 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-2xl bg-white/20 text-white transition-all active:scale-95"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="text-xl">{cfg.emoji}</span>
          <h1 className="font-baloo text-lg font-black text-white">{cfg.name}</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black text-white">
            {level === 3 ? "👑 Boss" : level === 2 ? "⭐ Explorer" : "🌱 Starter"}
          </span>
          {tp.attempted > 0 && (
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black text-white">
              {accuracy}% 🎯
            </span>
          )}
        </div>
      </div>

      {/* White bottom sheet */}
      <div className="flex-1 overflow-y-auto rounded-t-[2rem] bg-gray-50 px-4 pt-5 pb-24">

        {/* Quest Cards — subtopic selector */}
        <div className="mb-4">
          <h2 className="font-baloo mb-3 text-sm font-black uppercase tracking-wide text-gray-500">🗺️ Choose Your Quest</h2>
          <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {detail.subtopics.map((s) => {
              const guide = getSubtopicGuide(topic, s);
              const isActive = activeSubtopic === s;
              return (
                <button
                  key={s}
                  onClick={() => setActiveSubtopic(s)}
                  className={`flex-shrink-0 cursor-pointer rounded-2xl px-4 py-2.5 text-sm font-black transition-all duration-200 active:scale-95 ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-gray-700"
                  }`}
                  style={isActive
                    ? { boxShadow: "0 4px 0 0 #3730a3, inset 0 1px 0 rgba(255,255,255,0.2)", border: "2px solid #4338ca" }
                    : { boxShadow: "0 3px 0 0 #d1d5db", border: "2px solid #e5e7eb" }
                  }
                >
                  <span className="mr-1">{guide.icon}</span> {s}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Quest Card — compact */}
        <div
          className="mb-4 rounded-2xl bg-white p-2"
          style={{ boxShadow: "0 4px 0 0 #c7d2fe", border: "2px solid #e0e7ff" }}
        >
          <div className="mb-1.5 flex items-center gap-2 px-1">
            <span className="text-base">{activeGuide.icon}</span>
            <h3 className="font-baloo text-sm font-black text-gray-800">{activeSubtopic}</h3>
          </div>
          <div className="space-y-1">
            <div className="rounded-lg bg-cyan-50 px-2 py-1.5" style={{ border: "1.5px solid #cffafe" }}>
              <span className="text-[9px] font-black uppercase tracking-wide text-cyan-600">⚡ What It Is </span>
              <span className="text-xs text-gray-700">{activeGuide.kidSummary}</span>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="rounded-lg bg-violet-50 px-2 py-1.5" style={{ border: "1.5px solid #ede9fe" }}>
                <span className="text-[9px] font-black uppercase tracking-wide text-violet-600">🎮 See It </span>
                <span className="text-xs text-gray-700">{activeGuide.pictureIt}</span>
              </div>
              <div className="rounded-lg bg-emerald-50 px-2 py-1.5" style={{ border: "1.5px solid #d1fae5" }}>
                <span className="text-[9px] font-black uppercase tracking-wide text-emerald-600">🎯 Move </span>
                <span className="text-xs text-gray-700">{activeGuide.firstStep}</span>
              </div>
            </div>
            <div className="rounded-lg bg-amber-50 px-2 py-1.5" style={{ border: "1.5px solid #fde68a" }}>
              <span className="text-[9px] font-black uppercase tracking-wide text-amber-600">🏆 Try: </span>
              <span className="text-xs text-gray-700">{activeGuide.miniExample}</span>
            </div>
          </div>
        </div>

        {/* Power Formulas — click to expand inline */}
        <div className="mb-5">
          <h2 className="font-baloo mb-3 text-sm font-black uppercase tracking-wide text-gray-500">⚡ Power Formulas</h2>
          <div className="space-y-2">
            {detail.keyFormulas.map((f) => {
              const isActive = activeFormulaLabel === f.label;
              const guide = getFormulaGuide(topic, f.label, f.formula);
              return (
                <div key={f.label}>
                  <button
                    onClick={() => { setActiveFormulaLabel(isActive ? null : f.label); setShowWhy(false); }}
                    className={`w-full cursor-pointer rounded-2xl px-4 py-3 text-left transition-all duration-200 active:scale-[0.98] ${
                      isActive ? "bg-indigo-600 text-white" : "bg-white text-gray-800"
                    }`}
                    style={isActive
                      ? { boxShadow: "0 4px 0 0 #3730a3, inset 0 1px 0 rgba(255,255,255,0.15)", border: "2px solid #4338ca" }
                      : { boxShadow: "0 3px 0 0 #d1d5db", border: "2px solid #e5e7eb" }
                    }
                  >
                    <div className={`text-xs font-black ${isActive ? "text-indigo-200" : "text-indigo-500"}`}>{f.label}</div>
                    <div className="mt-0.5 font-mono text-sm font-bold">{f.formula}</div>
                  </button>

                  {/* Inline expansion — Formula Unlocked */}
                  {isActive && guide && (
                    <div className="mt-1 rounded-2xl bg-indigo-50 px-4 py-3 space-y-1.5 text-sm text-gray-700" style={{ border: "2px solid #c7d2fe" }}>
                      <p><span className="font-black text-indigo-600">⚡ Plain English: </span>{guide.idea}</p>
                      <p>
                        <span className="font-black text-violet-600">🎮 Picture it: </span>
                        {guide.pictureIt}
                        {guide.visual && (
                          <button
                            onClick={() => setVisualFormula({ label: f.label, visual: guide.visual! })}
                            className="ml-1.5 inline cursor-pointer rounded-lg bg-violet-100 px-2 py-0.5 text-xs font-black text-violet-700 transition-all active:scale-95"
                            style={{ border: "1.5px solid #ddd6fe", verticalAlign: "middle" }}
                          >
                            🖼 See it
                          </button>
                        )}
                      </p>
                      <p><span className="font-black text-emerald-600">🎯 Use it: </span>{guide.howToUse}</p>
                      <p>
                        <span className="font-black text-amber-600">🏆 Try: </span>
                        {guide.tryOne}
                        {guide.steps && (
                          <button
                            onClick={() => setStepsFormula({ label: f.label, formula: f.formula, steps: guide.steps! })}
                            className="ml-1.5 inline cursor-pointer rounded-lg bg-amber-100 px-2 py-0.5 text-xs font-black text-amber-700 transition-all active:scale-95"
                            style={{ border: "1.5px solid #fde68a", verticalAlign: "middle" }}
                          >
                            👣 Walk me through
                          </button>
                        )}
                      </p>
                      {guide.why && (
                        <>
                          <button
                            onClick={() => setShowWhy((v) => !v)}
                            className="w-full cursor-pointer rounded-xl bg-yellow-50 px-3 py-2 text-left text-xs font-black text-yellow-700 transition-all active:scale-[0.98]"
                            style={{ border: "1.5px solid #fde68a" }}
                          >
                            ✨ Why this works {showWhy ? "▲" : "▼"}
                          </button>
                          {showWhy && (
                            <div className="rounded-xl bg-yellow-50 px-3 py-2.5 text-sm text-gray-700" style={{ border: "1.5px solid #fde68a" }}>
                              {guide.why}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Collapsible sections */}
        <Accordion title="🚨 Watch Out!">
          <div className="space-y-2">
            {detail.commonTraps.map((trap, i) => (
              <div key={i} className="flex gap-3 rounded-2xl bg-rose-50 px-3 py-2.5" style={{ border: "2px solid #fecdd3" }}>
                <span className="flex-shrink-0 text-rose-500 font-black">!</span>
                <span className="text-sm text-gray-700">{trap}</span>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion title="👾 Boss Challenge">
          <p className="text-sm text-gray-700">{detail.bossChallenge}</p>
        </Accordion>

        <Accordion title="💡 Pro Tips">
          <div className="space-y-2">
            {detail.practiceTips.map((tip, i) => (
              <div key={i} className="flex gap-3 rounded-2xl bg-amber-50 px-3 py-2.5" style={{ border: "2px solid #fde68a" }}>
                <span className="flex-shrink-0 font-black text-amber-500">{i + 1}.</span>
                <span className="text-sm text-gray-700">{tip}</span>
              </div>
            ))}
          </div>
        </Accordion>

      </div>

      {visualFormula && (
        <FormulaVisualOverlay
          label={visualFormula.label}
          visual={visualFormula.visual}
          onClose={() => setVisualFormula(null)}
        />
      )}
      {stepsFormula && (
        <FormulaStepsOverlay
          label={stepsFormula.label}
          formula={stepsFormula.formula}
          steps={stepsFormula.steps}
          onClose={() => setStepsFormula(null)}
        />
      )}

      {/* Sticky bottom: question picker + start in one row */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-gray-100 bg-white px-4 pb-safe pb-4 pt-3"
        style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}>
        <div className="flex items-center gap-2">
          {[5, 10, 15, 20].map((n) => (
            <button
              key={n}
              onClick={() => setQCount(n)}
              className={`cursor-pointer rounded-2xl py-3 text-sm font-black transition-all duration-200 active:scale-95 w-14 flex-shrink-0 ${
                qCount === n ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"
              }`}
              style={qCount === n
                ? { boxShadow: "0 4px 0 0 #3730a3", border: "2px solid #4338ca" }
                : { boxShadow: "0 3px 0 0 #d1d5db", border: "2px solid #e5e7eb" }
              }
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => onStart(qCount)}
            className={`flex-1 cursor-pointer rounded-2xl bg-gradient-to-r ${cfg.gradient} py-3 font-baloo text-base font-black text-white transition-all duration-200 active:scale-[0.98]`}
            style={{ boxShadow: "0 5px 0 0 rgba(0,0,0,0.25)" }}
          >
            Start {qCount} 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
