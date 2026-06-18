"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Flame, Eye, EyeOff, Building2, User, ArrowRight, Shield, Zap, Globe } from "lucide-react";

const DEMO_ACCOUNTS = [
  { role: "customer", label: "Customer Portal", email: "customer@rajeshinfra.com", password: "demo1234", description: "Rajesh Infrastructure Pvt Ltd", color: "var(--orange)", icon: Building2 },
  { role: "sales",    label: "Sales Officer Portal", email: "amit.kumar@indianoil.in", password: "demo1234", description: "North Zone Sales Officer", color: "var(--gold)", icon: User },
];

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<"customer" | "sales">("customer");
  const [email, setEmail]       = useState("customer@rajeshinfra.com");
  const [password, setPassword] = useState("demo1234");
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const handleRoleSelect = (role: "customer" | "sales") => {
    setSelectedRole(role);
    const acc = DEMO_ACCOUNTS.find(a => a.role === role)!;
    setEmail(acc.email);
    setPassword("demo1234");
    setError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 1200));
    const acc = DEMO_ACCOUNTS.find(a => a.role === selectedRole);
    if (acc && email === acc.email && password === "demo1234") {
      router.push(selectedRole === "customer" ? "/customer/dashboard" : "/sales/dashboard");
    } else {
      setError("Invalid credentials. Use demo credentials shown above.");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--navy)", display: "flex", position: "relative", overflow: "hidden" }}>
      {/* Background blobs */}
      <div style={{ position: "absolute", top: "-200px", right: "-200px", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-200px", left: "-200px", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,184,0,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Left Panel — Branding */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        padding: "60px 40px", position: "relative",
        borderRight: "1px solid var(--border)",
        background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
      }}>
        {/* Logo */}
        <div style={{ marginBottom: 48, textAlign: "center" }}>
          <div style={{
            width: 72, height: 72, borderRadius: 18, margin: "0 auto 16px",
            background: "linear-gradient(135deg, var(--orange), var(--gold))",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 40px rgba(255,107,53,0.4)",
          }}>
            <Flame size={36} color="white" />
          </div>
          <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 28, fontWeight: 800, color: "var(--white)", marginBottom: 4 }}>
            Indian<span style={{ background: "linear-gradient(135deg, var(--orange), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Oil</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 13, letterSpacing: "0.5px" }}>Industrial Fuels Division</p>
        </div>

        {/* Feature highlights */}
        <div style={{ maxWidth: 360, width: "100%" }}>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 22, fontWeight: 700, color: "var(--white)", marginBottom: 8, lineHeight: 1.3 }}>
            AI-Powered Fuel Procurement Platform
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.6, marginBottom: 32 }}>
            Seamlessly manage procurement, track applications, discover prices, and forecast demand — all in one intelligent platform.
          </p>
          {[
            { icon: Zap,    color: "var(--orange)", title: "Smart Price Discovery", desc: "Compare prices across 6 refineries instantly" },
            { icon: Shield, color: "var(--gold)",   title: "Secure & Compliant",    desc: "GST/PAN validated, end-to-end encrypted" },
            { icon: Globe,  color: "#3B82F6",        title: "Pan-India Coverage",    desc: "All 6 refineries, 28+ states covered" },
          ].map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 20, alignItems: "flex-start" }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${f.color}22`, border: `1px solid ${f.color}44`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <f.icon size={16} color={f.color} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)", marginBottom: 2 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tag */}
        <div style={{ position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>A Maharatna Company · Government of India Enterprise</span>
        </div>
      </div>

      {/* Right Panel — Login Form */}
      <div style={{ width: 480, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 48px" }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>Welcome back</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>Sign in to your portal</p>

          {/* Role Selector */}
          <div style={{ display: "flex", gap: 8, marginBottom: 28, background: "var(--navy-card)", borderRadius: 10, padding: 4 }}>
            {DEMO_ACCOUNTS.map(acc => (
              <button
                key={acc.role}
                onClick={() => handleRoleSelect(acc.role as "customer" | "sales")}
                style={{
                  flex: 1, padding: "10px 8px", borderRadius: 8, outline: "none", cursor: "pointer",
                  background: selectedRole === acc.role ? "linear-gradient(135deg, rgba(255,107,53,0.2), rgba(255,184,0,0.1))" : "transparent",
                  border: selectedRole === acc.role ? "1px solid rgba(255,107,53,0.4)" : "1px solid transparent",
                  color: selectedRole === acc.role ? "var(--orange)" : "var(--muted)",
                  fontSize: 12, fontWeight: 600, fontFamily: "Inter, sans-serif", transition: "all 0.2s",
                }}
              >
                <acc.icon size={14} style={{ display: "inline", marginRight: 6 }} />
                {acc.label}
              </button>
            ))}
          </div>

          {/* Demo credentials hint */}
          <div style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 8, padding: "10px 14px", marginBottom: 24 }}>
            <div style={{ fontSize: 11, color: "#3B82F6", fontWeight: 600, marginBottom: 4 }}>DEMO CREDENTIALS (auto-filled)</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Email: <span style={{ color: "var(--white)" }}>{DEMO_ACCOUNTS.find(a=>a.role===selectedRole)?.email}</span></div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Password: <span style={{ color: "var(--white)" }}>demo1234</span></div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Email / User ID</label>
              <input className="input-field" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required />
            </div>
            <div style={{ marginBottom: 24, position: "relative" }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Password</label>
              <input className="input-field" type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required style={{ paddingRight: 40 }} />
              <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ position: "absolute", right: 12, bottom: 11, background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}>
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {error && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#EF4444" }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px 20px", fontSize: 15 }} disabled={loading}>
              {loading ? (
                <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              ) : (
                <><span>Sign In to {selectedRole === "customer" ? "Customer" : "Sales"} Portal</span><ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: 11, color: "var(--muted)", marginTop: 24 }}>
            Secure portal · IndianOil Corporation Limited © 2024
          </p>
        </div>
      </div>
    </div>
  );
}
