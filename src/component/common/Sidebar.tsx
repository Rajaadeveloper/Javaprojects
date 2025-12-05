import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menuItem = (path: string, label: string, icon?: string) => (
    <li className="mb-2">
      <Link
        to={path}
        className={`d-flex align-items-center p-2 rounded text-decoration-none
          ${location.pathname === path ? "bg-primary text-white" : "text-white"}
        `}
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
        background: "#2b2d42",
        color: "white",
        padding: "20px",
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      <h3 className="fw-bold">RevHealth</h3>
      <p className="text-light small mt-1">Patient Portal</p>

      <div className="d-flex align-items-center bg-dark p-2 rounded mt-3 mb-4">
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "#4cc9f0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "bold",
          }}
        >
          A
        </div>
        <div className="ms-2">
          <b>Alex Patient</b>
          <br />
          <small>ID: 0018868484</small>
        </div>
      </div>

      <ul className="list-unstyled">
        {menuItem("/patient/dashboard", "Dashboard", "📊")}
        {menuItem("/patient/doctors", "Doctors", "🧑‍⚕️")}
        {/* {menuItem("/patient/book", "Book Appointment", "📅")} */}
        {menuItem("/patient/appointments", "My Appointments", "⏱️")}
        {menuItem("/patient/history", "Medical History", "📄")}
        {menuItem("/patient/profile", "Profile", "⚙️")}
        {menuItem("/", "Logout", "🚪")}
      </ul>
    </div>
  );
}
