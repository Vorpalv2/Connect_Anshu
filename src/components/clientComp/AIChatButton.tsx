'use client';

import { HiSparkles } from "react-icons/hi2";
import { useChatContext } from "../context/AIChatContext";

interface AIChatButtonProps {
  size?: number;
  showLabel?: boolean;
}

export default function AIChatButton({ size = 18, showLabel = false }: AIChatButtonProps) {
  const { toggleChat } = useChatContext();

  return (
    <>
      <style>{`
        .chat-btn:hover {
          background-color: #F5E900 !important;
          color: #14121A !important;
          box-shadow: 3px 3px 0 #14121A !important;
        }
        .chat-btn:hover svg {
          color: #14121A !important;
          fill: #14121A !important;
        }
        .chat-btn:active {
          box-shadow: 1px 1px 0 #14121A !important;
          transform: translate(1px, 1px);
        }
      `}</style>
      <button
        type="button"
        onClick={toggleChat}
        className="chat-btn"
        aria-label="Open AI Assistant"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          width: showLabel ? "auto" : 40,
          height: 40,
          padding: showLabel ? "0 16px" : 0,
          backgroundColor: "#14121A",
          color: "#FFFDF5",
          border: "2px solid #14121A",
          borderRadius: 8,
          fontFamily: "var(--font-archivo-black), sans-serif",
          fontSize: 13,
          cursor: "pointer",
          boxShadow: "2px 2px 0 #14121A",
          transition: "background-color 0.15s, color 0.15s, box-shadow 0.15s, transform 0.15s",
        }}
      >
        <HiSparkles size={size} color="#F5E900" style={{ flexShrink: 0, transition: "color 0.15s, fill 0.15s" }} />
        {showLabel && <span>ASK AI</span>}
      </button>
    </>
  );
}
