"use client";

import { topicConfig, type Topic } from "@/lib/math-questions";
import { TOPIC_DETAIL } from "@/lib/topic-detail";

export default function ReferenceSheet({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const detail = TOPIC_DETAIL[topic];
  const cfg = topicConfig[topic];
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg my-4">
        <div className={`bg-gradient-to-r ${cfg.gradient} p-5 rounded-t-3xl text-white`}>
          <div className="flex justify-between items-start">
            <div>
              <div className="text-3xl mb-1">{cfg.emoji}</div>
              <h2 className="text-xl font-black">{cfg.name}</h2>
              <p className="text-white/70 text-sm mt-0.5">Quick Reference Sheet</p>
            </div>
            <button onClick={onClose} className="text-white/70 hover:text-white text-2xl font-bold">✕</button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <h3 className="font-black text-gray-800 mb-2 text-sm uppercase tracking-wide">📐 Key Formulas</h3>
            <div className="space-y-1.5">
              {detail.keyFormulas.map((f) => (
                <div key={f.label} className="bg-blue-50 rounded-xl px-3 py-2 flex flex-col">
                  <span className="text-xs font-bold text-blue-600">{f.label}</span>
                  <span className="text-sm font-mono text-gray-800 mt-0.5">{f.formula}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black text-gray-800 mb-2 text-sm uppercase tracking-wide">✅ Topics Covered</h3>
            <ul className="space-y-1">
              {detail.whatYouWillPractice.map((w) => (
                <li key={w} className="text-sm text-gray-600 flex gap-2">
                  <span className="text-green-500 mt-0.5 flex-shrink-0">▸</span>{w}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-black text-gray-800 mb-2 text-sm uppercase tracking-wide">⚠️ Common Traps</h3>
            <ul className="space-y-1">
              {detail.commonTraps.map((trap) => (
                <li key={trap} className="text-sm text-gray-600 flex gap-2">
                  <span className="text-red-400 mt-0.5 flex-shrink-0">!</span>{trap}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-black text-gray-800 mb-2 text-sm uppercase tracking-wide">👾 Boss Challenge</h3>
            <div className="bg-orange-50 border border-orange-200 rounded-xl px-3 py-2 text-sm text-gray-700">
              {detail.bossChallenge}
            </div>
          </div>

          <div>
            <h3 className="font-black text-gray-800 mb-2 text-sm uppercase tracking-wide">💡 Practice Tips</h3>
            <ol className="space-y-1">
              {detail.practiceTips.map((tip, i) => (
                <li key={i} className="text-sm text-gray-600 flex gap-2">
                  <span className="text-yellow-500 font-bold flex-shrink-0">{i + 1}.</span>{tip}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="px-5 pb-5">
          <button
            onClick={onClose}
            className={`w-full bg-gradient-to-r ${cfg.gradient} text-white font-bold py-3 rounded-2xl`}
          >
            Got it — Start Practice!
          </button>
        </div>
      </div>
    </div>
  );
}
