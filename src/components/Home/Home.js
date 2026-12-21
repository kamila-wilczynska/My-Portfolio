import React from "react";
import Navbar from "../../reusableComponents/Navbar/Navbar";
import Hero from "../../reusableComponents/Hero/Hero";
import Footer from "../../reusableComponents/Footer/Footer";
import AboutContent from "../AboutContent/AboutContent";
import heroImage from "../../components/assets/images/herohome.png";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero
        heading="WEB DEVELOPMENT & SYSTEM INTEGRATIONS"
        text="Bringing together development, technical troubleshooting and reliable digital solutions."
        heroImage={heroImage}
      />
      <AboutContent />
      <Footer />
    </div>
  );
}

export default Home;
