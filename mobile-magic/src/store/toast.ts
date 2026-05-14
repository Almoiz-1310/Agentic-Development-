"use client";

import { create } from "zustand";

type ToastKind = "success" | "error";

export type ToastItem = { id: number; message: string; kind: ToastKind };

type ToastState = {
  items: ToastItem[];
  push: (message: string, kind?: ToastKind) => void;
  dismiss: (id: number) => void;
};

export const useToastStore = create<ToastState>((set) => ({
  items: [],
  push: (message, kind = "success") =>
    set((s) => ({
      items: [...s.items, { id: Date.now() + Math.random(), message, kind }],
    })),
  dismiss: (id) => set((s) => ({ items: s.items.filter((t) => t.id !== id) })),
}));
