import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
const MEDICAL_IMAGE_URL =
  "https://img.freepik.com/free-vector/telemedicine-medical-healthcare-services-online-flat-illustration_108611-1976.jpg?w=996";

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
          state: { fullName, email, phone, password, role },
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
    <div className="container-fluid p-0 vh-100">
      <nav className="navbar navbar-dark bg-dark" style={{ height: "60px" }}>
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1 ms-4 fw-bold">
            RevHealth
          </span>
        </div>
      </nav>

     
      <div
        className="d-flex justify-content-center align-items-center bg-light"
        style={{ height: "calc(100vh - 60px)" }} 
      >
        <div
          className="card shadow-lg rounded-3 p-0 d-flex flex-row overflow-hidden" 
          style={{ width: "1000px", height: "650px" }}
        >
          <div
            className="col-6 h-100" 
            style={{
              backgroundImage: `url('${MEDICAL_IMAGE_URL}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderTopLeftRadius: "0.3rem", 
              borderBottomLeftRadius: "0.3rem", 
            }}
          >
            <div
              className="p-5 text-white h-100 d-flex flex-column justify-content-end"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.45)",
              }}
            >
              <h1 className="fw-bold mb-3" style={{ fontSize: "2.5rem" }}>
                RevHealth
              </h1>
              <p style={{ fontSize: "1.2rem", maxWidth: "450px" }}>
                Join RevHealth today and gain instant access to seamless digital healthcare services.
              </p>
            </div>
          </div>
          <div className="col-6 p-5 d-flex flex-column justify-content-center bg-white overflow-auto">
            <h3 className="fw-normal fs-3 text-center mb-4">Create Account</h3>

            <form onSubmit={handleSendOtp}>
              
             
              <div className="mb-3">
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0 text-muted rounded-start">
                    Select Role
                  </span>
                  <select
                    className="form-select border-start-0 rounded-end"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="PATIENT">Patient</option>
                    <option value="DOCTOR">Doctor</option>
                  </select>
                </div>
              </div>

          
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control rounded" 
                  placeholder="Full Name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control rounded" 
                  placeholder="Email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              
              <div className="mb-3">
                <input
                  type="tel"
                  className="form-control rounded"
                  placeholder="10-digit Phone Number"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  required
                />
              </div>

              
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control rounded"
                  placeholder="Create Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <input
                  type="password"
                  className="form-control rounded" 
                  placeholder="Confirm Password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <button
                className="btn btn-primary w-100 fw-semibold btn-lg rounded"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Sending OTP...
                  </>
                ) : (
                  "Send OTP & Continue"
                )}
              </button>
            </form>

          
            <div className="text-center mt-3">
              <small className="text-secondary">
                Already have an account?{" "}
                <a href="/login" className="fw-semibold text-primary">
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