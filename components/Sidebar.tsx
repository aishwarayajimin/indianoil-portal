"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, Bot, ClipboardList, Package,
  TrendingUp, FolderKanban, MessageSquare, BarChart3, Brain,
  ChevronRight, LogOut, Bell, User, Flame
} from "lucide-react";

const customerNav = [
  { href: "/customer/dashboard",   label: "Dashboard",           icon: LayoutDashboard },
  { href: "/customer/onboarding",  label: "Registration",        icon: FileText },
  { href: "/customer/ai-assistant",label: "AI Assistant",        icon: Bot },
  { href: "/customer/applications",label: "My Applications",     icon: ClipboardList },
  { href: "/customer/products",    label: "Product Catalog",     icon: Package },
  { href: "/customer/pricing",     label: "Price Discovery",     icon: TrendingUp },
  { href: "/customer/projects",    label: "Project Intelligence",icon: FolderKanban },
  { href: "/customer/complaints",  label: "Complaints",          icon: MessageSquare },
];

const salesNav = [
  { href: "/sales/dashboard", label: "Sales Dashboard",     icon: BarChart3 },
  { href: "/sales/demand",    label: "Demand Intelligence", icon: Brain },
];

interface SidebarProps {
  role: "customer" | "sales";
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = role === "customer" ? customerNav : salesNav;

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: "24px 20px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: "linear-gradient(135deg, var(--orange), var(--gold))",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Flame size={22} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15, color: "var(--white)" }}>IndianOil</div>
            <div style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.5px", textTransform: "uppercase" }}>
              {role === "customer" ? "Customer Portal" : "Sales Portal"}
            </div>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "linear-gradient(135deg, rgba(255,107,53,0.3), rgba(255,184,0,0.3))",
            border: "2px solid var(--orange)", display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <User size={16} color="var(--orange)" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>
              {role === "customer" ? "Rajesh Infra Pvt Ltd" : "Amit Kumar (SO)"}
            </div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              {role === "customer" ? "ID: IOCL-C-001" : "Zone: North India"}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: "12px 12px", flex: 1, overflowY: "auto" }}>
        <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", padding: "8px 8px 4px" }}>
          {role === "customer" ? "Customer Modules" : "Sales Modules"}
        </div>
        {nav.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                borderRadius: 8,
                marginBottom: 2,
                textDecoration: "none",
                background: isActive ? "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(255,184,0,0.08))" : "transparent",
                border: isActive ? "1px solid rgba(255,107,53,0.25)" : "1px solid transparent",
                color: isActive ? "var(--orange)" : "var(--muted)",
                transition: "all 0.2s ease",
              }}
            >
              <Icon size={16} />
              <span style={{ fontSize: 13, fontWeight: isActive ? 600 : 400, flex: 1 }}>{item.label}</span>
              {isActive && <ChevronRight size={14} />}
            </Link>
          );
        })}

        {/* Role Switcher */}
        <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
          <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", padding: "4px 8px 8px" }}>Switch Portal</div>
          <Link
            href={role === "customer" ? "/sales/dashboard" : "/customer/dashboard"}
            style={{
              display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
              borderRadius: 8, textDecoration: "none", color: "var(--muted)",
              border: "1px dashed var(--border)", transition: "all 0.2s ease",
            }}
          >
            {role === "customer" ? <BarChart3 size={16} /> : <LayoutDashboard size={16} />}
            <span style={{ fontSize: 13 }}>{role === "customer" ? "Sales Officer View" : "Customer View"}</span>
          </Link>
        </div>
      </nav>

      {/* Footer */}
      <div style={{ padding: "16px 12px", borderTop: "1px solid var(--border)" }}>
        <button
          onClick={() => router.push("/login")}
          style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%",
            padding: "10px 12px", borderRadius: 8, background: "transparent",
            border: "none", color: "var(--muted)", cursor: "pointer", transition: "all 0.2s",
            fontFamily: "Inter, sans-serif", fontSize: 13,
          }}
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
