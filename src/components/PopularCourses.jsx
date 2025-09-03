import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";

import webdevelopmentImg from "../../public/lovable-uploads/web development.jpeg";
import ui from "../../public/lovable-uploads/ui.png";
import graphdesgin from "../../public/lovable-uploads/graphicdes.jpg";

const courses = [
  {
    title: "Web Development",
    description: "Master modern web development with HTML, CSS, JavaScript, and popular frameworks.",
    duration: "12 weeks",
    students: "2.5k+ students",
    rating: "4.9",
    image: webdevelopmentImg,
    path: "/courses/web-development",
    features: [
      "HTML5, CSS3, JavaScript ES6+",
      "Responsive design principles",
      "Modern development tools",
      "Real-world projects"
    ]
  },
  {
    title: "UI/UX Design",
    description: "Learn user interface and user experience design principles.",
    duration: "10 weeks",
    students: "1.8k+ students",
    rating: "4.8",
    image: ui,
    path: "/courses/ui-ux-design",
    features: [
      "Design thinking methodology",
      "Figma and Adobe XD",
      "User research techniques",
      "Prototyping and testing"
    ]
  },
  {
    title: "Graphics Design",
    description: "Develop your creative skills in visual communication.",
    duration: "8 weeks",
    students: "1.2k+ students",
    rating: "4.7",
    image: graphdesgin,
    path: "/courses/graphics-design",
    features: [
      "Adobe Creative Suite",
      "Brand identity design",
      "Typography and color theory",
      "Print and digital design"
    ]
  }
];

const PopularCourses = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-institute mb-4">Popular Courses</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start your journey with our most sought-after programs
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/courses">
            <Button size="lg" className="bg-sunshine hover:bg-sunshine-dark text-white sunshine-glow">
              View All Courses
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
