"use client";

import React from "react";
import { motion } from "framer-motion";

const HeroSection: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <motion.h1
        className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 drop-shadow-md"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        Let's Start to Code with Elaric AI
      </motion.h1>

      <motion.p
        className="mt-2 text-sm sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      >
        Transform your ideas into premium React UIs effortlessly with AI-powered code generation.
      </motion.p>
    </div>
  );
};

export default HeroSection;
