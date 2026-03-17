"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { topicConfig, type Topic } from "@/lib/math-questions";
import SkillSheet from "@/components/SkillSheet";

const TOPICS = Object.keys(topicConfig) as Topic[];

export default function SkillsPage() {
  const router = useRouter();
  const [openTopic, setOpenTopic] = useState<Topic | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3">
        <button onClick={() => router.back()} className="text-gray-600 transition-colors hover:text-gray-900">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-lg font-black text-gray-800">Skills Library</h1>
      </div>

      <div className="mx-auto max-w-2xl p-4">
        <p className="mb-4 text-sm text-gray-500">
          Tap any topic to study formulas, traps, and strategies before you play.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TOPICS.map((topic) => {
            const cfg = topicConfig[topic];
            return (
              <button
                key={topic}
                onClick={() => setOpenTopic(topic)}
                className={`group rounded-[1.5rem] border-2 border-white/20 bg-gradient-to-br ${cfg.gradient} p-4 text-left shadow-xl transition-all duration-200 hover:scale-105 active:scale-95`}
              >
                <div className="mb-1 text-3xl">{cfg.emoji}</div>
                <div className="text-sm font-bold leading-tight text-white">{cfg.name}</div>
                <div className="mt-2 rounded-2xl bg-white/10 px-2 py-1 text-[11px] text-white/80">
                  Tap to study
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {openTopic && (
        <SkillSheet topic={openTopic} onClose={() => setOpenTopic(null)} />
      )}
    </div>
  );
}
