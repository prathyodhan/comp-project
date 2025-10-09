"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedButton from "./AnimatedButton";

export default function Hero() {
  return (
    <section className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between py-20 px-6 md:px-10">
      {/* Left Text */}
      <div className="flex flex-col gap-6 max-w-lg">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold leading-tight"
        >
          Discover the <br /> Best Lovely Places
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-gray-600 leading-relaxed"
        >
          Plan and book your perfect trip with expert advice, travel tips,
          destination information, and inspiration from us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <AnimatedButton>Book Now</AnimatedButton>
        </motion.div>
      </div>

      {/* Right Image */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative mt-12 md:mt-0"
      >
        <div className="absolute inset-0 bg-yellow-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <Image
            src="/hero.png"
            alt="Traveler"
            width={400}
            height={400}
            className="relative z-10 rounded-full shadow-xl"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
