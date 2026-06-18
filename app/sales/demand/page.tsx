"use client";
import { useState, useEffect } from "react";
import { DEMAND_DATA } from "@/lib/mockData";
import { TrendingUp, TrendingDown, Minus, Brain, Map, BarChart2 } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";

const COLORS = ["var(--orange)", "var(--gold)", "#3B82F6", "#10B981", "#EF4444", "#8B5CF6"];
const PRODUCT_LINES = [
  { key: "vg30", label: "VG-30", color: "var(--orange)" },
  { key: "vg10", label: "VG-10", color: "var(--gold)" },
  { key: "hsd",  label: "HSD",   color: "#3B82F6" },
  { key: "fo",   label: "FO",    color: "#EF4444" },
];

// Simple SVG India heatmap (state boxes)
const STATE_BOXES = [
  { state: "JK", x: 120, y: 20,  demand: 12000 },
  { state: "HP", x: 160, y: 50,  demand: 15000 },
  { state: "PB", x: 120, y: 70,  demand: 28000 },
  { state: "HR", x: 150, y: 90,  demand: 42000 },
  { state: "UK", x: 190, y: 60,  demand: 22000 },
  { state: "UP", x: 200, y: 100, demand: 85000 },
  { state: "RJ", x: 100, y: 130, demand: 54000 },
  { state: "DL", x: 155, y: 88,  demand: 38000 },
  { state: "BR", x: 260, y: 120, demand: 22000 },
  { state: "WB", x: 290, y: 140, demand: 28000 },
  { state: "AS", x: 330, y: 100, demand: 18000 },
  { state: "MP", x: 170, y: 160, demand: 48000 },
  { state: "GJ", x: 80,  y: 180, demand: 68000 },
  { state: "MH", x: 140, y: 210, demand: 72000 },
  { state: "CG", x: 220, y: 180, demand: 32000 },
  { state: "OD", x: 260, y: 170, demand: 25000 },
  { state: "TL", x: 200, y: 240, demand: 35000 },
  { state: "AP", x: 210, y: 270, demand: 32000 },
  { state: "KA", x: 160, y: 270, demand: 38000 },
  { state: "TN", x: 185, y: 310, demand: 35000 },
  { state: "KL", x: 155, y: 320, demand: 20000 },
];

function getHeatColor(demand: number): string {
  const max = 90000;
  const pct = demand / max;
  if (pct > 0.8) return "#FF6B35";
  if (pct > 0.6) return "#FF8C61";
  if (pct > 0.4) return "#FFB800";
  if (pct > 0.2) return "#3B82F6";
  return "#1E3A5F";
}

export default function DemandPage() {
  const [mounted, setMounted] = useState(false);
  const [activeView, setActiveView] = useState<"trend" | "heatmap" | "forecast">("trend");
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div style={{ padding: "32px 36px" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4, display: "flex", alignItems: "center", gap: 10 }}>
          <Brain size={22} color="var(--orange)" /> Demand Intelligence Engine
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>AI-powered demand analytics, regional forecasting, and seasonal patterns</p>
      </div>

      {/* View Toggle */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "var(--navy-card)", borderRadius: 10, padding: 4, width: "fit-content" }}>
        {[
          { key: "trend",    label: "Trend Analysis",    icon: TrendingUp },
          { key: "heatmap",  label: "Regional Heatmap",  icon: Map },
          { key: "forecast", label: "Demand Forecast",   icon: BarChart2 },
        ].map(v => (
          <button key={v.key} onClick={() => setActiveView(v.key as any)}
            style={{
              display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, outline: "none", cursor: "pointer",
              background: activeView === v.key ? "linear-gradient(135deg, rgba(255,107,53,0.2), rgba(255,184,0,0.1))" : "transparent",
              border: activeView === v.key ? "1px solid rgba(255,107,53,0.3)" : "1px solid transparent",
              color: activeView === v.key ? "var(--orange)" : "var(--muted)",
              fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: activeView === v.key ? 600 : 400,
              transition: "all 0.2s",
            }}>
            <v.icon size={14} /> {v.label}
          </button>
        ))}
      </div>

      {/* Trend Analysis */}
      {activeView === "trend" && mounted && (
        <div className="animate-fade-in">
          <div className="glass-card" style={{ padding: 28, marginBottom: 20 }}>
            <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 20 }}>12-Month Product Demand Trends (MT)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={DEMAND_DATA.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} />
                <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip contentStyle={{ background: "var(--navy-card)", border: "1px solid var(--border)", borderRadius: 8 }} formatter={(v: any) => [`${Number(v).toLocaleString()} MT`, ""]} />
                <Legend wrapperStyle={{ paddingTop: 16 }} />
                {PRODUCT_LINES.map(l => (
                  <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2} dot={false} name={l.label} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Seasonal cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {[
              { season: "Monsoon (Jun–Sep)", note: "Demand dips 20–30% for bitumen", color: "#3B82F6", icon: TrendingDown },
              { season: "Winter (Oct–Jan)",  note: "Peak season — road construction surge", color: "var(--orange)", icon: TrendingUp },
              { season: "Summer (Feb–May)",  note: "Stable HSD demand for equipment", color: "var(--gold)", icon: Minus },
              { season: "Annual Growth",     note: "~12% YoY growth projected for VG-30", color: "#10B981", icon: TrendingUp },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: 18 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${s.color}22`, border: `1px solid ${s.color}44`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                  <s.icon size={14} color={s.color} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>{s.season}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.5 }}>{s.note}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Heatmap */}
      {activeView === "heatmap" && (
        <div className="animate-fade-in">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 20, alignItems: "start" }}>
            <div className="glass-card" style={{ padding: 24 }}>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16 }}>State-wise Demand Map (MT/Year)</h3>
              <svg viewBox="0 0 450 380" style={{ width: "100%", maxHeight: 380 }}>
                {/* India outline simplified */}
                <rect x="50" y="10" width="350" height="360" rx="8" fill="rgba(17,34,64,0.5)" stroke="var(--border)" />
                <text x="225" y="370" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>India — Industrial Fuel Demand by State</text>
                {STATE_BOXES.map(s => (
                  <g key={s.state} onMouseEnter={() => setHoveredState(s.state)} onMouseLeave={() => setHoveredState(null)}>
                    <rect x={s.x} y={s.y} width={30} height={22} rx={4} fill={getHeatColor(s.demand)}
                      opacity={hoveredState === s.state ? 1 : 0.8} stroke={hoveredState === s.state ? "white" : "transparent"} strokeWidth={1}
                      style={{ cursor: "pointer", transition: "opacity 0.2s" }} />
                    <text x={s.x + 15} y={s.y + 14} textAnchor="middle" style={{ fill: "white", fontSize: 8, fontWeight: 700 }}>{s.state}</text>
                    {hoveredState === s.state && (
                      <text x={s.x + 15} y={s.y - 5} textAnchor="middle" style={{ fill: "var(--gold)", fontSize: 9, fontWeight: 700 }}>
                        {(s.demand / 1000).toFixed(0)}k MT
                      </text>
                    )}
                  </g>
                ))}
              </svg>
              {/* Legend */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                <span style={{ fontSize: 11, color: "var(--muted)" }}>Low</span>
                {["#1E3A5F", "#3B82F6", "#FFB800", "#FF8C61", "#FF6B35"].map(c => (
                  <div key={c} style={{ width: 24, height: 10, borderRadius: 3, background: c }} />
                ))}
                <span style={{ fontSize: 11, color: "var(--muted)" }}>High</span>
              </div>
            </div>

            {/* State table */}
            <div className="glass-card" style={{ padding: 20, minWidth: 260 }}>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 14, fontWeight: 600, color: "var(--white)", marginBottom: 14 }}>Top States by Demand</h3>
              {DEMAND_DATA.stateWise.sort((a, b) => b.demand - a.demand).map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 11, color: "var(--muted)", width: 20 }}>#{i + 1}</span>
                  <span className="badge badge-orange" style={{ minWidth: 32 }}>{s.state}</span>
                  <div style={{ flex: 1 }}>
                    <div className="progress-bar" style={{ height: 4 }}>
                      <div className="progress-bar-fill" style={{ width: `${(s.demand / 90000) * 100}%` }} />
                    </div>
                  </div>
                  <span style={{ fontSize: 11, color: "var(--white)", fontWeight: 500, minWidth: 60, textAlign: "right" }}>{(s.demand / 1000).toFixed(0)}k MT</span>
                  <span style={{ fontSize: 10, color: "#10B981", minWidth: 32 }}>+{s.growth}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Forecast */}
      {activeView === "forecast" && (
        <div className="animate-fade-in">
          <div className="glass-card" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 20 }}>Quarterly Demand Forecast (MT) — FY 2024–25</h3>
            <table className="data-table" style={{ marginBottom: 24 }}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Q1 (Apr–Jun)</th>
                  <th>Q2 (Jul–Sep)</th>
                  <th>Q3 (Oct–Dec)</th>
                  <th>Q4 (Jan–Mar)</th>
                  <th>Confidence</th>
                  <th>Trend</th>
                </tr>
              </thead>
              <tbody>
                {DEMAND_DATA.forecast.map((f, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{f.product}</td>
                    <td>{f.q1.toLocaleString()}</td>
                    <td>{f.q2.toLocaleString()}</td>
                    <td>{f.q3.toLocaleString()}</td>
                    <td>{f.q4.toLocaleString()}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 50, height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
                          <div style={{ width: `${f.confidence}%`, height: "100%", background: f.confidence > 90 ? "#10B981" : f.confidence > 80 ? "var(--gold)" : "var(--orange)" }} />
                        </div>
                        <span style={{ fontSize: 11, color: "var(--muted)" }}>{f.confidence}%</span>
                      </div>
                    </td>
                    <td>
                      {f.trend === "up" && <span style={{ color: "#10B981", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}><TrendingUp size={12} /> Rising</span>}
                      {f.trend === "down" && <span style={{ color: "#EF4444", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}><TrendingDown size={12} /> Declining</span>}
                      {f.trend === "stable" && <span style={{ color: "var(--gold)", display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}><Minus size={12} /> Stable</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {mounted && (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={DEMAND_DATA.forecast.map(f => ({ name: f.product, q1: f.q1, q2: f.q2, q3: f.q3, q4: f.q4 }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fill: "var(--muted)", fontSize: 10 }} />
                  <YAxis tick={{ fill: "var(--muted)", fontSize: 10 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "var(--navy-card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Bar dataKey="q1" fill="var(--orange)" name="Q1" />
                  <Bar dataKey="q2" fill="var(--gold)" name="Q2" />
                  <Bar dataKey="q3" fill="#3B82F6" name="Q3" />
                  <Bar dataKey="q4" fill="#10B981" name="Q4" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
