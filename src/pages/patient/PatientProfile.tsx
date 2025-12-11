import { useState, useEffect } from "react";
import type{ ChangeEvent } from "react";
import API from "../../api/axios";

interface PatientProfileData {
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  address: string;
}

interface PasswordData {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function PatientProfile() {
  const userId = localStorage.getItem("userId");

  const [profile, setProfile] = useState<PatientProfileData>({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    address: "",
  });

  const [passwordData, setPasswordData] = useState<PasswordData>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get(`/patient/${userId}`);

        setProfile({
          fullName: res.data.fullName || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
          gender: res.data.gender || "",
          dob: res.data.dob ? res.data.dob.substring(0, 10) : "",
          address: res.data.address || "",
        });

      } catch (error) {
        console.error(error);
        alert("Failed to load profile");
      }
    };

    if (userId) fetchProfile();
  }, [userId]);
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };
  const saveProfile = async () => {
    try {
      await API.put(`/patient/${userId}`, profile);
      alert("Profile Updated Successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to Update Profile!");
    }
  };

  const changePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await API.put(`/password/update/${userId}`, {
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
      });

      alert("Password updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update password");
    }
  };

  return (
    <div className="container mt-4">
      <h2>My Profile</h2>

      <div className="card p-4 mt-3">
        <label>Full Name</label>
        <input
          className="form-control"
          name="fullName"
          value={profile.fullName}
          onChange={handleChange}
        />

        <label className="mt-3">Email</label>
        <input
          className="form-control"
          name="email"
          value={profile.email}
          onChange={handleChange}
        />

        <label className="mt-3">Phone</label>
        <input
          className="form-control"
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
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label className="mt-3">DOB (YYYY-MM-DD)</label>
        <input
          className="form-control"
          name="dob"
          value={profile.dob}
          onChange={handleChange}
          placeholder="2001-07-18"
        />

        <label className="mt-3">Address</label>
        <textarea
          className="form-control"
          name="address"
          rows={2}
          value={profile.address}
          onChange={handleChange}
        />

        <button className="btn btn-primary w-100 mt-4" onClick={saveProfile}>
          Save Changes
        </button>
      </div>

      <div className="card p-4 mt-4 mb-5">
        <h4>Change Password</h4>

        <label>Old Password</label>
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
