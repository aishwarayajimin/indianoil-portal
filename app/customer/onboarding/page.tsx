"use client";
import { useState } from "react";
import { Building2, FileText, Package, Upload, Check, ChevronRight, AlertCircle, X } from "lucide-react";

const STEPS = ["Basic Details", "Business Info", "Product Selection", "Document Upload", "Review & Submit"];

const PRODUCTS_LIST = ["Bitumen VG-10", "Bitumen VG-30", "Bitumen VG-40", "CRMB-60", "Bitumen Emulsion SS-1", "HSD", "LDO", "Furnace Oil", "LSHS"];

const DOCS_BASE = ["GST Registration Certificate", "PAN Card (Company)", "Incorporation Certificate", "Cancelled Cheque", "Address Proof"];
const DOCS_BITUMEN = ["Road Construction License / NHAI Registration", "Site Address & Project Details"];
const DOCS_FUEL = ["Form-16 Declaration (>2000L/month)", "Environmental Clearance (if applicable)"];
const DOCS_CREDIT = ["Last 2 Years ITR", "CIBIL / Credit Report", "Bank Statement (6 months)"];

const CUSTOMER_TYPES = ["Road Contractor", "Government / PSU", "Infrastructure Company", "Mining Company", "Industrial Plant", "Other"];

function StepIndicator({ step, current }: { step: number; current: number }) {
  const done = step < current;
  const active = step === current;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}>
      {step < STEPS.length - 1 && (
        <div style={{
          position: "absolute", top: 18, left: "50%", right: "-50%", height: 2,
          background: done ? "linear-gradient(90deg, var(--orange), var(--gold))" : "var(--border)",
          transition: "background 0.4s",
        }} />
      )}
      <div style={{
        width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        background: done ? "linear-gradient(135deg, var(--orange), var(--gold))" : active ? "rgba(255,107,53,0.15)" : "var(--navy-card)",
        border: active ? "2px solid var(--orange)" : done ? "none" : "2px solid var(--border)",
        fontWeight: 700, fontSize: 13, color: done ? "white" : active ? "var(--orange)" : "var(--muted)",
        transition: "all 0.3s", position: "relative", zIndex: 1,
      }}>
        {done ? <Check size={16} /> : step + 1}
      </div>
      <div style={{ fontSize: 10, color: active ? "var(--orange)" : done ? "var(--gold)" : "var(--muted)", marginTop: 6, fontWeight: 600, textAlign: "center", whiteSpace: "nowrap" }}>
        {STEPS[step]}
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    companyName: "", type: "", email: "", phone: "", state: "",
    gstin: "", pan: "", bankName: "", accountNo: "", ifsc: "",
    products: [] as string[], creditRequired: false,
    uploadedDocs: {} as Record<string, boolean>,
  });
  const [gstinError, setGstinError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const requiredDocs = [
    ...DOCS_BASE,
    ...(form.products.some(p => p.includes("Bitumen") || p.includes("CRMB")) ? DOCS_BITUMEN : []),
    ...(form.products.some(p => ["HSD", "LDO", "Furnace Oil", "LSHS"].includes(p)) ? DOCS_FUEL : []),
    ...(form.creditRequired ? DOCS_CREDIT : []),
  ];

  const validateGSTIN = (v: string) => {
    const pattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (v && !pattern.test(v)) setGstinError("Invalid GSTIN format (e.g. 27AAJCR1234B1Z5)");
    else setGstinError("");
  };

  const toggleProduct = (p: string) => {
    setForm(f => ({ ...f, products: f.products.includes(p) ? f.products.filter(x => x !== p) : [...f.products, p] }));
  };

  const simulateUpload = (doc: string) => {
    setForm(f => ({ ...f, uploadedDocs: { ...f.uploadedDocs, [doc]: true } }));
  };

  if (submitted) return (
    <div style={{ padding: "60px 36px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh" }}>
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "2px solid #10B981", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
        <Check size={36} color="#10B981" />
      </div>
      <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 8 }}>Application Submitted!</h2>
      <p style={{ color: "var(--muted)", fontSize: 15, marginBottom: 8 }}>Your Application ID: <strong style={{ color: "var(--orange)" }}>APP-2024-005</strong></p>
      <p style={{ color: "var(--muted)", fontSize: 14, textAlign: "center", maxWidth: 400 }}>Our team will review your application within 5–7 working days. You'll receive email updates at each stage.</p>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => { setSubmitted(false); setStep(0); }}>Start New Application</button>
    </div>
  );

  return (
    <div style={{ padding: "32px 36px" }}>
      <h1 style={{ fontFamily: "Sora, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>Customer Registration</h1>
      <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>Complete all 5 steps to register for industrial fuel procurement</p>

      {/* Stepper */}
      <div style={{ display: "flex", marginBottom: 40, padding: "20px 24px" }} className="glass-card">
        {STEPS.map((_, i) => <StepIndicator key={i} step={i} current={step} />)}
      </div>

      <div className="glass-card" style={{ padding: 32, maxWidth: 720 }}>
        {/* Step 0 */}
        {step === 0 && (
          <div className="animate-fade-in">
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 18, fontWeight: 600, color: "var(--white)", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}><Building2 size={18} color="var(--orange)" /> Basic Details</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Company / Entity Name", key: "companyName", placeholder: "e.g. Rajesh Infrastructure Pvt Ltd" },
                { label: "Email Address", key: "email", placeholder: "official@company.com", type: "email" },
                { label: "Mobile Number", key: "phone", placeholder: "+91 98765 43210" },
                { label: "State", key: "state", placeholder: "e.g. Maharashtra" },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{field.label}</label>
                  <input className="input-field" type={field.type || "text"} placeholder={field.placeholder}
                    value={(form as any)[field.key]} onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))} />
                </div>
              ))}
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Customer Type</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {CUSTOMER_TYPES.map(t => (
                    <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))}
                      style={{
                        padding: "7px 14px", borderRadius: 20, border: `1px solid ${form.type === t ? "var(--orange)" : "var(--border)"}`,
                        background: form.type === t ? "rgba(255,107,53,0.15)" : "transparent",
                        color: form.type === t ? "var(--orange)" : "var(--muted)", fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif",
                      }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 18, fontWeight: 600, color: "var(--white)", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}><FileText size={18} color="var(--orange)" /> Business Information</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>GSTIN</label>
                <input className="input-field" placeholder="27AAJCR1234B1Z5" value={form.gstin}
                  onChange={e => { setForm(f => ({ ...f, gstin: e.target.value.toUpperCase() })); validateGSTIN(e.target.value.toUpperCase()); }} />
                {gstinError && <div style={{ fontSize: 11, color: "#EF4444", marginTop: 4 }}>{gstinError}</div>}
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>PAN Number</label>
                <input className="input-field" placeholder="AAJCR1234B" value={form.pan}
                  onChange={e => setForm(f => ({ ...f, pan: e.target.value.toUpperCase() }))} maxLength={10} />
              </div>
              {[
                { label: "Bank Name", key: "bankName", placeholder: "State Bank of India" },
                { label: "Account Number", key: "accountNo", placeholder: "XXXXXXXXXXXX" },
                { label: "IFSC Code", key: "ifsc", placeholder: "SBIN0001234" },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{field.label}</label>
                  <input className="input-field" placeholder={field.placeholder} value={(form as any)[field.key]} onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))} />
                </div>
              ))}
              <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 10 }}>
                <input type="checkbox" id="credit" checked={form.creditRequired} onChange={e => setForm(f => ({ ...f, creditRequired: e.target.checked }))} style={{ width: 16, height: 16, accentColor: "var(--orange)" }} />
                <label htmlFor="credit" style={{ fontSize: 13, color: "var(--white)", cursor: "pointer" }}>I require credit facility (additional documents required)</label>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 18, fontWeight: 600, color: "var(--white)", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}><Package size={18} color="var(--orange)" /> Product Selection</h2>
            <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 20 }}>Select all products you require. Document requirements will update dynamically.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {PRODUCTS_LIST.map(p => (
                <button key={p} onClick={() => toggleProduct(p)}
                  style={{
                    padding: "12px 14px", borderRadius: 8, textAlign: "left", cursor: "pointer", fontFamily: "Inter, sans-serif",
                    border: `1px solid ${form.products.includes(p) ? "var(--orange)" : "var(--border)"}`,
                    background: form.products.includes(p) ? "rgba(255,107,53,0.12)" : "var(--navy-card)",
                    color: form.products.includes(p) ? "var(--orange)" : "var(--muted)", fontSize: 13, transition: "all 0.2s",
                  }}>
                  {form.products.includes(p) && <Check size={12} style={{ display: "inline", marginRight: 6 }} />}
                  {p}
                </button>
              ))}
            </div>
            {form.products.length > 0 && (
              <div style={{ marginTop: 20, padding: "12px 16px", borderRadius: 8, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <div style={{ fontSize: 12, color: "#10B981", fontWeight: 600, marginBottom: 6 }}>Selected: {form.products.length} product(s)</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {form.products.map(p => <span key={p} className="badge badge-success">{p}</span>)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 18, fontWeight: 600, color: "var(--white)", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}><Upload size={18} color="var(--orange)" /> Document Upload</h2>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <AlertCircle size={14} color="var(--gold)" />
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{requiredDocs.length} documents required based on your product selection and credit preference</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {requiredDocs.map((doc, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 16px", borderRadius: 8,
                  background: form.uploadedDocs[doc] ? "rgba(16,185,129,0.08)" : "var(--navy-card)",
                  border: `1px solid ${form.uploadedDocs[doc] ? "rgba(16,185,129,0.3)" : "var(--border)"}`,
                  transition: "all 0.3s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 6, background: form.uploadedDocs[doc] ? "rgba(16,185,129,0.15)" : "rgba(30,58,95,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {form.uploadedDocs[doc] ? <Check size={14} color="#10B981" /> : <FileText size={14} color="var(--muted)" />}
                    </div>
                    <span style={{ fontSize: 13, color: form.uploadedDocs[doc] ? "var(--white)" : "var(--muted)" }}>{doc}</span>
                  </div>
                  {!form.uploadedDocs[doc] ? (
                    <button onClick={() => simulateUpload(doc)} className="btn-secondary" style={{ padding: "6px 14px", fontSize: 12 }}>
                      <Upload size={12} /> Upload
                    </button>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#10B981" }}>
                      <Check size={12} /> Uploaded
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div className="animate-fade-in">
            <h2 style={{ fontFamily: "Sora, sans-serif", fontSize: 18, fontWeight: 600, color: "var(--white)", marginBottom: 20 }}>Review & Submit</h2>
            {[
              { label: "Company Name", value: form.companyName || "—" },
              { label: "Customer Type", value: form.type || "—" },
              { label: "Email", value: form.email || "—" },
              { label: "State", value: form.state || "—" },
              { label: "GSTIN", value: form.gstin || "—" },
              { label: "PAN", value: form.pan || "—" },
              { label: "Products", value: form.products.join(", ") || "—" },
              { label: "Credit Required", value: form.creditRequired ? "Yes" : "No" },
              { label: "Documents Uploaded", value: `${Object.values(form.uploadedDocs).filter(Boolean).length} / ${requiredDocs.length}` },
            ].map((row, i) => (
              <div key={i} style={{ display: "flex", padding: "10px 0", borderBottom: "1px solid rgba(30,58,95,0.4)" }}>
                <span style={{ fontSize: 13, color: "var(--muted)", width: 200, flexShrink: 0 }}>{row.label}</span>
                <span style={{ fontSize: 13, color: "var(--white)", fontWeight: 500 }}>{row.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32 }}>
          <button className="btn-secondary" onClick={() => setStep(s => Math.max(0, s - 1))} style={{ visibility: step === 0 ? "hidden" : "visible" }}>Back</button>
          {step < STEPS.length - 1 ? (
            <button className="btn-primary" onClick={() => setStep(s => s + 1)}>
              Continue <ChevronRight size={14} />
            </button>
          ) : (
            <button className="btn-primary" onClick={() => setSubmitted(true)}>
              <Check size={14} /> Submit Application
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
