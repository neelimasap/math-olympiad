"use client";

import { useState, useEffect, useCallback } from "react";
import type { Topic } from "@/lib/math-questions";

export interface TopicProgress {
  attempted: number;
  correct: number;
  currentLevel: 1 | 2 | 3;
  unlockedLevel2: boolean;
  unlockedLevel3: boolean;
  lastPlayed: string;
}

export interface ProgressState {
  topics: Record<Topic, TopicProgress>;
  totalCorrect: number;
  totalAttempted: number;
  streak: number;
  lastSessionDate: string;
}

const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  attempted: 0,
  correct: 0,
  currentLevel: 1,
  unlockedLevel2: false,
  unlockedLevel3: false,
  lastPlayed: "",
};

const ALL_TOPICS: Topic[] = [
  "number-theory",
  "fractions",
  "geometry",
  "patterns",
  "counting",
  "strategies",
];

function buildDefaultState(): ProgressState {
  const topics = {} as Record<Topic, TopicProgress>;
  ALL_TOPICS.forEach((t) => {
    topics[t] = { ...DEFAULT_TOPIC_PROGRESS };
  });
  return {
    topics,
    totalCorrect: 0,
    totalAttempted: 0,
    streak: 0,
    lastSessionDate: "",
  };
}

const STORAGE_KEY = "math-olympiad-progress-v1";

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(buildDefaultState);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProgress(JSON.parse(saved) as ProgressState);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // storage full or unavailable
    }
  }, [progress]);

  const recordAttempt = useCallback((topic: Topic, isCorrect: boolean) => {
    setProgress((prev) => {
      const tp = { ...prev.topics[topic] };
      tp.attempted += 1;
      if (isCorrect) tp.correct += 1;
      tp.lastPlayed = new Date().toISOString();

      if (!tp.unlockedLevel2 && tp.correct >= 3) {
        tp.unlockedLevel2 = true;
        tp.currentLevel = 2;
      }
      if (!tp.unlockedLevel3 && tp.correct >= 6) {
        tp.unlockedLevel3 = true;
        tp.currentLevel = 3;
      }

      const today = new Date().toISOString().split("T")[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
      const newStreak =
        prev.lastSessionDate === today
          ? prev.streak
          : prev.lastSessionDate === yesterday
          ? prev.streak + 1
          : 1;

      return {
        ...prev,
        topics: { ...prev.topics, [topic]: tp },
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
        totalAttempted: prev.totalAttempted + 1,
        streak: newStreak,
        lastSessionDate: today,
      };
    });
  }, []);

  const getMaxLevelForTopic = useCallback(
    (topic: Topic): 1 | 2 | 3 => progress.topics[topic].currentLevel,
    [progress]
  );

  const getAccuracy = useCallback(
    (topic: Topic): number => {
      const tp = progress.topics[topic];
      if (tp.attempted === 0) return 0;
      return Math.round((tp.correct / tp.attempted) * 100);
    },
    [progress]
  );

  const resetProgress = useCallback(() => {
    setProgress(buildDefaultState());
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { progress, recordAttempt, getMaxLevelForTopic, getAccuracy, resetProgress };
}
