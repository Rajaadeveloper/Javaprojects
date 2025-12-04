import { useParams, useNavigate } from "react-router-dom";

export default function AppointmentDetails() {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-3">
        <h4 className="mb-3">Appointment Details</h4>
        <p>Appointment ID: {appointmentId}</p>
        <p>Booking Sucessfull</p>
        <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}
