"use client";

import { topicConfig, type Topic } from "@/lib/math-questions";
import { getSkill } from "@/lib/skills";

export default function SkillSheet({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const skill = getSkill(topic);
  const cfg = topicConfig[topic];

  // formulas is a markdown table (and possibly appended bullet sections for geometry).
  // Parse table rows: split on "\n", filter separator rows (|---|), split cells on "|"
  const formulaLines = skill.formulas
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("|---") && !l.match(/^\|[-\s|]+\|$/));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4">
      <div className="my-4 w-full max-w-lg rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className={`rounded-t-3xl bg-gradient-to-r ${cfg.gradient} p-5 text-white`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-1 text-3xl">{cfg.emoji}</div>
              <h2 className="text-xl font-black">{cfg.name}</h2>
              <p className="mt-0.5 text-sm text-white/70">Skill Reference</p>
            </div>
            <button onClick={onClose} className="text-2xl font-bold text-white/70 hover:text-white">
              ✕
            </button>
          </div>
          {skill.subtopics && (
            <p className="mt-3 text-xs text-white/70">{skill.subtopics}</p>
          )}
        </div>

        <div className="space-y-5 p-5">
          {/* Formulas */}
          {formulaLines.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">📐 Key Formulas</h3>
              <div className="space-y-1.5">
                {formulaLines.map((line, i) => {
                  const cells = line.split("|").map((c) => c.trim()).filter(Boolean);
                  if (cells.length >= 2) {
                    return (
                      <div key={i} className="flex flex-col rounded-xl bg-blue-50 px-3 py-2">
                        <span className="text-xs font-bold text-blue-600">{cells[0]}</span>
                        <span className="mt-0.5 font-mono text-sm text-gray-800">{cells[1]}</span>
                      </div>
                    );
                  }
                  // Non-table lines (e.g. geometry bullet triples)
                  if (line.startsWith("-")) {
                    return (
                      <div key={i} className="rounded-xl bg-blue-50 px-3 py-2 text-sm text-gray-800">
                        {line.replace(/^-\s*/, "")}
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          )}

          {/* Common Traps */}
          {skill.traps.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">⚠️ Common Traps</h3>
              <ul className="space-y-1">
                {skill.traps.map((trap, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-600">
                    <span className="mt-0.5 flex-shrink-0 text-red-400">!</span>
                    <span dangerouslySetInnerHTML={{ __html: trap.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Boss Level Strategy */}
          {skill.strategy && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">👾 Boss Level Strategy</h3>
              <div className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-gray-700">
                {skill.strategy}
              </div>
            </div>
          )}

          {/* Practice Tips */}
          {skill.tips.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">💡 Practice Tips</h3>
              <ol className="space-y-1">
                {skill.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-600">
                    <span className="flex-shrink-0 font-bold text-yellow-500">{i + 1}.</span>
                    {tip}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="px-5 pb-5">
          <button
            onClick={onClose}
            className={`w-full rounded-2xl bg-gradient-to-r ${cfg.gradient} py-3 font-bold text-white`}
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
