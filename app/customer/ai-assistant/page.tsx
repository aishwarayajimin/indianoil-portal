"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, FileDown, Lightbulb, Sparkles } from "lucide-react";
import { AI_RESPONSES } from "@/lib/mockData";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  timestamp: Date;
}

const SUGGESTIONS = [
  "What documents do I need?",
  "Current VG-30 price?",
  "How to register?",
  "VG-30 specifications",
  "File a complaint",
  "Check application status",
  "Which refinery is nearest?",
  "Products available",
];

function getAIResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("document") || lower.includes("docs") || lower.includes("upload")) return AI_RESPONSES.documents;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("rate") || lower.includes("tariff")) return AI_RESPONSES.pricing;
  if (lower.includes("register") || lower.includes("registration") || lower.includes("onboard") || lower.includes("apply")) return AI_RESPONSES.registration;
  if (lower.includes("vg-30") || lower.includes("vg30") || lower.includes("paving")) return AI_RESPONSES.vg30;
  if (lower.includes("complaint") || lower.includes("issue") || lower.includes("problem") || lower.includes("quality")) return AI_RESPONSES.complaint;
  if (lower.includes("application") || lower.includes("status") || lower.includes("track")) return AI_RESPONSES.application;
  if (lower.includes("refinery") || lower.includes("refiner") || lower.includes("plant") || lower.includes("location")) return AI_RESPONSES.refinery;
  return AI_RESPONSES.default;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "bot", text: AI_RESPONSES.default, timestamp: new Date() }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", text, timestamp: new Date() };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setTyping(true);
    await new Promise(r => setTimeout(r, 1000 + Math.random() * 800));
    const botText = getAIResponse(text);
    setTyping(false);
    setMessages(m => [...m, { id: Date.now() + 1, role: "bot", text: botText, timestamp: new Date() }]);
  };

  return (
    <div style={{ padding: "32px 36px", height: "calc(100vh - 0px)", display: "flex", flexDirection: "column", maxHeight: "100vh" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, var(--orange), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={18} color="white" />
          </div>
          AI Onboarding Assistant
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>Ask me anything about products, pricing, documents, or applications</p>
      </div>

      <div style={{ display: "flex", gap: 16, flex: 1, overflow: "hidden" }}>
        {/* Chat */}
        <div className="glass-card" style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px 0" }}>
            {messages.map(msg => (
              <div key={msg.id} style={{ marginBottom: 20, display: "flex", flexDirection: msg.role === "user" ? "row-reverse" : "row", gap: 10, alignItems: "flex-start" }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
                  background: msg.role === "bot" ? "linear-gradient(135deg, var(--orange), var(--gold))" : "rgba(255,107,53,0.15)",
                  border: msg.role === "user" ? "1px solid rgba(255,107,53,0.3)" : "none",
                }}>
                  {msg.role === "bot" ? <Bot size={14} color="white" /> : <User size={14} color="var(--orange)" />}
                </div>
                <div style={{
                  maxWidth: "75%",
                  background: msg.role === "bot" ? "var(--navy-card)" : "rgba(255,107,53,0.15)",
                  border: `1px solid ${msg.role === "bot" ? "var(--border)" : "rgba(255,107,53,0.3)"}`,
                  borderRadius: msg.role === "bot" ? "4px 12px 12px 12px" : "12px 4px 12px 12px",
                  padding: "12px 16px",
                }}>
                  <div style={{ fontSize: 13, color: "var(--white)", lineHeight: 1.6, whiteSpace: "pre-line" }}>{msg.text}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 6 }}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                  {msg.role === "bot" && msg.text.includes("checklist") && (
                    <button className="btn-secondary" style={{ marginTop: 10, padding: "5px 12px", fontSize: 11 }}>
                      <FileDown size={12} /> Download Checklist
                    </button>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 20 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, var(--orange), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={14} color="white" />
                </div>
                <div className="glass-card" style={{ padding: "12px 16px", borderRadius: "4px 12px 12px 12px" }}>
                  <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                    {[0, 0.2, 0.4].map((d, i) => (
                      <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--orange)", animation: `pulse-glow 1.2s ease-in-out ${d}s infinite` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{ padding: 16, borderTop: "1px solid var(--border)" }}>
            <div style={{ display: "flex", gap: 10 }}>
              <input
                className="input-field"
                placeholder="Ask about documents, pricing, products, application status..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                style={{ flex: 1 }}
              />
              <button onClick={() => sendMessage(input)} className="btn-primary" style={{ padding: "10px 16px", flexShrink: 0 }}>
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Suggestions sidebar */}
        <div style={{ width: 220 }}>
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Lightbulb size={14} color="var(--gold)" />
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Suggestions</span>
            </div>
            {SUGGESTIONS.map((s, i) => (
              <button key={i} onClick={() => sendMessage(s)}
                style={{
                  display: "block", width: "100%", textAlign: "left", padding: "8px 10px", marginBottom: 6,
                  borderRadius: 6, border: "1px solid var(--border)", background: "transparent",
                  color: "var(--muted)", fontSize: 12, cursor: "pointer", fontFamily: "Inter, sans-serif",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = "var(--orange)"; (e.target as HTMLElement).style.color = "var(--orange)"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = "var(--border)"; (e.target as HTMLElement).style.color = "var(--muted)"; }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
