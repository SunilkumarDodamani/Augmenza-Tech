import "../assets/styles/process.css";
function Process() {
  const steps = [
    {
      title: "Requirements Analysis",
      desc: "We thoroughly understand your project needs, team culture, and technical requirements."
    },
    {
      title: "Talent Matching",
      desc: "Our experts identify and shortlist candidates with the precise skills and experience you need."
    },
    {
      title: "Interviews & Selection",
      desc: "You interview pre-vetted candidates and select the best fit for your team and project."
    },
    {
      title: "Onboarding & Support",
      desc: "We handle all administrative details and provide ongoing support throughout the engagement."
    }
  ];

  return (
    <section id="process" className="py-5 text-center bg-white">
      <div className="container">
        <h2 className="fw-bold">Our Process</h2>
        <div className="process-underline mx-auto my-2"></div>
        <p className="text-muted mb-5">
          Streamlined approach to connecting you with the right tech talent for your specific requirements
        </p>

        <div className="row position-relative justify-content-between process-wrapper">
          {steps.map((step, index) => (
            <div key={index} className="col-md-3 process-step">
              <div className="process-circle mx-auto">
                {index + 1}
              </div>
              <h5 className="fw-semibold mt-3">{step.title}</h5>
              <p className="text-muted small">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
