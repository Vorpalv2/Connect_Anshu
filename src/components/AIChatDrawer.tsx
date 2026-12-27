'use client';

import { useEffect, useRef, useState } from "react";
import { useChatContext } from "./context/AIChatContext";
import { useChat } from '@ai-sdk/react';
import { usePathname } from "next/navigation";

// ─── Design tokens (mirrored from BlogArticle) ────────────────────────────────
const PALETTE = ['#F5E900', '#FF3B30', '#2E4BFF', '#FFB4B0', '#8FD3FF'];

export default function AIChatDrawer() {
  const { isOpen, closeChat } = useChatContext();
  const { messages, sendMessage, setMessages, status, error } = useChat();
  const [input, setInput] = useState("");
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isStreaming = status === 'streaming' || status === 'submitted';

  // Reset conversation when navigating to a different post/page
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setMessages([]);
    }
  }, [pathname, setMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, status]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeChat();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeChat]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    sendMessage({ text: input }, { body: { pathname } });
    setInput("");
  };

  const slug = pathname?.startsWith('/blogs/') ? pathname.replace('/blogs/', '') : null;

  return (
    <>
      {/* ─── Backdrop ──────────────────────────────────────────────────────── */}
      <div
        onClick={closeChat}
        aria-hidden="true"
        aria-label="Close Chat Backdrop"
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(20, 18, 26, 0.55)",
          backdropFilter: "blur(4px)",
          zIndex: 998,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.25s ease-in-out",
        }}
      />

      {/* ─── Drawer Panel ─────────────────────────────────────────────────── */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="AI Assistant Panel"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          maxWidth: "440px",
          backgroundColor: "#FFFDF5",
          borderLeft: "3px solid #14121A",
          boxShadow: isOpen ? "-8px 0 0 #14121A" : "none",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          fontFamily: "var(--font-inter), sans-serif",
        }}
      >
        {/* ─── Header ────────────────────────────────────────────────────── */}
        <header
          style={{
            padding: "18px 22px",
            borderBottom: "2px solid #14121A",
            backgroundColor: "#14121A",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Status dot */}
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#F5E900",
                flexShrink: 0,
                boxShadow: isStreaming ? "0 0 12px #F5E900, 0 0 4px #F5E900" : "0 0 6px #F5E900",
                animation: isStreaming ? "pulse 1.5s infinite" : "none",
              }}
            />
            <div>
              <h2
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#FFFDF5",
                  margin: 0,
                  fontFamily: "var(--font-archivo-black), sans-serif",
                  letterSpacing: "-0.01em",
                }}
              >
                AI Assistant
              </h2>
              {slug ? (
                <p
                  style={{
                    fontSize: 10,
                    color: "#F5E900",
                    margin: "3px 0 0",
                    fontFamily: "var(--font-ibm-plex-mono), monospace",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Reading&nbsp;/&nbsp;{slug}
                </p>
              ) : (
                <p
                  style={{
                    fontSize: 10,
                    color: "rgba(255,253,245,0.45)",
                    margin: "3px 0 0",
                    fontFamily: "var(--font-ibm-plex-mono), monospace",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Blog Context Ready
                </p>
              )}
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={closeChat}
            style={{
              background: "transparent",
              border: "2px solid rgba(255,253,245,0.25)",
              color: "rgba(255,253,245,0.6)",
              borderRadius: 8,
              width: 34,
              height: 34,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              transition: "all 0.15s ease",
              fontFamily: "var(--font-ibm-plex-mono), monospace",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#F5E900";
              e.currentTarget.style.color = "#F5E900";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,253,245,0.25)";
              e.currentTarget.style.color = "rgba(255,253,245,0.6)";
            }}
            aria-label="Close AI Assistant"
          >
            ✕
          </button>
        </header>

        {/* ─── Messages List ──────────────────────────────────────────────── */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            backgroundColor: "#FFFDF5",
          }}
        >
          {/* Empty state */}
          {messages.length === 0 && (
            <div
              style={{
                textAlign: "center",
                margin: "auto",
                padding: "0 16px",
              }}
            >
              {/* Icon badge */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  backgroundColor: "#F5E900",
                  border: "2px solid #14121A",
                  boxShadow: "4px 4px 0 #14121A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 14px",
                  fontSize: 22,
                  color: "#14121A",
                  transform: "rotate(-2deg)",
                }}
              >
                ✦
              </div>
              <p
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#14121A",
                  margin: "0 0 6px",
                  fontFamily: "var(--font-archivo-black), sans-serif",
                }}
              >
                Ask anything about this post
              </p>
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(20,18,26,0.55)",
                  margin: 0,
                  lineHeight: 1.6,
                  fontFamily: "var(--font-inter), sans-serif",
                }}
              >
                Get summaries, key takeaways, or ask specific questions regarding the content.
              </p>

              {/* Hint pills */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  justifyContent: "center",
                  marginTop: 18,
                }}
              >
                {[
                  { label: "Summarise", rot: "-rotate-1", color: PALETTE[0] },
                  { label: "Key takeaways", rot: "rotate-1", color: PALETTE[2] },
                  { label: "Explain a term", rot: "-rotate-2", color: PALETTE[4] },
                ].map(({ label, color }) => (
                  <button
                    key={label}
                    onClick={() => { setInput(label); inputRef.current?.focus(); }}
                    style={{
                      padding: "5px 12px",
                      border: "2px solid #14121A",
                      borderRadius: 9999,
                      backgroundColor: color,
                      fontSize: 11,
                      fontWeight: 700,
                      fontFamily: "var(--font-ibm-plex-mono), monospace",
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                      color: "#14121A",
                      cursor: "pointer",
                      transition: "transform 0.1s ease, box-shadow 0.1s ease",
                      boxShadow: "2px 2px 0 #14121A",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "3px 4px 0 #14121A";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "2px 2px 0 #14121A";
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((message, idx) => {
            const isUser = message.role === "user";
            const accentColor = PALETTE[idx % PALETTE.length];

            return (
              <div
                key={message.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isUser ? "flex-end" : "flex-start",
                }}
              >
                {/* Role label */}
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    fontFamily: "var(--font-ibm-plex-mono), monospace",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: isUser ? "#FF3B30" : "rgba(20,18,26,0.45)",
                    marginBottom: 4,
                    paddingLeft: 4,
                    paddingRight: 4,
                  }}
                >
                  {isUser ? "You" : "AI"}
                </span>

                {/* Bubble */}
                <div
                  style={{
                    maxWidth: "88%",
                    padding: "11px 15px",
                    borderRadius: isUser ? "14px 14px 3px 14px" : "14px 14px 14px 3px",
                    backgroundColor: isUser ? "#14121A" : "#FFF6DE",
                    border: isUser ? `2px solid #14121A` : `2px solid #14121A`,
                    boxShadow: isUser ? `3px 3px 0 ${accentColor}` : "3px 3px 0 #14121A",
                    color: isUser ? "#FFFDF5" : "#14121A",
                    fontSize: 14,
                    lineHeight: 1.65,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                >
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return <span key={`${message.id}-${i}`}>{part.text}</span>;
                      default:
                        return null;
                    }
                  })}
                </div>
              </div>
            );
          })}

          {/* Streaming indicator */}
          {isStreaming && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                paddingLeft: 4,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  fontFamily: "var(--font-ibm-plex-mono), monospace",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(20,18,26,0.45)",
                  marginBottom: 4,
                }}
              >
                AI
              </span>
              <div
                style={{
                  padding: "11px 15px",
                  borderRadius: "14px 14px 14px 3px",
                  backgroundColor: "#FFF6DE",
                  border: "2px solid #14121A",
                  boxShadow: "3px 3px 0 #14121A",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: "#F5E900",
                      border: "1.5px solid #14121A",
                      animation: `pulse 1s ${i * 0.2}s infinite alternate`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              style={{
                padding: "10px 14px",
                borderRadius: 10,
                backgroundColor: "#FFB4B0",
                border: "2px solid #14121A",
                boxShadow: "3px 3px 0 #14121A",
                color: "#14121A",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "var(--font-ibm-plex-mono), monospace",
              }}
            >
              {error.message || "Something went wrong. Please try again in a moment."}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ─── Input Form ────────────────────────────────────────────────────── */}
        <form
          onSubmit={handleSubmit}
          style={{
            padding: "14px 18px",
            borderTop: "2px solid #14121A",
            backgroundColor: "#FFFDF5",
            display: "flex",
            gap: 10,
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this article..."
            disabled={isStreaming}
            style={{
              flex: 1,
              backgroundColor: "#FFF6DE",
              border: "2px solid #14121A",
              borderRadius: 10,
              padding: "11px 14px",
              color: "#14121A",
              fontSize: 14,
              outline: "none",
              transition: "box-shadow 0.15s ease",
              fontFamily: "var(--font-inter), sans-serif",
            }}
            onFocus={(e) => {
              e.target.style.boxShadow = "3px 3px 0 #14121A";
            }}
            onBlur={(e) => {
              e.target.style.boxShadow = "none";
            }}
          />

          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            style={{
              backgroundColor: !input.trim() || isStreaming ? "rgba(20,18,26,0.12)" : "#F5E900",
              color: "#14121A",
              fontWeight: 700,
              border: "2px solid #14121A",
              borderRadius: 10,
              padding: "11px 18px",
              fontSize: 13,
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              cursor: !input.trim() || isStreaming ? "not-allowed" : "pointer",
              opacity: !input.trim() || isStreaming ? 0.5 : 1,
              transition: "transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease",
              boxShadow: !input.trim() || isStreaming ? "none" : "3px 3px 0 #14121A",
            }}
            onMouseEnter={(e) => {
              if (input.trim() && !isStreaming) {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "4px 4px 0 #14121A";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = input.trim() && !isStreaming ? "3px 3px 0 #14121A" : "none";
            }}
          >
            Send
          </button>
        </form>
      </aside>
    </>
  );
}
