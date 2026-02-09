import { FaLaptopCode, FaUsers, FaSearch, FaCloud, FaBrain } from "react-icons/fa";
import "../assets/styles/service.css";
function Services() {
  const services = [
    {
      title: "Developer Augmentation",
      desc: "Access top-tier developers across major technologies to strengthen your existing team.",
      icon: <FaLaptopCode />
    },
    {
      title: "Project-Based Teams",
      desc: "Dedicated teams with technical leadership to deliver your projects end-to-end.",
      icon: <FaUsers />
    },
    {
      title: "Talent Screening",
      desc: "Rigorous vetting process to ensure only the most qualified professionals.",
      icon: <FaSearch />
    },
    {
      title: "Cloud & DevOps Solutions",
      desc: "Scalable cloud infrastructure, CI/CD pipelines, and DevOps automation.",
      icon: <FaCloud />
    },
    {
      title: "AI & Data Solutions",
      desc: "Intelligent systems powered by AI, data analytics, and automation.",
      icon: <FaBrain />
    }
  ];

  return (
    <section id="services" className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Services</h2>
          <p className="text-muted">
            We provide comprehensive technology solutions tailored to your business needs
          </p>
        </div>

        {/* Cards */}
        <div className="row g-4 justify-content-center">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="service-card card h-100 border-0 shadow-sm text-center p-4">
                
                {/* Icon */}
                <div className="service-icon mb-3">
                  {service.icon}
                </div>

                {/* Content */}
                <h5 className="fw-semibold">{service.title}</h5>
                <p className="text-muted small mt-2">
                  {service.desc}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
