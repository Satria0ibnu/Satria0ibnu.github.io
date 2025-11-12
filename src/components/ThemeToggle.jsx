import React from "react";
import {motion} from "framer-motion";
import {Moon, Sun} from "lucide-react";

const ThemeToggle = ({theme, onToggle, currentTheme}) => {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{scale: 1.2, rotate: 180}}
      whileTap={{scale: 0.9}}
      className='top-6 right-6 z-50 fixed shadow-lg p-3 rounded-full'
      style={{
        backgroundColor: currentTheme.bgSecondary,
        color: currentTheme.accent,
        boxShadow: `0 4px 20px ${currentTheme.accent}30`,
      }}
      aria-label='Toggle theme'>
      <motion.div
        initial={{rotate: 0}}
        animate={{rotate: theme === "dark" ? 0 : 360}}
        transition={{duration: 0.5}}>
        {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
