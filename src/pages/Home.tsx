import React from "react";

const Home = () => {
  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
     
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top py-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3 text-primary" href="#">
            <i className="bi bi-heart-pulse-fill me-2"></i>RevHealth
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
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-medium">
              <li className="nav-item">
                <a className="nav-link active text-primary" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-dark" href="#services">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-dark" href="#doctors">Find Doctors</a>
              </li>
            </ul>
            <div className="ms-lg-4">
              <a href="/login" className="btn btn-outline-primary me-2 px-4 rounded-pill">
                Login
              </a>
              <a href="/register" className="btn btn-primary px-4 rounded-pill shadow-sm">
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </nav>
      <header className="py-5 bg-light" style={{ minHeight: "85vh", display: "flex", alignItems: "center" }}>
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 mb-5 mb-lg-0">
              <span className="badge bg-primary-subtle text-primary mb-3 px-3 py-2 rounded-pill">
                🚀 #1 Telemedicine App in India
              </span>
              <h1 className="display-4 fw-bold text-dark mb-4 lh-sm">
                Healthcare that <span className="text-primary">revolves</span> around you.
              </h1>
              <p className="lead text-secondary mb-4">
                Skip the waiting room. Connect with top-tier doctors via video call, 
                manage your prescriptions, and track your vitals—all from home.
              </p>
              <div className="d-flex gap-3">
                <a href="/register" className="btn btn-primary btn-lg px-5 rounded-pill shadow">
                  Book Appointment
                </a>
                <a href="#how-it-works" className="btn btn-outline-secondary btn-lg px-4 rounded-pill">
                  <i className="bi bi-play-circle me-2"></i>How it works
                </a>
              </div>
              <div className="mt-5 d-flex gap-4 text-secondary">
                <div>
                  <h5 className="fw-bold text-dark m-0">10k+</h5>
                  <small>Active Patients</small>
                </div>
                <div className="border-start ps-4">
                  <h5 className="fw-bold text-dark m-0">500+</h5>
                  <small>Certified Doctors</small>
                </div>
                <div className="border-start ps-4">
                  <h5 className="fw-bold text-dark m-0">4.9/5</h5>
                  <small>App Rating</small>
                </div>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="https://img.freepik.com/free-photo/portrait-happy-indian-doctor_23-2149343290.jpg" 
                alt="Doctor" 
                className="img-fluid rounded-5 shadow-lg"
                style={{ maxHeight: "600px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </header>
      <section id="services" className="py-5">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why RevHealth?</h2>
            <p className="text-muted">Comprehensive care for you and your family.</p>
          </div>
          <div className="row g-4">
            {[
              { icon: "bi-camera-video", title: "Instant Video Consult", desc: "Connect with a general physician within 15 minutes." },
              { icon: "bi-calendar-check", title: "Easy Scheduling", desc: "Book appointments with specialists at your convenience." },
              { icon: "bi-file-earmark-medical", title: "Digital Health Records", desc: "Securely store and access your medical history anytime." },
            ].map((feature, index) => (
              <div className="col-md-4" key={index}>
                <div className="card h-100 border-0 shadow-sm p-4 hover-shadow transition-all">
                  <div className="mb-3 text-primary">
                    <i className={`bi ${feature.icon} fs-1`}></i>
                  </div>
                  <h5 className="fw-bold">{feature.title}</h5>
                  <p className="text-muted">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-primary py-5 text-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Ready to prioritize your health?</h2>
          <p className="mb-4 fs-5 opacity-75">Join thousands of users who trust RevHealth.</p>
          <a href="/register" className="btn btn-light text-primary fw-bold btn-lg px-5 rounded-pill">
            Get Started for Free
          </a>
        </div>
      </section>
      <footer className="bg-dark text-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <h4 className="fw-bold text-white mb-3"><i className="bi bi-heart-pulse-fill me-2"></i>RevHealth</h4>
              <p className="text-secondary">Making healthcare accessible, affordable, and seamless for everyone in India.</p>
            </div>
            <div className="col-md-2">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <ul className="list-unstyled text-secondary">
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">Home</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">About</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-secondary hover-white">Doctors</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3">Contact</h6>
              <ul className="list-unstyled text-secondary">
                <li className="mb-2"><i className="bi bi-envelope me-2"></i> support@revhealth.com</li>
                <li className="mb-2"><i className="bi bi-telephone me-2"></i> +91 98765 43210</li>
                <li className="mb-2"><i className="bi bi-geo-alt me-2"></i> Tech Park, Bengaluru</li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3">Newsletter</h6>
              <div className="input-group">
                <input type="text" className="form-control" placeholder="Email" />
                <button className="btn btn-primary">Sub</button>
              </div>
            </div>
          </div>
          <hr className="border-secondary my-4" />
          <p className="text-center text-secondary mb-0">&copy; 2025 RevHealth. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;