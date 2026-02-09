import "../../assets/styles/footer.css";
import logo from "../../assets/images/augmenzatechlogo.jpeg";
function Footer() {
  return (
    <footer className="footer-section text-light">
      <div className="container py-5">
        <div className="row gy-4">

          {/* Company Info */}
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-3">
              <div className="footer-logo me-2">
                <img
                src={logo}
                alt="Augmenza Tech"
                className="footer-logo-img"
                />
              </div>
              <div>
                <h5 className="mb-0 fw-bold">AUGMENZA TECH</h5>
                <small className="text-muted">PRIVATE LIMITED</small>
              </div>
            </div>

            <p className="footer-text">
              Providing elite technology talent for the information and media
              industry through strategic staff augmentation partnerships.
            </p>

            <div className="footer-social">
              <a href="https://www.linkedin.com/company/110598904/admin/page-posts/published/"><i className="bi bi-linkedin"></i></a>
              <a href="https://x.com/AugmenzaT42842"><i className="bi bi-twitter"></i></a>
              <a href="https://www.youtube.com/@AugmenzaTech"><i className="bi bi-youtube"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h6 className="footer-title">Quick Links</h6>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
              <li><a href="#contact">Contact Form</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4">
            <h6 className="footer-title">Contact Us</h6>

            <p className="footer-contact">
              <i className="bi bi-envelope"></i>
              info@augmenzatech.com
            </p>

            <p className="footer-contact">
              <i className="bi bi-telephone"></i>
              +91 7987270078
            </p>

            <p className="footer-contact">
              <i className="bi bi-geo-alt"></i>
              HB 43 Abhiruchi Parisar<br />
              Old Subhash Nagar<br />
              Bhopal 462023
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom text-center py-3">
        <small>
          © {new Date().getFullYear()} Augmenza Tech Private Limited. All rights reserved.
        </small>
      </div>
    </footer>
  );
}

export default Footer;
