"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { IoChatbubbles } from "react-icons/io5";
import ReactMarkdown from "react-markdown";

export default function ChatPop() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: number; text: string; sender: "user" | "bot" }>>([
    { id: 1, text: "Hi! How can I help you today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: "user" as const };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMsg.text }),
    });

    const data = await res.json();
    const botMsg = { id: Date.now() + 1, text: data.reply, sender: "bot" as const };

    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] shadow-lg flex items-center justify-center text-white z-40 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <IoChatbubbles className="text-xl" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 h-96 rounded-2xl bg-gradient-to-br from-[#0b0416] to-[#1a0f2e] border border-[#a78bfa]/30 shadow-[0_0_60px_rgba(124,58,237,0.3)] flex flex-col z-40 backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#a78bfa]/20">
              <h3 className="text-white font-semibold">Let's chat</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-white transition"
              >
                <IoClose className="text-xl" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.sender === "user"
                        ? "bg-[#7c3aed] text-white"
                        : "bg-[#2f1c55] text-[#c4b5fd]"
                    }`}
                  >
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                </motion.div>
              ))}

              {loading && (
                <p className="text-gray-500 animate-pulse text-sm">AI is typing...</p>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#a78bfa]/20 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-[#1a0f2e] border border-[#a78bfa]/20 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-[#a78bfa]/50 transition"
              />
              <button
                onClick={sendMessage}
                className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white px-4 py-2 rounded-lg transition font-medium"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popup Animation Style */}
      <style jsx>{`
        .animate-popup {
          animation: popup 0.25s ease-out;
        }
        @keyframes popup {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </>
  );
}
