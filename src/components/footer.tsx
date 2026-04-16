"use client";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn
} from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed!");
    // TODO: Add newsletter logic later
  };

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand + Social */}
        <div className="space-y-4">
          <Link href="/" className="text-xl font-bold hover:text-blue-900">
            <span className="text-blue-900">MENTORS</span><span className="text-black"> ACADEMY</span>
          </Link>
          <p className="text-sm">
            Empowering learners with high-quality courses and career-building tools.
          </p>
          <div className="flex space-x-4 text-xl">
            {[
              { icon: <FaFacebookF />, label: "Facebook", color: "hover:text-blue-600", href: "https://www.facebook.com/share/1BHJ5tXDG4/" },
              { icon: <FaInstagram />, label: "Instagram", color: "hover:text-pink-500", href: "https://www.instagram.com/mentorslatifabad" },
              { icon: <FaTwitter />, label: "Twitter", color: "hover:text-blue-400", href: "#" },
              { icon: <FaYoutube />, label: "YouTube", color: "hover:text-red-600", href: "https://youtube.com/@mentorsacademyhyderabadpak4285" },
              { icon: <FaLinkedinIn />, label: "LinkedIn", color: "hover:text-blue-700", href: "#" }
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className={`transition-colors ${social.color}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/", text: "Home" },
              { href: "/courses", text: "Courses" },
              { href: "/about", text: "About" },
              { href: "/contact", text: "Contact Us" }
            ].map((link) => (
              <li key={link.text}>
                <Link href={link.href} className="hover:text-blue-600 transition-colors">
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Courses - Now with proper links */}
        <div>
          <h3 className="font-semibold mb-3">Popular Courses</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link 
                href="/courses?course=Diploma in Computer Business Management"
                className="hover:text-blue-600 transition-colors"
              >
                Diploma in Computer Business Management
              </Link>
            </li>
            <li>
              <Link 
                href="/courses?course=Graphics Designing"
                className="hover:text-blue-600 transition-colors"
              >
                Graphics Designing
              </Link>
            </li>
            <li>
              <Link 
                href="/courses?course=English Language"
                className="hover:text-blue-600 transition-colors"
              >
                English Language
              </Link>
            </li>
            <li>
              <Link 
                href="/courses?course=Martial Arts"
                className="hover:text-blue-600 transition-colors"
              >
                Martial Arts (Karate)
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h3 className="font-semibold mb-3">Subscribe to our Newsletter</h3>
          <p className="text-sm mb-3">
            Stay updated with new courses and events.
          </p>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white dark:bg-gray-800"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-10 text-center text-sm text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-4">
        © {new Date().getFullYear()} MENTORS ACADEMY. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;