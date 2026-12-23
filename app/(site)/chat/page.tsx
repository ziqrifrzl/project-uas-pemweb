import type { Metadata } from "next";
import { ChatClient } from "@/components/chat/ChatClient";

export const metadata: Metadata = {
  title: "Tanya Sirkula",
  description:
    "Tanyakan jenis sampah dan cara mengelolanya kepada asisten Sirkula. Jawaban singkat dan praktis dalam Bahasa Indonesia.",
};

export default function ChatPage() {
  return <ChatClient />;
}
