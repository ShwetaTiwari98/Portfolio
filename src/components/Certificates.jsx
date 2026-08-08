import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const certificates = [
  {
     name: "India AI Impact Buildathon",
     link: "https://drive.google.com/file/d/1RQayuohwWWPipB45BwO37Z354oEgvB8g/view?usp=drivesdk",
  },
  {
    name:"Generative AI Quiz",
    link: "https://drive.google.com/file/d/1TKUa6pDhsS-Dq28y0ggLq6_vUXIgbNqI/view?usp=drivesdk",
  },
    {
   name: "Mern Stack Development",
   link: "https://photos.app.goo.gl/qxiyKxUWskUhU5LSA",
    }, 
];

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="min-h-screen bg-[#0f172a] text-white py-20 px-6"
    >
       <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >

      <h2 className="text-4xl md:text-5xl font-bold">
        Certificates
      </h2>
      <p className="mt-3 text-zinc-400"> Continuous learning through industry-recognized certifications.

      </p>

</motion.div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {certificates.map((certificate, index ) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            className="rounded-2xl border-zinc-800 bg-zinc-900 p-6 hover:shadow-lg hover:border-indigo-500"
          >

            <h3 className="text-xl font-semibol">
              {certificate.name}
            </h3>
            <a href = {certificate.link}
            target= "_blank"
            className=" flex item-center gap-2 mt-6 text-indigo-400 hover:gap-3 transition-all duration-300">
            View Certificate
            <ExternalLink size ={16} />
            </a>
              

            
            </motion.div>
          
        ))}

      </div>
      
    </section>
  );
}

export default Certificates;