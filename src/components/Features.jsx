import { Code, Monitor, Users, Award } from "lucide-react";

const features = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Expert Instructors",
    description: "Learn from industry professionals with years of real-world experience"
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: "Hands-on Projects",
    description: "Build your portfolio with real projects that showcase your skills"
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Community Support",
    description: "Join a vibrant community of learners and get help when you need it"
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Industry Certification",
    description: "Get recognized certificates that boost your career prospects"
  }
];

const Features = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-institute mb-4">
            Why Choose Sunshine Institute?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We provide everything you need to succeed in your coding journey
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-sunshine/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-sunshine/20 transition-colors">
                <div className="text-sunshine">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-semibold text-institute mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
