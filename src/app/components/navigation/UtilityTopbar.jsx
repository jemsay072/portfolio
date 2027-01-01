import React from 'react';
import info from '../../model/info';

import { Mail, Linkedin, Github } from 'lucide-react';

const { contactInfo } = info;

const UtilityTopbar = () => {
  return (
    <div className='utility-topbar'>
      <a
        href={`mailto:${contactInfo.email}`}
        className='utility-link'
      >
        <Mail size={15} />
        <span>{contactInfo.email}</span>
      </a>
      {/** Social Links */}
      <div className='flex items-center gap-5'>
        <a 
            href={contactInfo?.social?.linkedin}
            className='utility-link'
            target='_blank'
            rel='noopener noreferrer'
            aria-label="LinkedIn profile"
        >
            <Linkedin size={16} />
        </a>
        <a
            className='utility-link'
            href={contactInfo?.social?.github}
            target='_blank'
            rel='noopener noreferrer'
            aria-label="Github profile"
        >
            <Github size={16} />
        </a>
      </div>
    </div>
  )
}

export default UtilityTopbar
