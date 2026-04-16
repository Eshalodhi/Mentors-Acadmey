"use client";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp, FaStar, FaSearch, FaTimes, FaUser } from "react-icons/fa";
import { useState, useMemo } from "react";

const facultyMembers = [
  {
    name: "Dr. Ahmed Khan",
    subject: "Mathematics",
    desc: "PhD in Mathematics with 15+ years of teaching experience.",
    experience: "15+ Years",
    rating: 5.0,
    image: "/sir zohaib.jpg", // Replace with actual image path in public folder
    details: "Specializes in calculus, algebra, and competitive exam prep. Published 10+ research papers.",
  },
  {
    name: "Ms. Fatima Ali",
    subject: "Biology",
    desc: "MSc in Biology, expert in medical entrance coaching.",
    experience: "12 Years",
    rating: 4.9,
    image: "/faculty2.jpg", // Replace with actual image path
    details: "Focuses on MDCAT prep, genetics, and lab experiments. Mentored 500+ students.",
  },
  {
    name: "Mr. Usman ",
    subject: "Physics",
    desc: "MPhil in Physics, passionate about engineering prep.",
    experience: "10 Years",
    rating: 4.8,
    image: "/sir.jpg", 
    details: "Covers mechanics, electromagnetism, and ECAT strategies. Former engineer at a tech firm.",
  },
  {
    name: "Dr. Ayesha Noor",
    subject: "Chemistry",
    desc: "PhD in Chemistry, specializes in organic and inorganic.",
    experience: "14 Years",
    rating: 4.9,
    image: "/faculty4.jpg", // Replace with actual image path
    details: "Expert in lab work and exam simulations. Authored a chemistry textbook.",
  },
  {
    name: "Mr. Bilal Hassan",
    subject: "English",
    desc: "MA in English Literature, focuses on language skills.",
    experience: "8 Years",
    rating: 4.7,
    image: "/faculty5.jpg", // Replace with actual image path
    details: "Teaches grammar, communication, and IELTS prep. Fluent in multiple languages.",
  },
  {
    name: "Ms. Esha Khan",
    subject: "Computer",
    desc: "BS, expert Frontend Developer, Graphic Designer and AI Engineer .",
    experience: "2 Years",
    rating: 4.8,
    image: "/pic.jpeg", 
    details: "Teaches Python, HTML, CSS, and web development also Adobe Photoshop and Illustrator. Built Websites.",
  },
  {
    name: "Mr. Imran Shah",
    subject: "Commerce",
    desc: "MBA in Finance, teaches business and accounting.",
    experience: "11 Years",
    rating: 4.6,
    image: "/faculty7.jpg", // Replace with actual image path
    details: "Specializes in QuickBooks, economics, and entrepreneurship. Former CFO.",
  },
  // Add more faculty as needed
];

export default function FacultyPage() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const toggleCard = (key: string) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredFaculty = useMemo(() => {
    if (!searchQuery.trim()) return facultyMembers;
    const query = searchQuery.toLowerCase().trim();
    return facultyMembers.filter((faculty) =>
      faculty.name.toLowerCase().includes(query) ||
      faculty.subject.toLowerCase().includes(query) ||
      faculty.desc.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div>
      <Nav />

      <main className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500">
        {/* Hero Section */}
        <section className="relative h-[60vh] flex items-center justify-center bg-[url('/hero.jpeg')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-indigo-900/60 to-gray-900/90 backdrop-blur-sm" />
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Meet Our <span className="text-indigo-400">Faculty</span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-6">
              Experienced educators dedicated to your success.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/courses"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
              >
                Explore Courses
              </Link>
              <Link
                href="/"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Faculty Section */}
        <section className="py-20 px-4 bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600"
          >
            Our Expert Faculty
          </motion.h2>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-12 relative">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                aria-label="Search faculty"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Faculty Grid */}
          <div className="max-w-6xl mx-auto">
            {filteredFaculty.length > 0 ? (
              <motion.div
                key={searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredFaculty.map((faculty, i) => {
                  const cardKey = `faculty-${i}`;
                  const isExpanded = expandedCards[cardKey];

                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ scale: 1.03, y: -6 }}
                      className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
                    >
                      <div className="flex justify-center mb-6">
                        <div className="relative w-32 h-40 rounded-2xl overflow-hidden shadow-md">
                          <Image
                            src={faculty.image}
                            alt={`${faculty.name} - ${faculty.subject} teacher`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 128px, 128px"
                          />
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold mb-1 text-center">{faculty.name}</h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-medium text-center mb-2">
                        {faculty.subject}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-4 line-clamp-2">
                        {faculty.desc}
                      </p>

                      <div className="flex justify-center items-center gap-1 mb-4">
                        {[...Array(5)].map((_, idx) => (
                          <FaStar
                            key={idx}
                            className={`w-4 h-4 ${idx < Math.floor(faculty.rating) ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
                          />
                        ))}
                        <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                          {faculty.rating}
                        </span>
                      </div>

                      <p className="text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-5">
                        Experience: {faculty.experience}
                      </p>

                      <button
                        onClick={() => toggleCard(cardKey)}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all mb-3"
                      >
                        {isExpanded ? "Hide Details" : "View Details"}
                        {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                      </button>

                      <Link
                        href="/contact"
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all"
                      >
                        <FaUser className="w-4 h-4" /> Contact Teacher
                      </Link>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-5 text-sm text-gray-600 dark:text-gray-300 overflow-hidden"
                          >
                            {faculty.details}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500 dark:text-gray-400">
                  No faculty found matching <span className="font-medium">&quot;{searchQuery}&quot;</span>
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 px-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-indigo-100">
              Learn from the best at Mentors Academy.
            </p>
            <Link
              href="/register-now"
              className="inline-block bg-white text-indigo-700 font-semibold py-3.5 px-10 rounded-2xl shadow-xl hover:bg-gray-100 hover:scale-105 transition-all duration-300"
            >
              Register Now
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}