import React from "react";
import {motion} from "framer-motion";

const Footer = ({personalInfo}) => {
  return (
    <motion.footer
      initial={{opacity: 0}}
      whileInView={{opacity: 0.6}}
      viewport={{once: true}}
      transition={{duration: 0.8}}
      className='py-8 text-sm text-center'>
      <motion.p whileHover={{scale: 1.05, opacity: 1}}>
        Designed & Built by {personalInfo.name}
      </motion.p>
      <motion.p className='mt-2' whileHover={{scale: 1.05, opacity: 1}}>
        {personalInfo.phone} (WA)
      </motion.p>
    </motion.footer>
  );
};

export default Footer;
