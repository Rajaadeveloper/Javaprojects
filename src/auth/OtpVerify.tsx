import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/axios";

const OtpVerify = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { fullName, email, phone, password, role } = location.state;
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    try {
      const res = await API.post("/auth/verify-otp", { email, otp });

      if (res.data.success) {
        alert("OTP Verified! Registration Completed.");

        await API.post("/auth/register", {
          fullName,
          email,
          phone,  // ← 🔥 FIX DONE
          password,
          role
        });

        navigate("/login");
      } else {
        alert(res.data.message || "Invalid OTP");
      }
    } catch (err) {
      console.error(err);
      alert("Backend Error: OTP Verification Failed");
    }
  };

  return (
    <div className="d-flex flex-column align-items-center mt-5">
      <h3>Verify OTP</h3>
      <input
        type="text"
        placeholder="Enter OTP"
        className="form-control w-25 mb-3"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <button className="btn btn-success" onClick={handleVerify}>
        Verify OTP
      </button>
    </div>
  );
};

export default OtpVerify;
