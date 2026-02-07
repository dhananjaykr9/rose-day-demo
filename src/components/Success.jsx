"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from 'react-type-animation';

const images = [
  "/first-date.jpg", 
  "/traditional-look.avif",
  "/laughing-together.webp",
  "/1.jpg"
];

const FloatingHeart = ({ delay = 0, x = "50%", emoji = "❤️" }) => (
  <motion.div
    initial={{ y: "110vh", opacity: 0, scale: 0 }}
    animate={{ y: "-10vh", opacity: [0, 0.5, 0], scale: [0.5, 1, 0.8] }}
    transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, delay, ease: "linear" }}
    className="fixed text-rose-200 pointer-events-none z-0"
    style={{ left: x }}
  >
    {emoji}
  </motion.div>
);

export default function Success({ isMuted, audioRef }) {
  const [index, setIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [isExploding, setIsExploding] = useState(false);

  const acceptTime = typeof window !== "undefined" ? localStorage.getItem("acceptTime") : "";

  // MASTER AUDIO SYNC: Ensures music stops/starts with the mute button
  useEffect(() => {
    if (audioRef && audioRef.current) {
      if (isMuted) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play blocked"));
      }
    }
  }, [isMuted, audioRef]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const calculateTime = () => {
      const targetDate = new Date("2026-02-08T00:00:00+05:30").getTime();
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        setIsUnlocked(true);
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      if (d > 0) {
        setTimeLeft(`${d}d ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
      } else {
        setTimeLeft(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
      }
    };

    const timer = setInterval(calculateTime, 1000);
    calculateTime();
    return () => clearInterval(timer);
  }, [mounted]);

  const triggerHearts = () => {
    if (!isUnlocked) return;
    setIsExploding(true);
    setTimeout(() => setIsExploding(false), 1000);
  };

  const addToCalendar = () => {
    const event = {
      text: "Mahesh & Sakshi's Wedding 💍",
      details: "The beginning of our forever together. ❤️",
      location: "In our hearts (and the venue!)",
      dates: "20260208T090000Z/20260208T230000Z"
    };
    
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.text)}&details=${encodeURIComponent(event.details)}&location=${encodeURIComponent(event.location)}&dates=${event.dates}`;
    window.open(url, '_blank');
  };

  const startDate = new Date("2026-01-22");
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-gradient-to-b from-rose-50 to-rose-100 scrollbar-hide antialiased">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-start min-h-full text-center px-6 pt-10 pb-32 relative"
      >
        <FloatingHeart x="5%" delay={0} emoji="💖" />
        <FloatingHeart x="15%" delay={2} emoji="🌸" />
        <FloatingHeart x="30%" delay={4} emoji="❤️" />
        <FloatingHeart x="50%" delay={1} emoji="✨" />
        <FloatingHeart x="70%" delay={2} emoji="❤️" />
        <FloatingHeart x="85%" delay={5} emoji="🌸" />
        <FloatingHeart x="95%" delay={3} emoji="💖" />

        <motion.div 
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          whileHover={{ scale: 1.05, rotate: 0 }}
          className="relative z-10 w-72 h-72 md:w-96 md:h-96 mb-8 border-[12px] border-white shadow-[0_20px_60px_rgba(225,29,72,0.15)] rounded-sm overflow-hidden bg-white flex-shrink-0"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 1 }}
              className="w-full h-full object-cover"
              onError={(e) => { 
                e.target.src = "https://via.placeholder.com/600/ffe4e6/be123c?text=Mahesh+%26+Sakshi+❤️"; 
              }}
            />
          </AnimatePresence>
        </motion.div>

        <div className="relative z-20 flex flex-col items-center w-full max-w-md">
          <motion.div
            animate={{ scale: [1, 1.2, 1], y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="text-6xl mb-2 drop-shadow-md select-none"
          >
            🌹
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-serif font-bold text-rose-700 drop-shadow-sm leading-tight"
          >
            You're my forever Rose!
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.4 }}
            className="mt-3 text-rose-600 italic px-6 text-sm md:text-base leading-relaxed"
          >
            "I'm so lucky to have you as my bride. Can't wait for our big day!" ❤️"
          </motion.p>

          {!showLetter && (
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowLetter(true)}
              className="mt-6 text-rose-600 underline font-medium animate-bounce hover:text-rose-700 transition-colors min-h-[44px]"
            >
              Read my letter 💌
            </motion.button>
          )}

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 p-8 bg-white/70 backdrop-blur-lg border border-white/50 rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(255,182,193,0.3)] flex flex-col items-center w-full max-w-[340px] flex-shrink-0"
          >
            <span className="text-[10px] text-rose-400 uppercase tracking-[0.3em] font-black mb-3 text-center">
              {isUnlocked ? "The Wait is Over" : "Something Special Unlocks In"}
            </span>

            <div className={`font-mono text-3xl md:text-4xl font-black tabular-nums transition-colors duration-500 ${isUnlocked ? 'text-green-500' : 'text-rose-700'}`}>
              {mounted ? timeLeft : "00:00:00"}
            </div>

            <motion.button
              onClick={triggerHearts}
              whileHover={isUnlocked ? { scale: 1.05 } : {}}
              whileTap={isUnlocked ? { scale: 0.95 } : {}}
              disabled={!isUnlocked}
              className={`mt-8 px-8 py-4 w-full rounded-full font-bold flex items-center justify-center gap-2 transition-all duration-500 shadow-md relative overflow-hidden touch-action-manipulation ${
                isUnlocked 
                ? "bg-rose-600 text-white shadow-rose-300 cursor-pointer animate-pulse" 
                : "bg-rose-100 text-rose-400 cursor-not-allowed grayscale"
              }`}
            >
              {isExploding && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {"❤️❤️❤️❤️".split("").map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 1, y: 0 }}
                      animate={{ opacity: 0, y: -100, x: (i - 1.5) * 40 }}
                      className="absolute text-xl"
                    >
                      {h}
                    </motion.span>
                  ))}
                </div>
              )}
              <span className="text-base md:text-lg whitespace-nowrap select-none">
                {isUnlocked ? "Open Propose Day 💝" : "Propose Day 🔒"}
              </span>
            </motion.button>
          </motion.div>

          {/* Stats Section */}
          <div className="mt-12 w-full max-w-sm grid grid-cols-2 gap-4">
            {[
              { label: "Days Together", value: `~${diffDays}`, icon: "📆" },
              { label: "Love Level", value: "99.9%", icon: "📈" },
              { label: "Roses Given", value: "∞", icon: "💐" },
              { label: "Status", value: "Future Wife", icon: "👰" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
                whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
                className="bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-rose-100 shadow-sm flex flex-col items-center transition-colors"
              >
                <span className="text-2xl mb-1 select-none">{stat.icon}</span>
                <span className="text-xl font-bold text-rose-700 leading-tight">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-wider text-rose-400 font-bold text-center">{stat.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.02 }}
            className="mt-12 mb-12 p-6 bg-gradient-to-r from-rose-400 to-rose-500 rounded-3xl text-white shadow-xl w-full max-w-sm"
          >
            <h4 className="font-serif italic text-lg text-rose-50 text-left">Save the Date</h4>
            <p className="text-2xl font-black mt-1 text-left">Countdown to Forever 💍</p>
            <button 
                onClick={addToCalendar}
                className="text-xs mt-3 opacity-80 underline cursor-pointer text-left block hover:opacity-100 transition-opacity py-1"
            >
                Add to Calendar
            </button>
          </motion.div>

          

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-[10px] text-rose-300 uppercase tracking-widest border-t border-rose-100 pt-4 w-full max-w-sm pb-10"
          >
            Rose Day Entry: {acceptTime || "Just Now"}
            <br />
            Status: Mahesh ❤️ Sakshi
          </motion.div>

          {/* Kshanika Digital Branding Section */}
          <motion.a
            href="https://kshanikadigital.app"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="flex flex-col items-center gap-2 group cursor-pointer mb-10"
          >
            <img 
              src="/logo-k.png" 
              alt="Kshanika Digital" 
              className="w-12 h-12 rounded-full shadow-md group-hover:scale-110 transition-transform border-2 border-white"
            />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-rose-400 group-hover:text-rose-600 transition-colors">
                Crafted by Kshanika Digital
              </span>
              <span className="text-[8px] text-rose-300">kshanikadigital.app</span>
            </div>
          </motion.a>

        </div>
      </motion.div>

      <AnimatePresence>
        {showLetter && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overscroll-contain"
          >
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-[#fffdfa] p-8 rounded-xl shadow-2xl max-w-md w-full border-t-8 border-rose-400 relative overflow-hidden"
            >
              <button 
                onClick={() => setShowLetter(false)}
                className="absolute top-2 right-4 text-gray-400 hover:text-rose-600 text-3xl transition-colors p-2"
              >
                ×
              </button>
              <div className="font-serif text-rose-800 leading-relaxed text-left text-lg">
                <TypeAnimation
                  sequence={[
                    "To my beautiful future bride,\n\nFrom the moment we met, my life has been in full bloom. You are the rose that never fades in my heart. Today is just the start of our Valentine's journey together...\n\nI love you. ❤️",
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  style={{ whiteSpace: 'pre-line', display: 'inline-block' }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}