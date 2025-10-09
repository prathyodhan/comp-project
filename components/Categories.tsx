"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const categories = [
  { name: "Beach", img: "/beach.jpg" },
  { name: "Desert", img: "/desert.jpg" },
  { name: "Mountain", img: "/mountain.jpg" },
  { name: "Temple", img: "/temple.jpg" },
  { name: "Tower", img: "/tower.jpg" },
  { name: "Pyramid", img: "/pyramid.jpg" },
];

export default function Categories() {
  return (
    <section className="w-full max-w-6xl mx-auto py-20 px-6 md:px-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-8"
      >
        Categories
      </motion.h2>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="flex-shrink-0 flex flex-col items-center"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
              <Image
                src={cat.img}
                alt={cat.name}
                width={128}
                height={128}
                className="object-cover w-full h-full"
              />
            </div>
            <p className="mt-3 text-gray-700 font-medium">{cat.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
