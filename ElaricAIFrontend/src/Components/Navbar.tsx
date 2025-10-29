import React, { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import Authentication from "../Authentation/Authentication";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll for sticky animation
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={` transition-all duration-500 ${scrolled ? "backdrop-blur-md bg-black/60 shadow-lg py-3" : "py-2"
        }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 md:px-8 text-gray-100">
        {/* Brand */}
        <a
          href="/"
          className="text-2xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-gray-100 drop-shadow-md"
        >
          Elaric AI
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-gray-200">

          <a href="/subscription" className="hover:text-amber-400 transition-colors duration-300">
            Subscriptions
          </a>


          <Authentication />
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: isMenuOpen ? 1 : 0,
          y: isMenuOpen ? 0 : -10,
        }}
        transition={{ duration: 0.3 }}
        className={`md:hidden ${isMenuOpen ? "block" : "hidden"
          } backdrop-blur-xl text-gray-200 absolute w-full left-0 top-full py-4`}
      >
        <div className="flex flex-col items-center gap-4 text-lg">
          <a
            href="/recipes"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-amber-400 transition"
          >
            Browse Recipes
          </a>
          <a
            href="/subscription"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-amber-400 transition"
          >
            Subscriptions
          </a>
          <a
            href="/my-cookbook"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-amber-400 transition"
          >
            My Cookbook
          </a>

          <Authentication />
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Navbar;
