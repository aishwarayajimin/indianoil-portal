"use client";
import { useState } from "react";
import { MOCK_APPLICATIONS } from "@/lib/mockData";
import { Check, Clock, AlertCircle, ChevronDown, ChevronUp, Bell } from "lucide-react";

const STAGES = ["Application Submitted", "Document Verification", "Credit Assessment", "Refinery Allocation", "Under Review", "Approved & Active"];

const STATUS_COLORS: Record<string, string> = {
  "Approved": "success", "Under Review": "warning", "Pending": "gold", "Rejected": "danger"
};

export default function ApplicationsPage() {
  const [expanded, setExpanded] = useState<string | null>("APP-2024-001");

  return (
    <div style={{ padding: "32px 36px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>My Applications</h1>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Track the status of all your fuel procurement applications</p>
        </div>
        <a href="/customer/onboarding" className="btn-primary" style={{ textDecoration: "none", fontSize: 13 }}>+ New Application</a>
      </div>

      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 28 }}>
        {[
          { label: "Total Applications", value: 3, color: "var(--orange)" },
          { label: "In Progress",        value: 2, color: "var(--gold)" },
          { label: "Approved",           value: 1, color: "#10B981" },
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ padding: 20, textAlign: "center" }}>
            <div style={{ fontSize: 32, fontFamily: "Sora, sans-serif", fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Applications */}
      {MOCK_APPLICATIONS.map(app => (
        <div key={app.id} className="glass-card hover-card" style={{ marginBottom: 16, overflow: "hidden" }}>
          <div
            style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}
            onClick={() => setExpanded(expanded === app.id ? null : app.id)}
          >
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: 15, color: "var(--white)" }}>{app.id}</span>
                <span className={`badge badge-${STATUS_COLORS[app.status] || "info"}`}>{app.status}</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{app.product} · {app.quantity} {app.unit} · Submitted {app.submittedDate}</div>
            </div>
            <div style={{ textAlign: "right", marginRight: 12 }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 2 }}>Est. Completion</div>
              <div style={{ fontSize: 13, color: "var(--white)", fontWeight: 500 }}>{app.estimatedCompletion}</div>
            </div>
            {expanded === app.id ? <ChevronUp size={18} color="var(--muted)" /> : <ChevronDown size={18} color="var(--muted)" />}
          </div>

          {expanded === app.id && (
            <div style={{ borderTop: "1px solid var(--border)", padding: "24px 22px" }} className="animate-fade-in">
              {/* Progress bar overall */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>Progress</span>
                  <span style={{ fontSize: 12, color: "var(--orange)", fontWeight: 600 }}>{app.stage}/{STAGES.length} stages</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${(app.stage / STAGES.length) * 100}%` }} />
                </div>
              </div>

              {/* Stage timeline */}
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {app.stages.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", position: "relative" }}>
                    {/* Connector */}
                    {i < app.stages.length - 1 && (
                      <div style={{ position: "absolute", left: 15, top: 32, width: 2, height: 36, background: s.done ? "var(--orange)" : "var(--border)", zIndex: 0 }} />
                    )}
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1,
                      background: s.done ? "linear-gradient(135deg, var(--orange), var(--gold))" : "var(--navy-card)",
                      border: s.done ? "none" : "2px solid var(--border)",
                    }}>
                      {s.done ? <Check size={14} color="white" /> : <Clock size={14} color="var(--muted)" />}
                    </div>
                    <div style={{ paddingBottom: 28 }}>
                      <div style={{ fontSize: 14, fontWeight: s.done ? 600 : 400, color: s.done ? "var(--white)" : "var(--muted)" }}>{s.name}</div>
                      {s.date && <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{s.date}</div>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Notifications for this app */}
              <div style={{ marginTop: 8, padding: "12px 16px", borderRadius: 8, background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", display: "flex", alignItems: "center", gap: 10 }}>
                <Bell size={14} color="#3B82F6" />
                <span style={{ fontSize: 13, color: "var(--muted)" }}>Email notifications are enabled. You'll be alerted at each stage change.</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
