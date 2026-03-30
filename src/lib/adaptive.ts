import { ALL_QUESTIONS, type Question, type Topic } from "./math-questions";

const STARTER_LEVEL_ONE_IDS: Record<Topic, number[]> = {
  "number-theory": [2, 100, 102, 1],
  fractions: [32, 175, 181, 6],
  geometry: [127, 11, 36, 125],
  patterns: [16, 41, 208, 201],
  counting: [21, 45, 150, 161],
  strategies: [49, 225, 233, 50],
};

export type LevelOneTrack = "starter" | "challenge";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildWeightedPool(pool: Question[], maxLevel: 1 | 2 | 3): Question[] {
  const byLevel = {
    1: pool.filter((q) => q.level === 1),
    2: pool.filter((q) => q.level === 2),
    3: pool.filter((q) => q.level === 3),
  };

  let weighted: Question[];
  if (maxLevel === 1) {
    weighted = shuffle([...byLevel[1]]);
  } else if (maxLevel === 2) {
    weighted = shuffle([
      ...byLevel[2], ...byLevel[2], ...byLevel[2],
      ...byLevel[1], ...byLevel[1],
    ]);
  } else {
    weighted = shuffle([
      ...byLevel[3], ...byLevel[3], ...byLevel[3],
      ...byLevel[2], ...byLevel[2],
      ...byLevel[1],
    ]);
  }

  const seen = new Set<number>();
  return weighted.filter((q) => {
    if (seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });
}

function prioritizeStarterLevelOne(pool: Question[], topic: Topic): Question[] {
  const starterIds = new Set(STARTER_LEVEL_ONE_IDS[topic]);
  const starter = pool.filter((q) => q.level === 1 && starterIds.has(q.id));
  const regularLevelOne = pool.filter((q) => q.level === 1 && !starterIds.has(q.id));
  const higherLevel = pool.filter((q) => q.level > 1);

  return [...shuffle(starter), ...shuffle(regularLevelOne), ...shuffle(higherLevel)];
}

export function getLevelOneTrack(question: Question): LevelOneTrack | null {
  if (question.level !== 1) return null;
  return STARTER_LEVEL_ONE_IDS[question.topic].includes(question.id) ? "starter" : "challenge";
}

export function getAdaptiveQuestions(
  topic: Topic,
  maxLevel: 1 | 2 | 3,
  sessionSize = 10
): Question[] {
  const pool = ALL_QUESTIONS.filter(
    (q) => q.topic === topic && q.level <= maxLevel
  );
  const weighted = buildWeightedPool(pool, maxLevel);
  if (maxLevel === 1) {
    return prioritizeStarterLevelOne(weighted, topic).slice(0, sessionSize);
  }
  return weighted.slice(0, sessionSize);
}

export function getLevelUpMessage(
  correct: number,
  previousLevel: 1 | 2 | 3
): string | null {
  if (correct === 3 && previousLevel === 1) {
    return "🎉 Level 2 Unlocked! You're ready for harder challenges!";
  }
  if (correct === 6 && previousLevel === 2) {
    return "🏆 Level 3 Unlocked! Boss-level problems await!";
  }
  return null;
}

export function getMotivationalMessage(correct: number, attempted: number): string {
  if (attempted === 0) return "Let's go! 🚀";
  const pct = correct / attempted;
  if (pct === 1) return "Perfect score! You're on fire! 🔥";
  if (pct >= 0.8) return "Outstanding work! 🌟";
  if (pct >= 0.6) return "Great progress! Keep pushing! 💪";
  if (pct >= 0.4) return "Good effort! Review and retry! 📖";
  return "Keep practising — every mistake is a lesson! 🧠";
}
