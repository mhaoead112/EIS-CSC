import React from "react";
import { ArrowRight, Award, Rocket, Users, Star, TrendingUp } from "lucide-react";

const Foundation = () => {
  return (
    
    <section className="relative bg-gradient-to-br from-[#0b1020] to-[#0e1330] text-white py-20 px-6 md:px-16 lg:px-28" style={{ backgroundAttachment: "fixed" }}>
      
      <div className="max-w-7xl mx-auto">
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full -z-10"></div>
<div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-700/20 blur-[100px] rounded-full -z-10"></div>
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-300 mb-2">
            Our Foundation
          </h2>
          <p className="text-gray-300 text-lg">
            Where Excellence Meets Innovation in Computer Science Education
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Image Section */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            
            <img
              src="https://resources.finalsite.net/images/f_auto,q_auto,t_image_size_2/v1666090704/gpisegyptorg/nfkgv7s3qvasbno8mrlj/NOR_0056.jpg" // replace with your actual image URL
              alt="EIS Campus"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-slate-900/80 text-sm px-4 py-2 rounded-full flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full" />
              Excellence in Education
            </div>
          </div>

          {/* Text Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold mb-1">
              EIS Computer Science Club
            </h3>
            <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full text-sm mb-5">
              <Award size={16} /> Established Excellence
            </div>

            <p className="text-gray-300 mb-5 leading-relaxed">
              Our <strong>EIS Computer Science Club</strong> stands as a
              cornerstone of digital innovation and academic excellence at EIS.
              We are a vibrant community of curious minds driven by a shared
              passion for technology, problem-solving, and creative discovery.
              United by our mission to explore the evolving world of computing,
              we strive to expand our knowledge in programming, software
              engineering, and emerging technologies.
            </p>

            <p className="text-gray-400 mb-8 leading-relaxed">
              Through collaborative projects, coding challenges, and interactive
              workshops, our club empowers students to turn ideas into impactful
              solutions. We foster an environment where innovation meets
              technical mastery, inspiring the next generation of digital
              pioneers and future technology leaders.
            </p>

            {/* Feature Badges */}
            <div className="grid grid-cols-2 gap-4 mb-8">
<div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                <Rocket size={18} /> Innovation Hub
              </div>
<div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                <Users size={18} /> Collaboration
              </div>
<div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                <Star size={18} /> Excellence
              </div>
<div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                <TrendingUp size={18} /> Growth
              </div>
            </div>

            {/* Button */}
            <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition-all px-6 py-3 rounded-xl font-semibold inline-flex items-center gap-2 shadow-lg">
              Discover Our Journey <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-500 text-sm mt-12">
          Learn more about our club's mission, activities, and impact
        </p>
      </div>
    </section>
  );
};

export default Foundation;
