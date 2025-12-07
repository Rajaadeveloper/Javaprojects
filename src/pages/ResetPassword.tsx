import { useState } from "react";

export default function ResetPassword() {
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleReset = () => {
    if (!newPass || !confirmPass) {
      alert("Please fill all fields");
      return;
    }
    if (newPass !== confirmPass) {
      alert("Passwords do not match!");
      return;
    }

    alert("Password reset successfully (demo)");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#6c8fb3" }}>
      <div
        className="card shadow p-4"
        style={{ maxWidth: 400, margin: "80px auto", borderRadius: 10 }}
      >
        <h3 className="text-center">Reset Password</h3>
        <p className="text-muted text-center">Enter your new password.</p>

        <label className="form-label mt-3">New Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Enter new password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
        />

        <label className="form-label mt-3">Confirm Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Confirm password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />

        <button className="btn btn-success w-100 mt-3" onClick={handleReset}>
          Reset Password
        </button>

        <p className="text-center mt-3">
          <a href="/login">Back to Login</a>
        </p>
      </div>
    </div>
  );
}
