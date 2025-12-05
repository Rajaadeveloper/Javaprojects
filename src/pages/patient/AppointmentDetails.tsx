import { useParams, useNavigate } from "react-router-dom";
import { defaultDoctors } from "../data/doctors";

export default function AppointmentDetails() {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const navigate = useNavigate();
  const appointment = {
    id: appointmentId,
    doctorId: 1,
    date: "2025-12-04",
    time: "10:00 AM",
    status: "UPCOMING",
  };

  const doctor = defaultDoctors.find((d) => d.id === appointment.doctorId);

  return (
    <div className="container mt-5">
      <div className="card shadow p-4" style={{ maxWidth: "600px", margin: "auto" }}>
        <h3 className="mb-3 text-center">Appointment Details</h3>

        <p><b>Appointment ID:</b> {appointmentId}</p>
        <p><b>Doctor:</b> {doctor?.name}</p>
        <p><b>Specialization:</b> {doctor?.specialization}</p>
        <p><b>Date:</b> {appointment.date}</p>
        <p><b>Time:</b> {appointment.time}</p>
        <p>
          <b>Status:</b> 
          <span className="badge bg-warning text-dark ms-2">{appointment.status}</span>
        </p>

        <hr />
        <p className="text-success fw-bold">Booking Successful ✔</p>

        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </div>
  );
}
