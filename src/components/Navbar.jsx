import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {

  const links = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Certificates",
    "Contact"
  ];

  return (
    <motion.nav
      initial={{ y:-50, opacity:0 }}
      animate={{ y:0, opacity:1 }}
      transition={{ duration:0.5 }}
      className="fixed top-0 w-full z-50 bg-blue-950/80 backdrop-blur-lg border-b border-white/10"
    >

      <div className="flex items-center justify-between px-10 py-4">

        <a href="#home" className="text-white text-2xl font-bold">
          <span className="text-blue-400">S</span>hweta
        </a>

        <div className="flex gap-7">

          {
            links.map((link)=>(
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="
                text-gray-300
                hover:text-white
                transition
                "
              >
                {link}
              </a>
            ))
          }

        </div>

        <a
          href="/resume.pdf"
          className="
          bg-blue-500
          text-white
          px-5
          py-2
          rounded-full
          hover:bg-blue-600
          transition
          "
        >
          Resume
        </a>

      </div>

    </motion.nav>
  );
}

export default Navbar;