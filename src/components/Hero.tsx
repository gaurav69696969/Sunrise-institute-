import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="hero-glow py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="hero-animate">
          <img
            src="/lovable-uploads/eab567cf-2af7-4595-8bd6-afbd994131fb.png"
            alt="Sunshine Institute Logo"
            className="w-32 h-32 mx-auto mb-8 animate-float"
          />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Brighten Your Future with
            <span className="block text-sunshine-light">Coding Excellence</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of students who have transformed their careers with
            our comprehensive coding bootcamps and design courses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/courses">
              <Button size="lg" className="bg-white text-institute hover:bg-white/90 sunshine-glow px-8 py-3 text-lg">
                Explore Courses
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" className="bg-white text-institute hover:bg-white/90 sunshine-glow px-8 py-3 text-lg">
                Start Learning Today
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
