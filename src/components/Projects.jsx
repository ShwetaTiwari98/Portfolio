import { motion } from "framer-motion";
const projects = [
  {
    title: "Quizzify",
    description: "Provide secure user interaction and generate quiz or manage categories.",
     tech: ["React","Shadcn UI","Node.js","Mongodb"],
     github: "https://github.com/ShwetaTiwari98/Quizzify",
     
  },
  {
    title: "Portfolio Website",
    description: "Modern  responsive portfolio built with React and Tailwind CSS.",
     tech: ["React","Tailwind"],
    github: "https://github.com/ShwetaTiwari98/Portpholio",
    
  },

  {
    title: "Student Management System",
    description: "To manage the student.",
     tech: ["React","Tailwind"],
     github: "https://github.com/ShwetaTiwari98/Student Management System",
     
  },

  {
    title: "Todo App",
    description: "Task management application.",
     tech: ["JS","CSS","HTML"],
     github: "https://github.com/ShwetaTiwari98/Todo App",
     
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0f172a] py-20 px-6"
    >
       {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
       className="text-4xl font-bold text-center text-white mb-12">
      Featured Projects
      </motion.h1>
        
       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
             initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            viewport={{ once: true }}
            className="bg-[#1e293b] boredr border-gray-700 rounded-2xl p-6 shadow-lg"
          >

           {/* Project Title */}
            <h2 className="text-2xl font-semibold text-white mb-3">
              {project.title}
            </h2>

            {/* Description */}
            <p className="text-gray-300 mb-5">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((item, i) => (
                <span
                  key={i}
                  className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center border border-blue-500 text-blue-400 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition"
              >
                GitHub
              </a>

              {/*<a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Live Demo
              </a>*/}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
