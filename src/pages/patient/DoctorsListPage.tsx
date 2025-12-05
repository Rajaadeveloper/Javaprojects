import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { defaultDoctors } from "../data/doctors";
import type { Doctor } from "../data/doctors";

export default function DoctorListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("ALL");
  const [minExp, setMinExp] = useState(0);
  const [maxFee, setMaxFee] = useState(1000);
  
  const specializations = [
    "ALL",
    ...new Set(defaultDoctors.map((d) => d.specialization)),
  ];

  const filteredDoctors = defaultDoctors.filter((doc: Doctor) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesSpecialization =
      specialization === "ALL" || doc.specialization === specialization;

    return (
      matchesSearch &&
      matchesSpecialization &&
      doc.experience >= minExp &&
      doc.fee <= maxFee
    );
  });

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Find a Doctor</h2>

      {/* Filters */}
      <div className="card p-3 shadow-sm mb-4">
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label">Search Doctor</label>
            <input
              className="form-control"
              placeholder="Enter doctor name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Specialization</label>
            <select
              className="form-select"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            >
              {specializations.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Minimum Experience</label>
            <input
              type="number"
              className="form-control"
              value={minExp}
              onChange={(e) => setMinExp(Number(e.target.value))}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Max Fee</label>
            <input
              type="number"
              className="form-control"
              value={maxFee}
              onChange={(e) => setMaxFee(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Doctor Cards */}
      <div className="row">
        {filteredDoctors.length === 0 && (
          <p className="text-muted text-center">No matching doctors found.</p>
        )}

        {filteredDoctors.map((doc) => (
          <div className="col-md-4 mb-4" key={doc.id}>
            <div className="card shadow-sm p-3">
              <h4>{doc.name}</h4>
              <h6 className="text-muted">{doc.specialization}</h6>

              <p className="mt-2">
                Experience: <b>{doc.experience} yrs</b><br />
                Fee: <b>₹{doc.fee}</b>
              </p>

              <button
                className="btn btn-primary mt-2"
                onClick={() => navigate(`/patient/doctors/${doc.id}`)}
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
