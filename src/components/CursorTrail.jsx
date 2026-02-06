"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CursorTrail() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const id = Date.now();
      const newParticle = {
        id,
        x: e.clientX,
        y: e.clientY,
        emoji: Math.random() > 0.5 ? "🌹" : "❤️",
        rotation: Math.random() * 360,
      };

      setParticles((prev) => [...prev, newParticle].slice(-15)); // Keep last 15 particles

      // Clean up particle after animation
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchstart", (e) => handleMouseMove(e.touches[0]));

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: 50, rotate: p.rotation + 45 }}
            exit={{ opacity: 0 }}
            className="absolute text-xl"
            style={{ left: p.x, top: p.y }}
          >
            {p.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}