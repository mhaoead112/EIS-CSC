import React from 'react';
import { Code , Users, Calendar, Trophy } from 'lucide-react';

export default function Navbar() {
    return(
        
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-transparent ">
  <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

    {/* Logo / Name */}
    <div className="flex items-center gap-2">
      <span className="text-blue-400 text-2xl font-bold">EIS CSC</span>
    </div>

    {/* Links */}
    <ul className="hidden md:flex items-center gap-8 text-gray-200 font-medium">
      <li className=" p-2 hover:bg-[#334155] hover:text-blue-400 rounded-md transition-all hover:scale-110 duration-300 cursor-pointer flex items-center gap-2"> <Code size={20} /> Home</li>
      <li className=" p-2 hover:bg-[#334155] hover:text-blue-400 rounded-md transition-all hover:scale-110 duration-300 cursor-pointer flex items-center gap-2"> <Users size={20} />About</li>
      <li className=" p-2 hover:bg-[#334155] hover:text-blue-400 rounded-md transition-all hover:scale-110 duration-300 cursor-pointer flex items-center gap-2"> <Code />Projects</li>
      <li className=" p-2 hover:bg-[#334155] hover:text-blue-400 rounded-md transition-all hover:scale-110 duration-300 cursor-pointer flex items-center gap-2"><Calendar size={20} />Events</li>
      <li className=" p-2 hover:bg-[#334155] hover:text-blue-400 rounded-md transition-all hover:scale-110 duration-300 cursor-pointer flex items-center gap-2"> <Trophy size={20} />Leaderboard</li>
    </ul>

    {/* CTA Button */}
    <button className="hidden md:block px-5 py-2 bg-blue-500 hover:bg-blue-400 rounded-md text-black font-semibold shadow-[0_0_12px_#00eaff] cursor-pointer transition-all hover:scale-110 duration-300">
      Donate
    </button>

    {/* Mobile menu icon */}
    <div className="md:hidden cursor-pointer">
      <svg width="26" height="26" fill="white" viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h16M4 18h16"/>
      </svg>
    </div>
  </div>
</nav>
);
};