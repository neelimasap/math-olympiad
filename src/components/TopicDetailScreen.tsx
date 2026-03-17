"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { topicConfig, type Topic } from "@/lib/math-questions";
import { TOPIC_DETAIL, getFormulaGuide, getSubtopicGuide } from "@/lib/topic-detail";
import type { ProgressState } from "@/hooks/useProgress";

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
  const [activeSubtopic, setActiveSubtopic] = useState(detail.subtopics[0]);
  const [activeFormulaLabel, setActiveFormulaLabel] = useState<string | null>(detail.keyFormulas[0]?.label ?? null);
  const activeGuide = getSubtopicGuide(topic, activeSubtopic);
  const activeFormula = detail.keyFormulas.find((formula) => formula.label === activeFormulaLabel) ?? detail.keyFormulas[0];
  const formulaGuide = activeFormula ? getFormulaGuide(topic, activeFormula.label, activeFormula.formula) : null;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${cfg.gradient} flex flex-col`}>
      {/* Compact header */}
      <div className="flex items-center justify-between px-4 pt-safe pt-4 pb-3">
        <button
          onClick={onBack}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl bg-white/20 text-white transition-all active:scale-95"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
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

      {/* Topic hero */}
      <div className="px-4 pb-4 text-center text-white">
        <div className="text-5xl mb-1">{cfg.emoji}</div>
        <h1 className="font-baloo text-2xl font-black">{cfg.name}</h1>
      </div>

      {/* White bottom sheet */}
      <div className="flex-1 overflow-y-auto rounded-t-[2rem] bg-gray-50 px-4 pt-5 pb-24">

        {/* XP / Level bar */}
        <div className="mb-5 rounded-3xl bg-white p-4" style={{ boxShadow: "0 4px 0 0 #e5e7eb, inset 0 1px 0 rgba(255,255,255,0.8)", border: "2px solid #e5e7eb" }}>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-baloo text-sm font-black text-gray-700">Your Power Level</span>
            <span className="text-xs font-bold text-indigo-600">{tp.correct} / 6 correct</span>
          </div>
          <div className="relative h-4 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
              style={{ width: `${Math.min(100, (tp.correct / 6) * 100)}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] font-bold text-gray-400">
            <span>🌱 Starter</span>
            <span className={tp.unlockedLevel2 ? "text-indigo-600" : ""}>⭐ Explorer (3✓)</span>
            <span className={tp.unlockedLevel3 ? "text-violet-600" : ""}>👑 Boss (6✓)</span>
          </div>
        </div>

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

        {/* Active Quest Card — 4 game-style panels */}
        <div
          className="mb-5 rounded-3xl bg-white p-4"
          style={{ boxShadow: "0 4px 0 0 #c7d2fe, inset 0 1px 0 rgba(255,255,255,0.9)", border: "2px solid #e0e7ff" }}
        >
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl"
              style={{ boxShadow: "inset 0 -2px 0 rgba(99,102,241,0.3)" }}>
              {activeGuide.icon}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-indigo-500">Mission Briefing</p>
              <h3 className="font-baloo text-lg font-black text-gray-800">{activeSubtopic}</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {/* ⚡ What it is */}
            <div className="col-span-2 rounded-2xl bg-cyan-50 p-3" style={{ border: "2px solid #cffafe" }}>
              <p className="mb-1 text-[10px] font-black uppercase tracking-wide text-cyan-600">⚡ What It Is</p>
              <p className="text-sm text-gray-700">{activeGuide.kidSummary}</p>
            </div>
            {/* 🎮 See it */}
            <div className="rounded-2xl bg-violet-50 p-3" style={{ border: "2px solid #ede9fe" }}>
              <p className="mb-1 text-[10px] font-black uppercase tracking-wide text-violet-600">🎮 See It</p>
              <p className="text-xs text-gray-700">{activeGuide.pictureIt}</p>
            </div>
            {/* 🎯 Your move */}
            <div className="rounded-2xl bg-emerald-50 p-3" style={{ border: "2px solid #d1fae5" }}>
              <p className="mb-1 text-[10px] font-black uppercase tracking-wide text-emerald-600">🎯 Your Move</p>
              <p className="text-xs text-gray-700">{activeGuide.firstStep}</p>
            </div>
            {/* 🏆 Mini challenge */}
            <div className="col-span-2 rounded-2xl bg-amber-50 p-3" style={{ border: "2px solid #fde68a" }}>
              <p className="mb-1 text-[10px] font-black uppercase tracking-wide text-amber-600">🏆 Mini Challenge</p>
              <p className="text-sm text-gray-700">{activeGuide.miniExample}</p>
            </div>
          </div>
        </div>

        {/* Power Formulas */}
        <div className="mb-5">
          <h2 className="font-baloo mb-3 text-sm font-black uppercase tracking-wide text-gray-500">⚡ Power Formulas</h2>
          <div className="space-y-2">
            {detail.keyFormulas.map((f) => (
              <button
                key={f.label}
                onClick={() => setActiveFormulaLabel(f.label)}
                className={`w-full cursor-pointer rounded-2xl px-4 py-3 text-left transition-all duration-200 active:scale-[0.98] ${
                  activeFormula?.label === f.label ? "bg-indigo-600 text-white" : "bg-white text-gray-800"
                }`}
                style={activeFormula?.label === f.label
                  ? { boxShadow: "0 4px 0 0 #3730a3, inset 0 1px 0 rgba(255,255,255,0.15)", border: "2px solid #4338ca" }
                  : { boxShadow: "0 3px 0 0 #d1d5db", border: "2px solid #e5e7eb" }
                }
              >
                <div className={`text-xs font-black ${activeFormula?.label === f.label ? "text-indigo-200" : "text-indigo-500"}`}>{f.label}</div>
                <div className="mt-0.5 font-mono text-sm font-bold">{f.formula}</div>
              </button>
            ))}
          </div>

          {activeFormula && formulaGuide && (
            <div className="mt-3 rounded-3xl bg-indigo-50 p-4" style={{ border: "2px solid #c7d2fe" }}>
              <p className="mb-1 text-[10px] font-black uppercase tracking-wide text-indigo-600">🔓 Formula Unlocked</p>
              <h3 className="font-baloo mb-2 text-base font-black text-gray-800">{activeFormula.label}</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-black text-indigo-600">⚡ Plain English: </span>{formulaGuide.idea}</p>
                <p><span className="font-black text-violet-600">🎮 Picture it: </span>{formulaGuide.pictureIt}</p>
                <p><span className="font-black text-emerald-600">🎯 Use it: </span>{formulaGuide.howToUse}</p>
                <p><span className="font-black text-amber-600">🏆 Try: </span>{formulaGuide.tryOne}</p>
              </div>
            </div>
          )}
        </div>

        {/* Watch Out */}
        <div className="mb-5">
          <h2 className="font-baloo mb-3 text-sm font-black uppercase tracking-wide text-gray-500">🚨 Watch Out!</h2>
          <div className="space-y-2">
            {detail.commonTraps.map((trap, i) => (
              <div key={i} className="flex gap-3 rounded-2xl bg-rose-50 px-4 py-3" style={{ border: "2px solid #fecdd3" }}>
                <span className="flex-shrink-0 text-rose-500 font-black">!</span>
                <span className="text-sm text-gray-700">{trap}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Boss Challenge */}
        <div className="mb-5 rounded-3xl bg-gradient-to-br from-orange-100 to-amber-100 p-4" style={{ border: "2px solid #fed7aa", boxShadow: "0 4px 0 0 #fdba74" }}>
          <p className="font-baloo mb-2 text-sm font-black text-orange-700">👾 Boss Challenge</p>
          <p className="text-sm text-gray-700">{detail.bossChallenge}</p>
        </div>

        {/* Pro Tips */}
        <div className="mb-6">
          <h2 className="font-baloo mb-3 text-sm font-black uppercase tracking-wide text-gray-500">💡 Pro Tips</h2>
          <div className="space-y-2">
            {detail.practiceTips.map((tip, i) => (
              <div key={i} className="flex gap-3 rounded-2xl bg-amber-50 px-4 py-3" style={{ border: "2px solid #fde68a" }}>
                <span className="flex-shrink-0 font-black text-amber-500">{i + 1}.</span>
                <span className="text-sm text-gray-700">{tip}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Sticky bottom: question picker + start */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-gray-100 bg-white px-4 pb-safe pb-6 pt-3"
        style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}>
        <div className="mb-3 flex items-center justify-between">
          <span className="font-baloo text-sm font-black text-gray-600">How many questions?</span>
        </div>
        <div className="mb-3 grid grid-cols-4 gap-2">
          {[5, 10, 15, 20].map((n) => (
            <button
              key={n}
              onClick={() => setQCount(n)}
              className={`cursor-pointer rounded-2xl py-3 text-sm font-black transition-all duration-200 active:scale-95 ${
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
        </div>
        <button
          onClick={() => onStart(qCount)}
          className={`w-full cursor-pointer rounded-2xl bg-gradient-to-r ${cfg.gradient} py-4 font-baloo text-lg font-black text-white transition-all duration-200 active:scale-[0.98]`}
          style={{ boxShadow: "0 5px 0 0 rgba(0,0,0,0.25)" }}
        >
          Start {qCount} Questions 🚀
        </button>
      </div>
    </div>
  );
}
