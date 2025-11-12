import React from "react";
import {motion, AnimatePresence} from "framer-motion";
import {splashTextAnimation} from "../utils/animation";

const SplashScreen = ({theme, currentTheme, onComplete}) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        className='z-50 fixed inset-0 flex justify-center items-center overflow-hidden transition-all duration-1000'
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
            {...splashTextAnimation}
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
};

export default SplashScreen;
