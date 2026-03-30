"use client";

import { useState, useEffect, useCallback } from "react";
import { dbService, type DailyStreakState } from "@/lib/database";

const DAILY_GOAL = 10;
const MILESTONES = [3, 7, 14, 30];

const DEFAULT_STATE: DailyStreakState = {
  currentStreak: 0,
  longestStreak: 0,
  todayCount: 0,
  lastActiveDate: "",
  goalMetToday: false,
  milestonesHit: [],
};

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getYesterday() {
  return new Date(Date.now() - 86400000).toISOString().split("T")[0];
}

async function loadState(): Promise<DailyStreakState> {
  try {
    const saved = await dbService.getDailyStreak();
    const today = getToday();
    const yesterday = getYesterday();

    // New day — reset today's count
    if (saved.lastActiveDate !== today) {
      const newStreak =
        saved.lastActiveDate === yesterday ? saved.currentStreak : 0;
      return {
        ...saved,
        currentStreak: newStreak,
        todayCount: 0,
        goalMetToday: false,
        lastActiveDate: today,
      };
    }
    return saved;
  } catch (error) {
    console.error('Failed to load daily streak:', error);
    return { ...DEFAULT_STATE };
  }
}

export function useDailyStreak() {
  const [state, setState] = useState<DailyStreakState>(DEFAULT_STATE);
  const [celebrating, setCelebrating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeState = async () => {
      try {
        const loadedState = await loadState();
        setState(loadedState);
      } catch (error) {
        console.error('Failed to initialize daily streak:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeState();
  }, []);

  const recordQuestion = useCallback(async () => {
    setState((prev) => {
      const today = getToday();
      const newCount = prev.todayCount + 1;
      const justMetGoal = !prev.goalMetToday && newCount >= DAILY_GOAL;

      let newStreak = prev.currentStreak;
      let newLongest = prev.longestStreak;
      let newMilestones = prev.milestonesHit;

      if (justMetGoal) {
        newStreak = prev.currentStreak + 1;
        newLongest = Math.max(newLongest, newStreak);

        // Check for milestone
        const hitMilestone = MILESTONES.find(
          (m) => newStreak >= m && !prev.milestonesHit.includes(m)
        );
        if (hitMilestone) {
          newMilestones = [...prev.milestonesHit, hitMilestone];
          setCelebrating(true);
          setTimeout(() => setCelebrating(false), 2500);
        }
      }

      const next: DailyStreakState = {
        ...prev,
        todayCount: newCount,
        lastActiveDate: today,
        goalMetToday: prev.goalMetToday || justMetGoal,
        currentStreak: newStreak,
        longestStreak: newLongest,
        milestonesHit: newMilestones,
      };

      // Save to database
      dbService.saveDailyStreak(next).catch(error => {
        console.error('Failed to save daily streak:', error);
      });

      return next;
    });
  }, []);

  const resetStreak = useCallback(async () => {
    const resetState = { ...DEFAULT_STATE };
    setState(resetState);
    try {
      await dbService.saveDailyStreak(resetState);
    } catch (error) {
      console.error('Failed to reset streak:', error);
    }
  }, []);

  return {
    currentStreak: state.currentStreak,
    longestStreak: state.longestStreak,
    todayCount: state.todayCount,
    goalMetToday: state.goalMetToday,
    dailyGoal: DAILY_GOAL,
    celebrating,
    recordQuestion,
    resetStreak,
    isLoading,
  };
}
