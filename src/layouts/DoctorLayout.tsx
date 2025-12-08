import DoctorSidebar from "../component/common/doctor/DoctorSidebar";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex" }}>
      <div style={{ width: "260px", position: "fixed", top: 0, left: 0 }}>
        <DoctorSidebar />
      </div>

      <div style={{ flexGrow: 1, marginLeft: "260px" }}>
        {children}
      </div>
    </div>
  );
}
