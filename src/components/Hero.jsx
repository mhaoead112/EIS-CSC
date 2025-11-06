import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { loadSlim } from "tsparticles-slim";
import Particles from "react-tsparticles";
import { ReactTyped } from "react-typed";
import { Code , Globe ,Laptop , Terminal ,Users} from "lucide-react";
export default function Hero() {
  const contentRef = useRef(null);

  // Parallax mouse movement
  useEffect(() => {
    const handleMove = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 50;
      const y = (window.innerHeight / 2 - e.pageY) / 50;
      if (contentRef.current) {
        contentRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const particlesInit = useCallback(async (main) => {
    await loadSlim(main);
  }, []);

  const particlesOptions = {
    background: { color: "transparent" },
    particles: {
      number: { value: 200 },
      color: { value: "#00E8FF" },
      size: { value: 2 },
      move: { enable: true, speed: 0.7 },
      opacity: { value: 0.5 },
      links: {
        enable: true,
        distance: 130,
        color: "#00E8FF",
        opacity: 0.5,
        width: 1
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
      },
      modes: { repulse: { distance: 150 } }
    }
  };

  return (
    <section className="relative w-full h-screen pt-24 flex items-center justify-center text-white overflow-hidden">

      {/* Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="absolute inset-0"
      />

      {/* Main content */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[80%] max-w-7xl bg-white/10 border border-white/20 px-6 py-6 rounded-xl text-[17px] text-blue-300 shadow-lg shadow-blue-500/50 backdrop-blur-md z-50 flex">
    <span className="text-white font-semibold mr-2">>_ ~/eis-cs-club <span className="text-yellow-300">$</span></span>
    <ReactTyped
      strings={["echo \"Welcome to EIS Computer Science Club\""]}
      typeSpeed={45}
      showCursor={true}
      cursorChar="_"
    />
  </div>
      <motion.div
        ref={contentRef}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
        className="relative z-10 text-center max-w-4xl px-4"
      >
        <h2 className="text-8xl md:text-7xl font-black tracking-wide mb-2 text-blue-300">
          EIS
        </h2>

        <h1 className="text-8xl md:text-7xl font-black text-white drop-shadow-xl">
          Computer Science Club
        </h1>

        <div className="w-200 h-1 bg-blue-400 mx-auto mt-3 rounded-full"></div>

        <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Empowering the next generation of <span className="text-indigo-400 font-semibold">programmers</span> and <span className="text-indigo-400 font-semibold">innovators</span>.
          Join our community and unlock your potential in coding, robotics, AI, and technology.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">
        
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 rounded-lg bg-blue-600 cursor-pointer transition-all hover:scale-101 duration-300 shadow-md font-semibold text-xl hover:bg-blue-500 shadow-lg font-semibold flex items-center gap-2"
          >
            <Code size={24} /> Explore Tracks →
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 rounded-lg bg-white/10 backdrop-blur transition-all hover:scale-101 duration-300 cursor-pointer hover:bg-white/20 shadow-md font-semibold text-xl border border-white/10 hover:bg-white/20 shadow-md font-semibold"
          >
            Learn More →
          </motion.button>
        </div>

        {/* Stats */}
        <div className="flex gap-16 md:gap-20 justify-center mt-16 flex-wrap">

  {/* 1 — Years of Community Growth */}
  <div className="flex flex-col items-center">
    <div className="w-14 h-14 rounded-2xl bg-blue-600/80 flex items-center justify-center p-3">
      <Globe size={50} />
    </div>
    <div className="text-3xl font-extrabold mt-3">10+</div>
    <div className="text-gray-300 text-sm mt-1">Years of Community Growth</div>
  </div>

  {/* 2 — Technologies Mastered */}
  <div className="flex flex-col items-center">
    <div className="w-14 h-14 rounded-2xl bg-gray-700/70 flex items-center justify-center p-3">
      <Laptop  size={50}/>
    </div>
    <div className="text-3xl font-extrabold mt-3">50+</div>
    <div className="text-gray-300 text-sm mt-1">Technologies Mastered</div>
  </div>

  {/* 3 — Projects Built */}
  <div className="flex flex-col items-center">
    <div className="w-14 h-14 rounded-2xl bg-blue-600/80 flex items-center justify-center p-3">
      <Terminal  size={50}/>
    </div>
    <div className="text-3xl font-extrabold mt-3">100+</div>
    <div className="text-gray-300 text-sm mt-1">Projects Built</div>
  </div>

  {/* 4 — Mentorship Sessions */}
  <div className="flex flex-col items-center">
    <div className="w-14 h-14 rounded-2xl bg-gray-700/70 flex items-center justify-center p-3">
      <Users size={50}/>
    </div>
    <div className="text-3xl font-extrabold mt-3">500+</div>
    <div className="text-gray-300 text-sm mt-1">Mentorship Sessions Held</div>
  </div>

</div>

      </motion.div>
    </section>
    
  );
}
