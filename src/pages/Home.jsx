import Hero from "../components/home/Hero";
import ServicesOverview from "../components/home/ServicesOverview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ProjectsPreview from "../components/home/ProjectsPreview";
import ServiceAreas from "../components/home/ServiceAreas";
import Reviews from "../components/home/Reviews";
import Process from "../components/home/Process";
import FinalCTA from "../components/home/FinalCTA";
import ContactForm from "../components/layout/ContactForm";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Projects from "../components/home/Projects";
import Services from "../components/home/Services";
import FloatingCTA from "../components/layout/FloatingCTA";
const Home = () => {
  return (
    <>
    <Navbar />
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
        <Projects />
    <Services />
      <Reviews />
      <Process />
      <FinalCTA />
      <ContactForm />
      <Footer />
      <FloatingCTA />
    </>
  );
};

export default Home;
