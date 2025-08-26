import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      image: assets.bannerOne,
      title: "WINTER VIBES COLLECTION",
      subtitle: "Discover the latest trends in lightweight fashion.",
    },
    {
      image: assets.bannerTwo,
      title: "URBAN ELEGANCE",
      subtitle: "Effortless style for the city dweller.",
    },
    {
      image: assets.bannerThree,
      title: "SHOES",
      subtitle: "Comfort walk with our shoes.",
    },
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative w-full mt-8 shadow-lg rounded-2xl h-[80vh] overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 h-full">
        
        {/* LEFT SIDE - Gradient Background with Text */}
        <div className="flex flex-col items-start justify-center px-8 sm:px-16 
                        ">
          <motion.h1
            key={slides[currentIndex].title}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-wide text-gray-900"
          >
            {slides[currentIndex].title}
          </motion.h1>

          <motion.p
            key={slides[currentIndex].subtitle}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl mt-4 max-w-lg text-gray-700"
          >
            {slides[currentIndex].subtitle}
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/collections")}
            className="mt-8 px-8 py-3 bg-black text-white rounded-full font-semibold shadow-lg hover:bg-gray-800 transition"
          >
            Shop Now
          </motion.button>
        </div>

        {/* RIGHT SIDE - Image Slider */}
        <div className="relative h-full">
          <AnimatePresence mode="wait">
            <motion.img
              key={slides[currentIndex].image} // IMPORTANT for animation
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Hero;
