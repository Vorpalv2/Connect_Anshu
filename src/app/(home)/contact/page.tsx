"use client";

import React, { useActionState, useState } from "react";
import { Send } from "lucide-react";
import ActionContactForm from "@/app/actions/action.contactform";
// import { FaInstagram } from "react-icons/fa6";
// import { SiX } from "react-icons/si";
// import { FaLinkedin } from "react-icons/fa6";
import Socials from "@/components/clientComp/Socials";
import { type CreateEmailResponse } from "resend";

type StateType =
  | {
      success: boolean;
      data: CreateEmailResponse;
      error?: undefined;
    }
  | {
      success: boolean;
      error: unknown;
      data?: undefined;
    }
  | null;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    quickReply: false,
  });
  // const [errorMessage, setErrorMessage] = useState<string | null>(null);
  // const [sent, setSent]   = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState(
    async (prevState: StateType, formData: FormData) => {
      return await ActionContactForm(formData);
    },
    null,
  );

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   set
  //   const formData = new FormData(event.currentTarget);
  //   // console.log(e.target)
  //   if (form.name && form.email && form.message) setSent(true);
  // };

  const field = (key: "name" | "email" | "message") => ({
    onFocus: () => setFocus(key),
    onBlur: () => setFocus(null),
  });

  const inputBase: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "2px solid #14121A",
    padding: "10px 0",
    fontSize: "clamp(18px,2.5vw,26px)",
    fontFamily: "'Archivo Black',sans-serif",
    color: "#14121A",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        ::placeholder { color: rgba(20,18,26,0.35); font-family:'Archivo Black',sans-serif; }
        textarea { resize: none; }
        .send-btn:hover { background-color: #FF3B30 !important; }
      `}</style>

      <div
        style={{
          minHeight: "70vh",
          padding: 0,
          margin: 0,
          backgroundColor: "#FFFDF5",
          color: "#14121A",
          fontFamily: "'Inter',sans-serif",
          display: "flex",
          flexDirection: "column",
          overflowX: "clip",
        }}
      >
        {/* ── Background scribbles ── */}
        <span
          aria-hidden
          style={{
            position: "fixed",
            top: "8%",
            left: "3%",
            width: 80,
            height: 30,
            backgroundColor: "#F5E900",
            opacity: 0.4,
            transform: "rotate(-5deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <span
          aria-hidden
          style={{
            position: "fixed",
            bottom: "12%",
            right: "4%",
            width: 64,
            height: 24,
            backgroundColor: "#8FD3FF",
            opacity: 0.4,
            transform: "rotate(4deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <span
          aria-hidden
          style={{
            position: "fixed",
            top: "40%",
            left: "2%",
            width: 48,
            height: 20,
            backgroundColor: "#FFB4B0",
            opacity: 0.35,
            transform: "rotate(-2deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* ── Main grid ── */}
        <main
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* ── LEFT — Headline + Map ── */}
          <div
            style={{
              padding: "clamp(40px,8vw,80px) clamp(32px,6vw,72px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderRight: "2px solid #14121A",
            }}
          >
            <div>
              {/* draft pill */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "2px 6px",
                  border: "2px solid #14121A",
                  borderRadius: 999,
                  fontSize: 11,
                  fontFamily: "'IBM Plex Mono',monospace",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  backgroundColor: "#fff",
                  boxShadow: "3px 3px 0 #14121A",
                  transform: "rotate(-1.5deg)",
                  marginBottom: 32,
                }}
              >
                Draft No. 004 · Get in touch
              </div>

              {/* Big headline — same tilted-word treatment */}
              <h1
                style={{
                  fontFamily: "'Archivo Black',sans-serif",
                  fontSize: "clamp(52px,9vw,120px)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.02em",
                  margin: "0 0 0",
                }}
              >
                Let&apos;s{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "0 10px",
                    backgroundColor: "#F5E900",
                    border: "2px solid #14121A",
                    boxShadow: "5px 5px 0 #14121A",
                    fontStyle: "italic",
                    transform: "rotate(-2deg)",
                  }}
                >
                  work
                </span>
                <br />
                together.
              </h1>
            </div>

            {/* Map block */}

            {/* Socials */}
            <Socials size={28} />
          </div>

          {/* ── RIGHT — Form ── */}
          <div
            style={{
              padding: "clamp(40px,8vw,80px) clamp(32px,6vw,72px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {state?.success ? (
              /* ── Success state ── */
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "6px 18px",
                    backgroundColor: "#F5E900",
                    border: "2px solid #14121A",
                    boxShadow: "4px 4px 0 #14121A",
                    fontFamily: "'IBM Plex Mono',monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    transform: "rotate(-2deg)",
                    marginBottom: 24,
                  }}
                >
                  Message sent!
                </div>
                <h2
                  style={{
                    fontFamily: "'Archivo Black',sans-serif",
                    fontSize: "clamp(28px,4vw,48px)",
                    lineHeight: 1.1,
                    margin: "0 0 14px",
                  }}
                >
                  Got it —{" "}
                  <span
                    style={{
                      display: "inline-block",
                      padding: "0 8px",
                      backgroundColor: "#8FD3FF",
                      border: "2px solid #14121A",
                      boxShadow: "3px 3px 0 #14121A",
                      fontStyle: "italic",
                      transform: "rotate(-1deg)",
                    }}
                  >
                    talk soon.
                  </span>
                </h2>
                <p
                  style={{
                    fontSize: 15,
                    color: "rgba(20,18,26,0.6)",
                    lineHeight: 1.7,
                  }}
                >
                  I&apos;ll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form
                action={formAction}
                style={{ display: "flex", flexDirection: "column", gap: 36 }}
              >
                {/* Name */}
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      top: -20,
                      left: 0,
                      fontFamily: "'IBM Plex Mono',monospace",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color:
                        focus === "name" ? "#2E4BFF" : "rgba(20,18,26,0.4)",
                      transition: "color 0.2s",
                    }}
                  >
                    Your name
                  </div>
                  <input
                    type="text"
                    required
                    name="name"
                    placeholder="Anshu Anand"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={{
                      ...inputBase,
                      borderBottomColor:
                        focus === "name" ? "#2E4BFF" : "#14121A",
                    }}
                    {...field("name")}
                  />
                </div>

                {/* Email */}
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      top: -20,
                      left: 0,
                      fontFamily: "'IBM Plex Mono',monospace",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color:
                        focus === "email" ? "#2E4BFF" : "rgba(20,18,26,0.4)",
                      transition: "color 0.2s",
                    }}
                  >
                    Your e-mail
                  </div>
                  <input
                    type="email"
                    required
                    name="email"
                    placeholder="contact@anshuanand.in"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    style={{
                      ...inputBase,
                      borderBottomColor:
                        focus === "email" ? "#2E4BFF" : "#14121A",
                    }}
                    {...field("email")}
                  />
                </div>

                {/* Message */}
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      top: -20,
                      left: 0,
                      fontFamily: "'IBM Plex Mono',monospace",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color:
                        focus === "message" ? "#2E4BFF" : "rgba(20,18,26,0.4)",
                      transition: "color 0.2s",
                    }}
                  >
                    Your message
                  </div>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="I'd love to work with you on..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    style={{
                      ...inputBase,
                      fontSize: "clamp(15px,1.8vw,20px)",
                      lineHeight: 1.6,
                      borderBottomColor:
                        focus === "message" ? "#2E4BFF" : "#14121A",
                    }}
                    {...field("message")}
                  />
                </div>

                {/* Quick reply checkbox */}
                {/*<label style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                    <span
                      id="quickreply"
                    onClick={() => setForm({ ...form, quickReply: !form.quickReply })}
                    style={{
                      width: 24, height: 24, flexShrink: 0,
                      border: "2px solid #14121A",
                      borderRadius: 4,
                      backgroundColor: form.quickReply ? "#14121A" : "#fff",
                      boxShadow: "2px 2px 0 #14121A",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "background-color 0.15s",
                    }}
                  >
                    {form.quickReply && (
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                        <path d="M1 5l3.5 3.5L11 1" stroke="#F5E900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(20,18,26,0.7)" }}>
                    I need a quick reply
                  </span>
                </label>*/}

                {/* Submit */}
                <button
                  type="submit"
                  className="send-btn"
                  disabled={isPending}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "18px 24px",
                    backgroundColor: "#14121A",
                    color: "#FFFDF5",
                    border: "2px solid #14121A",
                    borderRadius: 12,
                    boxShadow: "5px 5px 0 rgba(20,18,26,0.25)",
                    fontFamily: "'Archivo Black',sans-serif",
                    fontSize: "clamp(16px,2vw,22px)",
                    cursor: "pointer",
                    transition: "background-color 0.2s",
                  }}
                >
                  <span>Send the message</span>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255,253,245,0.12)",
                    }}
                  >
                    <Send size={18} />
                  </span>
                </button>
              </form>
            )}
          </div>
        </main>

        {/* ── Mobile layout override ── */}
        <style>{`
          @media (max-width: 768px) {
            main { grid-template-columns: 1fr !important; }
            main > div:first-child { border-right: none !important; border-bottom: 2px solid #14121A; }
          }
        `}</style>
      </div>
    </>
  );
}
