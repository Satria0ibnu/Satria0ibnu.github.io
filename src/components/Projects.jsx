import React from "react";
import {motion} from "framer-motion";
import {Code, ExternalLink, Github} from "lucide-react";
import {lineDrawAnimation, card3D, badgeAnimation, badgeHover} from "../utils/animation";

const Projects = ({projects, currentTheme}) => {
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
            Projects
          </h2>
          <motion.div
            {...lineDrawAnimation}
            className='flex-1 h-px'
            style={{backgroundColor: currentTheme.accent + "30"}}></motion.div>
        </motion.div>

        <div className='gap-8 grid md:grid-cols-2'>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              {...card3D}
              transition={{...card3D.transition, delay: idx * 0.2}}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
                z: 50,
                boxShadow: `0 25px 50px ${currentTheme.accent}30`,
              }}
              className='rounded-lg overflow-hidden'
              style={{
                backgroundColor: currentTheme.bgSecondary + "80",
                boxShadow: `0 4px 20px ${currentTheme.accent}10`,
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}>
              {/* Project Image */}
              {project.image && (
                <div className='relative h-48 overflow-hidden'>
                  <img
                    src={project.image}
                    alt={project.title}
                    className='w-full h-full object-cover'
                  />
                  <div
                    className='absolute inset-0'
                    style={{
                      background: `linear-gradient(to bottom, transparent, ${currentTheme.bgSecondary})`,
                    }}
                  />
                </div>
              )}

              <div className='p-6'>
                <div className='flex justify-between items-start gap-4 mb-4'>
                  <div className='flex flex-1 items-start gap-3'>
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatDelay: 3,
                        ease: "easeInOut",
                      }}>
                      <Code style={{color: currentTheme.accent}} size={24} className='mt-1' />
                    </motion.div>
                    <div className='flex-1'>
                      <h3
                        className='mb-1 font-bold text-xl'
                        style={{color: currentTheme.textSecondary}}>
                        {project.title}
                      </h3>
                      <p className='opacity-60 text-sm'>{project.year}</p>
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className='flex gap-2'>
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target='_blank'
                        rel='noopener noreferrer'
                        whileHover={{scale: 1.2, rotate: 360}}
                        whileTap={{scale: 0.9}}
                        style={{color: currentTheme.accent}}
                        aria-label='View GitHub repository'>
                        <Github size={20} />
                      </motion.a>
                    )}
                    {project.url && (
                      <motion.a
                        href={project.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        whileHover={{scale: 1.2, rotate: 360}}
                        whileTap={{scale: 0.9}}
                        style={{color: currentTheme.accent}}
                        aria-label='View live project'>
                        <ExternalLink size={20} />
                      </motion.a>
                    )}
                  </div>
                </div>

                <ul className='space-y-2 opacity-80 mb-4 text-sm'>
                  {project.description.map((item, itemIdx) => (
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

                <div className='flex flex-wrap gap-2'>
                  {project.technologies.map((tech, techIdx) => (
                    <motion.span
                      key={techIdx}
                      {...badgeAnimation}
                      viewport={{once: true}}
                      transition={{
                        ...badgeAnimation.transition,
                        delay: idx * 0.2 + techIdx * 0.05,
                      }}
                      whileHover={badgeHover}
                      className='px-3 py-1 rounded-full text-xs cursor-default'
                      style={{
                        backgroundColor: currentTheme.accent + "20",
                        color: currentTheme.accent,
                      }}>
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
