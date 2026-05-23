import React from "react";

interface ChatMessageProps {
  role: "user" | "assistant" | "system" | "data";
  content: string;
}

const ChatMessage = ({ role, content }: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div className={`chat-msg ${isUser ? "msg-user" : "msg-ai"}`}>
      <span className="msg-tag">{isUser ? "You" : "Twin"}</span>
      <div
        className={`msg-bubble ${isUser ? "msg-bubble-user" : "msg-bubble-ai"}`}
        style={{
          fontSize: 13,
          lineHeight: 1.55,
          maxWidth: "100%",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        {content}
      </div>
    </div>
  );
};

export default ChatMessage;
