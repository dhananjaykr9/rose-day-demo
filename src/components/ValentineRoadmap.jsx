"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const days = [
  { date: 6, emoji: "✨", name: "Intro", hint: "Welcome to our special week! ❤️" },
  { date: 7, emoji: "🌹", name: "Rose Day", hint: "A flower for the rose of my life. 🌹" },
  { date: 8, emoji: "💍", name: "Propose Day", hint: "I have a very important question to ask... 💍" },
  { date: 9, emoji: "🍫", name: "Chocolate Day", hint: "Something sweet for someone sweeter. 🍫" },
  { date: 10, emoji: "🧸", name: "Teddy Day", hint: "A big warm hug is coming your way! 🧸" },
  { date: 11, emoji: "🤝", name: "Promise Day", hint: "Commitments that will last forever. 🤝" },
  { date: 12, emoji: "🤗", name: "Hug Day", hint: "Finding home in your arms. 🤗" },
  { date: 13, emoji: "💋", name: "Kiss Day", hint: "A moment sealed with love. 💋" },
  { date: 14, emoji: "❤️", name: "Valentine's Day", hint: "The grand finale of our love story! ❤️" },
];

export default function ValentineRoadmap() {
  const currentDay = new Date().getDate();
  const [selectedDay, setSelectedDay] = useState(null);

  return (
    <>
      <div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 lg:left-6 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 z-[150] 
                   w-[92vw] max-w-md lg:w-auto
                   flex flex-row lg:flex-col gap-3 bg-white/90 backdrop-blur-md p-3 rounded-3xl lg:rounded-full 
                   shadow-2xl border border-rose-100 items-center justify-start lg:justify-center overflow-x-auto lg:overflow-visible scrollbar-hide"
      >
        {days.map((day, index) => {
          const isToday = currentDay === day.date;
          const isFuture = currentDay < day.date;

          return (
            <div 
              key={index} 
              className="relative flex-shrink-0 w-12 h-12 flex items-center justify-center cursor-pointer"
              onClick={() => setSelectedDay(day)}
            >
              {/* Circle Content */}
              <motion.div
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                className={`w-11 h-11 flex flex-col items-center justify-center rounded-full border-2 transition-all flex-shrink-0 relative
                  ${isToday ? "bg-rose-500 border-rose-300 shadow-lg text-white" : "bg-white border-rose-100 text-rose-400"}
                  ${isFuture ? "opacity-60 grayscale-[0.5]" : "opacity-100"}
                `}
              >
                {/* Day Number */}
                <span className="text-[9px] font-black leading-none mb-0.5">
                  {index}
                </span>
                
                {/* Emoji Display */}
                <span className="text-sm leading-none relative">
                  {day.emoji}
                  {/* Lock Overlay for Future Days */}
                  {isFuture && (
                    <span className="absolute -top-1 -right-1 text-[10px] bg-white rounded-full shadow-sm">
                      🔒
                    </span>
                  )}
                </span>
              </motion.div>

              {/* Today Glow */}
              {isToday && (
                <motion.div 
                  layoutId="activeGlow"
                  className="absolute inset-0 rounded-full bg-rose-400 blur-md -z-10 pointer-events-none"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* --- PREVIEW MODAL --- */}
      <AnimatePresence>
        {selectedDay && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
            onClick={() => setSelectedDay(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-2xl max-w-xs w-full text-center border-b-[10px] border-rose-500 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Day Badge */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                Day {days.findIndex(d => d.date === selectedDay.date)}
              </div>

              {/* Modal Emoji with Lock Status */}
              <div className="text-5xl mb-4 bg-rose-50 w-24 h-24 flex items-center justify-center rounded-full mx-auto shadow-inner mt-2 relative">
                {selectedDay.emoji}
                {currentDay < selectedDay.date && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/40 rounded-full backdrop-blur-[1px]">
                    <span className="text-3xl drop-shadow-md">🔒</span>
                  </div>
                )}
              </div>
              
              <h3 className="text-2xl font-serif font-bold text-gray-800">{selectedDay.name}</h3>
              
              <p className="text-rose-500 text-sm font-semibold mt-1 mb-5">
                {currentDay < selectedDay.date 
                  ? `Unlocks February ${selectedDay.date}` 
                  : "Story Unlocked! ✨"}
              </p>

              <div className="p-5 bg-rose-50/50 rounded-2xl border-2 border-dashed border-rose-200 text-rose-800 italic text-sm leading-relaxed">
                {currentDay < selectedDay.date 
                  ? "Patience is a virtue... something beautiful is coming."
                  : `"${selectedDay.hint}"`}
              </div>

              <button 
                onClick={() => setSelectedDay(null)}
                className="mt-8 w-full py-4 bg-rose-500 text-white rounded-2xl font-bold shadow-[0_10px_20px_rgba(244,63,94,0.3)] active:scale-95 transition-transform"
              >
                {currentDay < selectedDay.date ? "Wait for it... 💖" : "Sweet! ❤️"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}