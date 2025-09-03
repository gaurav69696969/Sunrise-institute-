import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import webdevelopmentImg from "../../public/lovable-uploads/web development.jpeg";
import ui from "../../public/lovable-uploads/ui.png";
import graphdesgin from "../../public/lovable-uploads/graphicdes.jpg";
import frontend from "../../public/lovable-uploads/frontenddeveloper.jpeg";
import backend from "../../public/lovable-uploads/backend.jpeg";
import fullstack from "../../public/lovable-uploads/fullstack.avif";
const Courses = () => {
  const allCourses = [
    {
      title: "Web Development",
      description: "Master modern web development with HTML, CSS, JavaScript, and popular frameworks. Build responsive, interactive websites from scratch.",
      duration: "12 weeks",
      students: "2.5k+ students",
      rating: "4.9",
      image: webdevelopmentImg,
      path: "/courses/web-development",
      features: [
        "HTML5, CSS3, JavaScript ES6+",
        "React, Vue.js, Angular",
        "Node.js and Express",
        "Database integration",
        "Responsive design principles",
        "Modern development tools"
      ]
    },
    {
      title: "UI/UX Design",
      description: "Learn user interface and user experience design principles. Create beautiful, intuitive designs that users love.",
      duration: "10 weeks",
      students: "1.8k+ students",
      rating: "4.8",
      image: ui,
      path: "/courses/ui-ux-design",
      features: [
        "Design thinking methodology",
        "Figma and Adobe XD",
        "User research techniques",
        "Wireframing and prototyping",
        "Usability testing",
        "Design systems"
      ]
    },
    {
      title: "Graphics Design",
      description: "Develop your creative skills in visual communication. Master industry-standard tools and design principles.",
      duration: "8 weeks",
      students: "1.2k+ students",
      rating: "4.7",
      image: graphdesgin,
      path: "/courses/graphics-design",
      features: [
        "Adobe Creative Suite",
        "Brand identity design",
        "Typography and color theory",
        "Print and digital design",
        "Logo design",
        "Marketing materials"
      ]
    },
    {
      title: "Frontend Development",
      description: "Specialize in frontend technologies and frameworks. Create stunning user interfaces and interactive experiences.",
      duration: "10 weeks",
      students: "2.1k+ students",
      rating: "4.8",
      image: frontend,
      path: "/courses/frontend",
      features: [
        "React and Next.js",
        "TypeScript",
        "State management",
        "Testing frameworks",
        "Performance optimization",
        "Modern CSS frameworks"
      ]
    },
    {
      title: "Backend Development",
      description: "Master server-side development and database management. Build robust, scalable backend systems.",
      duration: "12 weeks",
      students: "1.9k+ students",
      rating: "4.7",
      image: backend,
      path: "/courses/backend",
      features: [
        "Node.js and Python",
        "Database design",
        "API development",
        "Authentication & security",
        "Cloud deployment",
        "Microservices architecture"
      ]
    },
    {
      title: "FullStack Development",
      description: "Become a complete web developer. Learn both frontend and backend technologies to build full applications.",
      duration: "16 weeks",
      students: "3.2k+ students",
      rating: "4.9",
      image: fullstack,
      path: "/courses/fullstack",
      features: [
        "Frontend and backend mastery",
        "Database management",
        "DevOps and deployment",
        "Project management",
        "Real-world applications",
        "Portfolio development"
      ]
    }
  ];

  return (
    <div className="min-h-screen py-8">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-sunshine/10 to-sunshine-dark/10 py-16 px-4 mb-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-institute mb-6">
            Explore Our Courses
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Choose from our comprehensive range of coding and design courses. 
            Each program is designed to give you practical skills that employers value.
          </p>
          
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-10 pr-4 py-3 border border-sunshine/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-sunshine/50 bg-background"
              />
            </div>
            <Button variant="outline" className="border-sunshine/20 hover:bg-sunshine/10">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allCourses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-institute text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Decide Which Course to Take?</h2>
          <p className="text-xl text-white/90 mb-8">
            Our admissions counselors are here to help you choose the perfect program for your goals.
          </p>
          <Button size="lg" className="bg-sunshine hover:bg-sunshine-dark text-white">
            Get Free Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Courses;
