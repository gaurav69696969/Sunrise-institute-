// import { useState, useEffect } from "react";
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navigation from "./components/Navigation";
// import ScrollToTop from "./components/ScrollToTop";
// import Home from "./pages/Home";
// import Courses from "./pages/Courses";
// import CourseDetail from "./pages/CourseDetail";
// // import Login from "./pages/Login";
// import Register from "./pages/Register";
// import NotFound from "./pages/NotFound";
// import Contact from "./pages/Contact";
// import Footer from "./pages/Footer";
// import about from "./pages/About";
// import Loader from "../src/components/Loder"; // ✅ fixed import name
// import About from "./pages/About";

// const queryClient = new QueryClient();

// const App = () => {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Simulate page loading (e.g., fetch configs or data)
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2000); // loader visible for 2 seconds

//     return () => clearTimeout(timer);
//   }, []);

//   if (loading) return <Loader />; // ✅ Loader while loading

//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           {/* Navbar always visible */}
//           <Navigation />

//           {/* Routes for each page */}
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/courses" element={<Courses />} />
//             <Route path="/courses/:courseId" element={<CourseDetail />} />
//             {/* <Route path="/login" element={<Login />} /> */}
//             <Route path="/register" element={<Register />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/about" element={<About/>} />
//             <Route path="*" element={<NotFound />} />
//           </Routes>

//           {/* Footer always visible */}
//           <Footer />
//         </BrowserRouter>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;
import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
// import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import About from "./pages/About";
import Loader from "./components/Loder"; // ✅ fixed import path

const queryClient = new QueryClient();

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* ✅ ScrollToTop must be inside BrowserRouter but before Routes */}
          <ScrollToTop />

          {/* Navbar always visible */}
          <Navigation />

          {/* Routes for each page */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            {/* <Route path="/login" element={<Login />} /> */}
            <Route path="/register" element={<Register />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          {/* Footer always visible */}
          <Footer />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

