"use client";
import { useState } from "react";
import { PRODUCTS, REFINERIES } from "@/lib/mockData";
import { Search, Sparkles, TrendingDown, MapPin, BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const STATES = ["Delhi", "Uttar Pradesh", "Maharashtra", "Gujarat", "Rajasthan", "Madhya Pradesh", "Haryana", "Karnataka", "Tamil Nadu", "West Bengal", "Bihar", "Assam"];

function generatePrices(product: typeof PRODUCTS[0], qty: number) {
  return REFINERIES.slice(0, 4).map(r => {
    const base = product.price;
    const freight = Math.floor(Math.random() * 2000) + 500;
    const total = base + freight;
    return { refinery: r.name, location: r.location, base, freight, total, perUnit: total, totalCost: total * qty };
  }).sort((a, b) => a.total - b.total);
}

export default function PricingPage() {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[1].id);
  const [quantity, setQuantity] = useState(100);
  const [state, setState] = useState("Delhi");
  const [results, setResults] = useState<ReturnType<typeof generatePrices> | null>(null);
  const [loading, setLoading] = useState(false);

  const product = PRODUCTS.find(p => p.id === selectedProduct)!;

  const handleDiscover = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setResults(generatePrices(product, quantity));
    setLoading(false);
  };

  const cheapest = results?.[0];

  return (
    <div style={{ padding: "32px 36px" }}>
      <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>Smart Price Discovery</h1>
      <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>Compare prices across all refineries for your product and project location</p>

      {/* Input Form */}
      <div className="glass-card" style={{ padding: 28, marginBottom: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 2fr auto", gap: 14, alignItems: "end" }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Product</label>
            <select className="input-field" value={selectedProduct} onChange={e => { setSelectedProduct(e.target.value); setResults(null); }}>
              {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Qty ({product.unit})</label>
            <input className="input-field" type="number" min={1} value={quantity} onChange={e => { setQuantity(Number(e.target.value)); setResults(null); }} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Project State</label>
            <select className="input-field" value={state} onChange={e => { setState(e.target.value); setResults(null); }}>
              {STATES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <button onClick={handleDiscover} className="btn-primary" disabled={loading} style={{ height: 42, whiteSpace: "nowrap" }}>
            {loading ? <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> : <><Search size={14} /> Compare Prices</>}
          </button>
        </div>
      </div>

      {results && (
        <div className="animate-fade-in">
          {/* AI Recommendation */}
          {cheapest && (
            <div style={{ marginBottom: 20, padding: "16px 20px", borderRadius: 12, background: "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(255,184,0,0.08))", border: "1px solid rgba(255,107,53,0.3)", display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg, var(--orange), var(--gold))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Sparkles size={18} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>AI Recommendation — Best Value</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>
                  <strong style={{ color: "var(--orange)" }}>{cheapest.refinery}</strong> offers the lowest landed cost for your {state} project.
                  {" "}Save up to <strong style={{ color: "#10B981" }}>₹{(results[results.length-1].total - results[0].total).toLocaleString()}/MT</strong> compared to the most expensive option.
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>Total Cost</div>
                <div style={{ fontSize: 20, fontFamily: "Sora, sans-serif", fontWeight: 700, color: "var(--orange)" }}>₹{cheapest.totalCost.toLocaleString()}</div>
              </div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {/* Comparison Table */}
            <div className="glass-card" style={{ padding: 24 }}>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}><MapPin size={15} color="var(--orange)" /> Refinery Comparison</h3>
              <table className="data-table">
                <thead><tr><th>Refinery</th><th>Base Price</th><th>Freight</th><th>Landed (₹/MT)</th></tr></thead>
                <tbody>
                  {results.map((r, i) => (
                    <tr key={i}>
                      <td>
                        <div style={{ fontWeight: 500, color: i === 0 ? "var(--orange)" : "var(--white)" }}>{r.refinery.replace(" Refinery", "")}</div>
                        <div style={{ fontSize: 11, color: "var(--muted)" }}>{r.location}</div>
                      </td>
                      <td>₹{r.base.toLocaleString()}</td>
                      <td style={{ color: "var(--muted)" }}>₹{r.freight.toLocaleString()}</td>
                      <td>
                        <div style={{ fontWeight: 700, color: i === 0 ? "var(--orange)" : "var(--white)" }}>₹{r.total.toLocaleString()}</div>
                        {i === 0 && <div className="badge badge-success" style={{ marginTop: 4 }}>Best Price</div>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bar Chart */}
            <div className="glass-card" style={{ padding: 24 }}>
              <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 15, fontWeight: 600, color: "var(--white)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}><BarChart3 size={15} color="var(--gold)" /> Cost Breakdown (₹/MT)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={results.map(r => ({ name: r.refinery.split(" ")[0], base: r.base, freight: r.freight }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fill: "var(--muted)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "var(--navy-card)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--white)" }} formatter={(v: any) => [`₹${Number(v).toLocaleString()}`, ""]} />
                  <Bar dataKey="base" stackId="a" fill="var(--orange)" name="Base Price" radius={[0,0,0,0]} />
                  <Bar dataKey="freight" stackId="a" fill="var(--gold)" name="Freight" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {!results && !loading && (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <Search size={28} color="var(--orange)" style={{ opacity: 0.5 }} />
          </div>
          <div style={{ color: "var(--muted)", fontSize: 14 }}>Select your product, quantity, and project state, then click "Compare Prices"</div>
        </div>
      )}
    </div>
  );
}
