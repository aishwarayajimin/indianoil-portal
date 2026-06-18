"use client";
import { useState } from "react";
import { MOCK_COMPLAINTS } from "@/lib/mockData";
import { Plus, MessageSquare, Bot, Sparkles, X, Clock, CheckCircle, AlertTriangle, Flame } from "lucide-react";

const CATEGORIES = ["Quality", "Delivery", "Billing", "Safety", "Documentation", "Other"];
const PRODUCTS = ["Bitumen VG-10", "Bitumen VG-30", "Bitumen VG-40", "CRMB-60", "HSD", "LDO", "Furnace Oil", "LSHS"];

const STATUS_MAP: Record<string, { color: string; cls: string; icon: any }> = {
  "Open":               { color: "#3B82F6",  cls: "badge-info",    icon: Clock },
  "Under Investigation":{ color: "var(--gold)", cls: "badge-warning", icon: AlertTriangle },
  "Resolved":           { color: "#10B981",  cls: "badge-success", icon: CheckCircle },
  "Escalated":          { color: "#EF4444",  cls: "badge-danger",  icon: Flame },
};

const PRIORITY_MAP: Record<string, string> = { High: "badge-danger", Medium: "badge-warning", Low: "badge-info" };

function categorizeComplaint(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("quality") || lower.includes("spec") || lower.includes("test")) return "Quality";
  if (lower.includes("delay") || lower.includes("late") || lower.includes("deliver")) return "Delivery";
  if (lower.includes("invoice") || lower.includes("bill") || lower.includes("charge") || lower.includes("amount")) return "Billing";
  if (lower.includes("leak") || lower.includes("spill") || lower.includes("fire") || lower.includes("safety")) return "Safety";
  return "Other";
}

export default function ComplaintsPage() {
  const [tab, setTab] = useState<"list" | "new">("list");
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS);
  const [selected, setSelected] = useState<typeof MOCK_COMPLAINTS[0] | null>(null);

  // New complaint form
  const [description, setDescription] = useState("");
  const [product, setProduct] = useState("");
  const [detectedCategory, setDetectedCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleDescriptionChange = (v: string) => {
    setDescription(v);
    if (v.length > 10) setDetectedCategory(categorizeComplaint(v));
    else setDetectedCategory("");
  };

  const handleSubmitComplaint = () => {
    const newC = {
      id: `CMP-2024-00${complaints.length + 1}`,
      title: description.slice(0, 50) + (description.length > 50 ? "..." : ""),
      category: detectedCategory || "Other",
      status: "Open",
      priority: "Medium",
      raised: new Date().toISOString().split("T")[0],
      product: product || "—",
      refinery: "—",
      description,
    };
    setComplaints(c => [newC, ...c]);
    setSubmitted(true);
    setDescription("");
    setProduct("");
    setDetectedCategory("");
  };

  return (
    <div style={{ padding: "32px 36px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>Complaint Management</h1>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Track and manage your service complaints</p>
        </div>
        <button className="btn-primary" onClick={() => { setTab("new"); setSubmitted(false); }} style={{ fontSize: 13 }}>
          <Plus size={14} /> Raise Complaint
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: "1px solid var(--border)", paddingBottom: 0 }}>
        {(["list", "new"] as const).map(t => (
          <button key={t} onClick={() => { setTab(t); setSubmitted(false); }}
            style={{
              padding: "10px 20px", border: "none", background: "transparent", cursor: "pointer",
              fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: tab === t ? 600 : 400,
              color: tab === t ? "var(--orange)" : "var(--muted)",
              borderBottom: tab === t ? "2px solid var(--orange)" : "2px solid transparent",
              textTransform: "capitalize", transition: "all 0.2s",
            }}>
            {t === "list" ? `My Complaints (${complaints.length})` : "Raise New Complaint"}
          </button>
        ))}
      </div>

      {/* Complaint List */}
      {tab === "list" && (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 16 }}>
          <div>
            {complaints.map(c => {
              const s = STATUS_MAP[c.status] || { color: "var(--muted)", cls: "badge-info", icon: Clock };
              const SIcon = s.icon;
              return (
                <div key={c.id} onClick={() => setSelected(selected?.id === c.id ? null : c)}
                  className="glass-card hover-card"
                  style={{ padding: "18px 20px", marginBottom: 12, cursor: "pointer", borderLeft: `3px solid ${s.color}`, borderLeftWidth: 3 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "monospace" }}>{c.id}</span>
                        <span className={`badge ${s.cls}`}><SIcon size={9} /> {c.status}</span>
                        <span className={`badge ${PRIORITY_MAP[c.priority]}`}>{c.priority}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>{c.title}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>{c.category} · {c.product} · {c.refinery}</div>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)", flexShrink: 0 }}>{c.raised}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detail Modal */}
          {selected && (
            <div className="glass-card animate-fade-in" style={{ padding: 24, position: "sticky", top: 20, height: "fit-content" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 16, fontWeight: 600, color: "var(--white)" }}>Complaint Details</h3>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}><X size={16} /></button>
              </div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 2 }}>ID</div>
                <div style={{ fontSize: 13, color: "var(--orange)", fontFamily: "monospace" }}>{selected.id}</div>
              </div>
              <div style={{ fontSize: 13, color: "var(--white)", lineHeight: 1.6, marginBottom: 16, padding: "12px 14px", background: "rgba(10,22,40,0.5)", borderRadius: 8 }}>{selected.description}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                {[
                  { label: "Category", value: selected.category },
                  { label: "Product", value: selected.product },
                  { label: "Refinery", value: selected.refinery },
                  { label: "Raised", value: selected.raised },
                ].map(f => (
                  <div key={f.label} style={{ padding: "10px 12px", background: "var(--navy-card)", borderRadius: 8 }}>
                    <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>{f.label}</div>
                    <div style={{ fontSize: 12, color: "var(--white)", fontWeight: 500 }}>{f.value}</div>
                  </div>
                ))}
              </div>
              {/* Timeline */}
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>Investigation Timeline</div>
              {[
                { step: "Complaint Received",       date: selected.raised, done: true },
                { step: "Assigned to Zonal Officer", date: "+1 day",        done: true },
                { step: "Lab Testing Initiated",     date: "+2 days",       done: selected.status !== "Open" },
                { step: "Resolution & Closure",      date: "+5–7 days",     done: selected.status === "Resolved" },
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: t.done ? "var(--orange)" : "var(--border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {t.done && <CheckCircle size={10} color="white" />}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: t.done ? "var(--white)" : "var(--muted)", fontWeight: t.done ? 500 : 400 }}>{t.step}</div>
                    <div style={{ fontSize: 11, color: "var(--muted)" }}>{t.date}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* New Complaint */}
      {tab === "new" && !submitted && (
        <div className="glass-card animate-fade-in" style={{ padding: 28, maxWidth: 680 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, var(--orange), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bot size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--white)" }}>AI Complaint Assistant</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Describe your issue and AI will categorize and route it automatically</div>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Describe your issue</label>
            <textarea className="input-field" rows={4} placeholder="e.g. The quality of VG-30 received from Panipat refinery (batch no. XYZ) shows penetration value out of specification..."
              value={description} onChange={e => handleDescriptionChange(e.target.value)}
              style={{ resize: "vertical", minHeight: 100 }} />
          </div>

          {/* AI categorization */}
          {detectedCategory && (
            <div className="animate-fade-in" style={{ marginBottom: 16, padding: "10px 14px", borderRadius: 8, background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.25)", display: "flex", alignItems: "center", gap: 10 }}>
              <Sparkles size={14} color="var(--orange)" />
              <span style={{ fontSize: 13, color: "var(--white)" }}>AI detected: <strong style={{ color: "var(--orange)" }}>{detectedCategory}</strong> complaint</span>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Related Product</label>
              <select className="input-field" value={product} onChange={e => setProduct(e.target.value)}>
                <option value="">Select product</option>
                {PRODUCTS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Override Category</label>
              <select className="input-field" value={detectedCategory} onChange={e => setDetectedCategory(e.target.value)}>
                <option value="">Auto-detected</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <button className="btn-primary" onClick={handleSubmitComplaint} disabled={!description.trim()} style={{ fontSize: 13 }}>
            <MessageSquare size={14} /> Submit Complaint
          </button>
        </div>
      )}

      {tab === "new" && submitted && (
        <div className="animate-fade-in" style={{ textAlign: "center", padding: "60px 20px" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "2px solid #10B981", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <CheckCircle size={32} color="#10B981" />
          </div>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 22, fontWeight: 700, color: "var(--white)", marginBottom: 8 }}>Complaint Registered</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 20 }}>ID: <strong style={{ color: "var(--orange)" }}>CMP-2024-00{complaints.length}</strong> · You'll receive updates via email</p>
          <button className="btn-primary" onClick={() => { setTab("list"); setSubmitted(false); }}>View All Complaints</button>
        </div>
      )}
    </div>
  );
}
