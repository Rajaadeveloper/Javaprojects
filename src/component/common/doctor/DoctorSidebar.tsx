import { Link, useLocation } from "react-router-dom";

export default function DoctorSidebar() {
  const location = useLocation();

  const menuItem = (path: string, label: string, icon: string) => (
    <li className="mb-2">
      <Link
        to={path}
        className={`d-flex align-items-center p-2 rounded text-decoration-none 
        ${location.pathname === path ? "bg-primary text-white" : "text-white"}`}
      >
        <span className="me-2">{icon}</span> {label}
      </Link>
    </li>
  );

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "#1B263B",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <h3 className="fw-bold">RevHealth</h3>
      <p className="text-light small">Doctor Portal</p>

      {/* Doctor Info */}
      <div className="d-flex align-items-center bg-dark p-2 rounded mt-3 mb-4">
        <div
          style={{
            width: 40,
            height: 40,
            background: "#4cc9f0",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "bold",
          }}
        >
          D
        </div>

        <div className="ms-2">
          <b>Dr. Username</b>
          <br />
          <small>ID: 2025001</small>
        </div>
      </div>

      <ul className="list-unstyled">
        {menuItem("/doctor/dashboard", "Dashboard", "📊")}
        {menuItem("/doctor/today", "Today's Appointments", "📅")}
        {menuItem("/doctor/upcoming", "Upcoming Appointments", "⏳")}
        {menuItem("/doctor/availability", "Set Availability", "🕒")}
        {menuItem("/doctor/profile", "Profile", "⚙️")}
        {menuItem("/login", "Logout", "🚪")}
      </ul>
    </div>
  );
}
