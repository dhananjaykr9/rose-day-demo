"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useSound from "use-sound";

const RoseRequest = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [showHearts, setShowHearts] = useState(false);
  const resetTimer = useRef(null);

  const messages = [
    "Are you sure?",
    "Think again!",
    "Wait, really?",
    "You're chasing the wrong button!",
    "Give it a chance!",
    "Just click Yes already!",
    "You are already in my love!"
  ];

  const moveButton = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(50);
    }

    try {
      playWhoosh();
    } catch (e) {
      console.log("Audio not loaded yet");
    }

    if (resetTimer.current) clearTimeout(resetTimer.current);

    // Calculate random position within bounds
    const x = (Math.random() - 0.5) * (window.innerWidth * 0.6);
    const y = (Math.random() - 0.5) * (window.innerHeight * 0.4);

    setHasMoved(true);
    setNoButtonPos({ x, y });
    setMessageIndex((prev) => (prev + 1) % messages.length);

    resetTimer.current = setTimeout(() => {
      setNoButtonPos({ x: 0, y: 0 });
      setHasMoved(false);
    }, 2500);
  };

  const handleAccept = () => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    try {
      playSuccess();
    } catch (e) {
      console.log("Audio not loaded yet");
    }
    onAccept();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 overflow-y-auto bg-transparent">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/40 backdrop-blur-lg p-6 sm:p-8 rounded-[2rem] shadow-2xl border border-white/60 max-w-sm w-full text-center relative z-10 my-auto"
      >
        {/* GIF RENDER WITH FALLBACK */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 sm:mb-6 flex items-center justify-center"
        >
          <img
            src="/200w.gif"
            className="w-full h-full pointer-events-none object-contain"
            alt="Mascot"
            onError={(e) => {
              // Fallback to Giphy if local file fails
              e.target.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpndW16NjBqZnpndXJ0bmR6bmZ6bmZ6bmZ6bmZ6bmZ6bmZ6bmZ6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/v4Am3A66B1KzC/giphy.gif";
            }}
          />
        </motion.div>

        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-rose-600 mb-2 leading-tight">
          Will you be my Rose?
        </h1>

        <p className="text-rose-400 h-6 mb-6 sm:mb-10 font-medium italic text-sm sm:text-base">
          {messages[messageIndex]}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 min-h-[120px] sm:h-32 relative">
          <div className="relative">
            <motion.button
              onMouseEnter={() => {
                setShowHearts(true);
                setTimeout(() => setShowHearts(false), 800);
              }}
              onClick={handleAccept}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="z-50 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 sm:py-4 px-10 sm:px-12 rounded-full shadow-lg transition-all w-32 sm:w-36 relative active:scale-95"
            >
              Yes!
            </motion.button>

            {/* Heart Pop Animation */}
            <AnimatePresence>
              {showHearts &&
                Array.from({ length: 10 }).map((_, i) => {
                  const angle = (i / 10) * 2 * Math.PI;
                  const x = Math.cos(angle) * 80;
                  const y = Math.sin(angle) * 80;

                  return (
                    <motion.span
                      key={i}
                      initial={{ opacity: 1, scale: 0 }}
                      animate={{ opacity: 0, scale: 2, x, y }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8 }}
                      className="absolute left-1/2 top-1/2 text-rose-500 pointer-events-none text-xl"
                      style={{ x: "-50%", y: "-50%" }}
                    >
                      ❤️
                    </motion.span>
                  );
                })}
            </AnimatePresence>
          </div>

          <motion.button
            onMouseEnter={moveButton}
            onClick={moveButton}
            animate={hasMoved ? noButtonPos : { x: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="bg-white/80 text-gray-400 font-semibold py-2 px-8 rounded-full shadow-md border border-gray-100 w-28 hover:bg-gray-50 active:scale-90"
          >
            No
          </motion.button>
        </div>

        {/* LOGO ADDED HERE AT THE END */}
        <div className="mt-6 sm:mt-8 flex justify-center opacity-50">
          <img 
            src="/logo-k.png" 
            alt="Logo" 
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain grayscale hover:grayscale-0 transition-all"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default RoseRequest;
