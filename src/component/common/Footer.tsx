const Footer = () => {
  return (
    <footer className="bg-light text-center py-3 border-top mt-auto">
      <small className="text-muted">
        © {new Date().getFullYear()} RevHealth — Doctor Appointment & Telemedicine App
      </small>
    </footer>
  );
};
export default Footer;
