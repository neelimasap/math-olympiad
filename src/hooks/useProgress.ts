"use client";

import { useState, useEffect, useCallback } from "react";
import type { Topic } from "@/lib/math-questions";
import { dbService, type ProgressState, type TopicProgress } from "@/lib/database";

export type { ProgressState, TopicProgress };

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

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(buildDefaultState);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const savedProgress = await dbService.getProgress();
        setProgress(savedProgress);
      } catch (error) {
        console.error('Failed to load progress:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProgress();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      dbService.saveProgress(progress).catch(error => {
        console.error('Failed to save progress:', error);
      });
    }
  }, [progress, isLoading]);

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

  const resetProgress = useCallback(async () => {
    const defaultState = buildDefaultState();
    setProgress(defaultState);
    try {
      await dbService.saveProgress(defaultState);
    } catch (error) {
      console.error('Failed to reset progress:', error);
    }
  }, []);

  return { progress, recordAttempt, getMaxLevelForTopic, getAccuracy, resetProgress, isLoading };
}
