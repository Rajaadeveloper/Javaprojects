import { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    alert("Password reset link sent to your email (demo)");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#6c8fb3" }}>
      <div
        className="card shadow p-4"
        style={{ maxWidth: 400, margin: "80px auto", borderRadius: 10 }}
      >
        <h3 className="text-center">Forgot Password</h3>
        <p className="text-muted text-center">
          Enter your email to receive a reset link.
        </p>

        <label className="form-label mt-3">Email</label>
        <input
          type="email"
          className="form-control"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn btn-primary w-100 mt-3" onClick={handleSubmit}>
          Send Reset Link
        </button>

        <p className="text-center mt-3">
          <a href="/login">Back to Login</a>
        </p>
      </div>
    </div>
  );
}
