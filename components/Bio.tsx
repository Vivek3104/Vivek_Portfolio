"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring, useVelocity } from "framer-motion";

const Bio = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // Chromatic Aberration based on velocity
  const xVelocity = useVelocity(mouseXSpring);
  const chromaticOffset = useTransform(xVelocity, [-1000, 1000], [-5, 5]);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  // Magnetic "Lean" - Image moves towards cursor
  const leanX = useTransform(mouseXSpring, [-0.5, 0.5], ["30px", "-30px"]);
  const leanY = useTransform(mouseYSpring, [-0.5, 0.5], ["30px", "-30px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="py-32 container">
      <div className="bio-section">
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative origin-glow-container py-12 px-12"
          style={{ perspective: "1000px" }}
        >
          <div className="origin-glow" />
          
          <motion.div
            style={{
              rotateX,
              rotateY,
              x: leanX,
              y: leanY,
              transformStyle: "preserve-3d",
              filter: "url(#gooey)"
            }}
            className="relative"
          >
            {/* Chromatic Layer Blue */}
            <motion.div 
              style={{ x: chromaticOffset, opacity: 0.5, filter: 'blur(2px) saturate(200%)' }}
              className="absolute inset-0 z-0 bg-cyan-500 rounded-full mix-blend-screen"
            />
            
            <motion.div
              animate={{
                borderRadius: [
                  "30% 70% 70% 30% / 30% 30% 70% 70%",
                  "50% 50% 20% 80% / 25% 80% 20% 75%",
                  "80% 20% 50% 50% / 50% 25% 75% 50%",
                  "30% 70% 70% 30% / 30% 30% 70% 70%",
                ],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="overflow-hidden relative bg-black border border-white/10 z-10"
              style={{ 
                width: '400px', 
                aspectRatio: '1/1',
                transform: "translateZ(80px)" 
              }}
            >
              <div className="origin-glass-surface" />
              <img
                src="/images/portrait.png"
                alt="Portrait"
                className="w-full h-full object-cover grayscale opacity-90 contrast-125 scale-110"
              />
            </motion.div>

            {/* Chromatic Layer Red */}
            <motion.div 
              style={{ x: useTransform(chromaticOffset, (val) => -val * 1.5), opacity: 0.3 }}
              className="absolute inset-0 z-0 bg-red-500 rounded-full mix-blend-screen"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="eyebrow mb-4 block">01. IDENTITY</span>
          <h2 className="display-title font-display font-medium">
            Technical Precision<br />
            Meets Backend Excellence.
          </h2>
          <div className="opacity-60 leading-relaxed font-light" style={{ maxWidth: '480px' }}>
            <p className="mb-6">
              I design and engineer scalable backend systems that power modern applications. My philosophy centers on clean architecture, performance optimization, and long-term maintainability.
            </p>
            <p>
              With deep expertise in Node.js, I build secure, high-performance APIs and distributed systems that handle real-world scale. Every solution is crafted with precision — balancing efficiency, reliability, and simplicity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Bio;
