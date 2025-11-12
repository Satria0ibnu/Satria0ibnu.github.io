import React from "react";
import {motion} from "framer-motion";
import {Github, Linkedin, Mail} from "lucide-react";
import {fadeInLeft, fadeInUp} from "../utils/animation";

const Hero = ({personalInfo, socialLinks, currentTheme}) => {
  const socialIcons = {
    GitHub: Github,
    LinkedIn: Linkedin,
    Email: Mail,
  };

  return (
    <section className='relative flex justify-center items-center px-6 md:px-20 min-h-screen overflow-hidden'>
      {/* Animated background elements */}
      <motion.div
        className='absolute inset-0 opacity-10'
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, ${currentTheme.accent} 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${currentTheme.accent} 0%, transparent 50%)`,
          backgroundSize: "100% 100%",
        }}
      />

      <div className='z-10 w-full max-w-6xl'>
        <motion.div
          initial={{opacity: 0, x: -50}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.8, delay: 0.2}}
          className='mb-4 font-mono text-lg'
          style={{color: currentTheme.accent}}>
          Hi, my name is
        </motion.div>

        <motion.h1
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.4}}
          className='mb-4 font-bold text-5xl md:text-7xl'
          style={{color: currentTheme.textSecondary}}>
          {personalInfo.name}
        </motion.h1>

        <motion.h2
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.6}}
          className='opacity-60 mb-6 font-bold text-3xl md:text-5xl'
          style={{color: currentTheme.text}}>
          {personalInfo.title}
        </motion.h2>

        <motion.p
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.8}}
          className='opacity-80 mb-8 max-w-2xl text-lg md:text-xl leading-relaxed'>
          {personalInfo.bio}
        </motion.p>

        <motion.div
          initial={{opacity: 0, y: 50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 1}}
          className='flex gap-6'>
          {socialLinks.map((social) => {
            const Icon = socialIcons[social.name];
            return (
              <motion.a
                key={social.id}
                href={social.url}
                target='_blank'
                rel='noopener noreferrer'
                whileHover={{scale: 1.2, rotate: 5, y: -5}}
                whileTap={{scale: 0.9}}
                style={{color: currentTheme.accent}}
                aria-label={social.name}>
                <Icon size={28} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
