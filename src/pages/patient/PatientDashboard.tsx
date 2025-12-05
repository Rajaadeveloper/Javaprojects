import { Link } from "react-router-dom";
import { useAppointments } from "../../context/AppointmentContext";

const PatientDashboard = () => {
  const { appointments } = useAppointments();

  const upcoming = appointments.filter(a => a.status === "UPCOMING").length;
  const completed = appointments.filter(a => a.status === "COMPLETED").length;
  const records = 3; // you can calculate from backend later

  const nextApt = appointments.find(a => a.status === "UPCOMING");

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Top Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <a className="navbar-brand fw-bold">RevHealth • Patient</a>
        <div className="ms-auto">
          <button className="btn btn-light btn-sm">Logout</button>
        </div>
      </nav>

      <div className="container py-4">

        {/* Welcome */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h4>Welcome, Patient</h4>
            <p className="text-muted">Here’s a quick summary of your activity.</p>
          </div>
        </div>

        {/* Simple Summary Cards */}
        <div className="row mb-4">

          <div className="col-md-4">
            <div className="card shadow-sm text-center p-3">
              <h5>Upcoming</h5>
              <p className="display-6">{upcoming}</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm text-center p-3">
              <h5>Completed</h5>
              <p className="display-6">{completed}</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm text-center p-3">
              <h5>Medical Records</h5>
              <p className="display-6">{records}</p>
            </div>
          </div>

        </div>

        {/* Next Appointment */}
        <div className="card shadow-sm p-3">
          <h5 className="mb-3">Next Appointment</h5>

          {!nextApt ? (
            <p className="text-muted">
              No upcoming appointments.{" "}
              <Link to="/patient/doctors">Book now</Link>.
            </p>
          ) : (
            <div>
              <p><b>Date:</b> {nextApt.date}</p>
              <p><b>Time:</b> {nextApt.time}</p>
              <Link
                to={`/patient/appointments/${nextApt.id}`}
                className="btn btn-primary btn-sm"
              >
                View Details
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default PatientDashboard;
