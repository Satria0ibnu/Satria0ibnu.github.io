import React from "react";
import {motion} from "framer-motion";
import {Briefcase} from "lucide-react";
import {lineDrawAnimation} from "../utils/animation";

const Experience = ({experiences, currentTheme}) => {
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
            Experience
          </h2>
          <motion.div
            {...lineDrawAnimation}
            className='flex-1 h-px'
            style={{backgroundColor: currentTheme.accent + "30"}}></motion.div>
        </motion.div>

        <div className='space-y-8'>
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{opacity: 0, y: 50, rotateX: -15}}
              whileInView={{opacity: 1, y: 0, rotateX: 0}}
              viewport={{once: true}}
              transition={{duration: 0.6, delay: idx * 0.2}}
              whileHover={{
                scale: 1.02,
                y: -8,
                boxShadow: `0 20px 40px ${currentTheme.accent}20`,
              }}
              className='p-6 rounded-lg'
              style={{
                backgroundColor: currentTheme.bgSecondary + "80",
                boxShadow: `0 4px 20px ${currentTheme.accent}10`,
              }}>
              <div className='flex items-start gap-4 mb-4'>
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}>
                  <Briefcase style={{color: currentTheme.accent}} size={24} className='mt-1' />
                </motion.div>
                <div className='flex-1'>
                  <h3 className='font-bold text-xl' style={{color: currentTheme.textSecondary}}>
                    {exp.title}
                  </h3>
                  <p className='opacity-80'>
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='hover:underline'>
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                  </p>
                  <p className='opacity-60 text-sm'>{exp.period}</p>
                </div>
              </div>
              <ul className='space-y-2 opacity-80 ml-10'>
                {exp.description.map((item, itemIdx) => (
                  <motion.li
                    key={itemIdx}
                    initial={{opacity: 0, x: -20}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true}}
                    transition={{duration: 0.4, delay: idx * 0.2 + itemIdx * 0.1}}>
                    • {item}
                  </motion.li>
                ))}
              </ul>
              {exp.technologies && exp.technologies.length > 0 && (
                <div className='mt-4 ml-10'>
                  <p className='opacity-60 text-sm'>
                    <span style={{color: currentTheme.accent}}>Technologies:</span>{" "}
                    {exp.technologies.join(", ")}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
