import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12">
      {/* Top Section */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-left">
        
        {/* Important Pages */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-institute">Code Institute</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/about" className="hover:text-sunshine">About</Link></li>
            <li><Link to="/careers" className="hover:text-sunshine">Careers</Link></li>
            <li><Link to="/reviews" className="hover:text-sunshine">Reviews</Link></li>
            <li><Link to="/compare" className="hover:text-sunshine">How do we compare?</Link></li>
            <li><Link to="/social" className="hover:text-sunshine">Social Initiatives</Link></li>
            <li><Link to="/carbon" className="hover:text-sunshine">Carbon Reduction Plan</Link></li>
            <li><Link to="/press" className="hover:text-sunshine">Press</Link></li>
            <li><Link to="/contact" className="hover:text-sunshine">Contact Us</Link></li>
          </ul>
        </div>

        {/* Online Courses */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-institute">Our Online Courses</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/courses/career-change" className="text-sunshine font-medium">Career Change Diploma</Link></li>
            <li><Link to="/courses/fullstack" className="hover:text-sunshine">Full-Stack Software Development</Link></li>
            <li><Link to="/courses/free" className="text-sunshine font-medium">Free Coding Course</Link></li>
            <li><Link to="/courses/challenge" className="hover:text-sunshine">5 Day Coding Challenge</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-institute">Resources</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/career-support" className="hover:text-sunshine">Career Support</Link></li>
            <li>
              <Link to="/career-changers" className="hover:text-sunshine flex items-center gap-2">
                Content for Career Changers
                <span className="text-xs bg-sunshine/20 text-sunshine px-2 py-0.5 rounded">NEW</span>
              </Link>
            </li>
            <li><Link to="/why-code" className="hover:text-sunshine">Why Learn To Code?</Link></li>
            <li><Link to="/webinars" className="hover:text-sunshine">Webinars</Link></li>
            <li><Link to="/pricing" className="hover:text-sunshine">Finance and Price</Link></li>
            <li><Link to="/blog" className="hover:text-sunshine">Blog</Link></li>
            <li><Link to="/projects" className="hover:text-sunshine">Student Projects</Link></li>
            <li><Link to="/hackathons" className="hover:text-sunshine">Hackathons</Link></li>
            <li><Link to="/careers-fair" className="hover:text-sunshine">Elevate Careers Fair</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-institute">Contact Info</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Phone className="h-4 w-4 text-sunshine" />
              <span>+91 9140010617</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Mail className="h-4 w-4 text-sunshine" />
              <span>abcodingitinstitute@gmail.com</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <MapPin className="h-4 w-4 text-sunshine" />
              <span>218, The Galleria, Kiran Chowk , Surat, Gujarat 395006</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t"></div>

      {/* Copyright */}
     <div className="border-t">
  <div className="container mx-auto px-6 py-1 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
    {/* Logo + Copyright */}
    <div className="flex items-center gap-3">
      <img
        src="/lovable-uploads/eab567cf-2af7-4595-8bd6-afbd994131fb.png"
        alt="Sunshine Institute Logo"
        className="w-20 h-20 object-contain"
      />
      <p>
        Copyright ©2025 Abcoding IT Institute Academy, All Rights Reserved
      </p>
    </div>

    {/* Privacy & Terms */}
    <div className="flex gap-4 mt-2 md:mt-0">
      <Link to="/privacy" className="hover:text-sunshine">Privacy</Link>
      <Link to="/terms" className="hover:text-sunshine">Terms</Link>
    </div>
  </div>
</div>


    </footer>
  );
};

export default Footer;
