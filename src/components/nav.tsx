"use client";
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-gray-800 dark:text-white hover:text-indigo-500 transition"
        >
          <span className="text-indigo-500">MENTORS </span>ACADEMY
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6 text-gray-800 dark:text-gray-300 font-medium">
          
          <li>
            <Link href="/" className="hover:text-indigo-500 transition">
              Home
            </Link>
          </li>

          <li>
            <Link href="/courses" className="hover:text-indigo-500 transition">
              Courses
            </Link>
          </li>

          <li>
            <Link href="/about" className="hover:text-indigo-500 transition">
              About
            </Link>
          </li>

          <li>
            <Link href="/contact" className="hover:text-indigo-500 transition">
              Contact
            </Link>
          </li>

          <li>
            <Link href="/register-now" className="hover:text-indigo-500 transition">
              Register
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-gray-800 dark:text-white"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white dark:bg-gray-900 px-4 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-screen pb-4" : "max-h-0"
        }`}
      >
        <ul className="space-y-4 text-gray-800 dark:text-gray-300 font-medium pt-2">

          <li><Link href="/" onClick={toggleMobileMenu}>Home</Link></li>
          <li><Link href="/courses" onClick={toggleMobileMenu}>Courses</Link></li>
          <li><Link href="/about" onClick={toggleMobileMenu}>About</Link></li>
          <li><Link href="/contact" onClick={toggleMobileMenu}>Contact</Link></li>
          <li><Link href="/register-now" onClick={toggleMobileMenu}>Register</Link></li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;


// "use client";
// import Link from "next/link";
// import { useState, useEffect } from "react";
// import { FaBars, FaTimes } from "react-icons/fa";
// import { Moon, Sun } from "lucide-react";

// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [theme, setTheme] = useState("light");

//   const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

//   // Load theme from localStorage or system preference
//   useEffect(() => {
//     const storedTheme = localStorage.getItem("theme");
//     if (storedTheme) {
//       setTheme(storedTheme);
//       document.documentElement.classList.toggle("dark", storedTheme === "dark");
//     } else {
//       const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
//       setTheme(prefersDark ? "dark" : "light");
//       document.documentElement.classList.toggle("dark", prefersDark);
//     }
//   }, []);

//   // Toggle between light & dark
//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//     setTheme(newTheme);
//     document.documentElement.classList.toggle("dark", newTheme === "dark");
//     localStorage.setItem("theme", newTheme);
//   };

//   return (
//     <nav className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <Link
//           href="/"
//           className="text-2xl font-bold text-black dark:text-white hover:text-blue-900 dark:hover:text-indigo-400 transition"
//         >
//           <span className="text-blue-900 dark:text-indigo-400">MENTORS </span>ACADEMY
//         </Link>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex items-center space-x-6 text-black dark:text-gray-200 font-medium">
//           <li><Link href="/" className="hover:text-blue-950 dark:hover:text-indigo-400 transition">Home</Link></li>
//           <li><Link href="/courses" className="hover:text-blue-950 dark:hover:text-indigo-400 transition">Courses</Link></li>
//           <li><Link href="/services" className="hover:text-blue-950 dark:hover:text-indigo-400 transition">Services</Link></li>
//           <li><Link href="/about" className="hover:text-blue-950 dark:hover:text-indigo-400 transition">About</Link></li>
//           <li><Link href="/contact" className="hover:text-blue-950 dark:hover:text-indigo-400 transition">Contact Us</Link></li>
//           <li><Link href="/login" className="hover:text-blue-950 dark:hover:text-indigo-400 transition">Login</Link></li>

//           {/* 🌗 Theme Toggle */}
//           <li>
//             <button
//               onClick={toggleTheme}
//               className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-300"
//             >
//               <Sun
//                 className={`absolute w-5 h-5 text-yellow-500 transition-all duration-500 transform ${
//                   theme === "dark"
//                     ? "scale-0 rotate-90 opacity-0"
//                     : "scale-100 rotate-0 opacity-100"
//                 }`}
//               />
//               <Moon
//                 className={`absolute w-5 h-5 text-indigo-400 transition-all duration-500 transform ${
//                   theme === "dark"
//                     ? "scale-100 rotate-0 opacity-100"
//                     : "scale-0 -rotate-90 opacity-0"
//                 }`}
//               />
//             </button>
//           </li>
//         </ul>

//         {/* Mobile Menu Icon */}
//         <div className="md:hidden flex items-center gap-3">
//           {/* 🌗 Theme Toggle for Mobile */}
//           <button
//             onClick={toggleTheme}
//             className="relative w-9 h-9 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-300"
//           >
//             <Sun
//               className={`absolute w-5 h-5 text-yellow-500 transition-all duration-500 transform ${
//                 theme === "dark"
//                   ? "scale-0 rotate-90 opacity-0"
//                   : "scale-100 rotate-0 opacity-100"
//               }`}
//             />
//             <Moon
//               className={`absolute w-5 h-5 text-indigo-400 transition-all duration-500 transform ${
//                 theme === "dark"
//                   ? "scale-100 rotate-0 opacity-100"
//                   : "scale-0 -rotate-90 opacity-0"
//               }`}
//             />
//           </button>

//           {/* Hamburger */}
//           <button
//             onClick={toggleMobileMenu}
//             aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//             className="focus:outline-none text-black dark:text-white"
//           >
//             {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <div
//         className={`md:hidden bg-white dark:bg-gray-900 shadow-sm px-4 transition-all duration-300 ease-in-out overflow-hidden ${
//           mobileMenuOpen ? "max-h-screen pb-4" : "max-h-0"
//         }`}
//       >
//         <ul className="space-y-4 text-black dark:text-gray-200 font-medium pt-2">
//           <li><Link href="/" onClick={toggleMobileMenu}>Home</Link></li>
//           <li><Link href="/courses" onClick={toggleMobileMenu}>Courses</Link></li>
//           <li><Link href="/services" onClick={toggleMobileMenu}>Services</Link></li>
//           <li><Link href="/about" onClick={toggleMobileMenu}>About</Link></li>
//           <li><Link href="/contact" onClick={toggleMobileMenu}>Contact</Link></li>
//           <li><Link href="/login" onClick={toggleMobileMenu}>Login</Link></li>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

