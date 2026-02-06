"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import RoseRequest from "./components/RoseRequest";
import Success from "./components/Success";
import CursorTrail from "./components/CursorTrail";
import ValentineRoadmap from "./components/ValentineRoadmap";
import confetti from "canvas-confetti";

const images = [
  "/engagement-rings.jpg", 
  "/first-date.jpg",       
  "/laughing-together.jpg",
  "/traditional-look.jpg"  
];

export default function App() {
  const [accepted, setAccepted] = useState(null); 
  const [petals, setPetals] = useState([]);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const audioInitialized = useRef(false);

  // 1. Persistence & Styles
  useEffect(() => {
    const hasAccepted = localStorage.getItem("roseDayAccepted");
    setAccepted(hasAccepted === "true");

    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes petal-fall {
        0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
      }
      .petal-anim {
        position: fixed;
        top: -10%;
        user-select: none;
        pointer-events: none;
        z-index: 5;
        animation: petal-fall linear infinite;
      }
    `;
    document.head.appendChild(style);

    const newPetals = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      duration: Math.random() * 5 + 7 + "s",
      delay: Math.random() * 5 + "s",
      size: Math.random() * 20 + 10 + "px",
    }));
    setPetals(newPetals);

    return () => {
      if (document.head.contains(style)) document.head.removeChild(style);
    };
  }, []);

  // 2. Audio Logic - Fixed Mute Interaction
  useEffect(() => {
    if (!audioRef.current || accepted === null) return;

    const newSrc = accepted ? "/victory.mp3" : "/romantic.mp3";
    
    if (audioRef.current.getAttribute('src') !== newSrc) {
      audioRef.current.src = newSrc;
      audioRef.current.load();
      
      // Auto-play Victory music ONLY if source changes AND NOT muted
      if (accepted && !isMuted) {
        audioRef.current.play().catch(() => {});
        audioInitialized.current = true;
      }
    }

    // Interaction listener ONLY for romantic music
    const startRomanticAudio = () => {
      // If user muted before touching, or already accepted, don't start
      if (audioInitialized.current || isMuted || accepted) return;
      audioRef.current.play()
        .then(() => {
          audioInitialized.current = true;
          window.removeEventListener("click", startRomanticAudio);
          window.removeEventListener("touchstart", startRomanticAudio);
        })
        .catch(() => {});
    };

    if (!accepted) {
      window.addEventListener("click", startRomanticAudio);
      window.addEventListener("touchstart", startRomanticAudio);
    }

    return () => {
      window.removeEventListener("click", startRomanticAudio);
      window.removeEventListener("touchstart", startRomanticAudio);
    };
    // REMOVED isMuted from dependencies: Toggling mute will no longer re-trigger this effect
  }, [accepted]); 

  const handleAccept = () => {
    localStorage.setItem("roseDayAccepted", "true");
    localStorage.setItem("acceptTime", new Date().toLocaleString());

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#e11d48", "#fb7185", "#fff1f2"],
    });

    setAccepted(true);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    
    if (nextMute) {
      audioRef.current.pause();
    } else {
      audioInitialized.current = true; 
      audioRef.current.play().catch(() => {});
    }
  };

  if (accepted === null) return <div className="min-h-screen bg-rose-50" />;

  return (
    <div className="min-h-screen w-full bg-rose-50 relative overflow-y-auto overflow-x-hidden flex flex-col scroll-smooth">
      <ValentineRoadmap />
      <CursorTrail />

      {petals.map((p, i) => (
        <React.Fragment key={p.id}>
          {accepted && i % 5 === 0 ? (
            <motion.div
              initial={{ y: "110vh", x: p.left, opacity: 0 }}
              animate={{ y: "-15vh", opacity: [0, 1, 1, 0], rotate: [0, 15, -15] }}
              transition={{ duration: 15, repeat: Infinity, delay: i * 1.5 }}
              className="fixed z-0 pointer-events-none"
            >
              <div className="w-16 h-20 bg-white p-1 shadow-xl border border-rose-100 -rotate-6">
                <img 
                  src={images[i % images.length]} 
                  className="w-full h-14 object-cover" 
                  alt="memory" 
                  onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/150/e11d48/ffffff?text=❤️"; }}
                />
                <div className="text-[6px] text-center mt-1 text-rose-400 font-serif font-bold">Us ❤️</div>
              </div>
            </motion.div>
          ) : (
            <div 
              className="petal-anim text-rose-200" 
              style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay, fontSize: p.size }}
            >
              🌸
            </div>
          )}
        </React.Fragment>
      ))}

      {!isMuted && audioInitialized.current && (
        <div className="fixed top-24 right-8 flex items-end gap-1 h-6 z-[160] pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
              transition={{ repeat: Infinity, duration: 0.6 + i * 0.1, ease: "easeInOut" }}
              className="w-1 bg-rose-400 rounded-full"
            />
          ))}
        </div>
      )}

      {/* Singleton Audio Element */}
      <audio 
        ref={audioRef} 
        loop 
        playsInline 
        muted={isMuted}
        style={{ display: 'none' }} 
      />

      <button 
        onClick={(e) => {
          e.stopPropagation();
          localStorage.removeItem("roseDayAccepted");
          window.location.reload();
        }}
        className="fixed top-4 left-4 z-[200] bg-black/50 text-white text-[8px] p-1 rounded opacity-30 hover:opacity-100 transition-opacity"
      >
        RESET DATA
      </button>

      <button
        onClick={toggleMute}
        className="fixed top-6 right-6 lg:top-auto lg:bottom-10 lg:right-10 z-[160] p-3 md:p-4 bg-white/90 backdrop-blur-sm rounded-full shadow-2xl border border-rose-100 text-xl active:scale-90 transition-transform"
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      <main className="flex-grow flex items-center justify-center relative z-50 w-full">
        {accepted ? (
          <Success />
        ) : (
          <div className="pb-32 lg:pb-0">
            <RoseRequest onAccept={handleAccept} />
          </div>
        )}
      </main>
    </div>
  );
}