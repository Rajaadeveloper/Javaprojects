import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function DoctorProfileEdit() {
  const userId = localStorage.getItem("userId");

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    fee: "",
    about: "",
  });

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await API.get(`/doctor/${userId}`);
        setProfile(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load doctor profile");
      }
    };
    loadData();
  }, [userId])
  const handleSaveProfile = async () => {
    try {
      await API.put(`/doctor/${userId}`, profile);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile!");
    }
  };

  const handleChangePassword = async () => {
  if (!oldPassword || !newPassword || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("New passwords do not match!");
    return;
  }

  try {
    await API.put(`/password/update/${userId}`, {
      oldPassword: oldPassword,
      newPassword: newPassword
    });

    alert("Password updated successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to update password");
  }
};


  return (
    <div className="container mt-4">
      <h3>Edit Profile</h3>

      <div className="card shadow-sm p-4 mt-3">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            className="form-control"
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            className="form-control"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Specialization</label>
          <input
            className="form-control"
            value={profile.specialization}
            onChange={(e) =>
              setProfile({ ...profile, specialization: e.target.value })
            }
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Experience (Years)</label>
          <input
            type="number"
            className="form-control"
            value={profile.experience}
            onChange={(e) =>
              setProfile({ ...profile, experience: e.target.value })
            }
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Consultation Fee (₹)</label>
          <input
            type="number"
            className="form-control"
            value={profile.fee}
            onChange={(e) => setProfile({ ...profile, fee: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">About</label>
          <textarea
            className="form-control"
            rows={3}
            value={profile.about}
            onChange={(e) => setProfile({ ...profile, about: e.target.value })}
          />
        </div>

        <button className="btn btn-primary" onClick={handleSaveProfile}>
          Save Changes
        </button>
      </div>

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
