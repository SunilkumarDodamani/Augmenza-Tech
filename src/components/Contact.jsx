import "../assets/styles/contact.css";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-white text-center">
      <div className="container">
        <h2 className="fw-bold">Get In Touch</h2>
        <div className="contact-underline mx-auto my-2"></div>
        <p className="text-muted mb-5">
          Tell us about your project needs and we'll connect you with the right talent
        </p>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="contact-card p-4 p-md-5">
              <form>
                <div className="row g-4 text-start">
                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Company Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your company name"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Service Interested In</label>
                    <select className="form-select">
                      <option>Select a service</option>
                      <option>Dedicated Developers</option>
                      <option>Staff Augmentation</option>
                      <option>Project Based Hiring</option>
                      <option>Consulting</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Project Details / Requirements
                    </label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Tell us about your project, technology stack, team size needed, timeline, etc."
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button className="btn btn-primary w-100 py-2">
                      Submit Request
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
