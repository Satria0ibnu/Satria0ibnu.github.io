import React from "react";
import {motion} from "framer-motion";
import {scaleIn, fadeInUp} from "../utils/animation";

const Contact = ({personalInfo, currentTheme}) => {
  return (
    <section className='px-6 md:px-20 py-20'>
      <div className='mx-auto max-w-4xl text-center'>
        <motion.h2
          {...scaleIn}
          viewport={{once: true}}
          className='mb-6 font-bold text-3xl md:text-4xl'
          style={{color: currentTheme.textSecondary}}>
          Get In Touch
        </motion.h2>
        <motion.p
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6, delay: 0.2}}
          className='opacity-80 mx-auto mb-8 max-w-2xl text-lg'>
          I'm currently looking for new opportunities. Whether you have a question or just want to
          say hi, I'll try my best to get back to you!
        </motion.p>
        <motion.a
          href={`mailto:${personalInfo.email}`}
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6, delay: 0.4}}
          whileHover={{
            scale: 1.1,
            boxShadow: `0 10px 40px ${currentTheme.accent}40`,
            backgroundColor: currentTheme.accent + "10",
          }}
          whileTap={{scale: 0.95}}
          className='inline-block px-8 py-4 rounded-lg font-semibold'
          style={{
            border: `2px solid ${currentTheme.accent}`,
            color: currentTheme.accent,
            backgroundColor: "transparent",
          }}>
          Say Hello
        </motion.a>
      </div>
    </section>
  );
};

export default Contact;
