// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./auth/Login";
// import Register from "./auth/Register";
// import PatientDashboard from "./pages/patient/PatientDashboard";
// import DoctorListPage from "./pages/patient/DoctorsListPage";
// import PatientAppointments from "./pages/patient/PatientAppointements";
// import AppointmentDetails from "./pages/patient/AppointmentDetails";
// import DoctorProfile from "./pages/patient/DoctorsProfilePage";
// import BookAppointment from "./pages/patient/BookAppointment";
// import Navbar from "./component/common/NavBar";
// import Footer from "./component/common/Footer";

// import Home from "./pages/Home";
// import "./App.css";
// function App() {
//   return (
//     <BrowserRouter>
//       <>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//   <Route path="/login" element={<Login />} />
// function App() {
//   return (
//     <AppointmentProvider>
//       <BrowserRouter>
//         <>
//           <Navbar />
//           <Routes>
//           <Route path="/" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/patient/dashboard" element={<PatientDashboard />} />
//           <Route path="/patient/doctors" element={<DoctorListPage />} />
//           <Route path="/patient/doctors/:doctorId" element={<DoctorProfile />} />
//           <Route path="/patient/book/:doctorId" element={<BookAppointment />} />
//           <Route path="/patient/appointments" element={<PatientAppointments />} />
//           <Route path="/patient/appointments/:appointmentId" element={<AppointmentDetails />} />
         
//         </Routes>
//         <Footer />
//       </>
//     </BrowserRouter>
//     </AppointmentProvider>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import { AppointmentProvider } from "./context/AppointmentContext";

import "./App.css";

function App() {
  return (
    <AppointmentProvider>
      <BrowserRouter>
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Patient Routes */}
            <Route path="/patient/dashboard" element={<PatientDashboard />} />
            <Route path="/patient/doctors" element={<DoctorListPage />} />
            <Route path="/patient/doctors/:doctorId" element={<DoctorProfile />} />
            <Route path="/patient/book/:doctorId" element={<BookAppointment />} />
            <Route path="/patient/appointments" element={<PatientAppointments />} />
            <Route path="/patient/appointments/:appointmentId" element={<AppointmentDetails />} />
          </Routes>
          <Footer />
        </>
      </BrowserRouter>
    </AppointmentProvider>
  );
}

export default App;
