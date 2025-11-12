import React from "react";
import {motion} from "framer-motion";
import {GraduationCap, Award} from "lucide-react";
import {
  fadeInLeft,
  lineDrawAnimation,
  iconRotate,
  badgeAnimation,
  badgeHover,
} from "../utils/animation";

const About = ({education, technicalSkills, softSkills, currentTheme}) => {
  return (
    <section className='px-6 md:px-20 py-20'>
      <div className='mx-auto max-w-6xl'>
        <motion.div
          initial={{opacity: 0, x: -100}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true}}
          transition={{duration: 0.8}}
          className='flex items-center gap-4 mb-12'>
          <h2
            className='font-bold text-3xl md:text-4xl'
            style={{color: currentTheme.textSecondary}}>
            About Me
          </h2>
          <motion.div
            {...lineDrawAnimation}
            className='flex-1 h-px'
            style={{backgroundColor: currentTheme.accent + "30"}}></motion.div>
        </motion.div>

        <div className='gap-12 grid md:grid-cols-2'>
          <div>
            {/* Education Card */}
            <motion.div
              initial={{opacity: 0, y: 50}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6}}
              whileHover={{scale: 1.03, y: -5}}
              className='mb-6 p-6 rounded-lg'
              style={{backgroundColor: currentTheme.bgSecondary + "80"}}>
              <div className='flex items-center gap-3 mb-4'>
                <motion.div {...iconRotate}>
                  <GraduationCap style={{color: currentTheme.accent}} size={24} />
                </motion.div>
                <h3 className='font-bold text-xl' style={{color: currentTheme.textSecondary}}>
                  Education
                </h3>
              </div>
              <p className='font-semibold'>{education.institution}</p>
              <p className='opacity-70'>{education.degree}</p>
              <p className='opacity-70'>GPA: {education.gpa}</p>
              <p className='opacity-70 mt-2 text-sm'>{education.period}</p>
            </motion.div>

            {/* Soft Skills Card */}
            <motion.div
              initial={{opacity: 0, y: 50}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: 0.2}}
              whileHover={{scale: 1.03, y: -5}}
              className='p-6 rounded-lg'
              style={{backgroundColor: currentTheme.bgSecondary + "80"}}>
              <div className='flex items-center gap-3 mb-4'>
                <motion.div
                  animate={{scale: [1, 1.2, 1]}}
                  transition={{duration: 2, repeat: Infinity, repeatDelay: 2}}>
                  <Award style={{color: currentTheme.accent}} size={24} />
                </motion.div>
                <h3 className='font-bold text-xl' style={{color: currentTheme.textSecondary}}>
                  Soft Skills
                </h3>
              </div>
              <div className='flex flex-wrap gap-2'>
                {softSkills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    {...badgeAnimation}
                    viewport={{once: true}}
                    transition={{...badgeAnimation.transition, delay: idx * 0.1}}
                    whileHover={badgeHover}
                    className='px-4 py-2 rounded-full font-medium text-sm cursor-default'
                    style={{
                      backgroundColor: currentTheme.accent + "20",
                      color: currentTheme.accent,
                    }}>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Technical Skills */}
          <motion.div
            initial={{opacity: 0, x: 100}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{duration: 0.8}}>
            <h3 className='mb-4 font-bold text-xl' style={{color: currentTheme.textSecondary}}>
              Technical Skills
            </h3>
            <div className='space-y-4'>
              {technicalSkills.map((skillGroup, idx) => (
                <motion.div
                  key={skillGroup.id}
                  initial={{opacity: 0, x: 50}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true}}
                  transition={{duration: 0.5, delay: idx * 0.1}}
                  whileHover={{x: 10}}>
                  <p className='mb-2 font-semibold' style={{color: currentTheme.accent}}>
                    {skillGroup.category}
                  </p>
                  <p className='opacity-80'>{skillGroup.skills.join(", ")}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
