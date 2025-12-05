import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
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
import { AppointmentProvider } from "./context/AppointmentContext";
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
          path="/patient/appointments"
          element={
            <PatientLayout>
              <PatientAppointments />
            </PatientLayout>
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
