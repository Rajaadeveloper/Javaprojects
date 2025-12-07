//TodayAppointments.tsx

import { useState } from "react";

interface Appointment {
  id: number;
  patientName: string;
  time: string;
  reason: string;
}

export default function TodayAppointments() {
  const [todayAppointments] = useState<Appointment[]>([
    { id: 1, patientName: "Rohit Sharma", time: "10:00 AM", reason: "General Checkup" },
    { id: 2, patientName: "Ananya Rao", time: "11:30 AM", reason: "Skin Allergy" },
    { id: 3, patientName: "Suresh Kumar", time: "02:00 PM", reason: "Follow-up Visit" },
  ]);

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Today's Appointments</h3>

      {todayAppointments.map((apt) => (
        <div key={apt.id} className="card shadow-sm p-3 mb-3">
          <h5>{apt.patientName}</h5>
          <p className="mb-1">⏰ {apt.time}</p>
          <p className="text-muted mb-2">Reason: {apt.reason}</p>
          <button className="btn btn-primary btn-sm">Start Consultation</button>
        </div>
      ))}

      {todayAppointments.length === 0 && (
        <p className="text-muted mt-4">No appointments scheduled for today.</p>
      )}
    </div>
  );
}
