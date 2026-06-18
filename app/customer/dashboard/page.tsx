"use client";
import { useState, useEffect } from "react";
import { FileText, AlertCircle, MessageSquare, Bell, TrendingUp, TrendingDown, Package, CheckCircle, Clock, ArrowRight, Activity, Zap } from "lucide-react";
import { CUSTOMER_KPIS, ACTIVITY_FEED, NOTIFICATION_HISTORY, DEMAND_DATA } from "@/lib/mockData";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";
import Link from "next/link";

const sparkData = DEMAND_DATA.monthly.slice(-6).map(d => ({ v: d.vg30 / 1000 }));

function KPICard({ icon: Icon, label, value, sub, color, href }: { icon: any; label: string; value: string | number; sub: string; color: string; href: string }) {
  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      <div className="glass-card hover-card" style={{ padding: 20, cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: `${color}22`, border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={20} color={color} />
          </div>
          <ArrowRight size={14} color="var(--muted)" />
        </div>
        <div style={{ fontSize: 28, fontFamily: "Sora, sans-serif", fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>{value}</div>
        <div style={{ fontSize: 13, color: "var(--white)", fontWeight: 500, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 11, color: "var(--muted)" }}>{sub}</div>
      </div>
    </Link>
  );
}

export default function CustomerDashboard() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const kpis = [
    { icon: FileText,      label: "Active Applications", value: CUSTOMER_KPIS.activeApplications, sub: "2 awaiting document upload", color: "var(--orange)", href: "/customer/applications" },
    { icon: Clock,         label: "Pending Documents",   value: CUSTOMER_KPIS.pendingDocuments,   sub: "Submit before Feb 10, 2024",  color: "var(--gold)",   href: "/customer/onboarding" },
    { icon: MessageSquare, label: "Open Complaints",     value: CUSTOMER_KPIS.openComplaints,     sub: "1 escalated, 1 under review",  color: "#EF4444",       href: "/customer/complaints" },
    { icon: Bell,          label: "Price Alerts",        value: CUSTOMER_KPIS.priceAlerts,        sub: "VG-30 revised +₹300/MT",       color: "#3B82F6",       href: "/customer/pricing" },
  ];

  return (
    <div style={{ padding: "32px 36px" }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 26, fontWeight: 700, color: "var(--white)", marginBottom: 6 }}>
              Good morning, Rajesh Infra 👋
            </h1>
            <p style={{ color: "var(--muted)", fontSize: 14 }}>Here's your portal overview for Jan 29, 2024</p>
          </div>
          <Link href="/customer/onboarding" className="btn-primary" style={{ textDecoration: "none", fontSize: 13 }}>
            <Zap size={14} /> New Application
          </Link>
        </div>
        {/* Credit bar */}
        <div className="glass-card" style={{ padding: "14px 20px", marginTop: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <Package size={16} color="var(--orange)" />
          <div style={{ fontSize: 13, color: "var(--muted)" }}>Credit Utilization</div>
          <div className="progress-bar" style={{ flex: 1 }}>
            <div className="progress-bar-fill" style={{ width: `${CUSTOMER_KPIS.creditUtilization}%` }} />
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>₹12.5L / ₹50L ({CUSTOMER_KPIS.creditUtilization}%)</div>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {kpis.map((kpi, i) => <KPICard key={i} {...kpi} />)}
      </div>

      {/* Charts + Activity */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 28 }}>
        {/* Demand Trend */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 2 }}>VG-30 Demand Trend</h3>
              <p style={{ fontSize: 12, color: "var(--muted)" }}>Last 6 months · MT</p>
            </div>
            <div className="badge badge-success"><TrendingUp size={10} /> +8% MoM</div>
          </div>
          {mounted && (
            <ResponsiveContainer width="100%" height={140}>
              <LineChart data={sparkData}>
                <Tooltip contentStyle={{ background: "var(--navy-card)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--white)", fontSize: 12 }} formatter={(v: any) => [`${v}k MT`, "VG-30"]} />
                <Line type="monotone" dataKey="v" stroke="var(--orange)" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Quick Actions */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16 }}>Quick Actions</h3>
          {[
            { label: "Check Prices", href: "/customer/pricing", color: "var(--orange)" },
            { label: "AI Assistant", href: "/customer/ai-assistant", color: "var(--gold)" },
            { label: "Raise Complaint", href: "/customer/complaints", color: "#EF4444" },
            { label: "View Products", href: "/customer/products", color: "#3B82F6" },
            { label: "Project Forecast", href: "/customer/projects", color: "#10B981" },
          ].map((a, i) => (
            <Link key={i} href={a.href} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "10px 0", borderBottom: i < 4 ? "1px solid rgba(30,58,95,0.4)" : "none",
              textDecoration: "none", color: "var(--white)", transition: "color 0.2s",
            }}>
              <span style={{ fontSize: 13 }}>{a.label}</span>
              <ArrowRight size={14} color={a.color} />
            </Link>
          ))}
        </div>
      </div>

      {/* Activity Feed + Notifications */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Activity */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Activity size={16} color="var(--orange)" />
            <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)" }}>Recent Activity</h3>
          </div>
          {ACTIVITY_FEED.map((item, i) => {
            const colorMap: Record<string, string> = { info: "#3B82F6", warning: "var(--gold)", success: "#10B981", orange: "var(--orange)", danger: "#EF4444" };
            const c = colorMap[item.color] || "var(--muted)";
            return (
              <div key={i} style={{ display: "flex", gap: 12, paddingBottom: 14, marginBottom: 14, borderBottom: i < ACTIVITY_FEED.length - 1 ? "1px solid rgba(30,58,95,0.4)" : "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${c}22`, border: `1px solid ${c}33`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <CheckCircle size={14} color={c} />
                </div>
                <div>
                  <div style={{ fontSize: 13, color: "var(--white)", marginBottom: 2 }}>{item.text}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{item.time}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notifications */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Bell size={16} color="var(--gold)" />
            <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)" }}>Notifications</h3>
            <span className="badge badge-orange" style={{ marginLeft: "auto" }}>5 new</span>
          </div>
          {NOTIFICATION_HISTORY.map((n, i) => {
            const colorMap: Record<string, string> = { info: "#3B82F6", warning: "var(--gold)", success: "#10B981", danger: "#EF4444" };
            const c = colorMap[n.type] || "var(--muted)";
            return (
              <div key={i} style={{ display: "flex", gap: 10, paddingBottom: 14, marginBottom: 14, borderBottom: i < NOTIFICATION_HISTORY.length - 1 ? "1px solid rgba(30,58,95,0.4)" : "none" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: c, marginTop: 5, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13, color: "var(--white)", marginBottom: 2, lineHeight: 1.4 }}>{n.message}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{n.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
