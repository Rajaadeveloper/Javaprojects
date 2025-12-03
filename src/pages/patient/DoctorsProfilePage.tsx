// FILE: DoctorProfile.tsx

import { useParams, useNavigate } from "react-router-dom";
import { defaultDoctors } from "../data/doctors";

export default function DoctorProfile() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const doctor = defaultDoctors.find(d => d.id === Number(doctorId));

  if (!doctor) return <h3 className="container mt-4">Doctor Not Found</h3>;

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h2>{doctor.name}</h2>
          <h5 className="text-muted">{doctor.specialization}</h5>

          <p className="mt-3">Experience: <b>{doctor.experience} years</b></p>
          <p>Consultation Fee: <b>₹{doctor.fee}</b></p>

          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate(`/patient/book/${doctor.id}`)}
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
