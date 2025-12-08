import { useNavigate } from "react-router-dom";

export default function DoctorDashboard() {
  const navigate = useNavigate();

  const today = 3;
  const upcoming = 5;
  const completed = 27;
  const earnings = 14500;

  return (
    <div style={{ padding: "20px", background: "#F5F6FA", minHeight: "100vh" }}>

      <nav className="navbar navbar-dark bg-dark px-4 mb-3">
        <h4 className="text-white m-0">RevHealth • Doctor</h4>
        <button className="btn btn-light btn-sm" onClick={() => navigate("/login")}>
          Logout
        </button>
      </nav>

      <h3>Welcome, Doctor</h3>
      <p className="text-muted">Here’s your activity summary.</p>
      
      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Today's Appointments</h6>
            <h3>{today}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Upcoming</h6>
            <h3>{upcoming}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Completed</h6>
            <h3>{completed}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Total Earnings</h6>
            <h3>₹{earnings}</h3>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h5>Today's Appointments</h5>
            <button
              className="btn btn-primary w-100 mt-2"
              onClick={() => navigate("/doctor/today")}
            >
              View Today
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h5>Upcoming Appointments</h5>
            <button
              className="btn btn-success w-100 mt-2"
              onClick={() => navigate("/doctor/upcoming")}
            >
              View Upcoming
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-center">
            <h5>Set Availability</h5>
            <button
              className="btn btn-secondary w-100 mt-2"
              onClick={() => navigate("/doctor/availability")}
            >
              Update Slots
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}
