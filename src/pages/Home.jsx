import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import StatsSection from "../components/StatsSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <>
  <section id="home">
    <Hero />
  </section>

  <section id="about">
    <About />
  </section>

  <section id="services">
    <Services />
  </section>

  <section id="projects">
    <WhyChooseUs />
    <StatsSection /> 
  </section>

  <section id="contact">
    <Contact />
  </section>

  <Footer />
</>

    </>
  );
}

export default Home;