"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLocalStorageString } from "@/hooks/use-local-storage-string";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const STORAGE_KEY = "sirkula-tutorial-progress-v1";

type ProgressMap = Record<string, number[]>;

type RemoteProgress = {
  userId: string;
  tutorialId: string;
  steps: number[];
};

function parseProgress(raw: string): ProgressMap {
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const result: ProgressMap = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        result[key] = value.filter((order): order is number =>
          Number.isInteger(order)
        );
      }
    });
    return result;
  } catch {
    return {};
  }
}

export function useTutorialProgress(tutorialId: string) {
  const { user, loading: authLoading } = useAuth();
  const [progressRaw, setProgressRaw] = useLocalStorageString(
    STORAGE_KEY,
    "{}"
  );
  const progress = useMemo(() => parseProgress(progressRaw), [progressRaw]);

  const [remote, setRemote] = useState<RemoteProgress | null>(null);
  const remoteReady =
    Boolean(user) &&
    remote?.userId === user?.id &&
    remote?.tutorialId === tutorialId;

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    let active = true;

    supabase
      .from("tutorial_progress")
      .select("completed_steps")
      .eq("user_id", user.id)
      .eq("tutorial_id", tutorialId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) {
          return;
        }
        setRemote({
          userId: user.id,
          tutorialId,
          steps: error
            ? []
            : ((data?.completed_steps as number[] | undefined) ?? []),
        });
      });

    return () => {
      active = false;
    };
  }, [user, authLoading, tutorialId]);

  const completedSteps = useMemo(() => {
    if (authLoading) {
      return [];
    }
    if (user) {
      return remoteReady && remote ? remote.steps : [];
    }
    return progress[tutorialId] ?? [];
  }, [authLoading, user, remoteReady, remote, progress, tutorialId]);

  const saveRemoteSteps = useCallback(
    async (nextSteps: number[]) => {
      if (!user) {
        return;
      }
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        return;
      }
      await supabase.from("tutorial_progress").upsert(
        {
          user_id: user.id,
          tutorial_id: tutorialId,
          completed_steps: nextSteps,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,tutorial_id" }
      );
    },
    [user, tutorialId]
  );

  const toggleStep = useCallback(
    (order: number) => {
      const nextSteps = completedSteps.includes(order)
        ? completedSteps.filter((item) => item !== order)
        : [...completedSteps, order];

      if (user) {
        setRemote({ userId: user.id, tutorialId, steps: nextSteps });
        void saveRemoteSteps(nextSteps);
      } else {
        setProgressRaw(
          JSON.stringify({ ...progress, [tutorialId]: nextSteps })
        );
      }
    },
    [
      completedSteps,
      user,
      progress,
      saveRemoteSteps,
      setProgressRaw,
      tutorialId,
    ]
  );

  const resetProgress = useCallback(() => {
    if (user) {
      setRemote({ userId: user.id, tutorialId, steps: [] });
      void saveRemoteSteps([]);
    } else {
      setProgressRaw(JSON.stringify({ ...progress, [tutorialId]: [] }));
    }
  }, [user, progress, saveRemoteSteps, setProgressRaw, tutorialId]);

  return {
    completedSteps,
    toggleStep,
    resetProgress,
    loading: authLoading || (Boolean(user) && !remoteReady),
  };
}
