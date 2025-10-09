"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Experience() {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView]);

  const counterVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  const stats = [
    { value: "12K+", label: "Success Destinations" },
    { value: "16+", label: "Awards Winning" },
    { value: "20+", label: "Years Experience" },
  ];

  return (
    <section
      ref={ref}
      className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between py-20 px-6 md:px-10 gap-10"
    >
      {/* Left Image with floating animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-yellow-100 rounded-full blur-2xl opacity-60 animate-pulse"></div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
        >
          <Image
            src="/traveler2.png"
            alt="Traveler 2"
            width={360}
            height={360}
            className="relative z-10 rounded-full shadow-xl"
          />
        </motion.div>
      </motion.div>

      {/* Right Text */}
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.2 },
          },
        }}
        className="max-w-lg"
      >
        <motion.h3
          variants={counterVariants}
          custom={0}
          className="text-sm text-orange-500 font-semibold mb-2 uppercase tracking-wide"
        >
          Our Experience
        </motion.h3>

        <motion.h2
          variants={counterVariants}
          custom={0.2}
          className="text-4xl font-bold mb-4"
        >
          Our Stories Have Adventures
        </motion.h2>

        <motion.p
          variants={counterVariants}
          custom={0.4}
          className="text-gray-600 mb-10"
        >
          We are experienced in bringing adventures to staying experiences.
          Customers can book destinations and trips easily with trusted guidance.
        </motion.p>

        <div className="flex flex-wrap gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={counterVariants}
              custom={i + 1}
              className="flex flex-col"
            >
              <span className="text-3xl font-bold text-gray-900">
                {stat.value}
              </span>
              <span className="text-gray-600 text-sm mt-1">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
