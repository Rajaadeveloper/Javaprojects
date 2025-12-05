// FILE: BookAppointment.tsx

import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { defaultDoctors } from "../data/doctors";

export default function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const doctor = defaultDoctors.find((d) => d.id === Number(doctorId));

  const [date, setDate] = useState("2025-12-04");
  const [slot, setSlot] = useState("10:00 AM");

  if (!doctor) return <h3 className="container mt-4">Doctor Not Found</h3>;

  const confirmBooking = () => {
    alert(`Appointment Confirmed:\nDoctor: ${doctor.name}\nDate: ${date}\nTime: ${slot}`);
    navigate("/patient/appointments");
  };

  return (
    <div className="container mt-4">
      <h2>Book Appointment</h2>
      <p className="text-muted">Doctor: {doctor.name}</p>

      <div className="card shadow-sm mt-4">
        <div className="card-body">

          <div className="mb-3">
            <label className="form-label">Select Date:</label>
            <select
              className="form-select"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            >
              <option>2025-12-04</option>
              <option>2025-12-05</option>
              <option>2025-12-06</option>
            </select>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Select Time Slot:</label>
            <select
              className="form-select"
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
            >
              <option>10:00 AM</option>
              <option>11:00 AM</option>
              <option>02:00 PM</option>
              <option>04:00 PM</option>
            </select>
          </div>

          <button className="btn btn-success mt-2" onClick={confirmBooking}>
            Confirm Booking
          </button>

        </div>
      </div>
    </div>
  );
}
