import React from 'react';
import { WorkBadge } from './WorkBadge';
import { ArrowRight } from 'lucide-react';
import { motion } from "motion/react"


const Work = ({isDarkMode, data}) => {

    const getExcerpt = (text, limit = 100) => {
        if(!text) return '';

        return text.length > limit ? `${text.slice(0, limit).trim()}...` : text;
    };

    return (
        <motion.section
            initial={{opacity: 0}}
            whileInView={{opacity: 1}}
            transition={{ duration: 1 }} 
            id="work" 
            className="w-full px-[12%] py-10 scroll-mt-20 bg-gray-50 dark:bg-gray-800"
        >
            <div className='container mx-auto'>
                    <motion.h4 
                    initial={{y: -20, opacity: 0}}
                    whileInView={{y: 0, opacity: 1}}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    className="mb-2 text-center text-lg text-gray-900 dark:text-white">My Portfolio</motion.h4>
                <motion.h2
                initial={{y: -20, opacity: 0}}
                whileInView={{y: 0, opacity: 1}}
                transition={{ duration: 0.5, delay: 0.5 }} 
                    className="text-5xl text-center dark:text-white">My latest work</motion.h2>
                <motion.p 
                    initial={{opacity: 0}}
                    whileInView={{ opacity: 1}}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="text-center max-w-2xl mx-auto mt-5 mb-12 dark:text-white"> Here are a few projects I&apos;ve worked on recently. Want to see more? Email Me</motion.p>

                <motion.div 
                    initial={{opacity: 0}}
                    whileInView={{opacity: 1}}
                    transition={{ duration: 0.9, delay: 0.6 }}
                    className='grid grid-cols-auto md:grid-cols-2 lg:grid-cols-4 my-10 gap-5'>
                    {data.map(({title, desc, img, link, status, tech}, ind) => (
                        <div key={ind} 
                            className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group'
                            style={{backgroundImage: `url(${img.src})`}}>
                            {status === 'active' ? (
                                <div className="
                    flex flex-col absolute inset-0
                    visible opacity-100
                    lg:invisible lg:opacity-0
                    lg:group-hover:visible lg:group-hover:opacity-100
                    w-full h-full
                    text-center justify-center items-center
                    p-4 sm:p-6
                    rounded-lg
                    bg-sky-200/95 dark:bg-slate-800/95
                    gap-3
                    transition-all duration-300
                ">
                                <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
                                    {title}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    {getExcerpt(desc, 100)}
                                </p>

                                <div className="flex flex-wrap justify-center gap-2 mt-2">
                                    <WorkBadge data={tech}/>
                                </div>

                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 dark:text-sky-300 border border-blue-500 py-1 px-6 sm:px-8 rounded-full hover:bg-sky-500 hover:border-sky-500 hover:text-white duration-100"
                                >
                                    View Project
                                </a>
                            </div>

                            ) : (
                                <div className='flex flex-col absolute w-full h-full text-center justify-center items-center p-10 rounded-lg bg-gray-600 opacity-70'>
                                    <span className='border rounded-lg p-1 transform rotate-3 uppercase text-2xl text-red-300'>Coming soon</span>
                                </div>
                            )}
                        </div>
                    ))}
                </motion.div>
                <a href="#" className="hidden w-max items-center justify-center gap-2 border-[0.5px] rounded-full py-3 px-10 mx-auto my-20 hover:border-gray-300 duration-500 border-gray-700 text-gray-700 hover:bg-gray-300 dark:text-stone-50 dark:border-stone-50 dark:hover:text-gray-300">
                    Show more <ArrowRight />
                </a>
            </div>
        </motion.section>
    )
}

export default Work
