import { useParams, useNavigate } from "react-router-dom";
import { defaultDoctors } from "../data/doctors";
import { doctorAvailability } from "../data/availability";

export default function DoctorProfile() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const id = Number(doctorId);

  const doctor = defaultDoctors.find((d) => d.id === id);
  const availability = doctorAvailability[id] || {};

  return (
    <div className="container mt-4">
      <h2>{doctor?.name}</h2>
      <h5 className="text-muted">{doctor?.specialization}</h5>

      <hr />

      <h4>Available Slots</h4>

      {Object.keys(availability).length === 0 && (
        <p className="text-muted">No availability added by doctor.</p>
      )}

      {Object.entries(availability).map(([date, slots]) => (
        <div key={date} className="card p-3 mb-3 shadow-sm">
          <h5>{date}</h5>
          <div className="d-flex flex-wrap gap-2 mt-2">
            {slots.map((slot) => (
              <span key={slot} className="badge bg-primary p-2 fs-6">
                {slot}
              </span>
            ))}
          </div>

          <button
            className="btn btn-success mt-3"
            onClick={() => navigate(`/patient/book/${id}?date=${date}`)}
          >
            Book for {date}
          </button>
        </div>
      ))}
    </div>
  );
}
