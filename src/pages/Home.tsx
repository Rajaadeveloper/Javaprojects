const Home = () => {
  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <a className="navbar-brand fw-bold fs-3" href="#">
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto me-4">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">
                Contact
              </a>
            </li>
          </ul>

          <a href="/login" className="btn btn-light me-2">
            Login
          </a>
          <a href="/register" className="btn btn-warning">
            Sign Up
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        className="d-flex align-items-center"
        style={{
          height: "90vh",
          backgroundImage:
            "url('https://img.freepik.com/free-photo/portrait-happy-indian-doctor_23-2149343290.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.55)",
          }}
        />

        <div
          className="container text-white"
          style={{ position: "relative", zIndex: 2, maxWidth: "600px" }}
        >
          <h1 className="fw-bold mb-4" style={{ fontSize: "3.2rem" }}>
            Your Health, Our Priority
          </h1>

          <p className="fs-5 mb-4">
            RevHealth connects you with certified doctors anytime, anywhere.
            Book appointments, manage health records, and receive real-time
            telemedicine support — all in one platform.
          </p>

          <a href="/register" className="btn btn-warning btn-lg px-4">
            Get Started
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="container my-5">
        <h2 className="text-center mb-4">About RevHealth</h2>
        <p className="text-center fs-5">
          RevHealth is a modern telemedicine platform designed to bring
          healthcare closer to you. Whether it's consulting a doctor, booking
          appointments, or accessing your medical history — everything is
          available online with a seamless experience.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4">Contact Us</h2>
          <p className="text-center fs-5">
            📧 Email: support@revhealth.com  
            <br />
            📞 Phone: +91 98765 43210
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
