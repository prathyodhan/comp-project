"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="py-10 text-center text-gray-500 bg-[#fefbf6]"
    >
      <p>© 2025 Salty Travel. All rights reserved.</p>
    </motion.footer>
  );
}
