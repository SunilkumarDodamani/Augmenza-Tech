import logo from "../../assets/images/augmenzatechlogo.jpeg";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScroll = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 fixed-top">
      <div className="container-fluid">

        <NavLink to="/" className="navbar-brand d-flex align-items-center">
          <img src={logo} alt="Augmenza Technology Logo" width="80" height="40" className="me-2" />
          <span className="fw-bold fs-5 d-flex flex-column lh-1">
            <span className="text-primary">AUGMENZA TECH</span>
            <small className="text-light fw-normal">PRIVATE LIMITED</small>
          </span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#augmenzaNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="augmenzaNavbar">
          <ul className="navbar-nav ms-auto">

             <li className="nav-item">
              <span className="nav-link" onClick={() => handleScroll("home")}>Home</span>
            </li>

            <li className="nav-item">
              <span className="nav-link" onClick={() => handleScroll("services")}>Services</span>
            </li>

            <li className="nav-item">
              <span className="nav-link" onClick={() => handleScroll("process")}>Our Process</span>
            </li>

            <li className="nav-item">
              <span className="nav-link" onClick={() => handleScroll("why-us")}>Why Choose Us</span>
            </li>

            <li className="nav-item">
              <NavLink to="https://docs.google.com/forms/d/e/1FAIpQLSfUV9EVo2T6FPQwI6L5r9-PJy5UwfzxAb-hsJE6POLIoWEDxw/viewform" className="nav-link">Careers</NavLink>
            </li>

            {/* <li className="nav-item">
              <span className="nav-link" onClick={() => handleScroll("contact")}>Contact Us</span>
            </li> */}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
