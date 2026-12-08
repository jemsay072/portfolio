'use client'
import {useState, useEffect} from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import infoList from './model/info'


export default function Home() {

  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // if(localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)){
    //   setIsDarkMode(true)
    // }else{
    //   setIsDarkMode(false)
    // }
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
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} data={infoList?.logo} />
      <Hero isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} data={infoList?.Hero} />
      <About isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} data={infoList?.combinedAbout} />
      <Work isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} data={infoList?.workData} />
      <Contact isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Footer isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
    </main>
  );
}
