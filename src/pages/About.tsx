import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      number: "01",
      title: "Free Tutorials",
      desc: "We will provide free upgradation tutorials for any newer version of the course you have.",
      color: "bg-orange-400 text-white",
    },
    {
      number: "02",
      title: "Practical Explanation",
      desc: "You will get a practical learning experience on screen with your favorite technologies.",
      color: "bg-red-500 text-white",
    },
    {
      number: "03",
      title: "Certification",
      desc: "We provide a professional certificate after completion of your course for jobs in the future.",
      color: "bg-gray-700 text-white",
    },
  ];

  const stats = [
    { number: "5262", label: "Foreign Follows", color: "text-sky-400" },
    { number: "100", label: "Certified Teachers", color: "text-indigo-400" },
    { number: "1000", label: "Student Enroll", color: "text-orange-400" },
    { number: "50", label: "Complete Course", color: "text-green-500" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold text-institute">ABOUT US</h1>
        <div className="mt-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-sunshine-dark">
            Home
          </Link>{" "}
          &gt; <span className="text-sunshine-dark">About Us</span>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <Card
            key={i}
            className="rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <CardContent className="flex flex-col sm:flex-row items-center gap-4 p-6">
              <div
                className={`${f.color} px-4 py-2 rounded-r-full font-bold text-lg`}
              >
                {f.number}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Our Story */}
      <div className="max-w-4xl mx-auto px-4 mt-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Our Story</h2>
        <p className="mt-3 text-gray-600 uppercase tracking-wide">
          IT career in Surat, moving towards the better tomorrow!
        </p>
      </div>

      {/* Stats Section */}
     {/* Stats Section */}
<div className="max-w-6xl mx-auto px-4 mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
  {/* Left Image */}
  <div className="flex justify-center">
    <img
      src="/lovable-uploads/about-us.png" // Replace with your actual image path
      alt="About us"
      className="rounded-2xl shadow-lg"
    />
  </div>

  {/* Right Stats */}
  <div className="grid grid-cols-2 gap-6">
    {stats.map((s, i) => (
      <div
        key={i}
        className="bg-white rounded-2xl shadow-sm border hover:shadow-lg transition p-10 flex flex-col items-center justify-center"
      >
        {/* Big Number */}
        <h3 className={`text-5xl font-bold ${s.color}`}>{s.number}</h3>
        {/* Label */}
        <p className="mt-3 text-gray-500 font-medium">{s.label}</p>
      </div>
    ))}
  </div>
</div>

      {/* About Description Block */}
      <div className="max-w-5xl mx-auto px-6 mt-20">
        <div className="relative bg-white shadow-lg rounded-xl p-8 border-l-4 border-sky-400">
          <p className="text-gray-600 leading-relaxed">
            <span className="text-xl font-semibold">Sunshine IT Institute</span>{" "}
            is a reputed training institute in Surat for web design &
            development, mobile app design & development, UI/UX design & all
            types of IT and Design Courses with full-fledged, result-oriented
            training experience. We stepped in the market with the goal to help
            students, working professionals and other interested candidates get
            that dream job or open that desired freelance business in some of
            the most popular Computer / IT fields. Our aim is to ease the hiring
            process for businesses and organizations by providing work-ready
            professionals who can contribute greatly to their success. Since
            then, we have worked hard to achieve this goal and dedicated our
            time and resources to train students extensively.
          </p>
          <div className="absolute right-6 top-6 text-6xl text-gray-200 font-serif">
            ”
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
