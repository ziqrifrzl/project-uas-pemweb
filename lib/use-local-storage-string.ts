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

export function useLocalStorageString(
  key: string,
  fallback: string
): readonly [string, (next: string) => void] {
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
    (next: string) => {
      try {
        window.localStorage.setItem(key, next);
      } catch {
        // localStorage tidak tersedia; panggilan tetap memberi tahu komponen.
      }
      emit(key);
    },
    [key]
  );

  return [value, setValue] as const;
}
