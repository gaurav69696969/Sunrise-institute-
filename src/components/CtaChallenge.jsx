import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CtaChallenge = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto bg-[#0c0c54] text-white rounded-[2rem] overflow-hidden grid md:grid-cols-2 items-center">
        <div className="p-10">
          <h2 className="text-3xl font-bold mb-4">Try the 5 Day Coding Challenge</h2>
          <p className="text-lg text-white/80 mb-6">
            Start your upskilling journey with the Free 5 Day Coding Challenge...
          </p>
          <Link to="/register">
            <Button className="bg-[#ff5a00] hover:bg-[#e14e00] text-white px-8 py-4 text-lg font-semibold rounded-xl">
              Sign up now for free
            </Button>
          </Link>
        </div>
        <div className="flex justify-center items-center p-10">
          <div className="w-80 h-80 rounded-full overflow-hidden">
            <img
              src="/lovable-uploads/Code-Instsitite.webp"
              alt="5 Day Coding Challenge"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaChallenge;
