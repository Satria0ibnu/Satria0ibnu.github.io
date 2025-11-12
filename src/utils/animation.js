// ==================== ANIMATION VARIANTS ====================

// Fade in from different directions
export const fadeInUp = {
  initial: {opacity: 0, y: 50},
  animate: {opacity: 1, y: 0},
  transition: {duration: 0.8},
};

export const fadeInDown = {
  initial: {opacity: 0, y: -50},
  animate: {opacity: 1, y: 0},
  transition: {duration: 0.8},
};

export const fadeInLeft = {
  initial: {opacity: 0, x: -100},
  animate: {opacity: 1, x: 0},
  transition: {duration: 0.8},
};

export const fadeInRight = {
  initial: {opacity: 0, x: 100},
  animate: {opacity: 1, x: 0},
  transition: {duration: 0.8},
};

// Scale animations
export const scaleIn = {
  initial: {opacity: 0, scale: 0.8},
  animate: {opacity: 1, scale: 1},
  transition: {duration: 0.6},
};

// 3D Card animations
export const card3D = {
  initial: {opacity: 0, scale: 0.8, rotateY: -30},
  animate: {opacity: 1, scale: 1, rotateY: 0},
  transition: {
    duration: 0.8,
    type: "spring",
    stiffness: 100,
  },
};

export const cardHover = {
  scale: 1.05,
  rotateY: 5,
  rotateX: 5,
  z: 50,
  transition: {duration: 0.3},
};

// Splash screen animations
export const splashTextAnimation = {
  initial: {scale: 0, rotate: -180},
  animate: {scale: 1, rotate: 0},
  transition: {
    type: "spring",
    stiffness: 100,
    damping: 15,
    duration: 1.5,
  },
};

// Stagger children animation
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Line draw animation
export const lineDrawAnimation = {
  initial: {width: 0},
  animate: {width: "100%"},
  transition: {duration: 1, delay: 0.3},
};

// Icon animations
export const iconRotate = {
  animate: {
    rotate: [0, 10, -10, 0],
    scale: [1, 1.1, 1],
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    repeatDelay: 2,
  },
};

export const iconFloat = {
  animate: {
    y: [0, -10, 0],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

// Button hover animations
export const buttonHover = {
  scale: 1.1,
  transition: {duration: 0.3},
};

export const buttonTap = {
  scale: 0.95,
};

// Skill badge animation
export const badgeAnimation = {
  initial: {opacity: 0, scale: 0},
  animate: {opacity: 1, scale: 1},
  transition: {
    duration: 0.3,
    type: "spring",
    stiffness: 200,
  },
};

export const badgeHover = {
  scale: 1.15,
  rotate: [0, -5, 5, 0],
  transition: {duration: 0.3},
};
