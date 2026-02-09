import Navbar from "../components/common/Navbar";
import Hero from "../components/Hero.jsx";
import About from "../components/About";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/common/Footer";
import Process from "../components/Process.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";

function Home() {
  return (
    <>
      
      <Hero />
      {/* <About /> */}
      <Services />
      <Process />
      <WhyChooseUs />
      
      
      <Footer />
    </>
  );
}

export default Home;
