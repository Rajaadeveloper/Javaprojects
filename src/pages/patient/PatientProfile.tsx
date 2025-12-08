import { useState } from "react";

export default function PatientProfile() {
  const [profile, setProfile] = useState({
    fullName: "Alex Patient",
    email: "alex@example.com",
    phone: "9876543210",
    gender: "Male",
    dob: "2000-05-11",
    address: "Hyderabad, India",
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: any) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: any) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    alert("Profile Updated (backend integration pending)");
  };

  const changePassword = () => {
    alert("Password Updated (backend integration pending)");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Profile</h2>

      <div className="card shadow-sm p-4 mb-4">
        <h4>Personal Details</h4>

        <label className="mt-3">Full Name</label>
        <input className="form-control"
          name="fullName"
          value={profile.fullName}
          onChange={handleChange}
        />

        <label className="mt-3">Email</label>
        <input className="form-control"
          name="email"
          value={profile.email}
          onChange={handleChange}
        />

        <label className="mt-3">Phone</label>
        <input className="form-control"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
        />

        <label className="mt-3">Gender</label>
        <select
          className="form-select"
          name="gender"
          value={profile.gender}
          onChange={handleChange}
        >
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label className="mt-3">Date of Birth</label>
        <input
          type="date"
          className="form-control"
          name="dob"
          value={profile.dob}
          onChange={handleChange}
        />

        <label className="mt-3">Address</label>
        <textarea
          className="form-control"
          rows={2}
          name="address"
          value={profile.address}
          onChange={handleChange}
        />

        <button className="btn btn-primary w-100 mt-4" onClick={saveProfile}>
          Save Changes
        </button>
      </div>

      <div className="card shadow-sm p-4">
        <h4>Change Password</h4>

        <label className="mt-3">Old Password</label>
        <input
          type="password"
          className="form-control"
          name="oldPassword"
          onChange={handlePasswordChange}
        />

        <label className="mt-3">New Password</label>
        <input
          type="password"
          className="form-control"
          name="newPassword"
          onChange={handlePasswordChange}
        />

        <label className="mt-3">Confirm Password</label>
        <input
          type="password"
          className="form-control"
          name="confirmPassword"
          onChange={handlePasswordChange}
        />

        <button className="btn btn-dark w-100 mt-4" onClick={changePassword}>
          Update Password
        </button>
      </div>
    </div>
  );
}
