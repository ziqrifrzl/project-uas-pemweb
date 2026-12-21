"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { AppIcon } from "@/components/AppIcon";
import { GlassPanel } from "@/components/GlassPanel";
import type { ChatMessage } from "@/lib/types";
import { useLocalStorageString } from "@/lib/use-local-storage-string";

const STORAGE_KEY = "sirkula-chat-history-v1";
const MAX_INPUT_LENGTH = 500;
const MAX_HISTORY = 10;
const MAX_STORED_MESSAGES = 40;

const GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Halo! Aku asisten Sirkula. Tanyakan jenis sampah yang ingin kamu pilah, nanti aku bantu jelaskan kategori dan langkah penanganannya.",
};

const INITIAL_STORAGE_VALUE = JSON.stringify([GREETING]);

const QUICK_QUESTIONS = [
  "Kulit telur masuk sampah apa?",
  "Cara buang baterai bekas?",
  "Botol plastik perlu dicuci?",
];

function parseMessages(raw: string): ChatMessage[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [GREETING];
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
    return valid.length > 0 ? valid : [GREETING];
  } catch {
    return [GREETING];
  }
}

export function ChatClient() {
  const [messagesRaw, setMessagesRaw] = useLocalStorageString(
    STORAGE_KEY,
    INITIAL_STORAGE_VALUE
  );
  const messages = useMemo(() => parseMessages(messagesRaw), [messagesRaw]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) {
      return;
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, isLoading, error]);

  const persistMessages = (nextMessages: ChatMessage[]) => {
    setMessagesRaw(
      JSON.stringify(nextMessages.slice(-MAX_STORED_MESSAGES))
    );
  };

  const requestReply = async (baseMessages: ChatMessage[]) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: baseMessages.slice(-MAX_HISTORY) }),
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.reply) {
        throw new Error(data?.error ?? "Respons tidak valid");
      }

      persistMessages([
        ...baseMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setError("Maaf, coba lagi sebentar");
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (rawText: string) => {
    const text = rawText.trim().slice(0, MAX_INPUT_LENGTH);
    if (!text || isLoading) {
      return;
    }

    const userMessage: ChatMessage = { role: "user", content: text };
    const nextMessages = [...messages, userMessage];

    persistMessages(nextMessages);
    setInput("");
    void requestReply(nextMessages);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const retryLastMessage = () => {
    if (isLoading) {
      return;
    }
    const history = messages.slice(-MAX_HISTORY);
    if (!history.some((message) => message.role === "user")) {
      return;
    }
    void requestReply(messages);
  };

  const clearHistory = () => {
    if (isLoading) {
      return;
    }
    persistMessages([GREETING]);
    setError(null);
    setInput("");
  };

  return (
    <div className="page-container pb-10 pt-6 sm:pb-14 sm:pt-8 md:pt-10">
      <GlassPanel className="p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Image
              src="/mascot/rubah-sapa.svg"
              alt="Asisten Sirkula"
              width={56}
              height={56}
              className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
                Tanya Sirkula
              </p>
              <h1 className="mt-1 font-sans text-2xl leading-tight text-forest sm:text-3xl">
                Bingung memilah? Tanyakan di sini.
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-forest/75">
                Jawaban singkat tentang jenis sampah dan cara mengelolanya.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={clearHistory}
            disabled={isLoading || messages.length <= 1}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-forest/10 bg-cream/70 px-4 text-xs font-semibold text-forest/80 transition-colors duration-300 hover:bg-cream disabled:cursor-not-allowed disabled:opacity-45"
          >
            <AppIcon name="trash" className="h-3.5 w-3.5" />
            Hapus riwayat
          </button>
        </div>

        <div
          ref={messagesContainerRef}
          className="mt-5 flex h-[min(42vh,380px)] min-h-[260px] flex-col gap-3 overflow-y-auto rounded-3xl border border-forest/10 bg-cream/60 p-3 sm:p-5 sm:h-[min(52vh,460px)] sm:min-h-[340px]"
          aria-label="Riwayat percakapan"
        >
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            return (
              <div
                key={`${message.role}-${index}`}
                className={`flex items-end gap-2 ${
                  isUser ? "justify-end" : "justify-start"
                }`}
              >
                {!isUser ? (
                  <Image
                    src="/mascot/rubah-sapa.svg"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 shrink-0"
                  />
                ) : null}
                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%] ${
                    isUser
                      ? "rounded-br-md bg-forest text-cream"
                      : "rounded-bl-md border border-forest/10 bg-cream/60 text-forest"
                  }`}
                >
                  <span className="sr-only">
                    {isUser ? "Kamu: " : "Sirkula: "}
                  </span>
                  {message.content}
                </div>
              </div>
            );
          })}

          {isLoading ? (
            <div
              className="flex items-end gap-2"
              role="status"
              aria-label="Sirkula sedang mengetik"
            >
              <Image
                src="/mascot/rubah-berpikir.svg"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0"
              />
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-forest/10 bg-cream/60 px-4 py-3">
                <span className="typing-dot h-2 w-2 rounded-full bg-leaf" />
                <span
                  className="typing-dot h-2 w-2 rounded-full bg-leaf"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="typing-dot h-2 w-2 rounded-full bg-leaf"
                  style={{ animationDelay: "300ms" }}
                />
                <span className="sr-only">Sedang menyiapkan jawaban...</span>
              </div>
            </div>
          ) : null}

          {error ? (
            <div className="flex items-end gap-2">
              <Image
                src="/mascot/rubah-bingung.svg"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0"
              />
              <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-fox/25 bg-fox/10 px-4 py-3 text-sm text-[#8a4412] sm:max-w-[75%]">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={retryLastMessage}
                  disabled={isLoading}
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-fox-deep px-4 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#964514] disabled:opacity-60"
                >
                  <AppIcon name="refresh" className="h-3.5 w-3.5" />
                  Coba lagi
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap gap-2" aria-label="Pertanyaan cepat">
          {QUICK_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => sendMessage(question)}
              disabled={isLoading}
              className="inline-flex min-h-11 items-center rounded-full border border-forest/10 bg-cream/70 px-4 text-xs font-medium text-forest transition-colors duration-300 hover:bg-cream disabled:cursor-not-allowed disabled:opacity-60"
            >
              {question}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-3 flex items-end gap-2">
          <div className="min-w-0 flex-1">
            <label htmlFor="chat-input" className="sr-only">
              Tulis pertanyaan tentang sampah
            </label>
            <input
              id="chat-input"
              type="text"
              value={input}
              onChange={(event) =>
                setInput(event.target.value.slice(0, MAX_INPUT_LENGTH))
              }
              maxLength={MAX_INPUT_LENGTH}
              autoComplete="off"
              placeholder="Tulis pertanyaanmu, maksimal 500 karakter"
              disabled={isLoading}
              className="min-h-12 w-full rounded-full border border-forest/10 bg-cream/70 px-5 text-sm text-forest placeholder:text-forest/60 focus:bg-white disabled:opacity-70"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || input.trim().length === 0}
            aria-label="Kirim pesan"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-fox-deep text-white transition-colors duration-300 hover:bg-[#964514] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <AppIcon name="send" className="h-5 w-5" />
          </button>
        </form>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-forest/75">
          <p>Jawaban AI bisa kurang akurat, cek ulang bila ragu.</p>
          <p>
            {input.length}/{MAX_INPUT_LENGTH}
          </p>
        </div>
      </GlassPanel>
    </div>
  );
}
