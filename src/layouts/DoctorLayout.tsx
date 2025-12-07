import DoctorSidebar from "../component/common/doctor/DoctorSidebar";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <DoctorSidebar />
      <div style={{ marginLeft: "260px" }}>{children}</div>
    </div>
  );
}
