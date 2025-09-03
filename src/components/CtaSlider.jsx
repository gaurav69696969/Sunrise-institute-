import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ctaImages = [
  "/lovable-uploads/fullstack.avif",
  "/lovable-uploads/graphicdes.jpg",
  "/lovable-uploads/frontenddeveloper.jpeg"
];

const CtaSlider = () => {
  return (
    <section className="relative py-20 px-4">
      {/* Background Slider */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="w-full h-full animate-slide">
          {ctaImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Slide ${idx}`}
              className="absolute w-full h-full object-cover opacity-0 animate-fade-slide"
              style={{ animationDelay: `${idx * 5}s` }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-sunshine-dark mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
          Join our community of learners and take the first step...
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-institute hover:bg-white/90 px-8 py-3 text-lg">
              Enroll Now
            </Button>
          </Link>
          <Link to="/courses">
            <Button size="lg" variant="outline" className="bg-white text-institute px-8 py-3 text-lg">
              Browse Courses
            </Button>
          </Link>
        </div>
      </div>

      {/* Extra CSS for slider */}
      <style>{`
        @keyframes fade-slide {
          0%, 100% { opacity: 0 }
          10%, 30% { opacity: 1 }
        }
        .animate-fade-slide {
          animation: fade-slide 15s infinite;
        }
      `}</style>
    </section>
  );
};

export default CtaSlider;
