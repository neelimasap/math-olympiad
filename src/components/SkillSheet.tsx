"use client";

import { topicConfig, type Topic } from "@/lib/math-questions";
import { TOPIC_DETAIL } from "@/lib/topic-detail";

export default function SkillSheet({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const detail = TOPIC_DETAIL[topic];
  const cfg = topicConfig[topic];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60" onClick={onClose}>
      <div
        className="w-full max-w-lg rounded-t-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: "85vh", overflowY: "auto" }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="h-1 w-10 rounded-full bg-gray-300" />
        </div>

        {/* Header */}
        <div className={`bg-gradient-to-r ${cfg.gradient} mx-4 mb-4 rounded-2xl p-4 text-white`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{cfg.emoji}</span>
            <div>
              <h2 className="text-lg font-black">{cfg.name}</h2>
              <p className="text-xs text-white/70">Your Cheat Sheet</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-4 pb-8">
          {/* Key Formulas */}
          {detail.keyFormulas.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">⚡ Power Formulas</h3>
              <div className="space-y-2">
                {detail.keyFormulas.map((f) => (
                  <div key={f.label} className="rounded-2xl bg-indigo-50 px-3 py-2.5" style={{ border: "2px solid #c7d2fe" }}>
                    <p className="text-xs font-bold text-indigo-600">{f.label}</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-gray-800">{f.formula}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common Traps */}
          {detail.commonTraps.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">🚨 Watch Out!</h3>
              <div className="space-y-2">
                {detail.commonTraps.map((trap, i) => (
                  <div key={i} className="flex gap-2 rounded-2xl bg-rose-50 px-3 py-2" style={{ border: "2px solid #fecdd3" }}>
                    <span className="mt-0.5 flex-shrink-0 text-sm font-black text-rose-500">!</span>
                    <span className="text-sm text-gray-700">{trap}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Boss Challenge */}
          {detail.bossChallenge && (
            <div>
              <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">👾 Boss Challenge</h3>
              <div className="rounded-2xl bg-orange-50 px-3 py-3 text-sm text-gray-700" style={{ border: "2px solid #fed7aa" }}>
                {detail.bossChallenge}
              </div>
            </div>
          )}

          {/* Practice Tips */}
          {detail.practiceTips.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-gray-500">💡 Pro Tips</h3>
              <div className="space-y-2">
                {detail.practiceTips.map((tip, i) => (
                  <div key={i} className="flex gap-2 rounded-2xl bg-amber-50 px-3 py-2" style={{ border: "2px solid #fde68a" }}>
                    <span className="flex-shrink-0 font-black text-amber-500">{i + 1}.</span>
                    <span className="text-sm text-gray-700">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 border-t border-gray-100 bg-white px-4 pb-6 pt-3">
          <button
            onClick={onClose}
            className={`w-full rounded-2xl bg-gradient-to-r ${cfg.gradient} py-3 font-black text-white`}
          >
            Got it! Let&apos;s Play 🎮
          </button>
        </div>
      </div>
    </div>
  );
}
