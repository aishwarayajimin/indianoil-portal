import Sidebar from "@/components/Sidebar";

export default function SalesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar role="sales" />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
