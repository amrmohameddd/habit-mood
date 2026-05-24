import HeroSection from "../../components/HomeComponents/HeroSection/HeroSection";
import FeaturesSection from "../../components/HomeComponents/FeaturesSection/FeaturesSection";
import "./Home.css";
import Stats from "../../components/HomeComponents/Stats/Stats";
import CTASection from "../../components/HomeComponents/CTASection/CTASection";

function Home() {
  return (
    <>
      <HeroSection />
      <Stats />
      <FeaturesSection />
      <CTASection />
    </>
  );
}

export default Home;
