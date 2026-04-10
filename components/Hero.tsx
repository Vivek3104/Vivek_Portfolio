"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="eyebrow inline-block mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            ENGINEERED BACKENDS
          </motion.span>

          <h1 className="hero__title mb-10 tracking-tight leading-[0.9]">
            <span className="text-white/40">NODE.JS DEVELOPER</span>
          </h1>

          <div className="flex flex-col gap-12">
            <p className="max-w-xl opacity-60 leading-relaxed font-light text-xl">
              Vivek Panchal — Specializing in high-performance Node.js architectures and robust distributed systems for the next generation of digital infrastructure.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-6"
            >
              <a href="#projects" className="btn-fill py-4 px-8">VIEW PROJECTS</a>
              <a href="mailto:panchalvivek3121@gmail.com" className="btn-outline py-4 px-8">SEND MESSAGE</a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
