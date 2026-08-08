import React from "react";
import { motion } from "framer-motion";
import { TiSocialLinkedin } from "react-icons/ti";
import { SlSocialGithub } from "react-icons/sl";
import { FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-950 to-black
      px-6
      md:px-16
      lg:px-24
      py-20
      "
    >

      {/* Title Section */}

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-10"
      >

        <h2
          className="
          text-white
          text-3xl
          md:text-4xl
          font-bold
          "
        >
          Contact Me
        </h2>


        <p
          className="
          text-gray-400
          mt-3
          max-w-xl
          "
        >
          I am open to new opportunities, collaborations,
          and interesting projects. Feel free to reach out.
        </p>

      </motion.div>





      {/* Contact Content */}


      <div
        className="
        flex
        flex-col
        lg:flex-row
        gap-8
        "
      >





        {/* Form Card */}


        <motion.div

          initial={{
            opacity:0,
            x:-60
          }}

          whileInView={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:0.8
          }}

          viewport={{
            once:true
          }}

          className="
          lg:w-[70%]
          bg-white/5
          backdrop-blur-xl
          border
          border-white/10
          rounded-2xl
          shadow-xl
          p-6
          "

        >



          <form
            className="
            flex
            flex-col
            gap-5
            "
          >



            <div>

              <label
                className="
                text-gray-300
                text-sm
                "
              >
                Name
              </label>


              <input
                type="text"
                placeholder="Your Name"

                className="
                mt-2
                w-full
                bg-transparent
                border
                border-gray-600
                rounded-lg
                px-4
                py-3
                text-white
                outline-none
                focus:border-blue-500
                transition
                "
              />

            </div>






            <div>

              <label
                className="
                text-gray-300
                text-sm
                "
              >
                Email
              </label>


              <input
                type="email"
                placeholder="your@email.com"

                className="
                mt-2
                w-full
                bg-transparent
                border
                border-gray-600
                rounded-lg
                px-4
                py-3
                text-white
                outline-none
                focus:border-blue-500
                transition
                "
              />


            </div>







            <div>

              <label
                className="
                text-gray-300
                text-sm
                "
              >
                Message
              </label>


              <textarea

                rows="5"

                placeholder="Write your message..."

                className="
                mt-2
                w-full
                bg-transparent
                border
                border-gray-600
                rounded-lg
                px-4
                py-3
                text-white
                outline-none
                resize-none
                focus:border-blue-500
                transition
                "

              />


            </div>






            <div
              className="
              flex
              gap-4
              "
            >


              <motion.button

                type="submit"

                whileHover={{
                  scale:1.05
                }}

                whileTap={{
                  scale:0.95
                }}

                className="
                px-7
                py-3
                rounded-xl
                text-white
                bg-gradient-to-r
                from-purple-500
                via-indigo-500
                to-blue-500
                "

              >

                Send Message

              </motion.button>





              <motion.button

                type="reset"

                whileHover={{
                  scale:1.05
                }}

                whileTap={{
                  scale:0.95
                }}

                className="
                px-7
                py-3
                rounded-xl
                border
                border-gray-500
                text-gray-300
                hover:bg-white/10
                transition
                "

              >

                Reset

              </motion.button>


            </div>


          </form>


        </motion.div>








        {/* Social Card */}



        <motion.div

          initial={{
            opacity:0,
            x:60
          }}

          whileInView={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:0.8
          }}

          viewport={{
            once:true
          }}


          className="
          lg:w-[30%]
          bg-white/5
          backdrop-blur-xl
          border
          border-white/10
          rounded-2xl
          shadow-xl
          p-6
          text-white
          "

        >



          <h2
            className="
            text-2xl
            font-bold
            "
          >
            Let's Connect
          </h2>




          <p
            className="
            text-gray-400
            text-sm
            mt-3
            "
          >
            You can connect with me through my
            social profiles or email.
          </p>






          <div
            className="
            flex
            gap-6
            mt-8
            "
          >



            <motion.a

              href="https://linkedin.com"

              target="_blank"

              rel="noreferrer"

              whileHover={{
                scale:1.2,
                y:-5
              }}

            >

              <TiSocialLinkedin
                size={38}
                className="
                text-blue-400
                "
              />

            </motion.a>







            <motion.a

              href="https://github.com"

              target="_blank"

              rel="noreferrer"

              whileHover={{
                scale:1.2,
                y:-5
              }}

            >

              <SlSocialGithub
                size={34}
                className="
                text-blue-400
                "
              />

            </motion.a>







            <motion.a

              href="mailto:yourmail@gmail.com"

              whileHover={{
                scale:1.2,
                y:-5
              }}

            >

              <FaEnvelope
                size={34}
                className="
                text-blue-400
                "
              />

            </motion.a>



          </div>






          <hr
            className="
            border-white/20
            my-8
            "
          />





          <p
            className="
            text-gray-300
            text-sm
            "
          >

            Prefer email?

            <span
              className="
              block
              text-blue-400
              mt-2
              "
            >
              yourmail@gmail.com
            </span>


          </p>



        </motion.div>





      </div>



    </section>
  );
}

export default Contact;