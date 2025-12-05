import Sidebar from "../component/common/Sidebar";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: "260px", padding: "20px", width: "100%", background: "#f8f9fa", minHeight: "100vh" }}>
        {children}
      </div>
    </div>
  );
}
