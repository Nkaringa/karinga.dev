"use client";

import React, { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Reveal } from "@/components/ui/Reveal";
import ChatMessage from "@/components/ui/chat/ChatMessage";

export const Contact = () => {
  const [twinOpen, setTwinOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, status, error, sendMessage } = useChat();
  const isLoading = status === "submitted" || status === "streaming";

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  const submit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setDraft("");
  };

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submit(draft);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit(draft);
    }
  };

  return (
    <section className="contact" id="contact" aria-label="Contact">
      <div className="contact-inner">
        <Reveal className="contact-header">
          <h2 className="contact-italic">Drop a line.</h2>
          <p className="contact-sub">Or skip the wait. Talk to my digital twin.</p>
        </Reveal>

        <Reveal
          className={`contact-cards ${twinOpen ? "twin-open" : ""}`}
          stagger
        >
          {/* AI AVATAR CARD — live chat surface */}
          <div className="avatar-card" id="avatar-card">
            <span className="card-corner left">HERMES · ANSWERING</span>

            <div className="avatar-head">
              <div>
                <div className="avatar-name">
                  Pick my <em>brain</em>.
                </div>
                <div className="avatar-sub">Trained on my personal work</div>
              </div>
            </div>

            <div className="avatar-status" aria-hidden="true">
              <span className="status-dot" />
              <span>Mind open · listening</span>
              <span className="status-meta">
                {isLoading ? "thinking…" : "standing by"}
              </span>
            </div>

            <div
              ref={scrollRef}
              className="avatar-chat"
              data-lenis-prevent
              aria-live="polite"
            >
              {messages.length === 0 && !isLoading && (
                <div className="avatar-empty-state">
                  <span className="cursor-block" aria-hidden="true" />
                  <span className="empty-hint">
                    The floor is yours.
                  </span>
                  <span className="empty-meta">awaiting first signal</span>
                </div>
              )}

              {messages.map((m) => {
                const text = m.parts
                  .filter((p) => p.type === "text")
                  .map((p) => (p as { type: "text"; text: string }).text)
                  .join("");
                return <ChatMessage key={m.id} role={m.role} content={text} />;
              })}

              {isLoading && (
                <div className="chat-msg msg-ai">
                  <span className="msg-tag">Twin</span>
                  <div className="msg-typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="avatar-error" role="alert">
                {error.message || "Connection failed."}
              </div>
            )}

            <form className="avatar-input" onSubmit={onFormSubmit}>
              <span className="input-prefix" aria-hidden="true">›</span>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="ask anything…"
                rows={1}
                aria-label="Message"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !draft.trim()}
                aria-label="Send message"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>

            <div className="avatar-hint" aria-hidden="true">
              <span>
                <kbd>↵</kbd> send
              </span>
              <span>
                <kbd>⇧</kbd>
                <kbd>↵</kbd> newline
              </span>
            </div>
          </div>

          {/* CALLING CARD */}
          <div className="calling-card">
            <span className="card-corner left">N.K · 2026</span>

            <div className="card-name">Nagesh Karinga</div>
            <div className="card-role">Software & AI Engineer · United States</div>

            <div className="card-divider" />

            <button
              type="button"
              className={`twin-trigger ${twinOpen ? "is-open" : ""}`}
              onClick={() => setTwinOpen((v) => !v)}
              aria-expanded={twinOpen}
              aria-controls="avatar-card"
            >
              <span className="twin-trigger-text">
                <span className="twin-trigger-label">
                  {twinOpen ? "Close digital twin" : "Any Questions, ask my digital twin"}
                </span>
                <span className="twin-trigger-sub">Trained on my personal work</span>
              </span>
              <span className="twin-trigger-arrow">{twinOpen ? "✕" : "→"}</span>
            </button>

            <p className="card-note">
              Praise, critique, a question. Whatever you&apos;d say to a friend
              who builds. <em>The mailbox is below.</em>
            </p>

            <div className="card-bottom-row">
              <a
                href="mailto:nageshgoudkaringa@gmail.com"
                className="email-inline"
              >
                <span className="email-prefix">mail me at:</span>
                <span className="email-addr">nageshgoudkaringa@gmail.com</span>
              </a>
              <div className="socials-group">
                <a
                  href="https://github.com/Nkaringa"
                  className="social-icon-link"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="social-icon-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/in/nageshkaringa"
                  className="social-icon-link"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="social-icon-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
