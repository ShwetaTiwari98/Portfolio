import { motion } from "framer-motion";


function Skills(){
    const skills = [ "HTML", "CSS", "React","Node.js","Express.js","Mongodb","Git","Github"];
    return(
        <section id ="skills"
    className="min-h-screen bg-[#0f172a] text-white py-20 px-6">
           {/*Heading */}
            <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
    <h2 className="text-4xl md:text-5xl font-bold">Skills</h2>
           
        <p className="mt-3 text-zinc-400">
          Technologies and tools I use to build modern web applications.
        </p>
      </motion.div> 
      {/* Skills Grid */} 
              <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{
              scale: 1.08,
              y: -5,
            }}
            transition={{
              duration: 0.3,
              delay: index * 0.08,
            
            }}
            viewport={{ once: true }}
            className="bg-zinc-900 border border-zinc-700 rounded-xl px-6 py-3 text-lg font-medium hover:border-indigo-500 hover:text-indigo-400 cursor-pointer"
          >
            {skill}
          </motion.div>
        ))}
        </div>
        </section>
    );
};

export default Skills;