"use client";

import { topicConfig, type Topic } from "@/lib/math-questions";
import { TOPIC_DETAIL } from "@/lib/topic-detail";

export default function SkillSheet({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const detail = TOPIC_DETAIL[topic];
  const cfg = topicConfig[topic];

  return (
    // Backdrop — tap to close
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60"
      onClick={onClose}
    >
      {/* Sheet — stop propagation so tapping inside doesn't close */}
      <div
        className="w-full max-w-lg rounded-t-[2rem] bg-white"
        style={{ maxHeight: "88vh", overflowY: "auto", boxShadow: "0 -8px 40px rgba(0,0,0,0.25)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-0">
          <div className="h-1 w-12 rounded-full bg-gray-300" />
        </div>

        {/* Gradient header */}
        <div className={`m-4 mb-0 rounded-2xl bg-gradient-to-r ${cfg.gradient} p-4 text-white`}
          style={{ boxShadow: "0 4px 0 0 rgba(0,0,0,0.15)" }}>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{cfg.emoji}</span>
            <div>
              <h2 className="font-baloo text-xl font-black">{cfg.name}</h2>
              <p className="text-xs font-bold text-white/70">Your Cheat Sheet 📋</p>
            </div>
            <button
              onClick={onClose}
              className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 p-4">

          {/* ⚡ Power Formulas */}
          {detail.keyFormulas.length > 0 && (
            <div>
              <h3 className="font-baloo mb-2 text-xs font-black uppercase tracking-wider text-gray-500">⚡ Power Formulas</h3>
              <div className="space-y-2">
                {detail.keyFormulas.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-2xl bg-indigo-50 px-4 py-3"
                    style={{ border: "2px solid #c7d2fe" }}
                  >
                    <p className="text-xs font-black text-indigo-500">{f.label}</p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-gray-800">{f.formula}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 🚨 Watch Out */}
          {detail.commonTraps.length > 0 && (
            <div>
              <h3 className="font-baloo mb-2 text-xs font-black uppercase tracking-wider text-gray-500">🚨 Watch Out!</h3>
              <div className="space-y-2">
                {detail.commonTraps.map((trap, i) => (
                  <div
                    key={i}
                    className="flex gap-2 rounded-2xl bg-rose-50 px-4 py-2.5"
                    style={{ border: "2px solid #fecdd3" }}
                  >
                    <span className="mt-0.5 flex-shrink-0 font-black text-rose-500">!</span>
                    <span className="text-sm text-gray-700">{trap}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 👾 Boss Challenge */}
          {detail.bossChallenge && (
            <div
              className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 p-4"
              style={{ border: "2px solid #fed7aa", boxShadow: "0 3px 0 0 #fdba74" }}
            >
              <p className="font-baloo mb-1 text-xs font-black uppercase tracking-wider text-orange-600">👾 Boss Challenge</p>
              <p className="text-sm text-gray-700">{detail.bossChallenge}</p>
            </div>
          )}

          {/* 💡 Pro Tips */}
          {detail.practiceTips.length > 0 && (
            <div>
              <h3 className="font-baloo mb-2 text-xs font-black uppercase tracking-wider text-gray-500">💡 Pro Tips</h3>
              <div className="space-y-2">
                {detail.practiceTips.map((tip, i) => (
                  <div
                    key={i}
                    className="flex gap-3 rounded-2xl bg-amber-50 px-4 py-2.5"
                    style={{ border: "2px solid #fde68a" }}
                  >
                    <span className="flex-shrink-0 font-black text-amber-500">{i + 1}.</span>
                    <span className="text-sm text-gray-700">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky CTA */}
        <div className="sticky bottom-0 border-t border-gray-100 bg-white px-4 pb-8 pt-3">
          <button
            onClick={onClose}
            className={`w-full cursor-pointer rounded-2xl bg-gradient-to-r ${cfg.gradient} py-4 font-baloo text-base font-black text-white transition-all active:scale-[0.98]`}
            style={{ boxShadow: "0 5px 0 0 rgba(0,0,0,0.2)" }}
          >
            Got it! Let&apos;s Play 🎮
          </button>
        </div>
      </div>
    </div>
  );
}
