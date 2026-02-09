import "../assets/styles/hero.css";

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay">
        <div className="container text-center">

          <h1 className="display-5 fw-bold color-white">
            Your Trusted Tech Partner for Staff Augmentation
          </h1>

          <p className="lead mt-3 mx-auto color-white" style={{ maxWidth: "900px" }}>
            Augmenza Tech Private Limited provides elite developers and tech
            professionals to help you scale your technology, information, and
            media projects efficiently and effectively.
          </p>

          {/* Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
            {/* <button className="btn btn-primary btn-lg">
              Get Started
            </button> */}
            <button
  className="btn btn-warning btn-lg"
  onClick={() =>
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    })
  }
>
  Our Services
</button>

 


          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
