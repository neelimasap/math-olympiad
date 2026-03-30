"use client";

import { openDB, type IDBPDatabase } from 'idb';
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

export interface DailyStreakState {
  currentStreak: number;
  longestStreak: number;
  todayCount: number;
  lastActiveDate: string;
  goalMetToday: boolean;
  milestonesHit: number[];
}

const DB_NAME = 'math-olympiad-db';
const DB_VERSION = 1;

const ALL_TOPICS: Topic[] = [
  "number-theory",
  "fractions",
  "geometry",
  "patterns",
  "counting",
  "strategies",
];

const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  attempted: 0,
  correct: 0,
  currentLevel: 1,
  unlockedLevel2: false,
  unlockedLevel3: false,
  lastPlayed: "",
};

const DEFAULT_DAILY_STREAK: DailyStreakState = {
  currentStreak: 0,
  longestStreak: 0,
  todayCount: 0,
  lastActiveDate: "",
  goalMetToday: false,
  milestonesHit: [],
};

function buildDefaultProgressState(): ProgressState {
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

class DatabaseService {
  private db: IDBPDatabase | null = null;

  async init(): Promise<void> {
    if (this.db) return;

    this.db = await openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Progress store
        if (!db.objectStoreNames.contains('progress')) {
          db.createObjectStore('progress');
        }

        // Daily streak store
        if (!db.objectStoreNames.contains('dailyStreak')) {
          db.createObjectStore('dailyStreak');
        }
      },
    });
  }

  async getProgress(): Promise<ProgressState> {
    await this.init();
    try {
      const saved = await this.db!.get('progress', 'main');
      return saved || buildDefaultProgressState();
    } catch (error) {
      console.error('Error loading progress:', error);
      return buildDefaultProgressState();
    }
  }

  async saveProgress(progress: ProgressState): Promise<void> {
    await this.init();
    try {
      await this.db!.put('progress', progress, 'main');
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }

  async getDailyStreak(): Promise<DailyStreakState> {
    await this.init();
    try {
      const saved = await this.db!.get('dailyStreak', 'main');
      return saved || { ...DEFAULT_DAILY_STREAK };
    } catch (error) {
      console.error('Error loading daily streak:', error);
      return { ...DEFAULT_DAILY_STREAK };
    }
  }

  async saveDailyStreak(streak: DailyStreakState): Promise<void> {
    await this.init();
    try {
      await this.db!.put('dailyStreak', streak, 'main');
    } catch (error) {
      console.error('Error saving daily streak:', error);
    }
  }

  async clearAllData(): Promise<void> {
    await this.init();
    try {
      await this.db!.clear('progress');
      await this.db!.clear('dailyStreak');
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  }

  async exportData(): Promise<{ progress: ProgressState; dailyStreak: DailyStreakState }> {
    const [progress, dailyStreak] = await Promise.all([
      this.getProgress(),
      this.getDailyStreak()
    ]);

    return { progress, dailyStreak };
  }

  async importData(data: { progress: ProgressState; dailyStreak: DailyStreakState }): Promise<void> {
    await Promise.all([
      this.saveProgress(data.progress),
      this.saveDailyStreak(data.dailyStreak)
    ]);
  }
}

export const dbService = new DatabaseService();