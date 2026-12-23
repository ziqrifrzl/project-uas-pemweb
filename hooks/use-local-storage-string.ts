"use client";

import { useCallback, useSyncExternalStore } from "react";

type Listener = () => void;

const listeners = new Map<string, Set<Listener>>();

function subscribe(key: string, listener: Listener): () => void {
  let keyListeners = listeners.get(key);
  if (!keyListeners) {
    keyListeners = new Set();
    listeners.set(key, keyListeners);
  }
  keyListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key) {
      listener();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    keyListeners?.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function emit(key: string): void {
  listeners.get(key)?.forEach((listener) => listener());
}

function readValue(key: string, fallback: string): string {
  try {
    const value = window.localStorage.getItem(key);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export type LocalStorageStringUpdater =
  | string
  | ((previous: string) => string);

export function useLocalStorageString(
  key: string,
  fallback: string
): readonly [string, (next: LocalStorageStringUpdater) => void] {
  const subscribeKey = useCallback(
    (listener: Listener) => subscribe(key, listener),
    [key]
  );
  const getSnapshot = useCallback(() => readValue(key, fallback), [key, fallback]);
  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(
    subscribeKey,
    getSnapshot,
    getServerSnapshot
  );

  const setValue = useCallback(
    (next: LocalStorageStringUpdater) => {
      const resolved =
        typeof next === "function" ? next(readValue(key, fallback)) : next;
      try {
        window.localStorage.setItem(key, resolved);
      } catch {
        // localStorage tidak tersedia; panggilan tetap memberi tahu komponen.
      }
      emit(key);
    },
    [key, fallback]
  );

  return [value, setValue] as const;
}
