import { create } from "zustand";
import { ReactNode } from "react";

export interface VideoInfo {
  title: string;
  thumbnail: string;
  platform: string;
  duration: number;
  formats: { ext: string; quality: string; url?: string; hasVideo?: boolean; hasAudio?: boolean; formatId?: string; requiresMerge?: boolean }[];
}

export interface TaskProgress {
  taskId: string;
  status: "preparing" | "downloading" | "merging" | "done" | "error";
  percent: number;
  speed: string;
  eta: string;
}

interface DownloadState {
  step: "idle" | "loading-info" | "info" | "error";
  videoInfo: VideoInfo | null;
  error: ReactNode | string | null;
  isNSFW: boolean;
  taskProgress: TaskProgress | null;
  cancelTaskId: string | null;

  setStep: (step: DownloadState["step"]) => void;
  setVideoInfo: (info: VideoInfo | null) => void;
  setError: (error: ReactNode | string) => void;
  setIsNSFW: (isNSFW: boolean) => void;
  setTaskProgress: (progress: TaskProgress | null) => void;
  cancelDownload: (taskId: string) => void;
  clearCancelled: () => void;
  reset: () => void;
}

export const useDownloadStore = create<DownloadState>((set) => ({
  step: "idle",
  videoInfo: null,
  error: null,
  isNSFW: false,
  taskProgress: null,
  cancelTaskId: null,

  setStep: (step) => set(step === "loading-info" ? { step, isNSFW: false } : { step }),
  setVideoInfo: (videoInfo) => set({ videoInfo, step: "info", error: null }),
  setError: (error) => set({ error, step: "error" }),
  setIsNSFW: (isNSFW) => set({ isNSFW }),
  setTaskProgress: (taskProgress) => set({ taskProgress }),
  cancelDownload: (taskId) => set({ cancelTaskId: taskId, taskProgress: null }),
  clearCancelled: () => set({ cancelTaskId: null }),
  reset: () => set({ step: "idle", videoInfo: null, error: null, isNSFW: false, taskProgress: null, cancelTaskId: null }),
}));
