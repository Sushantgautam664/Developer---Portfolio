"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const icons = [
  "/images/icons/next-js.png",
  "/images/icons/adobe-illustrator.png",
  "/images/icons/c_programming.png",
  "/images/icons/figma.png",
  "/images/icons/graph.png",
  "/images/icons/mongodb.png",
  "/images/icons/reactjs.png",
  "/images/icons/xd.png",
  "/images/icons/nodejs.png",
];

export default function OrbitAnimation() {
  const radius = 220;
  const center = { x: 0, y: 0 };
  const orbitDuration = 40;

  return (
    <section className="w-full flex justify-center items-center py-12">
      <div className="relative w-[700px] h-[520px] md:w-[720px] md:h-[560px]">
        {/* center photo - static, no rotation, no bg */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="w-56 h-56 md:w-64 md:h-64 rounded-full flex items-center justify-center">
            <div className="relative w-[140px] h-[140px] md:w-[160px] md:h-[160px] rounded-full overflow-hidden">
              <Image
                src="/images/hi.png"
                alt="profile photo"
                width={420}
                height={420}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* rotating decorative ellipses / background only */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: orbitDuration, ease: "linear" }}
        >
          <svg className="w-full h-full" viewBox="0 0 700 520" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <g stroke="#5b21b6" strokeOpacity="0.18" fill="none">
              <ellipse cx="350" cy="260" rx="260" ry="120" strokeWidth="1.6" />
              <ellipse cx="350" cy="260" rx="210" ry="95" strokeWidth="1.2" />
              <ellipse cx="350" cy="260" rx="160" ry="70" strokeWidth="0.9" />
            </g>
          </svg>
        </motion.div>

        <div className="absolute inset-0">
          {icons.map((src, i) => {
            const angle = (i / icons.length) * Math.PI * 2 - Math.PI / 2;
            const x = center.x + radius * Math.cos(angle);
            const y = center.y + radius * Math.sin(angle) * 0.55;
            const left = 350 + x - 28;
            const top = 260 + y - 28;

            return (
              <motion.div
                key={src}
                className="absolute w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)] z-40 backdrop-blur-sm border border-[#c4b5fd]/20"
                style={{ left, top }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 80, damping: 12 }}
                whileHover={{ scale: 1.18, y: -6, boxShadow: "0 0 30px rgba(167,139,250,0.6)" }}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: orbitDuration, ease: "linear" }}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center"
                >
                  <Image src={src} alt={`skill-${i}`} width={36} height={36} className="object-contain drop-shadow-lg" priority />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="absolute -left-8 top-20 w-36 h-28 rounded-2xl bg-gradient-to-br from-[#7c3aed]/40 via-[#6d28d9]/20 to-transparent border border-[#a78bfa]/40 p-3 z-20 shadow-[0_0_25px_rgba(124,58,237,0.2)] backdrop-blur-md flex items-center"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
        >
          <div className="flex-1">
            <h4 className="text-white font-semibold">Frontend</h4>
            <p className="text-xs text-[#c4b5fd]">React, Next.js, Tailwind</p>
          </div>
        </motion.div>
        <motion.div
          className="absolute -right-8 bottom-14 w-40 h-28 rounded-2xl bg-gradient-to-br from-[#7c3aed]/40 via-[#6d28d9]/20 to-transparent border border-[#a78bfa]/40 p-3 z-20 shadow-[0_0_25px_rgba(124,58,237,0.2)] backdrop-blur-md flex items-center"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8, type: "spring" }}
        >
          <div className="flex-1">
            <h4 className="text-white font-semibold">SEO & Growth</h4>
            <p className="text-xs text-[#c4b5fd]">Technical SEO, Content, Analytics</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
