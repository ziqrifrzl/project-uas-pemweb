"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLocalStorageString } from "@/hooks/use-local-storage-string";
import type { ChatMessage } from "@/lib/data/types";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const STORAGE_KEY = "sirkula-chat-history-v1";
const MAX_STORED_MESSAGES = 40;

export const CHAT_GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Halo! Aku asisten Sirkula. Tanyakan jenis sampah yang ingin kamu pilah, nanti aku bantu jelaskan kategori dan langkah penanganannya.",
};

const INITIAL_STORAGE_VALUE = JSON.stringify([CHAT_GREETING]);

type RemoteHistory = {
  userId: string;
  messages: ChatMessage[];
};

function parseMessages(raw: string): ChatMessage[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [CHAT_GREETING];
    }
    const valid = parsed
      .filter(
        (item): item is ChatMessage =>
          typeof item === "object" &&
          item !== null &&
          (item.role === "user" || item.role === "assistant") &&
          typeof item.content === "string" &&
          item.content.trim().length > 0
      )
      .slice(-MAX_STORED_MESSAGES);
    return valid.length > 0 ? valid : [CHAT_GREETING];
  } catch {
    return [CHAT_GREETING];
  }
}

export function useChatHistory() {
  const { user, loading: authLoading } = useAuth();
  const [messagesRaw, setMessagesRaw] = useLocalStorageString(
    STORAGE_KEY,
    INITIAL_STORAGE_VALUE
  );
  const localMessages = useMemo(
    () => parseMessages(messagesRaw),
    [messagesRaw]
  );

  const [remote, setRemote] = useState<RemoteHistory | null>(null);
  const remoteReady = Boolean(user) && remote?.userId === user?.id;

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
      .from("chat_messages")
      .select("role, content")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(MAX_STORED_MESSAGES)
      .then(({ data, error }) => {
        if (!active) {
          return;
        }
        const rows = (data ?? []) as ChatMessage[];
        setRemote({
          userId: user.id,
          messages: error ? [] : [...rows].reverse(),
        });
      });

    return () => {
      active = false;
    };
  }, [user, authLoading]);

  const messages = useMemo(() => {
    if (authLoading) {
      return [CHAT_GREETING];
    }
    if (user) {
      return [CHAT_GREETING, ...(remoteReady && remote ? remote.messages : [])];
    }
    return localMessages;
  }, [authLoading, user, remoteReady, remote, localMessages]);

  const appendMessage = useCallback(
    (message: ChatMessage) => {
      if (user) {
        setRemote((previous) => {
          const base =
            previous?.userId === user.id ? previous.messages : [];
          return {
            userId: user.id,
            messages: [...base, message].slice(-MAX_STORED_MESSAGES),
          };
        });
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          void supabase.from("chat_messages").insert({
            user_id: user.id,
            role: message.role,
            content: message.content,
          });
        }
        return;
      }

      setMessagesRaw((current) => {
        const next = [...parseMessages(current), message].slice(
          -MAX_STORED_MESSAGES
        );
        return JSON.stringify(next);
      });
    },
    [user, setMessagesRaw]
  );

  const clearHistory = useCallback(() => {
    if (user) {
      setRemote({ userId: user.id, messages: [] });
      const supabase = getSupabaseBrowserClient();
      if (supabase) {
        void supabase.from("chat_messages").delete().eq("user_id", user.id);
      }
      return;
    }

    setMessagesRaw(INITIAL_STORAGE_VALUE);
  }, [user, setMessagesRaw]);

  return {
    messages,
    appendMessage,
    clearHistory,
    loading: authLoading || (Boolean(user) && !remoteReady),
  };
}
