import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { doctorAvailability } from "../data/availability";

export default function BookAppointment() {
  const { doctorId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const id = Number(doctorId);
  const preSelectedDate = searchParams.get("date") || "";

  const [selectedDate, setSelectedDate] = useState(preSelectedDate);
  const [selectedTime, setSelectedTime] = useState("");

  const availability = doctorAvailability[id] || {};

  const times = selectedDate ? availability[selectedDate] || [] : [];

  const confirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select date & time");
      return;
    }

    alert(
      `Appointment booked for Doctor ${id} on ${selectedDate} at ${selectedTime}`
    );

    navigate("/patient/appointments");
  };

  return (
    <div className="container mt-4">
      <h2>Book Appointment</h2>

      <div className="card shadow-sm p-4">
        <label className="fw-bold">Select Date:</label>
        <select
          className="form-select mb-3"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        >
          <option value="">-- Select Date --</option>

          {Object.keys(availability).map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>
        <label className="fw-bold">Select Time:</label>
        <select
          className="form-select mb-3"
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          disabled={times.length === 0}
        >
          <option value="">-- Select Time --</option>

          {times.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <button className="btn btn-success w-100" onClick={confirmBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
