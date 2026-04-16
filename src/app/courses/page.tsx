"use client";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";
import { motion } from "framer-motion";
import { Suspense } from "react";
import { 
  FaChevronDown, 
  FaChevronUp, 
  FaStar, 
  FaCode, 
  FaBook, 
  FaLaptop, 
  FaLanguage, 
  FaUserTie, 
  FaSearch, 
  FaTimes, 
  FaUser 
} from "react-icons/fa";
import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";

// Course Data (EXACTLY your original data)
const courseCategories = {
  kidsSchool: [
    {
      title: "Kids Coaching Classes (Kindergarten → Class 8)",
      desc: "Comprehensive coaching for young learners covering all subjects.",
      icon: <FaBook className="w-8 h-8" />,
      duration: "Ongoing",
      rating: 4.9,
      details: "Includes daily practice, interactive sessions, and parental feedback.",
    },
    {
      title: "High School Classes (IX-X, XI-XII)",
      desc: "Advanced preparation for board exams with focus on key subjects.",
      icon: <FaBook className="w-8 h-8" />,
      duration: "1-2 Years",
      rating: 4.8,
      details: "Weekly tests, study materials, and career counseling.",
    },
  ],
  preProfessional: [
    {
      title: "Pre-Engineering",
      desc: "Foundation for engineering entrance exams like ECAT.",
      icon: <FaCode className="w-8 h-8" />,
      duration: "6 Months",
      rating: 4.9,
      details: "Physics, Math, and Chemistry with mock tests.",
    },
    {
      title: "Pre-Medical",
      desc: "Preparation for medical careers and MDCAT.",
      icon: <FaBook className="w-8 h-8" />,
      duration: "6 Months",
      rating: 4.8,
      details: "Biology, Chemistry, and Physics focus.",
    },
    {
      title: "Computer Science",
      desc: "Intro to programming and CS concepts.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "4 Months",
      rating: 4.7,
      details: "Python, algorithms, and projects.",
    },
    {
      title: "Commerce",
      desc: "Business and finance basics.",
      icon: <FaBook className="w-8 h-8" />,
      duration: "3 Months",
      rating: 4.6,
      details: "Accounting, economics, and entrepreneurship.",
    },
    {
      title: "Test Preparation Courses (ECAT, MDCAT, BCAT)",
      desc: "Targeted coaching for competitive exams.",
      icon: <FaBook className="w-8 h-8" />,
      duration: "3-6 Months",
      rating: 4.9,
      details: "Mock exams, study plans, and expert guidance.",
    },
  ],
  computerTech: [
    {
      title: "Computer Courses",
      desc: "General computer skills and basics.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "2 Months",
      rating: 4.5,
      details: "Typing, internet, and software basics.",
    },
    {
      title: "Microsoft Office Programs",
      desc: "Master Word, Excel, PowerPoint.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "1 Month",
      rating: 4.7,
      details: "Hands-on projects and certification prep.",
    },
    {
      title: "Certificate in IT",
      desc: "Certified IT training.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "3 Months",
      rating: 4.6,
      details: "Networking, hardware, and software.",
    },
    {
      title: "Diploma in Computer Business Management",
      desc: "Business-focused IT diploma.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "6 Months",
      rating: 4.8,
      details: "Management tools and e-commerce.",
    },
    {
      title: "Graphics Designing",
      desc: "Design software like Photoshop.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "4 Months",
      rating: 4.7,
      details: "Portfolio building and real projects.",
    },
    {
      title: "Computerized Accounting",
      desc: "Accounting with software tools.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "2 Months",
      rating: 4.6,
      details: "QuickBooks and Tally integration.",
    },
  ],
  languagesOthers: [
    {
      title: "English Language",
      desc: "6-month program for communication and language skills.",
      icon: <FaLanguage className="w-8 h-8" />,
      duration: "6 Months",
      rating: 4.8,
      details: "Communication Skills, Interview Preparation, Grammar, Vocabulary, Public Speaking.",
    },
    {
      title: "International Languages",
      desc: "1-year course in various international languages.",
      icon: <FaLanguage className="w-8 h-8" />,
      duration: "1 Year",
      rating: 4.8,
      details: "Chinese, Korean, Japanese, Arabic, German Language.",
    },
    {
      title: "Martial Arts (Shinkyokushin Karate)",
      desc: "Self-defense and discipline training for all ages.",
      icon: <FaUserTie className="w-8 h-8" />,
      duration: "Ongoing",
      rating: 4.9,
      details: "Kick Boxing, Jiu-Jitsu, Mix Martial Art, Confidence Building.",
    },
    {
      title: "E-commerce Courses",
      desc: "Online business and digital marketing skills.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "4 Months",
      rating: 4.7,
      details: "Shopify, Etsy, Youtube, Amazon, Digital Marketing, Website Development.",
    },
    {
      title: "Shorthand Typing",
      desc: "Speed typing and shorthand techniques.",
      icon: <FaLaptop className="w-8 h-8" />,
      duration: "1 Month",
      rating: 4.5,
      details: "Certification and practical tests.",
    },
  ],
};

// Tab Labels
const tabLabels = ["All Courses", "Kids & School", "Pre-Professional", "Computer & Tech", "Languages & Others"];

// ✅ FIXED: SearchParamsWrapper Component
function SearchParamsWrapper({ 
  children 
}: { 
  children: (courseQuery: string | null) => React.ReactNode 
}) {
  const searchParams = useSearchParams();
  const courseQuery = searchParams.get("course");
  
  return <>{children(courseQuery)}</>;
}

function CoursesContent({ courseQuery }: { courseQuery: string | null }) {
  const [activeTab, setActiveTab] = useState(0);
  const [expandedCards, setExpandedCards] = useState<{ [key: string]: boolean }>({});
  const [searchQuery, setSearchQuery] = useState("");

  const allCourses = useMemo(() => {
    return Object.values(courseCategories).flat();
  }, []);

  const filteredCourses = useMemo(() => {
    const courses = activeTab === 0 
      ? allCourses 
      : Object.values(courseCategories)[activeTab - 1];

    if (!searchQuery.trim()) return courses;

    return courses.filter((course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.details.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery, allCourses]);

  const toggleCard = useCallback((key: string) => {
    setExpandedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  useEffect(() => {
    if (courseQuery) {
      setSearchQuery(courseQuery);
      setActiveTab(0);

      const timeoutId = setTimeout(() => {
        const matchingIndex = allCourses.findIndex((course) =>
          course.title.toLowerCase().includes(courseQuery.toLowerCase())
        );

        if (matchingIndex !== -1) {
          const cardKey = `0-${matchingIndex}`;
          setExpandedCards((prev) => ({ ...prev, [cardKey]: true }));

          setTimeout(() => {
            const element = document.getElementById(`course-${matchingIndex}`);
            if (element) {
              element.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }
          }, 500);
        }
      }, 600);

      return () => clearTimeout(timeoutId);
    }
  }, [courseQuery, allCourses]);

  return (
    <>
      <div className="max-w-md mx-auto mb-12 relative">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-12 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <FaTimes />
          </button>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {tabLabels.map((label, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === index
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-white dark:bg-gray-800 hover:bg-indigo-100 dark:hover:bg-gray-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course, i) => {
              const cardKey = `${activeTab}-${i}`;
              return (
                <motion.div
                  id={`course-${i}`}
                  key={cardKey}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.03, y: -6 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex justify-center mb-4 text-indigo-500">
                    {course.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-2">{course.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-center text-sm mb-4">
                    {course.desc}
                  </p>

                  <div className="flex justify-center items-center gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <FaStar
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < Math.round(course.rating) ? "text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-500">{course.rating}</span>
                  </div>

                  <p className="text-center text-indigo-600 dark:text-indigo-400 font-medium mb-5">
                    Duration: {course.duration}
                  </p>

                  <button
                    onClick={() => toggleCard(cardKey)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 mb-3 transition-colors"
                  >
                    {expandedCards[cardKey] ? "Hide Details" : "View Details"}
                    {expandedCards[cardKey] ? <FaChevronUp /> : <FaChevronDown />}
                  </button>

                  <Link
                    href="/register-now"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <FaUser className="w-4 h-4" /> Register Now
                  </Link>

                  {expandedCards[cardKey] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-5 pt-4 border-t text-sm text-gray-600 dark:text-gray-300"
                    >
                      {course.details}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No courses found matching your search.</p>
          </div>
        )}
      </div>
    </>
  );
}

export default function CoursesPage() {
  return (
    <div>
      <Nav />

      <main className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        <section className="relative h-[60vh] flex items-center justify-center bg-[url('/hero.jpeg')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-indigo-900/60 to-gray-900/90"></div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explore Our <span className="text-indigo-400">Courses</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8">
              Tailored programs for every learner, from kids to professionals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
              >
                Back to Home
              </Link>
              <Link
                href="/faculty"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
              >
                Meet Our Faculty
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="py-20 px-4 bg-gray-100 dark:bg-gray-950">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600"
          >
            Our Courses
          </motion.h2>

          <Suspense fallback={
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
              <p className="text-xl text-gray-500">Loading courses...</p>
            </div>
          }>
            <SearchParamsWrapper>
              {(courseQuery) => <CoursesContent courseQuery={courseQuery} />}
            </SearchParamsWrapper>
          </Suspense>
        </section>

        <section className="py-20 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-lg mb-8 text-indigo-100">Join Mentors Academy today and take the first step toward success.</p>
            <Link
              href="/register-now"
              className="inline-block bg-white text-indigo-700 font-semibold px-10 py-4 rounded-2xl hover:bg-gray-100 hover:scale-105 transition-all"
            >
              Register Now
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}