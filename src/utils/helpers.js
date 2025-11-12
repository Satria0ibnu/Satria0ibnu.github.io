// ==================== THEME UTILITIES ====================

/**
 * Get theme colors based on theme name
 */
export const getThemeColors = (theme, themes) => {
  return themes[theme] || themes.dark;
};

/**
 * Toggle between themes
 */
export const toggleTheme = (currentTheme) => {
  return currentTheme === "dark" ? "pastel" : "dark";
};

/**
 * Save theme to localStorage
 */
export const saveThemeToStorage = (theme) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("portfolio-theme", theme);
  }
};

/**
 * Load theme from localStorage
 */
export const loadThemeFromStorage = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("portfolio-theme") || "dark";
  }
  return "dark";
};

// ==================== DATE UTILITIES ====================

/**
 * Format date period
 */
export const formatPeriod = (startDate, endDate) => {
  if (!startDate) return "";
  if (!endDate) return `${startDate} - Present`;
  return `${startDate} - ${endDate}`;
};

/**
 * Calculate duration between dates
 */
export const calculateDuration = (startDate, endDate) => {
  // Simple implementation for month-based dates
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());

  if (months < 12) {
    return `${months} month${months !== 1 ? "s" : ""}`;
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (remainingMonths === 0) {
    return `${years} year${years !== 1 ? "s" : ""}`;
  }

  return `${years} year${years !== 1 ? "s" : ""} ${remainingMonths} month${
    remainingMonths !== 1 ? "s" : ""
  }`;
};

// ==================== STRING UTILITIES ====================

/**
 * Truncate text to specified length
 */
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

/**
 * Generate slug from text
 */
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
};

// ==================== ARRAY UTILITIES ====================

/**
 * Chunk array into smaller arrays
 */
export const chunkArray = (array, size) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

/**
 * Sort items by date (newest first)
 */
export const sortByDate = (items, dateField = "startDate", order = "desc") => {
  return [...items].sort((a, b) => {
    const dateA = new Date(a[dateField]);
    const dateB = new Date(b[dateField]);
    return order === "desc" ? dateB - dateA : dateA - dateB;
  });
};

/**
 * Filter featured items
 */
export const getFeaturedItems = (items) => {
  return items.filter((item) => item.featured);
};

// ==================== VALIDATION UTILITIES ====================

/**
 * Check if URL is valid
 */
export const isValidUrl = (url) => {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Check if email is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// ==================== SCROLL UTILITIES ====================

/**
 * Smooth scroll to element
 */
export const smoothScrollTo = (elementId) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({behavior: "smooth", block: "start"});
  }
};

/**
 * Scroll to top
 */
export const scrollToTop = () => {
  window.scrollTo({top: 0, behavior: "smooth"});
};
