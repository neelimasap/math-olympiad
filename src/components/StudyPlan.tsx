"use client";

import { useState } from "react";
import type { Topic } from "@/lib/math-questions";

interface WeekPlan {
  week: number;
  theme: string;
  emoji: string;
  topics: string[];
  dailyGoal: string;
  focusSkills: string[];
  bossChallenge: string;
  competition: "AMC 8" | "MATHCOUNTS" | "MOEMS" | "All";
  practiceTopic: Topic | "mixed";
  practiceLabel: string;
}

const STUDY_PLAN: WeekPlan[] = [
  {
    week: 1,
    theme: "Number Theory Foundations",
    emoji: "🔢",
    topics: ["Prime factorisation", "GCF & LCM", "Divisibility rules (2,3,5,9,11)"],
    dailyGoal: "10 Number Theory questions · 20 min",
    focusSkills: ["Factor counting formula: (a+1)(b+1)", "GCF × LCM = a × b trick"],
    bossChallenge: "The Magic Lockers Problem (1000 lockers)",
    competition: "MOEMS",
    practiceTopic: "number-theory",
    practiceLabel: "Practice Number Theory",
  },
  {
    week: 2,
    theme: "Fractions, Ratios & Percentages",
    emoji: "➗",
    topics: ["Fraction operations", "Ratio word problems", "Percentage traps (up 20%, down 20%)"],
    dailyGoal: "10 Fractions questions · 20 min",
    focusSkills: ["Average speed = 2ab/(a+b)", "Work problems: add rates, not times"],
    bossChallenge: "Two-tap + drain problem",
    competition: "AMC 8",
    practiceTopic: "fractions",
    practiceLabel: "Practice Fractions & Ratios",
  },
  {
    week: 3,
    theme: "Geometry Essentials",
    emoji: "📐",
    topics: ["Area & perimeter formulas", "Pythagorean triples", "Angle rules"],
    dailyGoal: "10 Geometry questions · 20 min",
    focusSkills: [
      "Memorise all 4 triples: (3,4,5) (5,12,13) (8,15,17) (7,24,25)",
      "Interior angles: (n−2)×180°",
      "Exterior angles always sum to 360°",
    ],
    bossChallenge: "Painted cube: 3×3×3 cut into 27 cubes",
    competition: "AMC 8",
    practiceTopic: "geometry",
    practiceLabel: "Practice Geometry",
  },
  {
    week: 4,
    theme: "Patterns & Algebraic Thinking",
    emoji: "🔡",
    topics: ["Arithmetic & geometric sequences", "Sum formulas", "Setting up equations"],
    dailyGoal: "10 Patterns questions · 20 min",
    focusSkills: [
      "Gauss formula: n(n+1)/2",
      "Difference of squares: a²−b²=(a+b)(a−b)",
      "Telescoping sums",
    ],
    bossChallenge: "Units digit hunt: 7^2024",
    competition: "MATHCOUNTS",
    practiceTopic: "patterns",
    practiceLabel: "Practice Patterns & Algebra",
  },
  {
    week: 5,
    theme: "Counting & Probability",
    emoji: "🎲",
    topics: ["Permutations vs Combinations", "Venn diagrams", "Pigeonhole Principle"],
    dailyGoal: "10 Counting questions · 20 min",
    focusSkills: [
      "P(n,r) = n!/(n−r)! for ordered selections",
      "C(n,r) = n!/[r!(n−r)!] for unordered",
      "Inclusion-exclusion: |A∪B|=|A|+|B|−|A∩B|",
    ],
    bossChallenge: "Handshake Party: 10 people, how many handshakes?",
    competition: "AMC 8",
    practiceTopic: "counting",
    practiceLabel: "Practice Counting & Probability",
  },
  {
    week: 6,
    theme: "Problem-Solving Strategies",
    emoji: "🧠",
    topics: ["Working backwards", "Complementary counting", "Draw diagrams", "Symmetry"],
    dailyGoal: "10 Strategy questions · 20 min",
    focusSkills: [
      "When to use each of the 10 strategies",
      "Top 5 common competition traps",
      "Invariant method",
    ],
    bossChallenge: "Single-elimination tournament: 32 teams, how many games?",
    competition: "MATHCOUNTS",
    practiceTopic: "strategies",
    practiceLabel: "Practice Problem-Solving",
  },
  {
    week: 7,
    theme: "Mixed Practice & Weak Spots",
    emoji: "🎯",
    topics: ["Review lowest-accuracy topics", "Timed mixed sets", "All 6 topics"],
    dailyGoal: "15 mixed questions · 25 min (timed)",
    focusSkills: [
      "Identify your 2 weakest topics from weeks 1–6",
      "Do 5 extra questions on each weak topic",
      "Practice explaining solutions out loud",
    ],
    bossChallenge: "Full 25-question AMC 8 mock (30 minutes)",
    competition: "All",
    practiceTopic: "mixed",
    practiceLabel: "Mixed Challenge (15 questions)",
  },
  {
    week: 8,
    theme: "Competition Simulation",
    emoji: "🏆",
    topics: ["Full mock exams", "Review mistakes", "Speed & accuracy"],
    dailyGoal: "Full timed mock · 30 min",
    focusSkills: [
      "Time management: 40 sec/question for AMC 8",
      "Skip and return strategy",
      "Check work on last 5 questions",
    ],
    bossChallenge: "Score 18+ on a full AMC 8 practice exam",
    competition: "All",
    practiceTopic: "mixed",
    practiceLabel: "Full Mixed Challenge (20 questions)",
  },
];

const competitionColors: Record<string, string> = {
  "AMC 8": "bg-blue-100 text-blue-700 border-blue-200",
  MATHCOUNTS: "bg-purple-100 text-purple-700 border-purple-200",
  MOEMS: "bg-orange-100 text-orange-700 border-orange-200",
  All: "bg-green-100 text-green-700 border-green-200",
};

interface StudyPlanProps {
  currentWeek?: number;
  onStartPractice?: (topic: Topic | "mixed", questionCount?: number) => void;
}

export default function StudyPlan({ currentWeek = 1, onStartPractice }: StudyPlanProps) {
  const [selectedWeek, setSelectedWeek] = useState<number>(currentWeek);
  const plan = STUDY_PLAN[selectedWeek - 1];

  const questionCount = plan.week === 7 ? 15 : plan.week === 8 ? 20 : 10;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          📅 8-Week Olympiad Training Plan
        </h2>
        <p className="text-gray-500">
          AMC 8 · MATHCOUNTS · MOEMS — 20 min/day builds a champion
        </p>
      </div>

      {/* Week selector */}
      <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-6">
        {STUDY_PLAN.map((w) => (
          <button
            key={w.week}
            onClick={() => setSelectedWeek(w.week)}
            className={`rounded-xl p-2 text-center transition-all ${
              selectedWeek === w.week
                ? "bg-indigo-600 text-white shadow-lg scale-105"
                : "bg-white border border-gray-200 text-gray-600 hover:border-indigo-300"
            }`}
          >
            <div className="text-lg">{w.emoji}</div>
            <div className="text-xs font-bold">Wk {w.week}</div>
          </button>
        ))}
      </div>

      {/* Week detail card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-indigo-200 text-sm font-medium uppercase tracking-wide">
                Week {plan.week} of 8
              </p>
              <h3 className="text-2xl font-bold mt-1">
                {plan.emoji} {plan.theme}
              </h3>
            </div>
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${competitionColors[plan.competition]}`}>
              {plan.competition}
            </span>
          </div>
          <div className="mt-4 bg-white/20 rounded-xl p-3 text-sm font-medium">
            🎯 Daily Goal: {plan.dailyGoal}
          </div>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-gray-700 mb-3">📚 Topics This Week</h4>
            <ul className="space-y-2">
              {plan.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-2 text-gray-600">
                  <span className="text-indigo-500 mt-0.5">▸</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-700 mb-3">⚡ Key Skills to Master</h4>
            <ul className="space-y-2">
              {plan.focusSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-2 text-gray-600 text-sm">
                  <span className="text-green-500 mt-0.5 font-bold">✓</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-6 mb-4 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-4">
          <p className="text-xs font-bold text-orange-600 uppercase tracking-wide mb-1">
            👾 Boss Level Challenge
          </p>
          <p className="text-gray-700 font-medium">{plan.bossChallenge}</p>
        </div>

        {/* Start Practice button */}
        {onStartPractice && (
          <div className="mx-6 mb-6">
            <button
              onClick={() => onStartPractice(plan.practiceTopic, questionCount)}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black py-4 rounded-2xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all text-lg flex items-center justify-center gap-2"
            >
              🚀 {plan.practiceLabel}
            </button>
            <p className="text-center text-gray-400 text-xs mt-2">{questionCount} questions · adaptive difficulty</p>
          </div>
        )}

        <div className="px-6 pb-6">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>Progress through 8-week plan</span>
            <span>{plan.week}/8 weeks</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(plan.week / 8) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Competition Quick Reference */}
      <div className="mt-6 bg-gray-50 rounded-2xl p-4 border border-gray-200">
        <h4 className="font-bold text-gray-700 mb-3">📋 Competition Quick Reference</h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
            <p className="font-bold text-blue-700 mb-1">AMC 8</p>
            <p className="text-gray-600">25 questions · 40 min</p>
            <p className="text-gray-600">Multiple choice</p>
            <p className="text-gray-600">No penalty for guessing</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
            <p className="font-bold text-purple-700 mb-1">MATHCOUNTS</p>
            <p className="text-gray-600">Sprint, Target, Team rounds</p>
            <p className="text-gray-600">School → State → National</p>
            <p className="text-gray-600">Free response</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-3 border border-orange-100">
            <p className="font-bold text-orange-700 mb-1">MOEMS</p>
            <p className="text-gray-600">5 monthly contests</p>
            <p className="text-gray-600">5 questions each</p>
            <p className="text-gray-600">Gr 4–6 (E) or Gr 6–8 (M)</p>
          </div>
        </div>
      </div>

      {/* How to use this plan */}
      <div className="mt-4 bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
        <h4 className="font-bold text-indigo-700 mb-2">💡 How to Use This Plan</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>▸ Click a week above to see that week's focus topic and key skills</li>
          <li>▸ Hit <strong>Start Practice</strong> to jump straight into adaptive questions on that topic</li>
          <li>▸ After each session, full explanations are shown — read them carefully!</li>
          <li>▸ Complete the Boss Challenge in your notebook for extra depth</li>
        </ul>
      </div>
    </div>
  );
}
