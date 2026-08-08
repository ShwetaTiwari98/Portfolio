import { motion } from "framer-motion";
const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen py-20 px-5 bg-[#0f172a] text-black-600"
    >
       <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >

      <h2 className="text-4xl font-bold text-white-500 md:text-5xl">
        Experience
      </h2>

      <p className="mt-3 text-gray-500">
           Focused on creating impactful user experiences.</p>
         </motion.div>
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
           <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{
            y: -8,
            scale: 1.02,
          }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          
             className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl border border-transparent hover:border-indigo-500">

         <h3 className="text-2xl font-semibold text-gray-900">
            MERN Stack Training
          </h3>
          
          <p className="text-blue-500 mt-2">
            Substring Technology | June 2026 - July 2026 
          </p>

          <p className="mt-4 text-gray-700">
             Successfully completed hands-on MERN Stack training, building modern, 
           responsive, and scalable web applications while strengthening problem-solving 
           and full-stack development skills.
          </p>
            </motion.div>
              <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{
      y: -8,
      scale: 1.02,
    }}
    transition={{ duration: 0.4, delay: 0.2 }}
    viewport={{ once: true }}
    className="bg-gray-100 p-6 rounded-2xl shadow-md hover:shadow-xl border border-transparent hover:border-indigo-500"
  >
    <h3 className="text-2xl font-semibold text-gray-900">
      Python Programming Intern
      </h3>
      <p className="text-blue-500 mt-2">
      EYSystem Technology | July 2026- Present
    </p>

    <p className="mt-4 text-gray-700">
     Worked on developing Python-based applications, 
     writing clean and efficient code, debugging programs, 
     and improving programming skills through 
     practical projects and problem-solving tasks.
    </p>
  </motion.div>
            </div>
        </section>
  );
};

export default Experience;