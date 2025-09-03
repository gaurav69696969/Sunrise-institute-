import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star, ChevronRight } from "lucide-react";

interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
  students: string;
  rating: string;
  image: string;
  path: string;
  features: string[];
}

const CourseCard = ({ title, description, duration, students, rating, image, path, features }: CourseCardProps) => {
  return (
    <div className="course-card rounded-xl p-6 group">
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-sunshine text-white px-2 py-1 rounded-full text-xs font-semibold">
          Popular
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-institute mb-2 group-hover:text-sunshine-dark transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{students}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-sunshine text-sunshine" />
            <span>{rating}</span>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-institute">What you'll learn:</h4>
          <ul className="space-y-1">
            {features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sunshine"></div>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-sunshine/20">
          <Link to={path}>
            <Button className="w-full bg-sunshine hover:bg-sunshine-dark text-white group/btn">
              Learn More
              <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;