import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/axios";

const OtpVerify = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { fullName, email, phone, password, role } = state;
  
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (otp.length !== 6) { // Assuming a 6-digit OTP
        alert("Please enter a 6-digit OTP.");
        return;
    }
    setLoading(true);

    try {
      const res = await API.post("/auth/verify-otp", { email, otp });

      if (res.data.success) {
        await API.post("/auth/register", {
          fullName,
          email,
          phone, 
          password,
          role
        });

        alert("OTP Verified! Registration Completed. You can now log in.");
        navigate("/login");
      } else {
        alert(res.data.message || "Invalid OTP or OTP Expired. Please try registering again.");
      }
    } catch (err) {
      console.error(err);
      alert("Backend Error: OTP Verification Failed. Check server connectivity or try again.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0 vh-100 d-flex flex-column">
    
      <nav className="navbar navbar-dark bg-dark" style={{ height: "60px" }}>
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1 ms-4 fw-bold">
            RevHealth
          </span>
        </div>
      </nav>
      <div
        className="d-flex justify-content-center align-items-center bg-light flex-grow-1"
      >
        <div

          className="card shadow-lg rounded-3 p-5 text-center" 
          style={{ width: "450px" }} 
        >
          <h3 className="fw-normal fs-3 mb-2">Verify OTP</h3>
          <p className="text-secondary mb-4">
            A verification code has been sent to **{email || 'your email'}**. Please enter it below.
          </p>
          <div className="mb-4 d-flex justify-content-center">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              className="form-control form-control-lg text-center"
              style={{ width: "200px", letterSpacing: "8px" }}
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            />
          </div>

          {/* Verify Button */}
          <button 
            className="btn btn-primary w-100 fw-semibold btn-lg rounded" 
            onClick={handleVerify}
            disabled={loading || otp.length < 6}
          >
            {loading ? (
                <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Verifying...
                </>
            ) : (
                "Verify OTP"
            )}
          </button>
          <div className="text-center mt-3">
              <small className="text-secondary">
                  Didn't receive the code? 
                  <a href="/register" className="fw-semibold text-primary ms-1">
                      Resend or Re-register
                  </a>
              </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpVerify;