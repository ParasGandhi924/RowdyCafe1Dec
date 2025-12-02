// Slider.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Slider() {
  const [positionIndexes, setPositionIndexes] = useState([0, 1, 2, 3, 4]);

  // Auto-slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPositionIndexes((prev) => prev.map((p) => (p + 1) % 5));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Random stock images
  const images = [
    "public/Burger.jpg",
    "public/fries.jpg",
    "public/momos.jpg",
    "public/pizza.jpg",
    "public/sandwich.jpg",
  ];

  const positions = ["center", "left1", "left", "right", "right1"];

  const imageVariants = {
    center: { x: "0%", scale: 1, zIndex: 5 },
    left1: { x: "-50%", scale: 0.7, zIndex: 3 },
    left: { x: "-90%", scale: 0.5, zIndex: 2 },
    right: { x: "90%", scale: 0.5, zIndex: 1 },
    right1: { x: "50%", scale: 0.7, zIndex: 3 },
  };

  return (
    <div className=""> 
   <div className="bg-yellow-400 w-full py-4">
  <h2 className="text-center text-black text-xl sm:text-2xl md:text-3xl font-bold">
    Menu designed specially for youth
  </h2>
</div>

      
    <div className="flex items-center flex-col justify-center bg-black h-70vh mt-[8rem] md:mt-[30rem] ">
          {/* MENU SECTION */}
  
      {images.map((image, index) => (
        <motion.img
          key={index}
          src={image}
          alt=""
          className="rounded-xl absolute "
          initial="center"
          animate={positions[positionIndexes[index]]}
          variants={imageVariants}
          transition={{ duration: 0.6 }}
          style={{ width: "40%" }}
        />
      ))}
    </div>
</div>
  );
} 

