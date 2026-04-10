"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const techs = [
  "Node.js", "Express", "NestJS", "TypeScript", "PostgreSQL",
  "JavaScript", "PostgreSQL", "MongoDB", "MYSQL",
  "MongoDB", "Docker", "AWS", "REST APIs", "JWT/OAuth",
  "Socket.io", "CI/CD"
];

const TechCard = ({ tech, index }: { tech: string, index: number }) => {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 100, damping: 30 });
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  const moveX = useTransform(springX, [-0.5, 0.5], ["10px", "-10px"]);
  const moveY = useTransform(springY, [-0.5, 0.5], ["10px", "-10px"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{ x: moveX, y: moveY, transformStyle: "preserve-3d" }}
      className="tech-card origin-glow-container"
    >
      <div className="origin-glass-surface" />
      <span style={{ transform: "translateZ(10px)" }}>{tech}</span>
    </motion.div>
  );
};

const TechStack = () => {
  return (
    <section className="py-32 container">
      <div className="mb-24">
        <span className="eyebrow">02. CAPABILITIES</span>
        <h2 className="section-title">Core Technology.</h2>
      </div>

      <div className="tech-grid">
        {techs.map((tech, index) => (
          <TechCard key={tech} tech={tech} index={index} />
        ))}
      </div>
    </section>
  );
};

export default TechStack;
