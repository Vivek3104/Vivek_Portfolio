"use client";

import { motion } from "framer-motion";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="py-32 container">
      <div className="flex flex-col items-center justify-center text-center mb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <h2 className="display-huge font-display font-bold uppercase" style={{ fontSize: '10vw', lineHeight: 0.9 }}>
            LET&apos;S BUILD THE<br />
            BACKEND THAT <span className="opacity-20">POWERS SCALE.</span>
          </h2>


        </motion.div>
      </div>

      <div className="flex justify-between items-center pt-8" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>

        <motion.a
          href="mailto:panchalvivek3121@gmail.com"
          className="flex items-center gap-5 font-mono text-xl opacity-40 hover:opacity-100 transition-opacity"
          style={{ textDecoration: 'none', color: 'white' }}
          whileHover={{ x: 5 }}
        >
          <Mail size={20} strokeWidth={1.5} />
          <span>panchalvivek3121@gmail.com</span>
        </motion.a>

        <p className="opacity-40" style={{ marginTop: '0.5rem' }}>© 2026 VIVEK PANCHAL. ALL RIGHTS RESERVED.</p>

        <div className="flex gap-8">
          {[
            { Icon: Twitter, href: "#" },
            { Icon: Linkedin, href: "#" },
            { Icon: Github, href: "#" }
          ].map(({ Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 0.4, y: 0 }}
              whileHover={{
                scale: 1.2,
                rotate: 5,
                opacity: 1,
                color: '#FFFFFF'
              }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-center transition-all"
              style={{ color: 'inherit' }}
            >
              <Icon size={18} strokeWidth={1.5} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
