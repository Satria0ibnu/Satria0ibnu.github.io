import React, {useState, useEffect, useRef} from "react";
import {
  Moon,
  Sun,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Briefcase,
  GraduationCap,
  Award,
} from "lucide-react";
import {motion, useScroll, useTransform, useInView, AnimatePresence} from "framer-motion";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Color palettes
const themes = {
  dark: {
    bg: "#0a192f",
    bgSecondary: "#112240",
    text: "#ccd6f6",
    textSecondary: "#e6f1ff",
    accent: "#64ffda",
  },
  pastel: {
    bg: "#ffffff",
    bgSecondary: "#c8e7e0",
    text: "#4a4a4a",
    textSecondary: "#4a4a4a",
    accent: "#fec8d8",
    accentAlt: "#fffac8",
  },
};

export default function Portfolio() {
  const [showSplash, setShowSplash] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  const currentTheme = themes[theme];

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "pastel" : "dark");
  };

  // Splash Screen
  if (showSplash) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          className='fixed inset-0 flex justify-center items-center overflow-hidden transition-all duration-1000'
          style={{
            background:
              theme === "dark"
                ? "linear-gradient(135deg, #0a192f 0%, #112240 100%)"
                : "linear-gradient(135deg, #fec8d8 0%, #c8e7e0 50%, #fffac8 100%)",
          }}>
          {/* Animated background particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className='absolute rounded-full'
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                background: `radial-gradient(circle, ${currentTheme.accent}20, transparent)`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          <div className='z-10 text-center'>
            <motion.h1
              initial={{scale: 0, rotate: -180}}
              animate={{scale: 1, rotate: 0}}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                duration: 1.5,
              }}
              className='relative mb-4 text-8xl'
              style={{
                color: currentTheme.accent,
                textShadow: `0 0 40px ${currentTheme.accent}80, 0 0 80px ${currentTheme.accent}40`,
                fontFamily: '"Brush Script MT", "Lucida Handwriting", cursive',
                fontWeight: "normal",
                letterSpacing: "0.05em",
              }}>
              <motion.span
                animate={{
                  textShadow: [
                    `0 0 40px ${currentTheme.accent}80`,
                    `0 0 80px ${currentTheme.accent}ff`,
                    `0 0 40px ${currentTheme.accent}80`,
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}>
                Pamungkas
              </motion.span>
            </motion.h1>

            <motion.div
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.5, duration: 1}}
              className='flex justify-center gap-3 mt-8'>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className='rounded-full w-4 h-4'
                  style={{backgroundColor: currentTheme.accent}}
                  animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div
      className='min-h-screen transition-all duration-500'
      style={{backgroundColor: currentTheme.bg, color: currentTheme.text}}>
      {/* Theme Toggle Button */}
      <motion.button
        onClick={toggleTheme}
        whileHover={{scale: 1.2, rotate: 180}}
        whileTap={{scale: 0.9}}
        className='top-6 right-6 z-50 fixed shadow-lg p-3 rounded-full'
        style={{
          backgroundColor: currentTheme.bgSecondary,
          color: currentTheme.accent,
          boxShadow: `0 4px 20px ${currentTheme.accent}30`,
        }}>
        <motion.div
          initial={{rotate: 0}}
          animate={{rotate: theme === "dark" ? 0 : 360}}
          transition={{duration: 0.5}}>
          {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
        </motion.div>
      </motion.button>

      {/* Hero Section */}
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
            Satria Ibnu Pamungkas
          </motion.h1>

          <motion.h2
            initial={{opacity: 0, y: 50}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.6}}
            className='opacity-60 mb-6 font-bold text-3xl md:text-5xl'
            style={{color: currentTheme.text}}>
            Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{opacity: 0, y: 50}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.8}}
            className='opacity-80 mb-8 max-w-2xl text-lg md:text-xl leading-relaxed'>
            Recent Informatics graduate with experience in full-stack development and backend
            systems. Passionate about clean architecture, secure backend workflows, and building
            systems that are efficient, maintainable, and scalable.
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 50}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 1}}
            className='flex gap-6'>
            {[
              {icon: Github, href: "https://github.com/Satria0ibnu"},
              {icon: Linkedin, href: "https://www.linkedin.com/in/satriaibnu-pamungkas/"},
              {icon: Mail, href: "mailto:satria0ibnu@gmail.com"},
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target='_blank'
                rel='noopener noreferrer'
                whileHover={{scale: 1.2, rotate: 5, y: -5}}
                whileTap={{scale: 0.9}}
                style={{color: currentTheme.accent}}>
                <social.icon size={28} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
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
              initial={{width: 0}}
              whileInView={{width: "100%"}}
              viewport={{once: true}}
              transition={{duration: 1, delay: 0.3}}
              className='flex-1 h-px'
              style={{backgroundColor: currentTheme.accent + "30"}}></motion.div>
          </motion.div>

          <div className='gap-12 grid md:grid-cols-2'>
            <div>
              <motion.div
                initial={{opacity: 0, y: 50}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.6}}
                whileHover={{scale: 1.03, y: -5}}
                className='mb-6 p-6 rounded-lg'
                style={{backgroundColor: currentTheme.bgSecondary + "80"}}>
                <div className='flex items-center gap-3 mb-4'>
                  <motion.div
                    animate={{rotate: [0, 10, -10, 0]}}
                    transition={{duration: 2, repeat: Infinity, repeatDelay: 3}}>
                    <GraduationCap style={{color: currentTheme.accent}} size={24} />
                  </motion.div>
                  <h3 className='font-bold text-xl' style={{color: currentTheme.textSecondary}}>
                    Education
                  </h3>
                </div>
                <p className='font-semibold'>President University</p>
                <p className='opacity-70'>Undergraduate in Information Technology</p>
                <p className='opacity-70'>GPA: 3.83/4.00</p>
                <p className='opacity-70 mt-2 text-sm'>2022 - 2025</p>
              </motion.div>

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
                  {["Teamwork", "Problem Solving", "Adaptability", "Quick Learner"].map(
                    (skill, idx) => (
                      <motion.span
                        key={idx}
                        initial={{opacity: 0, scale: 0}}
                        whileInView={{opacity: 1, scale: 1}}
                        viewport={{once: true}}
                        transition={{duration: 0.4, delay: idx * 0.1}}
                        whileHover={{scale: 1.1, rotate: 3}}
                        className='px-4 py-2 rounded-full font-medium text-sm cursor-default'
                        style={{
                          backgroundColor: currentTheme.accent + "20",
                          color: currentTheme.accent,
                        }}>
                        {skill}
                      </motion.span>
                    )
                  )}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{opacity: 0, x: 100}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true}}
              transition={{duration: 0.8}}>
              <h3 className='mb-4 font-bold text-xl' style={{color: currentTheme.textSecondary}}>
                Technical Skills
              </h3>
              <div className='space-y-4'>
                {[
                  {title: "Programming Languages", content: "Python, Java, C++, PHP, JavaScript"},
                  {
                    title: "Web Technologies",
                    content: "React.js, Flask, Laravel, Vue.js, Tailwind CSS",
                  },
                  {title: "Mobile Development", content: "Android (Java)"},
                  {title: "Databases", content: "MySQL, SQLite"},
                  {
                    title: "Development Tools",
                    content: "Git, VS Code, Android Studio, NetBeans, Postman",
                  },
                ].map((skill, idx) => (
                  <motion.div
                    key={idx}
                    initial={{opacity: 0, x: 50}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true}}
                    transition={{duration: 0.5, delay: idx * 0.1}}
                    whileHover={{x: 10}}>
                    <p className='mb-2 font-semibold' style={{color: currentTheme.accent}}>
                      {skill.title}
                    </p>
                    <p className='opacity-80'>{skill.content}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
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
              initial={{width: 0}}
              whileInView={{width: "100%"}}
              viewport={{once: true}}
              transition={{duration: 1, delay: 0.3}}
              className='flex-1 h-px'
              style={{backgroundColor: currentTheme.accent + "30"}}></motion.div>
          </motion.div>

          <div className='space-y-8'>
            {[
              {
                title: "Full Stack Developer Intern",
                company: "PT. Omron Manufacturing of Indonesia",
                period: "March 2025 – July 2025",
                items: [
                  "Proposed and rebuilt legacy candidate and uniform management system",
                  "Refactored database schema for scalability and improved authentication flow",
                  "Added features like certificate uploads and dynamic uniform type/size creation",
                  "Technologies: Vanilla PHP, jQuery, DataTables, Chart.js",
                ],
              },
              {
                title: "Web Developer Intern",
                company: "CV. Seven Inc",
                period: "September 2024 – January 2025",
                items: [
                  "Led project coordination using Trello's kanban board for task management",
                  "Built user interfaces for the UMKM module in the Ambil Paket web Application",
                  "Developed admin side UI for merchandise management features",
                  "Technologies: Laravel, Blade, Tailwind CSS, Alpine.js",
                ],
              },
            ].map((exp, idx) => (
              <motion.div
                key={idx}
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
                    <p className='opacity-80'>{exp.company}</p>
                    <p className='opacity-60 text-sm'>{exp.period}</p>
                  </div>
                </div>
                <ul className='space-y-2 opacity-80 ml-10'>
                  {exp.items.map((item, itemIdx) => (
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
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
              initial={{width: 0}}
              whileInView={{width: "100%"}}
              viewport={{once: true}}
              transition={{duration: 1, delay: 0.3}}
              className='flex-1 h-px'
              style={{backgroundColor: currentTheme.accent + "30"}}></motion.div>
          </motion.div>

          <div className='gap-8 grid md:grid-cols-2'>
            {[
              {
                title: "Automated Defect Product Detection",
                year: "2025",
                items: [
                  "Developed backend features using Laravel with Flask API integration",
                  "Implemented secure image threat scanning with YARA-based anomaly detection",
                  "Created PDF report generation with SnappyPDF",
                ],
                techs: ["Laravel", "PHP", "Flask", "Python", "Vue.js"],
              },
              {
                title: "Simple React Poster Web Application",
                year: "2024",
                items: [
                  "Developed single-webpage application for writing and viewing posts",
                  "Clean UI with client-side routing",
                  "RESTful API integration for data management",
                ],
                techs: ["React.js", "RESTful API", "CSS Modules"],
              },
            ].map((project, idx) => (
              <motion.div
                key={idx}
                initial={{opacity: 0, scale: 0.8, rotateY: -30}}
                whileInView={{opacity: 1, scale: 1, rotateY: 0}}
                viewport={{once: true}}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.2,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                  z: 50,
                  boxShadow: `0 25px 50px ${currentTheme.accent}30`,
                }}
                className='p-6 rounded-lg'
                style={{
                  backgroundColor: currentTheme.bgSecondary + "80",
                  boxShadow: `0 4px 20px ${currentTheme.accent}10`,
                  transformStyle: "preserve-3d",
                  perspective: "1000px",
                }}>
                <div className='flex items-start gap-4 mb-4'>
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
                      className='mb-2 font-bold text-xl'
                      style={{color: currentTheme.textSecondary}}>
                      {project.title}
                    </h3>
                    <p className='opacity-60 mb-4 text-sm'>{project.year}</p>
                  </div>
                </div>
                <ul className='space-y-2 opacity-80 mb-4 text-sm'>
                  {project.items.map((item, itemIdx) => (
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
                  {project.techs.map((tech, techIdx) => (
                    <motion.span
                      key={techIdx}
                      initial={{opacity: 0, scale: 0}}
                      whileInView={{opacity: 1, scale: 1}}
                      viewport={{once: true}}
                      transition={{
                        duration: 0.3,
                        delay: idx * 0.2 + techIdx * 0.05,
                        type: "spring",
                        stiffness: 200,
                      }}
                      whileHover={{
                        scale: 1.15,
                        rotate: [0, -5, 5, 0],
                        transition: {duration: 0.3},
                      }}
                      className='px-3 py-1 rounded-full text-xs cursor-default'
                      style={{
                        backgroundColor: currentTheme.accent + "20",
                        color: currentTheme.accent,
                      }}>
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className='px-6 md:px-20 py-20'>
        <div className='mx-auto max-w-4xl text-center'>
          <motion.h2
            initial={{opacity: 0, scale: 0.8}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true}}
            transition={{duration: 0.6}}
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
            href='mailto:satria0ibnu@gmail.com'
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

      {/* Footer */}
      <motion.footer
        initial={{opacity: 0}}
        whileInView={{opacity: 0.6}}
        viewport={{once: true}}
        transition={{duration: 0.8}}
        className='py-8 text-sm text-center'>
        <motion.p whileHover={{scale: 1.05, opacity: 1}}>
          Designed & Built by Satria Ibnu Pamungkas
        </motion.p>
        <motion.p className='mt-2' whileHover={{scale: 1.05, opacity: 1}}>
          0895-4229-78948 (WA)
        </motion.p>
      </motion.footer>
    </div>
  );
}
