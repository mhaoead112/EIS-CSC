import React from "react";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] text-gray-300 py-12 px-8 md:px-20 border-t border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Left Section - EIS CS Club */}
        <div>
          <h2 className="text-xl font-semibold text-white">EIS CS Club</h2>
          <p className="text-sm text-gray-400 mb-6">Programming Community</p>

          {/* Contact Form */}
          <div className="bg-[#10121a] p-4 rounded-2xl border border-gray-800 w-[260px]">
            <h3 className="text-white mb-3 font-medium">Get In Touch</h3>
            <form className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-[#1a1d29] text-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="bg-[#1a1d29] text-gray-300 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <textarea
                placeholder="Your Message"
                className="bg-[#1a1d29] text-gray-300 px-3 py-2 rounded-md text-sm h-20 resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
              ></textarea>
              <button
                type="submit"
                className="mt-2 bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-md text-sm"
              >
                Send Message
              </button>
            </form>
          </div>

          <p className="text-xs mt-6 text-gray-400 leading-relaxed w-[260px]">
            Empowering students with cutting-edge programming skills and fostering
            innovation in computer science through hands-on learning and
            collaborative projects.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-blue-400 transition">
              <Github size={18} />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Linkedin size={18} />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <Instagram size={18} />
            </a>
            <a
              href="mailto:eiscs@eis.edu.eg"
              className="hover:text-blue-400 transition"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white mb-3 font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Tracks
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Workshops
              </a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white mb-3 font-semibold">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Leaderboard
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400 transition">
                Articles
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-white mb-3 font-semibold">Contact Us</h3>
          <ul className="text-sm space-y-2">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-blue-400 mt-[2px]" />
              <span>Egyptian International School in Zayed</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="text-blue-400 mt-[2px]" />
              <a
                href="mailto:eiscs@eis.edu.eg"
                className="hover:text-blue-400 transition"
              >
                eiscs@eis.edu.eg
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-10 pt-4 flex flex-col md:flex-row justify-between text-xs text-gray-500">
        <p>© 2025 EIS CS Club. All rights reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-blue-400 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            Terms of Service
          </a>
          <a href="#" className="hover:text-blue-400 transition">
            Code of Conduct
          </a>
        </div>
      </div>
    </footer>
  );
}
