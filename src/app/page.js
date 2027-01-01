'use client'
import {useState, useEffect} from "react";
import Hero from "./components/Hero";
import Navbar from "./components/navigation/Navbar";
import About from "./components/About";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import info from './model/info';
import UtilityTopbar from "./components/navigation/UtilityTopbar";

export default function Home() {

  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const preferenceDarkMode = localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const timer = setTimeout(() => {
      setIsDarkMode(preferenceDarkMode);
    }, 0);

    return () => clearTimeout(timer);

  }, []);

  useEffect(() => {
    if(isDarkMode){
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    }else{
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }
    
  }, [isDarkMode])

  return (
    <main>
      <UtilityTopbar />
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} data={info?.logo} />
      <Hero data={info?.Hero} />
      <About data={info?.combinedAbout} />
      <Work data={info?.workData} />
      <Contact />
      <Footer />
    </main>
  );
}
