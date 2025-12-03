// FILE: DoctorListPage.tsx

import { useNavigate } from "react-router-dom";
import { defaultDoctors } from "../data/doctors";

export default function DoctorListPage() {
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Select a Doctor</h2>
      <p className="text-muted mb-4">Choose a doctor to proceed with appointment booking.</p>

      <div className="row">
        {defaultDoctors.map((doc) => (
          <div className="col-md-6 mb-4" key={doc.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h4 className="card-title">{doc.name}</h4>
                <h6 className="text-muted">{doc.specialization}</h6>

                <p className="mt-2 mb-1">
                  Experience: <b>{doc.experience} yrs</b>
                </p>
                <p className="mb-3">
                  Fee: <b>₹{doc.fee}</b>
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => navigate(`/patient/book/${doc.id}`)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
