import { useState } from "react";
import "../assets/styles/career.css";

function CareerForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    experience: "",
    message: ""
  });

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const googleFormURL =
      "https://docs.google.com/forms/d/e/FORM_ID/formResponse";

    const data = new FormData();
    data.append("entry.1111111111", formData.name);
    data.append("entry.2222222222", formData.email);
    data.append("entry.3333333333", formData.phone);
    data.append("entry.4444444444", formData.role);
    data.append("entry.5555555555", formData.experience);
    data.append("entry.6666666666", formData.message);

    try {
      await fetch(googleFormURL, {
        method: "POST",
        mode: "no-cors",
        body: data
      });

      setStatus({
        type: "success",
        message: "✅ Application submitted successfully. We’ll contact you soon!"
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "",
        experience: "",
        message: ""
      });

      e.target.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message: "❌ Submission failed. Please try again later."
      });
    }
  };

  return (
    <section id="career" className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">

            <div className="card shadow p-4 border-0">
              <h3 className="fw-bold text-center mb-3">
                For Career Opportunities, Please Fill the Form
              </h3>

              {/* Status Message */}
              {status.message && (
                <div
                  className={`alert ${
                    status.type === "success"
                      ? "alert-success"
                      : "alert-danger"
                  } text-center`}
                >
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <input
                  className="form-control mb-3"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <input
                  className="form-control mb-3"
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  className="form-control mb-3"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                <select
                  className="form-select mb-3"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="">Applying For</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>AI / ML Engineer</option>
                </select>

                <select
                  className="form-select mb-3"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                >
                  <option value="">Experience</option>
                  <option>Fresher</option>
                  <option>1–2 Years</option>
                  <option>3–5 Years</option>
                  <option>5+ Years</option>
                </select>

                <textarea
                  className="form-control mb-3"
                  rows="4"
                  name="message"
                  placeholder="Message (Optional)"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>

                <button type="submit" className="btn btn-primary w-100">
                  Submit Application
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default CareerForm;
