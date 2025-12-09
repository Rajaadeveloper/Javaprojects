import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("PATIENT");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/send-otp", { email });
      console.log("OTP Send Response:", response.data);

      if (response.data.success) {
        alert("OTP sent to your Email! Please verify.");
        navigate("/verify-otp", {
          state: { fullName, email, phone ,password, role },
        });
      } else {
        alert(response.data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error(error);
      alert("Backend Error: Unable to send OTP!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0" style={{ height: "100vh" }}>
      <div className="row g-0 h-100">

        {/* Background Image Section */}
        <div
          className="col-md-6 d-flex align-items-center px-5 text-white"
          style={{
            backgroundImage:
              "url('https://img.freepik.com/free-photo/doctor-nurse-discussing-medical-chart_23-2149093470.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(0, 0, 0, 0.55)",
            }}
          />
          <div style={{ position: "relative", zIndex: 2 }}>
            <h1 className="fw-bold mb-3" style={{ fontSize: "3rem" }}>
              RevHealth
            </h1>
            <p style={{ fontSize: "1.2rem", maxWidth: "450px" }}>
              Join RevHealth and start accessing healthcare instantly.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <div className="card shadow p-4" style={{ width: "420px", borderRadius: "12px" }}>
            <h3 className="text-center mb-4">Create Account</h3>

            <form onSubmit={handleSendOtp}>
              <div className="mb-3">
                <label className="form-label">Select Role</label>
                <select
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="PATIENT">Patient</option>
                  <option value="DOCTOR">Doctor</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter full name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="10-digit phone number"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Create password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Re-enter password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <button className="btn btn-success w-100" type="submit" disabled={loading}>
                {loading ? "Sending OTP..." : "Send OTP & Continue"}
              </button>
            </form>

            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <a href="/login" className="fw-semibold">
                  Login Here
                </a>
              </small>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;
