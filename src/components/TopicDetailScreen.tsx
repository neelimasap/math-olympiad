"use client";

import { useState } from "react";
import { ArrowLeft, FileText } from "lucide-react";
import { topicConfig, type Topic } from "@/lib/math-questions";
import { TOPIC_DETAIL } from "@/lib/topic-detail";
import type { ProgressState } from "@/hooks/useProgress";
import ReferenceSheet from "./ReferenceSheet";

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
  const [showRef, setShowRef] = useState(false);
  const [qCount, setQCount] = useState(10);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col`}>
      {showRef && <ReferenceSheet topic={topic} onClose={() => setShowRef(false)} />}

      <div className="flex items-center justify-between px-4 pt-5 pb-3">
        <button onClick={onBack} className="text-white/80 hover:text-white transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <button
          onClick={() => setShowRef(true)}
          className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-bold rounded-full px-3 py-1.5 transition-all"
        >
          <FileText className="h-3.5 w-3.5" /> Reference Sheet
        </button>
      </div>

      <div className="px-6 pb-4 text-white">
        <div className="text-5xl mb-2">{cfg.emoji}</div>
        <h1 className="text-3xl font-black">{cfg.name}</h1>
        <div className="flex items-center gap-3 mt-2">
          <span className="bg-white/20 rounded-full px-3 py-1 text-xs font-bold">
            Level {level}{level === 3 ? " 🏆" : level === 2 ? " ⭐" : ""}
          </span>
          {tp.attempted > 0 && (
            <span className="bg-white/20 rounded-full px-3 py-1 text-xs font-bold">
              {accuracy}% accuracy ({tp.correct}/{tp.attempted})
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-3xl px-5 pt-6 pb-8 overflow-y-auto">
        <h2 className="font-black text-gray-700 text-sm uppercase tracking-wide mb-3">What&apos;s Covered</h2>
        <div className="flex flex-wrap gap-2 mb-5">
          {detail.subtopics.map((s) => (
            <span key={s} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.badge}`}>{s}</span>
          ))}
        </div>

        <h2 className="font-black text-gray-700 text-sm uppercase tracking-wide mb-3">Key Formulas</h2>
        <div className="space-y-2 mb-5">
          {detail.keyFormulas.map((f) => (
            <div key={f.label} className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
              <div className="text-xs font-bold text-gray-500">{f.label}</div>
              <div className="text-sm font-mono text-gray-800 mt-0.5">{f.formula}</div>
            </div>
          ))}
        </div>

        <h2 className="font-black text-gray-700 text-sm uppercase tracking-wide mb-3">⚠️ Don&apos;t Fall for These</h2>
        <div className="space-y-2 mb-5">
          {detail.commonTraps.map((trap) => (
            <div key={trap} className="flex gap-2 items-start bg-red-50 border border-red-100 rounded-xl px-3 py-2">
              <span className="text-red-400 font-black text-sm mt-0.5 flex-shrink-0">!</span>
              <span className="text-sm text-gray-700">{trap}</span>
            </div>
          ))}
        </div>

        <h2 className="font-black text-gray-700 text-sm uppercase tracking-wide mb-3">👾 Boss Challenge</h2>
        <div className="bg-orange-50 border border-orange-200 rounded-xl px-3 py-3 mb-5">
          <p className="text-sm text-gray-700">{detail.bossChallenge}</p>
        </div>

        <h2 className="font-black text-gray-700 text-sm uppercase tracking-wide mb-3">💡 Practice Tips</h2>
        <div className="space-y-1.5 mb-6">
          {detail.practiceTips.map((tip, i) => (
            <div key={i} className="flex gap-2 items-start bg-yellow-50 border border-yellow-100 rounded-xl px-3 py-2">
              <span className="text-yellow-600 font-black text-sm mt-0.5 flex-shrink-0">{i + 1}.</span>
              <span className="text-sm text-gray-700">{tip}</span>
            </div>
          ))}
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
          <h3 className="font-black text-indigo-700 text-xs uppercase tracking-wide mb-2">Level Progression</h3>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-gray-700">Level 1 — Starter (unlocked)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${tp.unlockedLevel2 ? "bg-green-500" : "bg-gray-300"}`} />
              <span className="text-gray-700">
                Level 2 — Advanced {tp.unlockedLevel2 ? "(unlocked ⭐)" : `(need ${Math.max(0, 3 - tp.correct)} more correct)`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${tp.unlockedLevel3 ? "bg-green-500" : "bg-gray-300"}`} />
              <span className="text-gray-700">
                Level 3 — Boss {tp.unlockedLevel3 ? "(unlocked 🏆)" : `(need ${Math.max(0, 6 - tp.correct)} more correct)`}
              </span>
            </div>
          </div>
        </div>

        <h2 className="font-black text-gray-700 text-sm uppercase tracking-wide mb-3">Questions per Session</h2>
        <div className="flex gap-2 mb-6">
          {[5, 10, 15, 20].map((n) => (
            <button
              key={n}
              onClick={() => setQCount(n)}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                qCount === n
                  ? `bg-gradient-to-br ${cfg.gradient} text-white shadow-md scale-105`
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <button
          onClick={() => onStart(qCount)}
          className={`w-full bg-gradient-to-r ${cfg.gradient} text-white font-black text-lg py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all`}
        >
          Start {qCount} Questions →
        </button>
      </div>
    </div>
  );
}
