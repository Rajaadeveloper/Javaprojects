import { useState } from "react";

export default function DoctorProfileEdit() {
  const [name, setName] = useState("Dr. Username");
  const [specialization, setSpecialization] = useState("General Physician");
  const [experience, setExperience] = useState(5);
  const [fee, setFee] = useState(500);

  const handleSave = () => {
    alert("Profile updated successfully!");
  };

  return (
    <div className="container mt-4">
      <h3>Edit Profile</h3>

      <div className="card shadow-sm p-4 mt-3">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="mb-3">
          <label className="form-label">Specialization</label>
          <input
            className="form-control"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Experience (Years)</label>
          <input
            type="number"
            className="form-control"
            value={experience}
            onChange={(e) => setExperience(Number(e.target.value))}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Consultation Fee (₹)</label>
          <input
            type="number"
            className="form-control"
            value={fee}
            onChange={(e) => setFee(Number(e.target.value))}
          />
        </div>

        <button className="btn btn-primary" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
}
