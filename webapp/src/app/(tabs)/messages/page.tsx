"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type ChatMessage = {
  id: string;
  author: "user" | "support";
  body: string;
  createdAt: string;
};

export default function MessagesScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const source = new EventSource("/api/support/stream");

    source.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "init") {
        setMessages(data.messages);
      } else {
        setMessages((prev) => {
          if (prev.some((message) => message.id === data.id)) {
            return prev;
          }
          return [...prev, data];
        });
        if (data.author === "support") {
          showNotification(data.body);
        }
      }
    };

    source.onerror = () => {
      source.close();
    };

    return () => {
      source.close();
    };
  }, []);

  useEffect(() => {
    if (!threadRef.current) return;
    threadRef.current.scrollTo({ top: threadRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => undefined);
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    const body = input.trim();
    setInput("");
    await fetch("/api/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ display: "grid", gap: 20 }}>
      <header style={{ display: "grid", gap: 8 }}>
        <h1 className="section-title">Connect with Support</h1>
        <p className="section-subtitle">
          Real-time chat with bilingual support. Ask about KYC, valuation advice, or curated matches.
        </p>
      </header>

      <div className="message-container">
        <div ref={threadRef} className="message-thread">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`message message--${message.author}`}
            >
              <span>{message.body}</span>
              <small className="message__meta">
                {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </small>
            </motion.div>
          ))}
        </div>

        <div className="message-input-row">
          <textarea
            className="input"
            rows={2}
            placeholder="Type your message…"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            style={{ resize: "none" }}
          />
          <motion.button
            type="button"
            className="primary-button"
            onClick={handleSend}
            whileTap={{ scale: 0.97 }}
            style={{ padding: "14px 18px", minWidth: 120 }}
          >
            Send
          </motion.button>
        </div>
      </div>
    </div>
  );
}

async function showNotification(body: string) {
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  try {
    await navigator.serviceWorker?.register("/sw.js");
  } catch {
    // silent
  }
  new Notification("Nepal Abodes Support", {
    body,
    icon: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=128&q=60",
  });
}
