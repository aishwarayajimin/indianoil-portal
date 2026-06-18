"use client";
import { useState } from "react";
import { PRODUCTS } from "@/lib/mockData";
import { Search, Filter, ExternalLink, ChevronLeft, MapPin, Package, Thermometer, Droplet, Info, Download } from "lucide-react";

const CATEGORIES = ["All", "Bitumen", "Modified Bitumen", "Emulsion", "Fuels"];

const BADGE_CLASS: Record<string, string> = {
  gold: "badge-gold", orange: "badge-orange", info: "badge-info", success: "badge-success", danger: "badge-danger"
};

function ProductCard({ product, onClick }: { product: typeof PRODUCTS[0]; onClick: () => void }) {
  return (
    <div className="glass-card hover-card" style={{ cursor: "pointer", overflow: "hidden" }} onClick={onClick}>
      {/* Color banner */}
      <div style={{ height: 6, background: `linear-gradient(90deg, var(--orange), var(--gold))` }} />
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <span className={`badge ${BADGE_CLASS[product.tagColor] || "badge-info"}`} style={{ marginBottom: 8, display: "inline-flex" }}>{product.tag}</span>
            <h3 style={{ fontFamily: "Sora, sans-serif", fontSize: 16, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>{product.name}</h3>
            <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{product.category}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>From</div>
            <div style={{ fontSize: 18, fontFamily: "Sora, sans-serif", fontWeight: 700, color: "var(--orange)" }}>₹{product.price.toLocaleString()}</div>
            <div style={{ fontSize: 10, color: "var(--muted)" }}>per {product.unit}</div>
          </div>
        </div>
        <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.5, marginBottom: 14 }}>{product.description}</p>
        {/* Quick specs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
          {[
            { label: "Viscosity", value: product.viscosity },
            { label: "Flash Point", value: product.flashPoint },
          ].map(spec => (
            <div key={spec.label} style={{ background: "rgba(10,22,40,0.5)", borderRadius: 6, padding: "8px 10px" }}>
              <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>{spec.label}</div>
              <div style={{ fontSize: 12, color: "var(--white)", fontWeight: 500 }}>{spec.value}</div>
            </div>
          ))}
        </div>
        {/* Available at */}
        <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 4 }}>
          <MapPin size={10} style={{ display: "inline" }} /> {product.availableAt.slice(0, 2).join(", ")}{product.availableAt.length > 2 ? ` +${product.availableAt.length - 2} more` : ""}
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
          <span style={{ fontSize: 12, color: "var(--orange)", display: "flex", alignItems: "center", gap: 4 }}>View Details <ExternalLink size={11} /></span>
        </div>
      </div>
    </div>
  );
}

function ProductDetail({ product, onBack }: { product: typeof PRODUCTS[0]; onBack: () => void }) {
  const [tab, setTab] = useState("specs");
  return (
    <div className="animate-fade-in">
      <button className="btn-secondary" onClick={onBack} style={{ marginBottom: 20, fontSize: 13 }}>
        <ChevronLeft size={14} /> Back to Catalog
      </button>
      <div className="glass-card" style={{ padding: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <span className={`badge ${BADGE_CLASS[product.tagColor] || "badge-info"}`} style={{ marginBottom: 10, display: "inline-flex" }}>{product.tag}</span>
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 26, fontWeight: 700, color: "var(--white)", marginBottom: 6 }}>{product.name}</h2>
            <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 520 }}>{product.description}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 4 }}>Current Price (ex-Panipat)</div>
            <div style={{ fontSize: 32, fontFamily: "Sora, sans-serif", fontWeight: 700, color: "var(--orange)" }}>₹{product.price.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>per {product.unit}</div>
            <button className="btn-primary" style={{ marginTop: 12, fontSize: 13 }}>Request Quotation</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: "1px solid var(--border)", paddingBottom: 0 }}>
          {["specs", "applications", "storage", "refineries"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{
                padding: "10px 18px", border: "none", background: "transparent", cursor: "pointer",
                fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: tab === t ? 600 : 400,
                color: tab === t ? "var(--orange)" : "var(--muted)",
                borderBottom: tab === t ? "2px solid var(--orange)" : "2px solid transparent",
                textTransform: "capitalize", transition: "all 0.2s",
              }}>{t}</button>
          ))}
        </div>

        {tab === "specs" && (
          <div className="animate-fade-in">
            <table className="data-table">
              <thead><tr><th>Property</th><th>Value</th><th>Standard</th></tr></thead>
              <tbody>
                {[
                  { prop: "Absolute Viscosity", val: product.viscosity,       std: "IS:73" },
                  { prop: "Penetration",         val: product.penetration,     std: "IS:1203" },
                  { prop: "Softening Point",     val: product.softeningPoint,  std: "IS:1205" },
                  { prop: "Flash Point",         val: product.flashPoint,      std: "IS:1209" },
                  { prop: "Specific Gravity",    val: product.specificGravity, std: "IS:1202" },
                ].map(row => (
                  <tr key={row.prop}>
                    <td style={{ fontWeight: 500 }}>{row.prop}</td>
                    <td style={{ color: "var(--gold)" }}>{row.val}</td>
                    <td style={{ color: "var(--muted)", fontSize: 12 }}>{row.std}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="btn-secondary" style={{ marginTop: 16, fontSize: 12 }}><Download size={12} /> Download SDS / TDS</button>
          </div>
        )}
        {tab === "applications" && (
          <div className="animate-fade-in" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {product.applications.map((app, i) => (
              <div key={i} style={{ padding: "12px 16px", borderRadius: 8, background: "rgba(255,107,53,0.07)", border: "1px solid rgba(255,107,53,0.15)", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--orange)", flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "var(--white)" }}>{app}</span>
              </div>
            ))}
          </div>
        )}
        {tab === "storage" && (
          <div className="animate-fade-in">
            {[
              { title: "Temperature", icon: Thermometer, tip: "Store heated bitumen between 150–170°C for optimal viscosity. Avoid overheating above 200°C to prevent oxidation." },
              { title: "Tanks",       icon: Package,    tip: "Use insulated MS tanks. HDPE tanks acceptable for emulsions. Capacity should be minimum 1.5x order quantity." },
              { title: "Handling",   icon: Droplet,    tip: "Always wear PPE (heat resistant gloves, face shield). Never add water to hot bitumen. Maintain agitation for emulsions." },
              { title: "Safety",     icon: Info,        tip: "Keep fire extinguishers (CO₂/dry powder) nearby. Ensure proper ventilation. Follow IS:4671 storage guidelines." },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 14, padding: "16px 0", borderBottom: i < 3 ? "1px solid rgba(30,58,95,0.4)" : "none" }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(255,184,0,0.12)", border: "1px solid rgba(255,184,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.icon size={16} color="var(--gold)" />
                </div>
                <div><div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>{item.title}</div><div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>{item.tip}</div></div>
              </div>
            ))}
          </div>
        )}
        {tab === "refineries" && (
          <div className="animate-fade-in">
            {product.availableAt.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid rgba(30,58,95,0.4)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <MapPin size={14} color="var(--orange)" />
                  <span style={{ fontSize: 14, color: "var(--white)" }}>{r} Refinery</span>
                </div>
                <span className="badge badge-success">Available</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);

  const filtered = PRODUCTS.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
  );

  if (selectedProduct) return (
    <div style={{ padding: "32px 36px" }}>
      <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} />
    </div>
  );

  return (
    <div style={{ padding: "32px 36px" }}>
      <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>Product Catalog</h1>
      <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24 }}>Explore IndianOil's complete range of industrial petroleum products</p>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 300 }}>
          <Search size={15} color="var(--muted)" style={{ position: "absolute", left: 12, top: 11 }} />
          <input className="input-field" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              style={{
                padding: "8px 16px", borderRadius: 20, border: `1px solid ${category === cat ? "var(--orange)" : "var(--border)"}`,
                background: category === cat ? "rgba(255,107,53,0.15)" : "transparent",
                color: category === cat ? "var(--orange)" : "var(--muted)", fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif",
              }}>{cat}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {filtered.map(p => <ProductCard key={p.id} product={p} onClick={() => setSelectedProduct(p)} />)}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--muted)" }}>
          <Package size={40} style={{ marginBottom: 12, opacity: 0.3 }} />
          <div>No products found for "{search}"</div>
        </div>
      )}
    </div>
  );
}
