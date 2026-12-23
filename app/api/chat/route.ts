import { SYSTEM_PROMPT } from "@/lib/chat/chat-prompt";
import { getLocalReply } from "@/lib/chat/local-chat";
import type { ChatMessage } from "@/lib/data/types";

const MAX_HISTORY = 10;
const MAX_MESSAGE_LENGTH = 500;

type IncomingBody = {
  messages?: unknown;
};

function jsonResponse(payload: unknown, status = 200): Response {
  return Response.json(payload, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function normalizeMessages(rawMessages: unknown[]): ChatMessage[] {
  return rawMessages
    .filter((item): item is { role: string; content: string } => {
      if (typeof item !== "object" || item === null) {
        return false;
      }
      const candidate = item as { role?: unknown; content?: unknown };
      return (
        (candidate.role === "user" || candidate.role === "assistant") &&
        typeof candidate.content === "string"
      );
    })
    .map((item) => ({
      role: item.role as ChatMessage["role"],
      content: item.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
    .filter((item) => item.content.length > 0)
    .slice(-MAX_HISTORY);
}

function getLlmEndpoint(model: string): string {
  const apiBase = process.env.LLM_API_BASE?.trim();
  if (apiBase) {
    return `${apiBase.replace(/\/+$/, "")}/chat/completions`;
  }

  if (/^gemini/i.test(model)) {
    return "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
  }
  return "https://api.openai.com/v1/chat/completions";
}

async function requestLlmReply(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.LLM_API_KEY?.trim();
  const model = process.env.LLM_MODEL?.trim();

  if (!apiKey || !model) {
    return null;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(getLlmEndpoint(model), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((message) => ({
            role: message.role,
            content: message.content,
          })),
        ],
        temperature: 0.4,
        max_tokens: 240,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    return reply || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: Request): Promise<Response> {
  let body: IncomingBody;

  try {
    body = (await request.json()) as IncomingBody;
  } catch {
    return jsonResponse({ error: "Format permintaan tidak valid." }, 400);
  }

  if (!Array.isArray(body.messages)) {
    return jsonResponse({ error: "Field messages harus berupa array." }, 400);
  }

  const history = normalizeMessages(body.messages);
  const hasUserMessage = history.some((message) => message.role === "user");

  if (!hasUserMessage) {
    return jsonResponse({ error: "Pesan pengguna wajib diisi." }, 400);
  }

  try {
    const llmReply = await requestLlmReply(history);
    const reply = llmReply ?? getLocalReply(history);
    return jsonResponse({ reply });
  } catch {
    return jsonResponse({ error: "Maaf, coba lagi sebentar" }, 500);
  }
}
