import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./auth/Login";
import Register from "./auth/Register";
import PatientDashboard from "./pages/patient/PatientDashboard";
import Navbar from "./component/common/NavBar";
import Footer from "./component/common/Footer";
import Home from "./pages/Home";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
        </Routes>
        <Footer />
      </>
    </BrowserRouter>
  );
}

export default App;
