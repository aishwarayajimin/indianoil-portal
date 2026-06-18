"use client";
import { useState, useEffect } from "react";
import { SALES_KPIS, MOCK_CUSTOMERS, MOCK_APPLICATIONS, PIPELINE_DATA } from "@/lib/mockData";
import { Users, FileText, AlertTriangle, TrendingUp, CheckCircle, Clock, ArrowRight, Target, Activity } from "lucide-react";
import { FunnelChart, Funnel, Tooltip, ResponsiveContainer, LabelList, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import Link from "next/link";

const RISK_CUSTOMERS = [
  { name: "South Roads Corporation", reason: "KYC incomplete", risk: "High", outstanding: "₹0", days: "—" },
  { name: "Rajesh Infrastructure",   reason: "Payment overdue 45+ days", risk: "High", outstanding: "₹12.5L", days: "47" },
  { name: "Himachal Construction",   reason: "Credit limit 87% utilized", risk: "Medium", outstanding: "₹21L", days: "23" },
];

const OPPORTUNITIES = [
  { customer: "Gujarat Highways Ltd",   project: "SH-17 Expansion", product: "VG-30", qty: "2,000 MT", value: "₹93.6L", due: "Feb 15" },
  { customer: "Bharat Roads & Bridges", project: "Delhi Ring Road Ph3", product: "CRMB-60", qty: "500 MT", value: "₹29L", due: "Mar 1" },
  { customer: "New Lead — Rajasthan PSU", project: "NH-48 Widening", product: "VG-40", qty: "1,200 MT", value: "₹58.2L", due: "Mar 10" },
];

function KPICard({ icon: Icon, label, value, sub, color }: { icon: any; label: string; value: string | number; sub: string; color: string }) {
  return (
    <div className="glass-card" style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{ width: 42, height: 42, borderRadius: 10, background: `${color}22`, border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <div style={{ fontSize: 26, fontFamily: "Sora, sans-serif", fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 13, color: "var(--white)", fontWeight: 500, marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 11, color: "var(--muted)" }}>{sub}</div>
    </div>
  );
}

export default function SalesDashboard() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const kpis = [
    { icon: Users,       label: "Total Customers",   value: SALES_KPIS.totalCustomers,   sub: `+${SALES_KPIS.newLeads} new leads this month`,    color: "var(--orange)" },
    { icon: FileText,    label: "Active Applications",value: SALES_KPIS.activeApplications,sub: `${SALES_KPIS.pendingReview} pending your review`, color: "var(--gold)"   },
    { icon: Target,      label: "Target Achievement", value: `${SALES_KPIS.targetAchievement}%`, sub: "₹12.8Cr of ₹16.4Cr target",                color: "#10B981"       },
    { icon: AlertTriangle,label: "At-Risk Customers", value: SALES_KPIS.atRiskCustomers,  sub: "2 high risk, 3 medium risk",                       color: "#EF4444"       },
  ];

  return (
    <div style={{ padding: "32px 36px" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 26, fontWeight: 700, color: "var(--white)", marginBottom: 6 }}>Sales Officer Dashboard</h1>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>North Zone Performance — January 2024</p>

        {/* Target bar */}
        <div className="glass-card" style={{ padding: "14px 20px", marginTop: 16, display: "flex", alignItems: "center", gap: 16 }}>
          <Target size={16} color="var(--orange)" />
          <div style={{ fontSize: 13, color: "var(--muted)" }}>Monthly Target</div>
          <div className="progress-bar" style={{ flex: 1 }}>
            <div className="progress-bar-fill" style={{ width: `${SALES_KPIS.targetAchievement}%` }} />
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>₹12.8Cr / ₹16.4Cr ({SALES_KPIS.targetAchievement}%)</div>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {kpis.map((k, i) => <KPICard key={i} {...k} />)}
      </div>

      {/* Pipeline + Risk */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        {/* Pipeline Funnel */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <Activity size={15} color="var(--orange)" /> Sales Pipeline
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {PIPELINE_DATA.map((stage, i) => {
              const pct = (stage.count / PIPELINE_DATA[0].count) * 100;
              return (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>{stage.stage}</span>
                    <span style={{ fontSize: 12, color: "var(--white)", fontWeight: 500 }}>{stage.count} · ₹{(stage.value / 10000000).toFixed(1)}Cr</span>
                  </div>
                  <div style={{ height: 28, background: "var(--navy-card)", borderRadius: 6, overflow: "hidden", position: "relative" }}>
                    <div style={{
                      height: "100%", width: `${pct}%`,
                      background: `linear-gradient(90deg, var(--orange), var(--gold))`,
                      borderRadius: 6, display: "flex", alignItems: "center", paddingLeft: 10,
                      transition: "width 0.8s ease",
                    }}>
                      <span style={{ fontSize: 11, color: "white", fontWeight: 600 }}>{stage.count}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* At-Risk Customers */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <AlertTriangle size={15} color="#EF4444" /> At-Risk Customers
          </h3>
          {RISK_CUSTOMERS.map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 12, paddingBottom: 14, marginBottom: 14, borderBottom: i < RISK_CUSTOMERS.length - 1 ? "1px solid rgba(30,58,95,0.4)" : "none" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: c.risk === "High" ? "#EF4444" : "var(--gold)", marginTop: 4, flexShrink: 0, animation: c.risk === "High" ? "pulse-glow 2s infinite" : "none" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)", marginBottom: 2 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{c.reason}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div className={`badge ${c.risk === "High" ? "badge-danger" : "badge-warning"}`}>{c.risk} Risk</div>
                {c.outstanding !== "₹0" && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>O/S: {c.outstanding}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Opportunities + New Applications */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Opportunities */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <TrendingUp size={15} color="#10B981" /> Active Opportunities
          </h3>
          {OPPORTUNITIES.map((o, i) => (
            <div key={i} style={{ padding: "14px 0", borderBottom: i < OPPORTUNITIES.length - 1 ? "1px solid rgba(30,58,95,0.4)" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>{o.customer}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--orange)" }}>{o.value}</div>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{o.project} · {o.product} · {o.qty}</div>
              <div style={{ fontSize: 11, color: "var(--gold)", marginTop: 4 }}>Due: {o.due}</div>
            </div>
          ))}
        </div>

        {/* Pending Applications */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <Clock size={15} color="var(--gold)" /> Applications Pending Review
          </h3>
          {MOCK_APPLICATIONS.filter(a => a.status === "Under Review").map((app, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: "1px solid rgba(30,58,95,0.4)" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)", marginBottom: 2 }}>{app.id}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{app.customerName} · {app.product}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{app.quantity} {app.unit}</div>
              </div>
              <div>
                <span className="badge badge-warning"><Clock size={9} /> {app.status}</span>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  <button className="btn-primary" style={{ padding: "5px 12px", fontSize: 11 }}><CheckCircle size={10} /> Approve</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
