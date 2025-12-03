import { useParams, useNavigate } from "react-router-dom";

export default function AppointmentDetails() {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();

  // Since we don't persist appointments yet, show a simple placeholder
  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-3">
        <h4 className="mb-3">Appointment Details</h4>
        <p>Appointment ID: {appointmentId}</p>
        <p>This is a placeholder details view. Implement backend to show real data.</p>
        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}
