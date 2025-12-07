import { useState } from "react";

interface Slot {
  id: string;
  date: string;
  time: string;
}

export default function DoctorAvailability() {
  const [date, setDate] = useState("");
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);

  const generateId = () => Date.now().toString() + Math.random();

  // Convert "HH:MM" → minutes
  const toMinutes = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  const generateSlots = () => {
    if (!date || !fromTime || !toTime) {
      alert("Please select date, from time, and to time!");
      return;
    }

    const start = toMinutes(fromTime);
    const end = toMinutes(toTime);

    if (start >= end) {
      alert("End time must be greater than start time!");
      return;
    }

    const newSlots: Slot[] = [];
    for (let t = start; t <= end; t += 30) {
      const h = Math.floor(t / 60).toString().padStart(2, "0");
      const m = (t % 60).toString().padStart(2, "0");
      newSlots.push({
        id: generateId(),
        date,
        time: `${h}:${m}`,
      });
    }

    setSlots([...slots, ...newSlots]);
    setFromTime("");
    setToTime("");
  };

  const removeSlot = (id: string) => {
    setSlots(slots.filter((s) => s.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Set Availability</h2>

      <div className="card p-3 shadow-sm mb-4">
        <div className="row g-3">

          <div className="col-md-4">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">From</label>
            <input
              type="time"
              className="form-control"
              value={fromTime}
              onChange={(e) => setFromTime(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">To</label>
            <input
              type="time"
              className="form-control"
              value={toTime}
              onChange={(e) => setToTime(e.target.value)}
            />
          </div>

          <div className="col-md-2 d-flex align-items-end">
            <button className="btn btn-primary w-100" onClick={generateSlots}>
              Add Slots
            </button>
          </div>

        </div>
      </div>

      <h4>Your Availability</h4>

      {slots.length === 0 && (
        <p className="text-muted mt-2">No slots added yet.</p>
      )}

      <div className="mt-3">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="d-flex justify-content-between align-items-center card p-2 mb-2 shadow-sm"
            style={{ maxWidth: "400px" }}
          >
            <span>
              📅 {slot.date} — ⏰ {slot.time}
            </span>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => removeSlot(slot.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
