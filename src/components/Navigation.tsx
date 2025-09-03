import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "About", path: "/about" }, // ✅ Added About
    { name: "UI/UX Design", path: "/courses/ui-ux-design" },
    { name: "Graphics Design", path: "/courses/graphics-design" },
    { name: "Frontend", path: "/courses/frontend" },
    { name: "Backend", path: "/courses/backend" },
    { name: "FullStack", path: "/courses/fullstack" },
    { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-sunshine/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-20 h-28 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <img
                src="/lovable-uploads/eab567cf-2af7-4595-8bd6-afbd994131fb.png"
                alt="Sunshine Institute"
                className="h-[100px] w-[260px] mx-auto mb-4"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.slice(0, 3).map((item) => ( // ✅ Now includes Home, Courses, About
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? "text-sunshine-dark"
                    : "text-institute hover:text-sunshine-dark"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Courses Dropdown */}
            <div className="relative group">
              <button className="nav-link px-3 py-2 text-sm font-medium text-institute hover:text-sunshine-dark transition-colors">
                All Courses
              </button>
              <div className="absolute top-full left-0 w-48 bg-background border border-sunshine/20 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 mt-1">
                {navItems.slice(3, -1).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-4 py-2 text-sm text-institute hover:bg-sunshine/10 hover:text-sunshine-dark transition-colors first:rounded-t-lg last:rounded-b-lg"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Us (Standalone) */}
            <Link
              to="/contact"
              className={`nav-link px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/contact")
                  ? "text-sunshine-dark"
                  : "text-institute hover:text-sunshine-dark"
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* <Link to="/login">
              <Button variant="ghost" className="text-institute">
                Login
              </Button>
            </Link> */}
            <Link to="/register">
              <Button className="bg-sunshine hover:bg-sunshine-dark text-white sunshine-glow">
                Register Now
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className="w-6 h-6 text-institute" />
            ) : (
              <Menu className="w-6 h-6 text-institute" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-sunshine/20 animate-fadeInUp">
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2 text-base font-medium transition-colors ${
                    isActive(item.path)
                      ? "text-sunshine-dark bg-sunshine/10"
                      : "text-institute hover:text-sunshine-dark hover:bg-sunshine/5"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-sunshine/20 mt-4 space-y-2">
                {/* <Link to="/login" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-institute"
                  >
                    Login
                  </Button>
                </Link> */}
                <Link to="/register" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-sunshine hover:bg-sunshine-dark text-white">
                    Register Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
