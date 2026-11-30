
import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { ArrowUp } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className='border-t border-red-200 dark:border-zinc-800
        bg-gradient-to-br from-red-100 to-white
        dark:from-red-950 dark:to-black py-8'>

            <div className="container mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between
                items-center gap-6">

                    {/* Logo and Description */}
                    <div className="text-center md:text-left">
                        <h3 className='text-xl text-red-500 font-bold 
                        dark:text-red-400'>
                            Sony Joseph
                        </h3>
                        <p className='text-sm text-gray-600 dark:text-gray-400 mt-1'>
                            MERN Stack Developer
                        </p>
                        <p className='text-xs text-gray-500 dark:text-gray-500 mt-1'>
                            Building modern and user-friendly web applications.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex flex-wrap justify-center gap-5 text-sm
                    text-gray-700 dark:text-gray-300">
                        <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
                        <a href="#about" className="hover:text-red-500 transition-colors">About</a>
                        <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
                        <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
                        <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-5">
                        <a
                            href="https://github.com/sonyjoshy"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors">
                            <FaGithub size={22} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/sonyjoseph2004/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-gray-700 dark:text-gray-300 hover:text-red-500 transition-colors">
                            <FaLinkedin size={22} />
                        </a>
                    </div>

                </div>

                <div className="border-t border-red-200 dark:border-zinc-800
                mt-7 pt-5 flex flex-col sm:flex-row justify-between
                items-center gap-3">

                    <p className="text-xs text-gray-600 dark:text-gray-400">
                        © {currentYear} Sony Joseph. All rights reserved.
                    </p>

                    <a href="#home"
                    className="flex items-center gap-2 text-xs
                    text-gray-600 dark:text-gray-400 hover:text-red-500
                    transition-colors">
                        Back to Top <ArrowUp size={15} />
                    </a>

                </div>

            </div>
        </footer>
    )
}

export default Footer
