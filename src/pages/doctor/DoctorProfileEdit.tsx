import { useState } from "react";

export default function DoctorProfileEdit() {
  // Doctor details
  const [name, setName] = useState("Dr. Username");
  const [email, setEmail] = useState("doctor@example.com");
  const [phone, setPhone] = useState("9876543210");
  const [specialization, setSpecialization] = useState("General Physician");
  const [experience, setExperience] = useState(5);
  const [fee, setFee] = useState(500);
  const [about, setAbout] = useState("Experienced doctor with 5+ years.");

  // Password change
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSaveProfile = () => {
    alert("Profile updated successfully!");
  };

  const handleChangePassword = () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }
    alert("Password updated successfully!");
  };

  return (
    <div className="container mt-4">
      <h3>Edit Profile</h3>

      {/* PROFILE CARD */}
      <div className="card shadow-sm p-4 mt-3">

        {/* Full Name */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Phone */}
        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* Specialization */}
        <div className="mb-3">
          <label className="form-label">Specialization</label>
          <input
            className="form-control"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />
        </div>

        {/* Experience */}
        <div className="mb-3">
          <label className="form-label">Experience (Years)</label>
          <input
            type="number"
            className="form-control"
            value={experience}
            onChange={(e) => setExperience(Number(e.target.value))}
          />
        </div>

        {/* Fee */}
        <div className="mb-3">
          <label className="form-label">Consultation Fee (₹)</label>
          <input
            type="number"
            className="form-control"
            value={fee}
            onChange={(e) => setFee(Number(e.target.value))}
          />
        </div>

        {/* About */}
        <div className="mb-3">
          <label className="form-label">About</label>
          <textarea
            className="form-control"
            rows={3}
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" onClick={handleSaveProfile}>
          Save Changes
        </button>
      </div>

      {/* PASSWORD CHANGE CARD */}
      <div className="card shadow-sm p-4 mt-4 mb-5">
        <h5>Change Password</h5>

        <div className="mb-3">
          <label className="form-label">Old Password</label>
          <input
            type="password"
            className="form-control"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">New Password</label>
          <input
            type="password"
            className="form-control"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Confirm New Password</label>
          <input
            type="password"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-dark" onClick={handleChangePassword}>
          Update Password
        </button>
      </div>
    </div>
  );
}
