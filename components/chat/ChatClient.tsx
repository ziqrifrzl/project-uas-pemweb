"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { useChatHistory } from "@/hooks/use-chat-history";
import type { ChatMessage } from "@/lib/data/types";

const MAX_INPUT_LENGTH = 500;
const MAX_HISTORY = 10;

const QUICK_QUESTIONS = [
  "Kulit telur masuk sampah apa?",
  "Cara buang baterai bekas?",
  "Botol plastik perlu dicuci?",
];

export function ChatClient() {
  const {
    messages,
    appendMessage,
    clearHistory: clearStoredHistory,
    loading: historyLoading,
  } = useChatHistory();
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

      appendMessage({ role: "assistant", content: data.reply });
    } catch {
      setError("Maaf, coba lagi sebentar");
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (rawText: string) => {
    const text = rawText.trim().slice(0, MAX_INPUT_LENGTH);
    if (!text || isLoading || historyLoading) {
      return;
    }

    const userMessage: ChatMessage = { role: "user", content: text };
    const nextMessages = [...messages, userMessage];

    appendMessage(userMessage);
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
    if (isLoading || historyLoading) {
      return;
    }
    clearStoredHistory();
    setError(null);
    setInput("");
  };

  return (
    <div className="page-container pb-12 pt-6 sm:pb-16 sm:pt-8">
      <div className="card-panel overflow-hidden rounded-[2rem] sm:rounded-[2.25rem]">
        <div className="bg-forest px-5 py-6 text-cream sm:px-8 sm:py-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Image
                src="/mascot/rubah-sapa.svg"
                alt="Asisten Sirkula"
                width={64}
                height={64}
                className="h-12 w-12 shrink-0 sm:h-16 sm:w-16"
              />
              <div>
                <h1 className="text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                  Bingung memilah? Tanyakan di sini.
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/75">
                  Jawaban singkat tentang jenis sampah dan cara mengelolanya.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearHistory}
              disabled={isLoading || messages.length <= 1}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-cream/20 bg-cream/10 px-4 text-xs font-semibold text-cream transition-colors duration-200 hover:bg-cream/20 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <AppIcon name="trash" className="h-3.5 w-3.5" />
              Hapus riwayat
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          <div
            ref={messagesContainerRef}
            className="flex h-[min(42vh,380px)] min-h-[280px] flex-col gap-3 overflow-y-auto rounded-[1.5rem] border border-forest/10 bg-cream/60 p-3 sm:h-[min(52vh,480px)] sm:min-h-[360px] sm:p-5"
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
                        : "rounded-bl-md border border-forest/10 bg-paper text-forest shadow-[0_10px_24px_-22px_rgba(23,58,42,0.55)]"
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
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-forest/10 bg-paper px-4 py-3">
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
                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-fox-deep px-4 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#964514] disabled:opacity-60"
                  >
                    <AppIcon name="refresh" className="h-3.5 w-3.5" />
                    Coba lagi
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div
            className="mt-3 flex flex-wrap gap-2"
            aria-label="Pertanyaan cepat"
          >
            {QUICK_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => sendMessage(question)}
                disabled={isLoading}
                className="inline-flex min-h-11 items-center rounded-full border border-forest/15 bg-white/60 px-4 text-xs font-medium text-forest transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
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
                className="min-h-12 w-full rounded-full border border-forest/15 bg-white/75 px-5 text-sm text-forest placeholder:text-forest/60 focus:bg-white disabled:opacity-70"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              aria-label="Kirim pesan"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-fox-deep text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#964514] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45"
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
        </div>
      </div>
    </div>
  );
}
