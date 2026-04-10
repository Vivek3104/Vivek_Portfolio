"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";

const works = [
  {
    id: "01",
    title: "FT NEXAVVY ",
    description: "A scalable backend architecture built to handle high-volume API traffic and real-time operations. Designed with clean architecture principles, it ensures performance, security, and maintainability across distributed systems.",
    category: "03 / NODE.JS + EXPRESS + MONGODB",
    image: "/images/ft-nexavvy.webp"
  },
  {
    id: "02",
    title: "F1 Website",
    description: "A dynamic Formula 1 platform providing race data, driver stats, and real-time updates. Built with a scalable backend using Node.js to efficiently handle live data and user requests.",
    category: "04 / NODE.JS + NEST.JS + MONGODB + NEXT.JS + TAILWIND",
    image: "/images/f1-preview.png"
  },
  {
    id: "03",
    title: "NEXAVVY Dashboard",
    description: "A dynamic Formula 1 platform providing race data, driver stats, and real-time updates. Built with a scalable backend using Node.js to efficiently handle live data and user requests.",
    category: "04 / NODE.JS + NEST.JS + MONGODB + NEXT.JS + TAILWIND",
    image: "/images/nexavvy-dashboard.png"
  }
];

const ProjectItem = ({ work, index }: { work: typeof works[0], index: number }) => {
  const isReverse = index % 2 !== 0;
  const cardRef = React.useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const leanX = useTransform(springX, [-0.5, 0.5], ["15px", "-15px"]);
  const leanY = useTransform(springY, [-0.5, 0.5], ["15px", "-15px"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`project-item ${isReverse ? 'project-item--reverse' : ''}`}
    >
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative origin-glow-container animate-float" 
        style={{ animationDelay: `${index * 1}s` }}
      >
        <div className="origin-glow" />
        <motion.div 
          style={{ x: leanX, y: leanY }}
          animate={{
            borderRadius: [
              "0% 0% 0% 0%",
              "5% 15% 10% 20% / 10% 5% 20% 15%",
              "15% 5% 20% 10% / 5% 10% 15% 20%",
              "0% 0% 0% 0%",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative overflow-hidden border border-white/5 bg-black"
        >
          {/* Dynamic Caustics Overlay */}
          <motion.div 
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%"],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay"
            style={{ 
              background: `radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 60%)`,
              backgroundSize: '200% 200%'
            }}
          />
          <div className="origin-glass-surface" />
          <img
            src={work.image}
            alt={work.title}
            className="project-item__image grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
          />
        </motion.div>
      </div>

      <div>
        <span className="eyebrow mb-4 block" style={{ opacity: 0.4 }}>{work.category}</span>
        <h3 className="display-title mb-6 font-display font-medium">{work.title}</h3>
        <p className="mb-12 opacity-60 leading-relaxed font-light" style={{ fontSize: '1.1rem', maxWidth: '480px' }}>
          {work.description}
        </p>
        <button
          className="flex items-center gap-2 opacity-100 font-bold tracking-widest text-[0.65rem] uppercase"
          style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
        >
          EXPLORE CASE STUDY <MoveRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 container">
      <div className="mb-24">
        <span className="eyebrow">03. PROJECTS</span>
        <h2 className="section-title">Selected Works.</h2>
      </div>

      <div className="flex flex-col">
        {works.map((work, index) => (
          <ProjectItem key={work.id} work={work} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
