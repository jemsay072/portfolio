import React from 'react';
import { X } from 'lucide-react';

const MobileMenu = ({ menuOpen, closeMenu, handleNavClick, isActive  }) => {
  return (
    <>
      <ul
          className={`mobile-nav flex xl:hidden flex-col gap-4 py-20 px-10 fixed top-0 right-0 bottom-0 w-64 z-50 h-screen ${ menuOpen ? 'translate-x-0' : 'translate-x-full' }`}
          // style={{ transform: menuOpen ? 'translateX(0)' : 'translateX(16rem)' }}
          aria-label="Mobile navigation"
        >
          <button type='button' className='cursor-pointer absolute right-6 top-6' onClick={closeMenu} aria-label="Close menu">
            <X color='white'/>
          </button>
          <li>
            <a className={`mobile-nav-link ${isActive === 'home' ? 'active' : ''}`} onClick={() => handleNavClick('home')} href='#top'>Home</a></li>
          <li>
            <a className={`mobile-nav-link ${isActive === 'about' ? 'active' : ''}`} onClick={() => handleNavClick('about')} href='#about'>About Me</a></li>
          <li>
            <a className={`mobile-nav-link ${isActive === 'work' ? 'active' : ''}`} onClick={() => handleNavClick('work')} href='#work'>My Work</a></li>
          <li>
            <a className={`mobile-nav-link ${isActive === 'contact' ? 'active' : ''}`} onClick={() => handleNavClick('contact')} href='#contact'>Contact me</a></li>
        </ul>
    </>
  )
}

export default MobileMenu
