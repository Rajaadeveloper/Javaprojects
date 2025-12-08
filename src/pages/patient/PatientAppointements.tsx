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

        {appointments.length === 0 && (
          <p className="text-muted">No appointments booked yet.</p>
        )}

        {appointments.map((ap) => {
          const doctor = defaultDoctors.find(d => d.id === ap.doctorId);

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

                <div className="mt-3 d-flex gap-2">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(`/patient/appointments/${ap.id}`)}
                  >
                    View Details
                  </button>

                  {/* 🟢 Chat Button */}
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      navigate(`/chat/appointment-${ap.id}?role=patient&id=patient-1`)
                    }
                  >
                    Chat with Doctor
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
