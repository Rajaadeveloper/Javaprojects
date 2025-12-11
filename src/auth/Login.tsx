import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const DOCTOR_IMAGE_URL =
  "https://png.pngtree.com/thumb_back/fh260/background/20251117/pngtree-confident-male-doctor-with-stethoscope-standing-in-hospital-corridor-image_20312329.webp";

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
      alert("Login failed! Please try again later!");
      console.error("Login Error:", error);
    }
  };

  return (
    <div className="container-fluid p-0 vh-100">
      <nav className="navbar navbar-dark bg-dark" style={{ height: "60px" }}>
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1 ms-4 fw-bold">RevHealth</span>
        </div>
      </nav>

      <div
        className="d-flex justify-content-center align-items-center bg-light"
        style={{ height: "calc(100vh - 60px)" }}
      >
        <div
          className="card shadow-lg rounded-3 p-0 d-flex flex-row overflow-hidden"
          style={{ width: "900px", height: "550px" }}
        >
          <div className="col-6 p-5 d-flex flex-column justify-content-center bg-white">

            <h3 className="fw-bold fs-3 mb-2">Welcome Back</h3>
            <p className="text-secondary mb-4">
              Please enter your details to login
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <select
                  className="form-select form-control-lg"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="PATIENT">Patient</option>
                  <option value="DOCTOR">Doctor</option>
                </select>
              </div>

              <div className="mb-3">
                <input
                  type="tel"
                  className="form-control form-control-lg"
                  placeholder="Mobile Number"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, ""))
                  }
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button className="btn btn-primary w-100 btn-lg fw-semibold">
                Sign In
              </button>
            </form>

            <div className="text-center mt-3 small">
              Don’t have an account?{" "}
              <a href="/register" className="fw-bold text-primary">
                Sign up
              </a>
            </div>
          </div>
          <div
            className="col-6 d-none d-md-block"
            style={{
              backgroundImage: `url('${DOCTOR_IMAGE_URL}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
