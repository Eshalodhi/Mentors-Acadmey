"use client";
import Navbar from "@/components/nav";
import Footer from "@/components/footer";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Add your form submission logic here (e.g., emailjs, API route, etc.)
    console.log("Form submitted:", formData);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div>
      <Navbar />
      <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
        {/* Hero Section */}
        <section className="bg-white dark:bg-gray-950 py-20 px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Reach out to us with any questions or inquiries. We&apos;re here to help!
          </p>
        </section>

        {/* Contact Info & Form */}
        <section className="px-4 lg:px-24 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 bg-gray-50 dark:bg-gray-800">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold mb-3">Get In Touch</h2>
              <p className="text-gray-600 dark:text-gray-400">
                We’d love to hear from you. Here&apos;s how you can reach us.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-indigo-500 text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Phone</h3>
                  <a href="tel:+923302445990" className="hover:text-indigo-500 transition-colors">
                    +92 330 2445990
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaEnvelope className="text-indigo-500 text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <a
                    href="mailto:mentorsacademy.regd@gmail.com"
                    className="hover:text-indigo-500 transition-colors"
                  >
                    mentorsacademy.regd@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-indigo-500 text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Address</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Bungalow No. A-91, Block-E<br />
                    Opposite Board Stadium, Unit No. 06<br />
                    Latifabad, Hyderabad, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaInstagram className="text-indigo-500 text-2xl mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Instagram</h3>
                  <a
                    href="https://www.instagram.com/mentorslatifabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-500 transition-colors"
                  >
                    @mentorslatifabad
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-5 text-3xl pt-4">
              {[
                { icon: <FaFacebookF />, href: "https://www.facebook.com/share/1BHJ5tXDG4/", color: "hover:text-blue-600" },
                { icon: <FaInstagram />, href: "https://www.instagram.com/mentorslatifabad", color: "hover:text-pink-500" },
                { icon: <FaYoutube />, href: "https://youtube.com/@mentorsacademyhyderabadpak4285", color: "hover:text-red-600" },
                { icon: <FaTwitter />, href: "#", color: "hover:text-blue-400" },
                { icon: <FaLinkedinIn />, href: "#", color: "hover:text-blue-700" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-all ${social.color}`}
                  aria-label={social.href}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-950 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 text-sm font-medium">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium py-3.5 px-6 rounded-lg transition-all duration-300 text-lg"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </section>

        {/* Google Map */}
        <section className="px-4 lg:px-24 pb-16">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.9999999999995!2d68.366!3d25.388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDIzJzE2LjgiTiA2OMKwMjInMDcuMiJF!5e0!3m2!1sen!2spk!4v1744800000000"
              className="w-full h-[380px] md:h-[450px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}