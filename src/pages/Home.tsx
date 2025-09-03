

import Hero from "../components/Hero";
import Features from "../components/Features"; 
import PopularCourses from "../components/PopularCourses";
import StatsSection from "../components/StatsSection";
import CtaChallenge from "../components/CtaChallenge"
import CtaSlider from "../components/CtaSlider";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />      
<Features/>
<PopularCourses/>
<StatsSection/>
<CtaChallenge/>
<CtaSlider/>
    </div>
  );
};

export default Home;
