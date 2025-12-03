// FILE: PatientAppointments.tsx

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
      <h2>My Appointments</h2>

      {appointments.map((ap) => {
        const doctor = defaultDoctors.find((d) => d.id === ap.doctorId);

        return (
          <div key={ap.id} className="card shadow-sm mt-3">
            <div className="card-body">
              <h4>{doctor?.name}</h4>
              <h6 className="text-muted">{doctor?.specialization}</h6>

              <p className="mt-2">
                Date: <b>{ap.date}</b> <br />
                Time: <b>{ap.time}</b>
              </p>

              <span className="badge bg-warning text-dark">{ap.status}</span> <br />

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
