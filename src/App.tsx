import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navigate } from "react-router-dom";

import Login from "./auth/Login";
import Register from "./auth/Register";
import PatientDashboard from "./pages/patient/PatientDashboard";
import DoctorListPage from "./pages/patient/DoctorsListPage";
import PatientAppointments from "./pages/patient/PatientAppointements";
import AppointmentDetails from "./pages/patient/AppointmentDetails";
import DoctorProfile from "./pages/patient/DoctorsProfilePage";
import BookAppointment from "./pages/patient/BookAppointment";
import Navbar from "./component/common/NavBar";
import Footer from "./component/common/Footer";
import Home from "./pages/Home";
import PatientLayout from "./layouts/PatientLayout";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import { AppointmentProvider } from "./context/AppointmentContext";
import DoctorLayout from "./layouts/DoctorLayout";
import TodayAppointments from "./pages/doctor/TodayAppointments";
import DoctorProfileEdit from "./pages/doctor/DoctorProfileEdit";
import UpcomingAppointments from "./pages/doctor/UpcomingAppointments";
import DoctorAvailability from "./pages/doctor/DoctorAvailability";
import MedicalHistory from "./pages/patient/MedicalHistory";
import PatientProfile from "./pages/patient/PatientProfile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import OtpVerify from "./auth/OtpVerify";
import "./App.css";
function AppLayout() {
  const location = useLocation();
  const isPatientRoute = location.pathname.startsWith("/patient");
  return (
    <>
      {!isPatientRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/patient/dashboard"
          element={
            <PatientLayout>
              <PatientDashboard />
            </PatientLayout>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/patient/doctors"
          element={
            <PatientLayout>
              <DoctorListPage />
            </PatientLayout>
          }
        />
        <Route
          path="/patient/doctors/:doctorId"
          element={
            <PatientLayout>
              <DoctorProfile />
            </PatientLayout>
          }
        />
        <Route
          path="/patient/book/:doctorId"
          element={
            <PatientLayout>
              <BookAppointment />
            </PatientLayout>
          }
        />
        <Route
  path="/patient/history"
  element={
    <PatientLayout>
      <MedicalHistory />
    </PatientLayout>
  }
/>
<Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<OtpVerify />} />
<Route
  path="/patient/profile"
  element={
    <PatientLayout>
      <PatientProfile />
    </PatientLayout>
  }
/>
        <Route
          path="/patient/appointments"
          element={
            <PatientLayout>
              <PatientAppointments />
            </PatientLayout>
          }
        />
        <Route
  path="/doctor/today"
  element={
    <DoctorLayout>
      <TodayAppointments />
    </DoctorLayout>
  }
/>

<Route
  path="/doctor/upcoming"
  element={
    <DoctorLayout>
      <UpcomingAppointments />
    </DoctorLayout>
  }
/>

<Route
  path="/doctor/availability"
  element={
    <DoctorLayout>
      <DoctorAvailability />
    </DoctorLayout>
  }
/>


<Route
  path="/doctor/profile"
  element={
    <DoctorLayout>
      <DoctorProfileEdit />
    </DoctorLayout>
  }
/>
        <Route
  path="/doctor/dashboard"
  element={
    <DoctorLayout>
      <DoctorDashboard />
    </DoctorLayout>
  }
/>
      <Route
          path="/patient/appointments/:appointmentId"
          element={
            <PatientLayout>
              <AppointmentDetails />
            </PatientLayout>
          }
        />

      </Routes>
      {!isPatientRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <AppointmentProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AppointmentProvider>
  );
}

export default App;
