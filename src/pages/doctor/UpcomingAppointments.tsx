import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Appointment {
  id: number;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  status: string;
}

export default function UpcomingAppointments() {
  const navigate = useNavigate();

  const [appointments] = useState<Appointment[]>([
    {
      id: 1,
      patientId: "patient-101",
      patientName: "Ayesha Khan",
      date: "2025-12-10",
      time: "12:00 PM",
      status: "UPCOMING",
    },
    {
      id: 2,
      patientId: "patient-202",
      patientName: "Vikram Singh",
      date: "2025-12-11",
      time: "03:30 PM",
      status: "UPCOMING",
    },
  ]);

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Upcoming Appointments</h3>

      {appointments.map((apt) => (
        <div key={apt.id} className="card shadow-sm p-3 mb-3">
          <h5>{apt.patientName}</h5>

          <p className="mb-0">{apt.date}</p>
          <p className="mb-2">{apt.time}</p>

          <span className="badge bg-warning text-dark">{apt.status}</span>

          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-success btn-sm">
              Start Consultation
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() =>
                navigate(
                  `/chat/appointment-${apt.id}?role=doctor&id=${apt.patientId}`
                )
              }
            >
              Chat with Patient
            </button>
          </div>
        </div>
      ))}

      {appointments.length === 0 && (
        <p className="text-muted mt-4">No upcoming appointments.</p>
      )}
    </div>
  );
}
