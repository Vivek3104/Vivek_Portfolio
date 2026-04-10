"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="navbar px-8 py-6 flex justify-between items-center"
    >
      <Link href="/" className="navbar__brand">
        VIVEK PANCHAL
      </Link>

      <div className="navbar__links flex gap-12">
        <Link href="#about" className="navbar__link">About</Link>
        <Link href="#projects" className="navbar__link">Projects</Link>
        <Link href="#contact" className="navbar__link">Contact</Link>
        <Link href="/resume" className="navbar__link" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>Resume</Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
