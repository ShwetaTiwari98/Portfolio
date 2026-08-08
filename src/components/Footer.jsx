import { motion } from "framer-motion";
import {FaGithub, FaLinkedin,FaArrowUp,} from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <motion.div

          initial={{ opacity: 0, y: 40 }}

          whileInView={{ opacity: 1, y: 0 }}

          transition={{ duration: .8 }}

          viewport={{ once: true }}

          className="grid lg:grid-cols-3 gap-12"

        >

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold text-white">

              Shweta Tiwari

            </h2>

            <p className="mt-5 leading-8">

              Creating beautiful, responsive and scalable
              web applications using modern technologies.

            </p>

          </div>

          {/* Links */}

          <div>

            <h3 className="font-bold text-white text-xl">

              Quick Links

            </h3>

            <ul className="space-y-3 mt-6">

              <li>Home</li>
              <li>About</li>
              <li>Skills</li>
              <li>Projects</li>
              <li>Contact</li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="font-bold text-white text-xl">

              Connect

            </h3>

            <div className="flex gap-5 mt-6 text-2xl">

              <FaGithub className="hover:text-cyan-400 cursor-pointer transition" />

              <FaLinkedin className="hover:text-cyan-400 cursor-pointer transition" />

              {/*<FaInstagram className="hover:text-cyan-400 cursor-pointer transition" />*/}

            </div>

          </div>

        </motion.div>

        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center">

          <p>

            © 2026 Shweta Tiwari. All Rights Reserved.

          </p>

          <motion.button

            whileHover={{
              scale: 1.2,
              rotate: 360,
            }}

            className="bg-cyan-500 p-3 rounded-full mt-6 lg:mt-0"

            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }

          >

            <FaArrowUp />

          </motion.button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;