"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const navItems = ["Home", "Destinations", "Tours", "Contact"];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-orange-500">Salty.</h1>

        <ul className="flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.li
              key={i}
              whileHover={{ scale: 1.1 }}
              className="relative group cursor-pointer"
            >
              <Link href="#">{item}</Link>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-orange-500 transition-all group-hover:w-full"></span>
            </motion.li>
          ))}
        </ul>

        
      </div>
    </motion.nav>
  );
}
