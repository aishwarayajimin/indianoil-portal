import Sidebar from "@/components/Sidebar";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="customer" />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
