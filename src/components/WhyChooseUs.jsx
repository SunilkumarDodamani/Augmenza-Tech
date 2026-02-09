import { StarFill, ClockFill, PeopleFill } from "react-bootstrap-icons";
import "../assets/styles/whyChooseUs.css";

function WhyChooseUs() {
  const reasons = [
    {
      icon: <StarFill size={28} />,
      title: "Quality Talent",
      desc: "Only the top 10% of applicants pass our rigorous screening process, ensuring you get elite professionals."
    },
    {
      icon: <ClockFill size={28} />,
      title: "Rapid Deployment",
      desc: "Get qualified developers onboarded in as little as 2 weeks, reducing your time-to-hire significantly."
    },
    {
      icon: <PeopleFill size={28} />,
      title: "Flexible Engagement",
      desc: "Choose from hourly, part-time, full-time, or project-based engagement models that fit your needs."
    }
  ];

  return (
    <section id="why-us" className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="fw-bold">Why Choose Augmenza Tech</h2>
        <div className="why-underline mx-auto my-2"></div>
        <p className="text-muted mb-5">
          We differentiate ourselves through quality, reliability, and deep expertise in technology staffing
        </p>

        <div className="row g-4 justify-content-center">
          {reasons.map((item, index) => (
            <div key={index} className="col-md-4">
              <div className="why-card h-100">
                <div className="icon-circle mx-auto mb-4">
                  {item.icon}
                </div>
                <h5 className="fw-semibold">{item.title}</h5>
                <p className="text-muted small">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
