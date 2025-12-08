import { useState } from "react";

const Register = () => {
  const [role, setRole] = useState("PATIENT");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Register Request:", {
      role,
      name,
      email,
      phone,
      password,
    });
  };

  return (
    <div className="container-fluid p-0" style={{ height: "100vh" }}>
      <div className="row g-0 h-100">
        {/* LEFT CONTENT (same UI as login page) */}
        <div
          className="col-md-6 d-flex flex-column justify-content-center align-items-start px-5 text-white"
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
              Join the platform and connect with doctors instantly.
              <br /> Manage appointments, reports & access care anytime.
            </p>
          </div>
        </div>

        {/* RIGHT: REGISTER CARD */}
        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <div
            className="card shadow p-4"
            style={{ width: "400px", borderRadius: "12px" }}
          >
            <h3 className="text-center mb-4">Register</h3>

            <form onSubmit={handleSubmit}>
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  placeholder="Enter phone number"
                  maxLength={10}
                  required
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, ""))
                  }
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

              <button className="btn btn-success w-100" type="submit">
                Register
              </button>
            </form>

            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <a href="/login" className="text-primary fw-semibold">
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
