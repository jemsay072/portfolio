import Image from 'next/image'
import React, { useState, useEffect } from 'react';
import { AlignRight, Eclipse, HandMetal, Sun } from 'lucide-react';

import MobileMenu from './MobileMenu';

const Navbar = ({ isDarkMode, setIsDarkMode, data }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isActive, setIsActive] = useState('home');

  const logo = data?.src?.src || data?.src || "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Observer
  useEffect(() => {
  const sections = ['top', 'about', 'work', 'contact'];

  const handleActiveSection = () => {
    const scrollPosition = window.scrollY + window.innerHeight * 0.35;

    // If the user reaches the bottom of the page,
    // activate the Contact navigation.
    const isAtBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 5;

    if (isAtBottom) {
      setIsActive('contact');
      return;
    }

    let currentSection = 'home';

    sections.forEach((sectionId) => {
      const section = document.getElementById(sectionId);

      if (section && section.offsetTop <= scrollPosition) {
        currentSection =
          sectionId === 'top' ? 'home' : sectionId;
      }
    });

    setIsActive(currentSection);
  };

  window.addEventListener('scroll', handleActiveSection);

  // Check the current section immediately on page load.
  handleActiveSection();

  return () => {
    window.removeEventListener('scroll', handleActiveSection);
  };
}, []);

  const closeMenu = () => setMenuOpen(false);
  const openMenu = () => setMenuOpen(true);

  const handleNavClick = (section) => {
    setIsActive(section);
    closeMenu();
  };

  return (
    <>
      <nav className={`sticky top-0 w-full py-4 px-4 md:px-8 z-50 transition duration-500 ${
      isScroll ? 'nav-scrolled' : 'nav-default'}`}>
        <div className='container mx-auto flex items-center justify-between'>
          <a href='#top' className='flex items-center' onClick={() => setIsActive('home')}>
            <Image
              alt='Jemson Logo'
              src={logo}
              width={145}
              height={70}
              className='w-28 cursor-pointer'
              priority={true}
            />
          </a>
          <ul className='hidden xl:flex items-center gap-6 lg:gap-8 px-12 py-3'>
            <li className={isActive === 'home' ? 'transform transition duration-500 scale-110' : 'transform transition duration-500 hover:scale-110'} onClick={() => setIsActive('home')}>
              <a className={`nav-link ${isActive === 'home' ? 'active' : ''}`} href='#top'>Home</a>
            </li>
            <li className={isActive === 'about' ? 'transform transition duration-500 scale-110' : 'transform transition duration-500 hover:scale-110'} onClick={() => setIsActive('about')}>
              <a className={`nav-link ${isActive === 'about' ? 'active' : ''}`} href='#about'>About Me</a>
            </li>
            <li className={isActive === 'work' ? 'transform transition duration-500 scale-110' : 'transform transition duration-500 hover:scale-110'} onClick={() => setIsActive('work')}>
              <a className={`nav-link ${isActive === 'work' ? 'active' : ''}`}
              href='#work'>My Work</a>
            </li>
            <li className={isActive === 'contact' ? 'transform transition duration-500 scale-110' : 'transform transition duration-500 hover:scale-110'} onClick={() => setIsActive('contact')}>
              <a className={`nav-link ${isActive === 'contact' ? 'active' : ''}`}
              href='#contact'>Contact me</a>
            </li>
          </ul>
          <div className='flex items-center gap-4'>
            <a
                className="btn-nav hidden xl:flex"
                href="#contact"
                onClick={() => setIsActive('contact')}
            >
                Say hello <HandMetal />
            </a>
            <button onClick={() => setIsDarkMode(prev => !prev)} className="cursor-pointer" aria-label="Toggle dark mode">
              {isDarkMode ? <Eclipse color='white' /> : <Sun color='white' />}
            </button>
            <button className='block xl:hidden ml-3' onClick={openMenu} aria-label="Open menu">
              <AlignRight color='white' />
            </button>
          </div>
        </div>
        {/* Mobile Side Menu */}
        <MobileMenu menuOpen={menuOpen} closeMenu={closeMenu} handleNavClick={handleNavClick } isActive={isActive} />
      </nav>
    </>
  )
}

export default Navbar