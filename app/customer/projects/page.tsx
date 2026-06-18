"use client";
import { useState } from "react";
import { FolderKanban, Sparkles, TrendingUp, Calendar, Download, ArrowRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from "recharts";

const PROJECT_TYPES = ["Road Construction", "Airport Runway", "Highway Expansion", "Bridge Approach", "Industrial Road", "Urban Street"];
const STATES = ["Delhi", "Uttar Pradesh", "Maharashtra", "Gujarat", "Rajasthan", "Madhya Pradesh", "Haryana", "Karnataka"];

function generateForecast(length: number, product: string, qty: number) {
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const base = qty;
  return months.map((m, i) => ({
    month: m,
    quantity: Math.round(base * (0.7 + 0.5 * Math.sin(i * 0.6) + 0.1 * Math.random())),
    product,
  }));
}

export default function ProjectsPage() {
  const [form, setForm] = useState({ name: "", type: "", state: "", length: "", width: "", product: "Bitumen VG-30", qty: 100 });
  const [result, setResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    const forecast = generateForecast(Number(form.length) || 50, form.product, form.qty);
    const totalQty = forecast.reduce((sum, m) => sum + m.quantity, 0);
    setResult({ forecast, totalQty, peakMonth: forecast.reduce((a, b) => a.quantity > b.quantity ? a : b).month });
    setLoading(false);
  };

  return (
    <div style={{ padding: "32px 36px" }}>
      <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>Project Intelligence</h1>
      <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>Register your infrastructure project and get AI-powered demand forecasts</p>

      <div style={{ display: "grid", gridTemplateColumns: result ? "1fr 1.5fr" : "1fr", gap: 24 }}>
        {/* Project Form */}
        <div className="glass-card" style={{ padding: 28 }}>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 17, fontWeight: 600, color: "var(--white)", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <FolderKanban size={17} color="var(--orange)" /> Project Details
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "Project Name", key: "name", placeholder: "e.g. NH-48 Expansion Phase 2" },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{f.label}</label>
                <input className="input-field" placeholder={f.placeholder} value={(form as any)[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Project Type</label>
                <select className="input-field" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                  <option value="">Select type</option>
                  {PROJECT_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>State</label>
                <select className="input-field" value={form.state} onChange={e => setForm(p => ({ ...p, state: e.target.value }))}>
                  <option value="">Select state</option>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Road Length (km)</label>
                <input className="input-field" type="number" placeholder="e.g. 50" value={form.length} onChange={e => setForm(p => ({ ...p, length: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Width (m)</label>
                <input className="input-field" type="number" placeholder="e.g. 7.5" value={form.width} onChange={e => setForm(p => ({ ...p, width: e.target.value }))} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Primary Product</label>
              <select className="input-field" value={form.product} onChange={e => setForm(p => ({ ...p, product: e.target.value }))}>
                {["Bitumen VG-10", "Bitumen VG-30", "Bitumen VG-40", "CRMB-60", "Bitumen Emulsion SS-1"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Monthly Requirement (MT)</label>
              <input className="input-field" type="number" value={form.qty} onChange={e => setForm(p => ({ ...p, qty: Number(e.target.value) }))} />
            </div>
            <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ marginTop: 4 }}>
              {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Forecasting...</> : <><Sparkles size={14} /> Generate AI Forecast</>}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[
                { label: "Total Annual Qty", value: `${result.totalQty.toLocaleString()} MT`, color: "var(--orange)" },
                { label: "Peak Month", value: result.peakMonth, color: "var(--gold)" },
                { label: "Avg Monthly", value: `${Math.round(result.totalQty / 12)} MT`, color: "#3B82F6" },
              ].map((k, i) => (
                <div key={i} className="glass-card" style={{ padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontFamily: "Sora, sans-serif", fontWeight: 700, color: k.color }}>{k.value}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{k.label}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="glass-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", display: "flex", alignItems: "center", gap: 8 }}>
                  <TrendingUp size={15} color="var(--orange)" /> Monthly Demand Forecast
                </h3>
                <button className="btn-secondary" style={{ fontSize: 11, padding: "5px 12px" }}><Download size={11} /> Export PDF</button>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={result.forecast} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "var(--navy-card)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Bar dataKey="quantity" fill="var(--orange)" radius={[4, 4, 0, 0]} name="MT" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Procurement Timeline */}
            <div className="glass-card" style={{ padding: 24 }}>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <Calendar size={15} color="var(--gold)" /> Procurement Timeline
              </h3>
              {["Order Placement", "Credit Approval", "Refinery Dispatch", "Delivery at Site", "Quality Certification"].map((step, i) => {
                const days = [0, 3, 7, 12, 14];
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <div style={{ width: 60, fontSize: 11, color: "var(--muted)", textAlign: "right", flexShrink: 0 }}>Day {days[i]}</div>
                    <div style={{ width: 12, height: 12, borderRadius: "50%", background: i === 0 ? "var(--orange)" : "var(--border)", flexShrink: 0 }} />
                    <div style={{ flex: 1, height: 4, background: `linear-gradient(90deg, var(--orange) ${(days[i]/14)*100}%, var(--border) 0%)`, borderRadius: 2 }} />
                    <div style={{ fontSize: 12, color: i === 0 ? "var(--white)" : "var(--muted)", minWidth: 160 }}>{step}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
