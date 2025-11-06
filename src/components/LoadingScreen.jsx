import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 2200); // scan duration
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed inset-0 bg-black flex items-center justify-center z-[9999] pointer-events-none ${done ? "hidden" : ""}`}
    >
      <div className="relative flex flex-col items-center select-none">
        {/* Logo */}
        <img
          src="/logo.png" // your logo
          alt="logo"
          className="w-44 opacity-80 mb-6"
        />

        {/* Scanning beam */}
        <motion.div
          initial={{ y: -80 }}
          animate={{ y: 80 }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          className="w-40 h-[6px] bg-cyan-400 rounded-md shadow-[0_0_20px_#00eaff]"
        />

        {/* Scan text */}
        <p className="text-gray-300 text-sm mt-4 tracking-widest">
          SCANNING SYSTEM...
        </p>
      </div>
    </motion.div>
  );
}
