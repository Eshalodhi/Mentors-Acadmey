"use client";
import { motion } from "framer-motion";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { FaUsers, FaLightbulb, FaAward, FaHandshake, FaQuoteLeft, FaCalendarAlt, FaStar } from "react-icons/fa";
import Link from "next/link";
import { useState } from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  rating: number;
}

export default function AboutUs() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      name: "Ahmed Khan",
      role: "Software Engineer",
      message: "Mentors Academy transformed my career. The personalized guidance and expert faculty made all the difference.",
      rating: 5,
    },
    {
      id: 2,
      name: "Fatima Ali",
      role: "Student",
      message: "The English language course boosted my confidence immensely. Highly recommend for anyone looking to improve communication skills.",
      rating: 5,
    },
    {
      id: 3,
      name: "Usman Raza",
      role: "Parent",
      message: "From kids coaching to advanced tech courses, Mentors Academy offers something for everyone. Exceptional quality!",
      rating: 4,
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    message: "",
    rating: 5,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.role || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newTestimonial: Testimonial = {
        id: Date.now(),
        name: formData.name.trim(),
        role: formData.role.trim(),
        message: formData.message.trim(),
        rating: Number(formData.rating),
      };

      setTestimonials([newTestimonial, ...testimonials]);
      setFormData({ name: "", role: "", message: "", rating: 5 });
      setIsSubmitting(false);

      alert("✅ Thank you! Your testimonial has been submitted successfully.");
    }, 800);
  };

  return (
    <>
      <Nav />

      <main className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500">
        
        {/* Hero Section */}
        <section className="relative h-[70vh] flex items-center justify-center bg-[url('/hero.jpeg')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-indigo-900/60 to-gray-900/90 backdrop-blur-sm"></div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              About <span className="text-indigo-400">Mentors Academy</span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-6">
              Empowering learners of all ages with quality education, skill development, and personal growth since 2010.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courses" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all">Explore Courses</Link>
              <Link href="/contact" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all">Get in Touch</Link>
            </div>
          </motion.div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Our Story
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Founded in 2010, Mentors Academy began as a small coaching center with a vision to provide accessible, high-quality education to students in Pakistan.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  Our commitment to excellence, personalized learning, and community impact has helped thousands of students achieve their goals.
                </p>
              </div>
              <div className="space-y-6">
                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="flex items-start gap-4">
                  <FaCalendarAlt className="w-8 h-8 text-indigo-500 mt-1" />
                  <div><h3 className="text-xl font-semibold">2010: Inception</h3><p className="text-gray-600 dark:text-gray-300">Started with basic coaching classes.</p></div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="flex items-start gap-4">
                  <FaAward className="w-8 h-8 text-indigo-500 mt-1" />
                  <div><h3 className="text-xl font-semibold">2015: Expansion</h3><p className="text-gray-600 dark:text-gray-300">Introduced advanced courses and expanded faculty.</p></div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="flex items-start gap-4">
                  <FaUsers className="w-8 h-8 text-indigo-500 mt-1" />
                  <div><h3 className="text-xl font-semibold">2023: Today</h3><p className="text-gray-600 dark:text-gray-300">Serving 10,000+ students with 20+ courses.</p></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision & Values */}
        <section className="py-20 px-4 bg-gray-100 dark:bg-gray-950">
          <div className="max-w-6xl mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Our Mission, Vision & Values
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div whileHover={{ scale: 1.05 }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
                <FaLightbulb className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Mission</h3>
                <p className="text-gray-600 dark:text-gray-300">To deliver innovative, inclusive education that empowers individuals.</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
                <FaAward className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Vision</h3>
                <p className="text-gray-600 dark:text-gray-300">To be the leading educational institution in Pakistan.</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
                <FaHandshake className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Values</h3>
                <p className="text-gray-600 dark:text-gray-300">Integrity, Excellence, Inclusivity, Innovation, and Community.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto text-center">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Our Achievements
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: "10,000+", label: "Students Enrolled" },
                { number: "50+", label: "Expert Faculty" },
                { number: "20+", label: "Courses Offered" },
                { number: "95%", label: "Satisfaction Rate" },
              ].map((item, i) => (
                <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-gray-100 dark:bg-gray-700 p-6 rounded-2xl">
                  <h3 className="text-3xl font-bold text-indigo-600 mb-2">{item.number}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 bg-gray-100 dark:bg-gray-950">
          <div className="max-w-6xl mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              What Our Students Say
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {testimonials.map((t, i) => (
                <motion.div key={t.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <FaStar key={idx} className={`w-5 h-5 ${idx < t.rating ? "text-yellow-400" : "text-gray-300"}`} />
                    ))}
                  </div>
                  <FaQuoteLeft className="w-8 h-8 text-indigo-500 mb-4" />
                  <p className="italic text-gray-600 dark:text-gray-300 mb-6">
  &quot;{t.message}&quot;
</p>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-indigo-600">{t.role}</p>
                </motion.div>
              ))}
            </div>

            {/* Submit Form - FIXED STYLING */}
            <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-semibold text-center mb-8">Share Your Experience</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Ahmed Khan"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Course / Designation</label>
                    <input
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      required
                      placeholder="Software Engineer / Student"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Your Testimonial</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Write your honest experience with Mentors Academy..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-y"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Rate Your Experience</label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value={5}>5 - Excellent</option>
                    <option value={4}>4 - Very Good</option>
                    <option value={3}>3 - Good</option>
                    <option value={2}>2 - Average</option>
                    <option value={1}>1 - Poor</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-4 rounded-2xl transition-all text-lg"
                >
                  {isSubmitting ? "Submitting..." : "Submit Your Testimonial"}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Join Our Growing Community</h2>
            <p className="text-lg mb-8 text-indigo-100">Start your learning journey today.</p>
            <Link href="/register-now" className="bg-white text-indigo-700 font-semibold py-3.5 px-10 rounded-2xl hover:bg-gray-100 hover:scale-105 transition-all inline-block">
              Register Now
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}