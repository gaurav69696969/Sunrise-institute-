import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Users, Star, CheckCircle, Calendar, Award, BookOpen } from "lucide-react";
import webdevelopmentImg from "../../public/lovable-uploads/web development.jpeg";
import ui from "../../public/lovable-uploads/ui.png";
import graphdesgin from "../../public/lovable-uploads/graphicdes.jpg";
import frontend from "../../public/lovable-uploads/frontenddeveloper.jpeg";
import backend from "../../public/lovable-uploads/backend.jpeg";
import fullstack from "../../public/lovable-uploads/fullstack.avif";

const CourseDetail = () => {
  const { courseId } = useParams();

  const courseData: Record<string, any> = {
    "web-development": {
      title: "Complete Web Development Bootcamp",
      description: "Master modern web development from scratch. Learn HTML, CSS, JavaScript, and popular frameworks to build responsive, interactive websites and web applications.",
      duration: "12 weeks",
      students: "2,500+",
      rating: "4.9",
      price: "$1,299",
      image: webdevelopmentImg,
      level: "Beginner to Advanced",
      schedule: "Mon-Fri, 6-9 PM",
      modules: [
        "HTML5 & CSS3 Fundamentals",
        "JavaScript ES6+ & DOM Manipulation", 
        "Responsive Design & CSS Grid/Flexbox",
        "React.js & Component-Based Architecture",
        "Node.js & Express.js Backend",
        "Database Integration (MongoDB)",
        "RESTful APIs & Authentication",
        "Deployment & Version Control (Git)"
      ],
      outcomes: [
        "Build responsive websites from scratch",
        "Create interactive web applications",
        "Work with modern JavaScript frameworks",
        "Understand backend development",
        "Deploy applications to the cloud",
        "Collaborate using Git and GitHub"
      ],
      career: [
        "Frontend Developer",
        "Web Developer", 
        "JavaScript Developer",
        "UI Developer"
      ]
    },
    "ui-ux-design": {
      title: "UI/UX Design Mastery Program",
      description: "Learn to create beautiful, intuitive user interfaces and exceptional user experiences. Master design thinking, prototyping, and industry-standard tools.",
      duration: "10 weeks",
      students: "1,800+",
      rating: "4.8",
      price: "$999",
      image: ui,
      level: "Beginner to Intermediate",
      schedule: "Tue-Thu, 7-9 PM",
      modules: [
        "Design Thinking & User Research",
        "Wireframing & Information Architecture",
        "Visual Design Principles",
        "Figma & Adobe XD Mastery",
        "Prototyping & User Testing",
        "Design Systems & Style Guides",
        "Mobile App Design",
        "Portfolio Development"
      ],
      outcomes: [
        "Conduct user research and testing",
        "Create wireframes and prototypes",
        "Design mobile and web interfaces",
        "Build comprehensive design systems",
        "Present design solutions effectively",
        "Develop a professional portfolio"
      ],
      career: [
        "UI/UX Designer",
        "Product Designer",
        "Visual Designer",
        "Interaction Designer"
      ]
    },
    "graphics-design": {
      title: "Professional Graphics Design Course",
      description: "Develop your creative skills in visual communication. Master industry-standard tools and design principles to create stunning graphics for print and digital media.",
      duration: "8 weeks", 
      students: "1,200+",
      rating: "4.7",
      price: "$799",
      image: graphdesgin,
      level: "Beginner to Intermediate",
      schedule: "Wed-Fri, 6-8 PM",
      modules: [
        "Adobe Creative Suite (Photoshop, Illustrator, InDesign)",
        "Typography & Color Theory",
        "Logo Design & Brand Identity",
        "Print Design (Brochures, Posters, Business Cards)",
        "Digital Design (Social Media, Web Graphics)",
        "Packaging Design",
        "Client Communication & Project Management",
        "Portfolio Building"
      ],
      outcomes: [
        "Master Adobe Creative Suite",
        "Create professional logos and branding",
        "Design print and digital materials",
        "Understand color theory and typography",
        "Manage client projects effectively",
        "Build an impressive design portfolio"
      ],
      career: [
        "Graphic Designer",
        "Brand Designer",
        "Visual Communication Designer",
        "Freelance Designer"
      ]
    },
    "frontend": {
      title: "Advanced Frontend Development",
      description: "Specialize in modern frontend technologies and frameworks. Build stunning user interfaces with React, TypeScript, and advanced CSS techniques.",
      duration: "10 weeks",
      students: "2,100+", 
      rating: "4.8",
      price: "$1,199",
      image: frontend,
      level: "Intermediate to Advanced",
      schedule: "Mon-Wed, 7-9 PM",
      modules: [
        "Advanced JavaScript & TypeScript",
        "React.js & Next.js Framework",
        "State Management (Redux, Zustand)",
        "Modern CSS (Tailwind, Styled Components)",
        "Testing (Jest, React Testing Library)",
        "Performance Optimization",
        "Progressive Web Apps (PWA)",
        "Deployment & CI/CD"
      ],
      outcomes: [
        "Build complex React applications",
        "Implement TypeScript for better code quality",
        "Manage application state effectively",
        "Write comprehensive tests",
        "Optimize frontend performance",
        "Deploy modern web applications"
      ],
      career: [
        "Frontend Engineer",
        "React Developer",
        "JavaScript Engineer",
        "Frontend Architect"
      ]
    },
    "backend": {
      title: "Backend Development Specialist",
      description: "Master server-side development and database management. Build robust, scalable backend systems with Node.js, Python, and cloud technologies.",
      duration: "12 weeks",
      students: "1,900+",
      rating: "4.7", 
      price: "$1,399",
      image: backend,
      level: "Intermediate to Advanced",
      schedule: "Tue-Thu, 6-9 PM",
      modules: [
        "Node.js & Express.js Framework",
        "Python & Django/Flask",
        "Database Design (SQL & NoSQL)",
        "API Development & Documentation",
        "Authentication & Security",
        "Cloud Services (AWS, Azure)",
        "Microservices Architecture",
        "DevOps & Deployment"
      ],
      outcomes: [
        "Build RESTful APIs and GraphQL endpoints",
        "Design and optimize databases",
        "Implement secure authentication systems",
        "Deploy applications to cloud platforms",
        "Understand microservices architecture",
        "Manage backend infrastructure"
      ],
      career: [
        "Backend Developer",
        "API Developer",
        "Cloud Engineer",
        "DevOps Engineer"
      ]
    },
    "fullstack": {
      title: "Complete FullStack Development Program",
      description: "Become a complete web developer with comprehensive training in both frontend and backend technologies. Build full-scale applications from concept to deployment.",
      duration: "16 weeks",
      students: "3,200+",
      rating: "4.9",
      price: "$1,999",
      image: fullstack, 
      level: "Beginner to Advanced",
      schedule: "Mon-Fri, 6-9 PM",
      modules: [
        "Frontend Development (React, TypeScript)",
        "Backend Development (Node.js, Express)",
        "Database Management (MongoDB, PostgreSQL)",
        "API Design & Integration",
        "Authentication & Authorization",
        "Testing & Quality Assurance",
        "DevOps & Cloud Deployment",
        "Project Management & Collaboration",
        "Capstone Project Development"
      ],
      outcomes: [
        "Build complete web applications",
        "Master both frontend and backend",
        "Integrate databases and APIs",
        "Deploy scalable applications",
        "Lead development projects",
        "Work in agile development teams"
      ],
      career: [
        "FullStack Developer",
        "Software Engineer",
        "Technical Lead",
        "Startup CTO"
      ]
    }
  };

  const course = courseData[courseId || ""] || courseData["web-development"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-sunshine/10 to-sunshine-dark/10 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="inline-block bg-sunshine/20 text-sunshine-dark px-3 py-1 rounded-full text-sm font-semibold">
                  {course.level}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-institute leading-tight">
                  {course.title}
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sunshine" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-sunshine" />
                  <span>{course.students} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-sunshine text-sunshine" />
                  <span>{course.rating} rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sunshine" />
                  <span>{course.schedule}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button size="lg" className="bg-sunshine hover:bg-sunshine-dark text-white sunshine-glow">
                    Enroll Now - {course.price}
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-sunshine/20 hover:bg-sunshine/10">
                  Download Curriculum
                </Button>
              </div>
            </div>

            <div className="relative">
              <img 
                src={course.image}
                alt={course.title}
                className="w-full rounded-xl shadow-lg"
              />
              <div className="absolute top-4 right-4 bg-sunshine text-white px-3 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Curriculum */}
              <div>
                <h2 className="text-3xl font-bold text-institute mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {course.modules.map((module: string, index: number) => (
                    <Card key={index} className="border-sunshine/20 hover:border-sunshine/40 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-sunshine/20 rounded-full flex items-center justify-center text-sunshine-dark font-semibold text-sm">
                            {index + 1}
                          </div>
                          <h3 className="font-semibold text-institute">{module}</h3>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes */}
              <div>
                <h2 className="text-3xl font-bold text-institute mb-6">What You'll Learn</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {course.outcomes.map((outcome: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sunshine mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Paths */}
              <div>
                <h2 className="text-3xl font-bold text-institute mb-6">Career Opportunities</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {course.career.map((job: string, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-sunshine/5 rounded-lg">
                      <Award className="w-5 h-5 text-sunshine" />
                      <span className="font-medium text-institute">{job}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Enrollment Card */}
              <Card className="sunshine-form border-sunshine/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-institute mb-4 ">Ready to Start?</h3>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-sunshine">{course.price}</div>
                      <div className="text-sm text-muted-foreground">One-time payment</div>
                    </div>
                    <Link to="/register">
                      <Button className="w-full bg-sunshine hover:bg-sunshine-dark text-white sunshine-glow">
                        Enroll Now
                      </Button>
                    </Link>
                    <div className="text-center text-sm text-muted-foreground">
                      30-day money-back guarantee
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Course Info */}
              <Card className="border-sunshine/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-institute mb-4">Course Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-sunshine" />
                      <span>Duration: {course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-sunshine" />
                      <span>{course.students} enrolled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-sunshine" />
                      <span>Schedule: {course.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-sunshine" />
                      <span>Certificate included</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Support */}
              <Card className="border-sunshine/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-institute mb-4">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Have questions about this course? Our advisors are here to help.
                  </p>
                  <Button variant="outline" className="w-full border-sunshine/20 hover:bg-sunshine/10">
                    Contact Advisor
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;