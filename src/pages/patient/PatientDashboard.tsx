import { Link } from "react-router-dom";
const PatientDashboard = () => {
  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
        <a className="navbar-brand fw-bold" href="#">
          RevHealth • Patient
        </a>
        <div className="ms-auto">
          <button className="btn btn-light btn-sm">Logout</button>
        </div>
      </nav>
      <div className="container py-4">
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h4 className="card-title">Welcome, Patient</h4>
            <p className="card-text text-muted">
              Select a service below to continue.
            </p>
          </div>
        </div>
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Book Appointment</h5>
                <p className="text-muted">Find doctors & book slots.</p>
                <Link to="/patient/doctors" className="btn btn-primary w-100">
                  Book Now
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Doctors</h5>
                <p className="text-muted">View all specialists.</p>
                <Link to="/patient/doctors" className="btn btn-success w-100">
                  View Doctors
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Upcoming Appointments</h5>
                <p className="text-muted">See your scheduled visits.</p>
                <Link to="/patient/appointments" className="btn btn-warning w-100">
                  View Appointments
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Medical History</h5>
                <p className="text-muted">View past consultations.</p>
                <Link to="/patient/history" className="btn btn-secondary w-100">
                  View History
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Profile</h5>
                <p className="text-muted">Manage your details.</p>
                <Link to="/patient/profile" className="btn btn-info w-100 text-white">
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;