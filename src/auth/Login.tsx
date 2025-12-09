import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("PATIENT");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        phone,
        password,
        role,
      });

      const data = response.data;
      console.log("Login Response:", data);

      if (data.message === "Login Successful") {
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("userRole", data.role);
        localStorage.setItem("userName", data.name);

        if (data.role === "PATIENT") {
          navigate("/patient/dashboard");
        } else if (data.role === "DOCTOR") {
          navigate("/doctor/dashboard");
        }
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error: any) {
      console.error("Login Error:", error);
      alert("Login failed! Server not responding!");
    }
  };

  return (
    <div className="container-fluid p-0" style={{ height: "100vh" }}>
      <div className="row g-0 h-100">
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
              Your trusted telemedicine platform. <br />
              Connect with doctors anytime, anywhere. <br />
              Book appointments, manage reports & chat instantly.
            </p>
          </div>
        </div>

        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <div
            className="card shadow p-4"
            style={{
              width: "380px",
              borderRadius: "12px",
            }}
          >
            <h3 className="text-center mb-4">Login</h3>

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
                <label className="form-label">Mobile Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Enter mobile number"
                  required
                  maxLength={10}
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
                  placeholder="Enter password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <p className="mt-2">
                  <a
                    href="/forgot-password"
                    className="text-primary"
                    style={{ fontSize: "14px" }}
                  >
                    Forgot Password?
                  </a>
                </p>
              </div>

              <button className="btn btn-success w-100" type="submit">
                Login
              </button>
            </form>

            <div className="text-center mt-3">
              <small>
                Don't have an account?{" "}
                <a href="/register" className="text-primary fw-semibold">
                  Register Here
                </a>
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
