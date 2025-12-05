import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { defaultDoctors } from "../data/doctors";

interface Appointment {
  id: number;
  doctorId: number;
  date: string;
  time: string;
  status: string;
}

export default function PatientAppointments() {
  const navigate = useNavigate();

  const [appointments] = useState<Appointment[]>([
    { id: 1, doctorId: 1, date: "2025-12-04", time: "10:00 AM", status: "UPCOMING" },
  ]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Appointments</h2>

      {/* If no appointments */}
      {appointments.length === 0 && (
        <p className="text-muted">No appointments booked yet.</p>
      )}

      {appointments.map((ap) => {
        const doctor = defaultDoctors.find((d) => d.id === ap.doctorId);

        return (
          <div key={ap.id} className="card shadow-sm mb-3">
            <div className="card-body">
              <h4>{doctor?.name}</h4>
              <p className="text-muted">{doctor?.specialization}</p>

              <p>
                <b>Date:</b> {ap.date}<br />
                <b>Time:</b> {ap.time}
              </p>

              <span className="badge bg-warning text-dark">{ap.status}</span>

              <button
                className="btn btn-outline-primary mt-3"
                onClick={() => navigate(`/patient/appointments/${ap.id}`)}
              >
                View Details
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
