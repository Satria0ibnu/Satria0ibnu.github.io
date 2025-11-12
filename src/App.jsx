import React, {useState, useEffect} from "react";
import SplashScreen from "./components/SplashScreen";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import {
  personalInfo,
  socialLinks,
  education,
  technicalSkills,
  softSkills,
  experiences,
  projects,
  themes,
  animationSettings,
} from "./utils/data";
import {
  getThemeColors,
  toggleTheme as toggleThemeUtil,
  saveThemeToStorage,
  loadThemeFromStorage,
} from "./utils/helpers";

export default function Portfolio() {
  const [showSplash, setShowSplash] = useState(true);
  const [theme, setTheme] = useState("dark");

  const currentTheme = getThemeColors(theme, themes);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = loadThemeFromStorage();
    setTheme(savedTheme);
  }, []);

  // Handle splash screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, animationSettings.splashScreenDuration);
    return () => clearTimeout(timer);
  }, []);

  // Toggle theme handler
  const handleToggleTheme = () => {
    const newTheme = toggleThemeUtil(theme);
    setTheme(newTheme);
    saveThemeToStorage(newTheme);
  };

  // Splash Screen
  if (showSplash) {
    return <SplashScreen theme={theme} currentTheme={currentTheme} />;
  }

  return (
    <div
      className='min-h-screen transition-all duration-500'
      style={{backgroundColor: currentTheme.bg, color: currentTheme.text}}>
      {/* Theme Toggle Button */}
      <ThemeToggle theme={theme} onToggle={handleToggleTheme} currentTheme={currentTheme} />

      {/* Hero Section */}
      <Hero personalInfo={personalInfo} socialLinks={socialLinks} currentTheme={currentTheme} />

      {/* About Section */}
      <About
        education={education}
        technicalSkills={technicalSkills}
        softSkills={softSkills}
        currentTheme={currentTheme}
      />

      {/* Experience Section */}
      <Experience experiences={experiences} currentTheme={currentTheme} />

      {/* Projects Section */}
      <Projects projects={projects} currentTheme={currentTheme} />

      {/* Contact Section */}
      <Contact personalInfo={personalInfo} currentTheme={currentTheme} />

      {/* Footer */}
      <Footer personalInfo={personalInfo} />
    </div>
  );
}
