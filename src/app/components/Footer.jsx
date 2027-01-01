import React from 'react';
import Link from 'next/link';
import { Linkedin, Github, ArrowUpRight } from 'lucide-react';
import info from '../model/info';


const Footer = () => {
  const { contactInfo } = info;
  const currentYear = new Date().getFullYear();
  return (
    <footer id="footer" className="footer">
        {/* Main CTA */}
        <div className="footer-cta">
            <div className="footer-cta-content">
                <h2>
                    Let's Build Something
                    <br />
                    That Moves Business Forward.
                </h2>

                <p>
                    Building Digital Solutions That Drive Business Growth.
                </p>
            </div>

            <a href="#contact" className="footer-cta-button">
                Get in Touch
                <ArrowUpRight size={18} />
            </a>
        </div>

        {/* Footer Information */}
        <div className="footer-main">
            <div className="footer-brand">
                <h3>Jemson Sayre</h3>
                <p>Frontend Developer</p>
            </div>

            <div className="footer-navigation">
                <h4>Explore</h4>

                <ul>
                    <li><a href="#top">Home</a></li>
                    <li><a href="#about">About Me</a></li>
                    <li><a href="#work">My Work</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>

            <div className="footer-social">
                <h4>Connect</h4>

                <div className="footer-social-links">
                    <a
                        href={contactInfo.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={20} />
                    </a>

                    <a
                        href={contactInfo.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        <Github size={20} />
                    </a>
                </div>
            </div>
        </div>

        {/* Core Philosophy and Copyright */}
        <div className="footer-bottom">
            <div className="footer-philosophy">
                <p>Design for the client.</p>
                <p>Build for the business.</p>
                <p>Develop for scalability.</p>
            </div>

            <div className="footer-copyright">
                &copy; {currentYear} Jemson Sayre. All rights reserved.
            </div>
        </div>
    </footer>
  )
}

export default Footer
