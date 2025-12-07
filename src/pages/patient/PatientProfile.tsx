import { useState } from "react";

export default function PatientProfile() {
  const [fullName, setFullName] = useState("Alex Patient");
  const [email, setEmail] = useState("alex@example.com");
  const [phone, setPhone] = useState("9876543210");

  // Password Change States
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleProfileSave = () => {
    alert("Profile updated successfully (Dummy for now)");
  };

  const handlePasswordChange = () => {
    if (!oldPass || !newPass || !confirmPass) {
      alert("Please fill all fields");
      return;
    }
    if (newPass !== confirmPass) {
      alert("New password and Confirm password do not match!");
      return;
    }

    alert("Password changed successfully (Dummy for now)");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">My Profile</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h5>Personal Details</h5>

        <div className="mt-3">
          <label className="form-label">Full Name</label>
          <input
            className="form-control"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="mt-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mt-3">
          <label className="form-label">Phone</label>
          <input
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <button className="btn btn-primary mt-3" onClick={handleProfileSave}>
          Save Changes
        </button>
      </div>

      {/* 🔐 Change Password Section */}
      <div className="card shadow-sm p-4">
        <h5>Change Password</h5>

        <div className="mt-3">
          <label className="form-label">Old Password</label>
          <input
            type="password"
            className="form-control"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
          />
        </div>

        <div className="mt-3">
          <label className="form-label">New Password</label>
          <input
            type="password"
            className="form-control"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />
        </div>

        <div className="mt-3">
          <label className="form-label">Confirm New Password</label>
          <input
            type="password"
            className="form-control"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />
        </div>

        <button className="btn btn-success mt-3" onClick={handlePasswordChange}>
          Update Password
        </button>
      </div>
    </div>
  );
}
