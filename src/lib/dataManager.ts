"use client";

import { dbService } from "@/lib/database";

export interface BackupData {
  progress: any;
  dailyStreak: any;
  exportedAt: string;
  version: string;
}

export class DataManager {
  static async exportData(): Promise<BackupData> {
    const data = await dbService.exportData();
    return {
      ...data,
      exportedAt: new Date().toISOString(),
      version: "1.0",
    };
  }

  static async importData(backupData: BackupData): Promise<void> {
    // Validate backup data
    if (!backupData.progress || !backupData.dailyStreak) {
      throw new Error("Invalid backup data format");
    }

    if (backupData.version !== "1.0") {
      throw new Error(`Unsupported backup version: ${backupData.version}`);
    }

    // Import the data
    await dbService.importData({
      progress: backupData.progress,
      dailyStreak: backupData.dailyStreak,
    });
  }

  static async clearAllData(): Promise<void> {
    await dbService.clearAllData();
  }

  static downloadBackup(data: BackupData): void {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `math-olympiad-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  static async uploadBackup(file: File): Promise<BackupData> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string) as BackupData;
          resolve(data);
        } catch (error) {
          reject(new Error("Invalid JSON file"));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsText(file);
    });
  }
}