import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircleMore, X, Send, Sparkles } from "lucide-react";

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/agent/messages" }),
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const busy = status === "streaming" || status === "submitted";

  const handleSend = () => {
    if (!input.trim() || busy) return;
    sendMessage({ text: input.trim() });
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-5 md:right-8 z-[60] w-[92vw] max-w-sm h-[70vh] max-h-[560px] flex flex-col bg-[var(--ink)]/97 backdrop-blur-xl border border-[var(--brass)]/30 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Sparkles size={16} className="text-[var(--brass)]" />
                <div>
                  <p className="font-serif-display text-white text-sm leading-none">Kylie · Studio Assistant</p>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-white/40 mt-1">
                    Discovery call bookings
                  </p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              {messages.length === 0 && (
                <div className="text-white/50 text-sm leading-relaxed">
                  Hi, I'm Kylie, the studio assistant. I'm here to help schedule your complimentary
                  30-minute discovery call with Damien. Tell me your name, email, and a date/time that
                  suits you, and I'll confirm it on the spot.
                </div>
              )}
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`text-sm leading-relaxed px-4 py-2.5 max-w-[85%] ${
                    m.role === "user"
                      ? "bg-[var(--brass)] text-white ml-auto"
                      : "bg-white/8 text-white/90"
                  }`}
                >
                  {m.parts.map((part, i) =>
                    part.type === "text" ? <span key={i}>{part.text}</span> : null
                  )}
                </div>
              ))}
              {busy && (
                <div className="bg-white/8 text-white/60 text-sm px-4 py-2.5 max-w-[60%] italic">
                  typing...
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/10 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1 bg-white/5 text-white placeholder:text-white/35 text-sm px-4 py-3 outline-none border border-white/10 focus:border-[var(--brass)]/50 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={busy}
                className="bg-[var(--brass)] hover:bg-[var(--brass-dark)] disabled:opacity-50 text-white p-3 transition-colors"
                aria-label="Send"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 md:right-8 z-[60] flex items-center gap-2.5 bg-[var(--brass)] hover:bg-[var(--brass-dark)] text-white px-5 py-4 shadow-xl transition-colors"
      >
        {open ? <X size={18} /> : <MessageCircleMore size={18} />}
        <span className="text-[12px] uppercase tracking-[0.15em] font-medium hidden sm:inline">
          Ask Kylie, Studio Assistant
        </span>
      </motion.button>
    </>
  );
}
