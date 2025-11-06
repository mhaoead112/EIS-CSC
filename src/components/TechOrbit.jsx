import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
/*
  TechSubwayMap.jsx
  - Single-file, self-contained React component (JSX) using Framer Motion + Tailwind CSS
  - Modular components: TechSubwayMap -> MetroLine -> Station
  - Tailwind handles layout + base styling; Framer Motion handles animation & hover interactions
  - Designed for a dark, neon / secret-lab look. Replace icons with <img> or inline SVGs as desired.
*/

// --- Station component ---
const Station = ({ id, label, color, icon: Icon, isRevealed }) => {
  /*
    Station responsibilities:
    - Render a circular glowing icon
    - Pulse on hover and when parent line is hovered
    - Respect `isRevealed` to allow staggered reveal animation
  */
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.6, x: -8 }}
      animate={isRevealed ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="flex items-center space-x-3"
    >
      <motion.div
        // Pulsing + hover using Framer Motion while most glow is CSS-driven
        whileHover={{ scale: 1.08 }}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-xl`}
        style={{
          boxShadow: `0 0 20px ${color}, 0 0 40px ${color}55`,
          WebkitBackdropFilter: 'blur(6px)',
          backdropFilter: 'blur(6px)'
        }}
      >
        {/* soft inner circle glow */}
        <div
          className="absolute inset-0 rounded-full opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 20%, #fff6, ${color}), transparent 60%`,
            filter: 'blur(6px)'
          }}
        />

        {/* icon placeholder - swap for SVG or img */}
        <div className="relative z-10 w-8 h-8 flex items-center justify-center text-xs font-semibold text-black select-none">
          {Icon ? <Icon /> : <span className="text-[10px]">{label}</span>}
        </div>

        {/* outer hairline stroke to mimic a neon tube */}
        <div
          className="pointer-events-none absolute -inset-0.5 rounded-full"
          style={{
            border: `1px solid ${color}66`
          }}
        />
      </motion.div>

      {/* station label - subtle */}
      <div className="hidden md:block text-sm text-slate-300/60">{label}</div>
    </motion.div>
  );
};

// --- MetroLine component ---
const MetroLine = ({ id, name, color, stations, activeLine, setActiveLine }) => {
  /*
    MetroLine responsibilities:
    - Render a curved tube (simple horizontal line with rounded ends) using CSS + gradient
    - When hovered, the whole line glows and stations get stronger pulse
    - Manages reveal state to show stations one-by-one using staggered AnimatePresence
    - Accepts `stations` array: { id, label, icon }
  */
  const isActive = activeLine === id;
  const [revealedCount, setRevealedCount] = useState(0);

  // When a line becomes active, step through reveals (simple timed reveal)
  const handleMouseEnter = () => {
    setActiveLine(id);
    // reveal sequentially
    stations.forEach((_, i) => {
      setTimeout(() => setRevealedCount(i + 1), i * 180);
    });
  };

  const handleMouseLeave = () => {
    setActiveLine(null);
    // collapse reveals gracefully
    setRevealedCount(0);
  };

  return (
    <motion.div
      layout
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 w-full"
    >
      {/* Line descriptor (name + color) */}
      <div className="flex items-center gap-3 md:w-40">
        <div
          className="w-3 h-3 rounded-full"
          style={{ background: color, boxShadow: `0 0 12px ${color}` }}
        />
        <div className="text-sm text-slate-300 font-medium">{name}</div>
      </div>

      {/* The glowing tube + stations */}
      <div className="flex-1 relative">
        {/* glowing tube */}
        <motion.div
          animate={isActive ? { boxShadow: `0 0 40px ${color}77` } : { boxShadow: `0 0 14px ${color}33` }}
          transition={{ duration: 0.35 }}
          className="h-4 rounded-full w-full flex items-center px-4"
          style={{
            background: `linear-gradient(90deg, rgba(0,0,0,0.1) 6%, ${color}22 30%, ${color}11 70%, rgba(255,255,255,0.03))`,
            border: `1px solid ${color}22`
          }}
        >
          <div className="flex gap-6 items-center w-full overflow-hidden">
            {/* Stations are rendered horizontally */}
            {stations.map((s, idx) => (
              <div key={s.id} className="flex items-center justify-start">
                <Station
                  id={s.id}
                  label={s.label}
                  icon={s.icon}
                  color={color}
                  isRevealed={idx < revealedCount}
                />

                {/* small connector between stations (thin neon rail) */}
                {idx < stations.length - 1 && (
                  <div
                    className="w-8 h-0.5 rounded-full mx-2"
                    style={{
                      background: `linear-gradient(90deg, ${color}, transparent)`,
                      filter: isActive ? 'blur(0.8px)' : 'blur(0.4px)'
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Sliding door reveal element (▌▐) - cinematic entrance */}
          <AnimatePresence>
            {/* only show door when not fully revealed */}
            {revealedCount < stations.length && (
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {/* left door */}
                <motion.div
                  initial={{ x: '-0%' }}
                  animate={{ x: revealedCount > 0 ? '-100%' : '0%' }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="absolute left-0 top-0 bottom-0 w-1/2 bg-black/70"
                  style={{ borderRight: `1px solid ${color}44` }}
                />

                {/* right door */}
                <motion.div
                  initial={{ x: '0%' }}
                  animate={{ x: revealedCount > 0 ? '100%' : '0%' }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className="absolute right-0 top-0 bottom-0 w-1/2 bg-black/70"
                  style={{ borderLeft: `1px solid ${color}44` }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

// --- Main TechSubwayMap ---
export default function TechOrbit() {
  /*
    Main container sets the dark lab aesthetic and arranges multiple MetroLine components.
    - `activeLine` state allows only one line to be highlighted at a time
    - Lines defined with color tokens that map to neon palette
  */
  const [activeLine, setActiveLine] = useState(null);

  const LINES = [
    {
      id: 'frontend',
      name: 'Frontend Line',
      color: '#08f0f4', // cyan
      stations: [
        { id: 'html', label: 'HTML' },
        { id: 'css', label: 'CSS' },
        { id: 'js', label: 'JavaScript' },
        { id: 'react', label: 'React' }
      ]
    },
    {
      id: 'backend',
      name: 'Backend Line',
      color: '#ff3ecb', // magenta
      stations: [
        { id: 'node', label: 'Node.js' },
        { id: 'mongo', label: 'MongoDB' },
        { id: 'express', label: 'Express' }
      ]
    },
    {
      id: 'ai',
      name: 'AI Line',
      color: '#ffd84d', // yellow
      stations: [
        { id: 'python', label: 'Python' },
        { id: 'ml', label: 'Machine Learning' },
        { id: 'tf', label: 'TensorFlow' }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#05060a] p-8">
      <div className="w-full max-w-6xl bg-gradient-to-b from-black/40 to-transparent rounded-2xl p-6 border border-slate-800/40 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Tech Subway Map</h2>
            <p className="text-sm text-slate-400">Futuristic learning paths — navigate your mastery like a metro map.</p>
          </div>
          <div className="text-xs text-slate-500">Secret Lab • Neon Lines</div>
        </div>

        {/* Map area */}
        <div className="flex flex-col gap-6">
          {LINES.map(line => (
            <MetroLine
              key={line.id}
              id={line.id}
              name={line.name}
              color={line.color}
              stations={line.stations}
              activeLine={activeLine}
              setActiveLine={setActiveLine}
            />
          ))}
        </div>

        {/* Footer hint */}
        <div className="mt-6 text-xs text-slate-500">Hover a station / line to reveal. Doors animate to reveal mastery zones.</div>
      </div>
    </div>
  );
}
