"use client";

import Navbar from "@/components/nav";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import { FaChalkboardTeacher, FaUsers, FaCertificate, FaVideo, FaChartBar, FaBookOpen } from "react-icons/fa";
import Image from "next/image";

export default function Services() {
  const services = [
    {
      icon: <FaBookOpen className="text-blue-600 text-4xl mb-4" />,
      title: "Course Management",
      description: "Create, manage, and deliver engaging online courses with videos, quizzes, and downloadable resources.",
    },
    {
      icon: <FaUsers className="text-blue-600 text-4xl mb-4" />,
      title: "Student Dashboard",
      description: "Give learners a personalized dashboard to track course progress, performance, and receive updates.",
    },
    {
      icon: <FaCertificate className="text-blue-600 text-4xl mb-4" />,
      title: "Quizzes & Certifications",
      description: "Test learners with quizzes and award completion certificates automatically.",
    },
    {
      icon: <FaChalkboardTeacher className="text-blue-600 text-4xl mb-4" />,
      title: "Instructor Panel",
      description: "Instructors can manage their courses, communicate with students, and monitor learner analytics.",
    },
    {
      icon: <FaVideo className="text-blue-600 text-4xl mb-4" />,
      title: "Live Classes Integration",
      description: "Schedule and conduct live classes using platforms like Zoom, with automated reminders.",
    },
    {
      icon: <FaChartBar className="text-blue-600 text-4xl mb-4" />,
      title: "Analytics & Reports",
      description: "Track engagement, course performance, and learner success with detailed reports.",
    },
  ];

  const testimonials = [
    {
      name: "Ali Khan",
      feedback: "This LMS platform completely transformed my learning experience. The live classes and analytics tools are top-notch!",
    },
    {
      name: "Fatima Noor",
      feedback: "I love the ease of managing my courses and students. It’s the best platform for any instructor!",
    },
    {
      name: "Zain Ahmed",
      feedback: "The personalized student dashboard and certification system helped me stay on track and motivated.",
    },
  ];

  return (
    <div>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative w-full h-[300px] md:h-[350px] overflow-hidden mb-16 dark:bg-gray-900">
        <Image
          src="/banner2.png"
          alt="LearnSphere hero image"
          layout="fill"
          objectFit="cover"
          className="brightness-75"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          <motion.h1
            className="text-3xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Welcome to <span className="text-blue-300">LearnSphere</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Empower your learning journey with top-rated courses designed to help you succeed.
          </motion.p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-1">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex flex-col items-start">
                {service.icon}
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-6 py-3 rounded-xl shadow-md transition">
            🚀 Get Started Now
          </button>
        </motion.div>

        {/* Testimonials Section */}
        <motion.section
          className="mt-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                className="bg-white shadow rounded-xl p-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <p className="text-gray-600 italic mb-3">&quot;{testimonial.feedback}&quot;</p>
                <p className="font-semibold text-blue-600">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FAQ Section */}
        <section className="mt-24 py-6">
          <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold text-lg">How do I enroll in a course?</h3>
              <p className="text-gray-600">Simply click “Get Started” and follow the instructions to sign up and enroll in any course.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Do I receive a certificate?</h3>
              <p className="text-gray-600">Yes, all courses come with a certificate upon successful completion.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Can I access courses on mobile?</h3>
              <p className="text-gray-600">Yes, our platform is fully responsive and works across all devices.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
