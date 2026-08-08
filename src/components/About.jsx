import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaRocket } from "react-icons/fa";

const About = () => {

  const cards = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      text: "Building responsive and interactive web interfaces using React and modern frontend technologies."
    },
    {
      icon: <FaLaptopCode />,
      title: "Clean Code",
      text: "Writing simple, maintainable and reusable code with best development practices."
    },
    {
      icon: <FaRocket />,
      title: "Continuous Learning",
      text: "Always improving skills by learning new tools, frameworks and solving real-world problems."
    }
  ];

  return (
    <section
      id="about"
      className="bg-slate-950 text-white py-20 overflow-hidden"
    >

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{opacity:0, y:40}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.6}}
          viewport={{once:true}}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            A passionate frontend developer focused on creating
            modern, responsive and user-friendly web experiences.
          </p>
        </motion.div>


        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">


          {/* Description */}
          <motion.div
            initial={{opacity:0, x:-50}}
            whileInView={{opacity:1, x:0}}
            transition={{duration:0.7}}
            viewport={{once:true}}
            className="bg-white/5 backdrop-blur-lg 
            border border-white/10 rounded-2xl p-8"
          >

            <h3 className="text-2xl font-semibold mb-4">
              Who I Am
            </h3>

            <p className="text-slate-400 leading-8">
              I am a frontend developer who enjoys transforming
              ideas into beautiful and functional websites.
              I specialize in React, JavaScript and Tailwind CSS.
            </p>

            <p className="text-slate-400 leading-8 mt-4">
              My goal is to create digital experiences that are
              fast, accessible and enjoyable for users while
              following clean coding practices.
            </p>


            <div className="flex gap-8 mt-8">

              <div>
                <h4 className="text-3xl font-bold text-cyan-400">
                  6+
                </h4>
                <p className="text-slate-400">
                  Projects
                </p>
              </div>


              <div>
                <h4 className="text-3xl font-bold text-cyan-400">
                  1+
                </h4>
                <p className="text-slate-400">
                  Years Learning
                </p>
              </div>


              <div>
                <h4 className="text-3xl font-bold text-cyan-400">
                  100%
                </h4>
                <p className="text-slate-400">
                  Dedication
                </p>
              </div>

            </div>

          </motion.div>



          {/* Cards */}
          <div className="space-y-5">

            {cards.map((card,index)=>(
              <motion.div
                key={index}
                initial={{opacity:0, x:50}}
                whileInView={{opacity:1, x:0}}
                transition={{
                  duration:0.5,
                  delay:index*0.2
                }}
                viewport={{once:true}}
                className="
                flex gap-5 items-start
                bg-white/5 backdrop-blur-lg
                border border-white/10
                rounded-xl p-5
                hover:border-cyan-400
                transition"
              >

                <div className="
                text-cyan-400 text-3xl">
                  {card.icon}
                </div>


                <div>
                  <h3 className="text-xl font-semibold">
                    {card.title}
                  </h3>

                  <p className="text-slate-400 mt-2">
                    {card.text}
                  </p>
                </div>

              </motion.div>
            ))}

          </div>


        </div>

      </div>

    </section>
  );
};


export default About;