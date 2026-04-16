"use client";
import Footer from "@/components/footer";
import Nav from "@/components/nav";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaDatabase,
  FaPaintBrush,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

interface Slide {
  src: string;
  alt: string;
}

const slides: Slide[] = [
  { src: "/slide 1.jpeg", alt: "AI Robotics Project" },
  { src: "/slide 2.jpeg", alt: "Web App Development" },
  { src: "/slide 3.jpeg", alt: "Mobile Game" },
  { src: "/slide 4.jpeg", alt: "Data Science Dashboard" },
  { src: "/slide 5.jpeg", alt: "IoT System" },
  { src: "/slide 6.jpeg", alt: "E-commerce Platform" },
];

export default function HomePage() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // ---- Auto-play ----
  useEffect(() => {
    if (isPaused) return;

    resetTimeout();
    timeoutRef.current = setTimeout(nextSlide, 5000); // 5 seconds
    return () => resetTimeout();
  }, [index, isPaused]);

  const getPosition = (i: number) => {
    const len = slides.length;
    const diff = (i - index + len) % len;
    return diff > len / 2 ? diff - len : diff;
  };

  return (
    <div>
      <Nav />

      <main className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center bg-[url('/hero.jpeg')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-indigo-900/60 to-gray-900/90 backdrop-blur-sm"></div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              Welcome to{" "}
              <span className="text-indigo-400">Mentors Academy</span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-6">
              Institute of English Language, Computer & Coaching Classes
            </p>
            <p className="italic text-indigo-200 font-semibold mb-8">
              “No Compromise When It Is About Your Career”
            </p>

            <div className="space-y-1 mb-8">
              <h2 className="bg-red-600 inline-block px-6 py-2 rounded-2xl text-white font-semibold shadow-lg">
                Under the Supervision:
              </h2>
              <p className="text-green-400 text-lg font-bold">
                Zohaib Haseeb Shaikh
              </p>
              <p className="text-green-400 text-lg font-bold">
                Engr: Usama Khan
              </p>
            </div>

            <Link
              href="/courses"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300 inline-block"
            >
              Explore Courses
            </Link>
          </motion.div>
        </section>

        {/* Affiliation Section */}
        <section className="py-20 px-6 bg-gradient-to-r from-gray-100 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-700">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-14 text-gray-800 dark:text-white"
          >
            Our Affiliation
          </motion.h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-14 max-w-4xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 w-64 text-center"
            >
              <Image
                src="/mentors.jpeg"
                alt="Mentors Academy logo"
                width={150}
                height={150}
                className="mx-auto object-contain"
              />
              <p className="mt-4 font-semibold">Mentors Academy</p>
            </motion.div>

            <div className="flex flex-col items-center">
              <p className="text-xl font-bold mb-2 text-indigo-600 dark:text-indigo-400">
                Affiliated with
              </p>
              <div className="h-1 w-20 bg-indigo-500 rounded-full"></div>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 w-64 text-center"
            >
              <Image
                src="/stevta.jpg"
                alt="Sindh Testing Board logo"
                width={150}
                height={150}
                className="mx-auto object-contain"
              />
              <p className="mt-4 font-semibold">
                Trade Testing Board Sindh, Karachi
              </p>
            </motion.div>
          </div>
        </section>

        {/* ===================== 3D LANDSCAPE CARD SLIDER ===================== */}
        <section className="relative py-28 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-white mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600"
          >
            ACADEMY EVENTS
          </motion.h2>

          <div
            className="relative flex items-center justify-center h-[400px] perspective-1000 px-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence initial={false} custom={direction}>
              {slides.map((slide, i) => {
                const pos = getPosition(i);
                const isCenter = pos === 0;
                const isNear = Math.abs(pos) === 1;
                const isFar = Math.abs(pos) >= 2;

                return (
                  <motion.div
                    key={slide.src}
                    custom={direction}
                    variants={cardVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 260, damping: 35 },
                      opacity: { duration: 0.4 },
                      scale: { duration: 0.5 },
                      filter: { duration: 0.4 },
                    }}
                    className="absolute"
                    style={{
                      zIndex: slides.length - Math.abs(pos),
                    }}
                  >
                    <div
                      className={`relative overflow-hidden transition-all duration-500 ${
                        isCenter ? "shadow-2xl" : "shadow-lg"
                      }`}
                      style={{
                        width: isCenter ? 500 : isNear ? 400 : 300,
                        height: isCenter ? 300 : isNear ? 240 : 180,
                        transform: `translateX(${pos * 360}px) scale(${
                          isCenter ? 1 : isNear ? 0.8 : 0.6
                        })`,
                        opacity: isFar ? 0.2 : 1,
                        filter: isFar ? "blur(2px)" : "blur(0px)",
                      }}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={500}
                        height={300}
                        className="w-full h-full object-cover"
                        priority={isCenter}
                        loading={isCenter ? "eager" : "lazy"}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Navigation */}
            <button
              onClick={prevSlide}
              aria-label="Previous project"
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-white transition-all duration-300 group"
            >
              <FaChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next project"
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-white transition-all duration-300 group"
            >
              <FaChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-8 bg-blue-500"
                      : "bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Popular Courses */}
        <section className="py-20 px-4 bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600"
          >
            Popular Courses
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {[
              {
                title: "Web Development",
                desc: "Learn HTML, CSS, JavaScript, Bootstrap, and Master Python with practical projects.",
                icon: <FaCode className="w-12 h-12" />,
                duration: "8 Weeks",
                rating: 4.9,
              },
              {
                title: "Engliish language",
                desc: "Communication Skills, Interview Preparation, Basic & Advance Grammar, Reading & Writing Skills, Vocabulary, Listening Practices, Group Discussion, Improve Your Confidence, Public Speaking.",
                icon: <FaDatabase className="w-12 h-12" />,
                duration: "10 Weeks",
                rating: 4.8,
              },
              {
                title: "UI/UX Design",
                desc: "Design intuitive, user-friendly interfaces using Figma and Adobe XD.",
                icon: <FaPaintBrush className="w-12 h-12" />,
                duration: "6 Weeks",
                rating: 4.7,
              },
            ].map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="text-indigo-500 mb-4 flex justify-center">
                  {course.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                  {course.desc}
                </p>
                <div className="flex justify-center items-center gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <FaStar
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < Math.round(course.rating)
                          ? "text-yellow-400"
                          : "text-gray-400"
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">
                    {course.rating}
                  </span>
                </div>
                <p className="text-sm mb-4 text-indigo-600 dark:text-indigo-400 font-semibold">
                  Duration: {course.duration}
                </p>
                <Link
                  href="/courses"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  View Course
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-indigo-100">
              Join thousands of learners improving their skills at Mentors Academy.
            </p>
            <Link
              href="/register-now"
              className="bg-white text-indigo-700 font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-2xl hover:bg-gray-100 hover:scale-105 transition-all duration-300 inline-block"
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

/* --------------------------------------------------------------
   Smooth slide-in/out variants – now the cards actually move!
   -------------------------------------------------------------- */
const cardVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 400 : -400,   // visible distance
    opacity: 0,
    scale: 0.6,
    filter: "blur(4px)",
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 400 : -400,
    opacity: 0,
    scale: 0.6,
    filter: "blur(4px)",
  }),
};
