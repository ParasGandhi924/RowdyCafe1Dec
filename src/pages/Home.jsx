// src/pages/Home.jsx
import Slider from "../components/Slider";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import FactoryToStoreSVG from "../components/FactoryToStoreSVG";
import fire from "../assets/fire.mp4";
import "@fontsource/cabin-sketch";

const sampleItems = [
  { id: 1, content: "1" }, 
  { id: 2, content: "2" }, 
  { id: 3, content: "3" },
];

export default function Home() {
  const h1Text = "From Factory To Stores";
  const h2Text = "Serving 100+ trendy products";

  const [displayH1, setDisplayH1] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showH2, setShowH2] = useState(false);

  const headingRef = useRef(null);

  // Typewriter for H1
  useEffect(() => {
    if (!isTyping) return;

    if (charIndex >= h1Text.length) {
      setDisplayH1(h1Text);
      setIsTyping(false);
      return;
    }

    const t = setTimeout(() => setCharIndex((i) => i + 1), 90);
    return () => clearTimeout(t);
  }, [charIndex, isTyping, h1Text]);

  useEffect(() => {
    setDisplayH1(h1Text.substring(0, charIndex));
  }, [charIndex, h1Text]);

  // Show H2 after H1 finishes
  useEffect(() => {
    if (charIndex >= h1Text.length) {
      const id = setTimeout(() => setShowH2(true), 120);
      return () => clearTimeout(id);
    }
    setShowH2(false);
  }, [charIndex, h1Text.length]);

  // Restart animation on scroll
  useEffect(() => {
    const node = headingRef.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCharIndex(0);
            setDisplayH1("");
            setIsTyping(true);
            setShowH2(false);
          } else {
            setIsTyping(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col md:flex-row items-center justify-center
        text-white overflow-hidden h-[70vh] md:h-screen w-full"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-10 opacity-60"
        >
          <source src={fire} type="video/mp4" />
        </video>

        <div className="w-[90%] mx-auto flex flex-col md:flex-row items-center justify-center h-full gap-0 sm:gap-8">
          {/* LEFT Animation */}
          <div
            className="relative flex items-center justify-center
            w-full md:w-1/2 mb-2 md:mb-0 sm:mt-10
            h-[140px] sm:h-[220px] md:h-[480px]"
          >
            <motion.div
              initial={{ scale: 3, opacity: 0, rotate: 15, y: -300 }}
              animate={{
                scale: [3, 1, 1.05, 1],
                opacity: [0, 1, 1, 1],
                rotate: [15, 0, -3, 0],
                y: [-300, 0, -10, 0],
              }}
              transition={{ duration: 1.2, ease: [0.3, 1.1, 0.3, 1] }}
              className="relative w-[75%] sm:w-[70%] md:w-[80%] rounded-full flex items-center justify-center"
            >
              <FactoryToStoreSVG />
            </motion.div>
          </div>

          {/* RIGHT TEXT */}
          <motion.div
            className="flex flex-col items-center text-center md:items-start md:text-left
            z-10 w-full md:w-[65%] md:pl-10"
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.h1
              ref={headingRef}
              className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl
                leading-tight max-w-[95%] md:max-w-[85%] lg:max-w-[80%] mt-0"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              style={{ fontWeight: 700 }}
            >
              {displayH1}
              <span className="border-r-4 border-white ml-1 animate-pulse" />
            </motion.h1>

            <motion.h2
              className="text-white/90 mt-0 text-lg sm:text-2xl md:text-3xl font-semibold"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={showH2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 600, damping: 20 }}
            >
              {h2Text}
            </motion.h2>

            <motion.div
              className="flex flex-row justify-center md:justify-start items-center
                gap-4 sm:gap-6 mt-6 sm:mt-8 w-full flex-wrap"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <button className="px-5 sm:px-7 py-2 sm:py-3 border border-yellow-400 text-yellow-400
                font-['Cabin_Sketch'] text-base sm:text-lg md:text-xl rounded-full">
                <i className="fas fa-envelope" /> Contact
              </button>

              <button className="px-5 sm:px-7 py-2 sm:py-3 border border-yellow-400 text-yellow-400
                font-['Cabin_Sketch'] text-base sm:text-lg md:text-xl rounded-full">
                <i className="fas fa-utensils" /> Menu
              </button>
            </motion.div>
          </motion.div>
        </div>


      </section>



      {/* MOBILE + DESKTOP RESPONSIVE SLIDER */}


    </>
  );
}
