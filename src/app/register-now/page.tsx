"use client";
import { motion } from "framer-motion";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { useState } from "react";

export default function RegisterNow() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (e.g., send to API)
    alert("Registration submitted successfully!");
    console.log(formData);
  };

  const courses = [
    // Kids & School
    "Kids Coaching Classes (Kindergarten → Class 8)",
    "High School Classes (IX-X, XI-XII)",
    // Pre-Professional
    "Pre-Engineering",
    "Pre-Medical",
    "Computer Science",
    "Commerce",
    "Test Preparation Courses (ECAT, MDCAT, BCAT)",
    // Computer & Tech
    "Computer Courses",
    "Microsoft Office Programs",
    "Certificate in IT",
    "Diploma in Computer Business Management",
    "Graphics Designing",
    "Computerized Accounting",
    // Languages & Others
    "English Language",
    "International Languages",
    "Martial Arts (Shinkyokushin Karate)",
    "Commerce Courses",
    "E-commerce Courses",
    "Shorthand Typing",
  ];

  return (
    <>
      {/* ✅ Navbar at top */}
      <Nav />

      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-900 px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full max-w-lg border border-white/20 text-white"
        >
          <h1 className="text-3xl font-bold text-center mb-6 text-indigo-300">
            Register Now
          </h1>
          <p className="text-gray-200 text-center mb-8">
            Join{" "}
            <span className="font-semibold text-indigo-400">
              Mentors Academy
            </span>{" "}
            and start your learning journey today!
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="03XXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Select Course
              </label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border-none focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                required
              >
                <option value="" className="text-gray-800">
                  -- Choose a Course --
                </option>
                {courses.map((course, index) => (
                  <option key={index} value={course} className="text-gray-800">
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Additional Message (Optional)
              </label>
              <textarea
                name="message"
                placeholder="Any specific requirements or questions?"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Submit Registration
            </button>
          </form>

          <p className="text-center text-gray-300 text-sm mt-6">
            By registering, you agree to our{" "}
            <a href="/terms" className="text-indigo-400 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="text-indigo-400 hover:underline">
              Privacy Policy
            </a>.
          </p>
        </motion.div>
      </section>

      {/* ✅ Footer at bottom */}
      <Footer />
    </>
  );
}
