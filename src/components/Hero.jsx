
import React from 'react'
import {
    FaGithub,
    FaInstagram,
    FaLinkedin,
    FaYoutube
} from 'react-icons/fa'

import hero from '../assets/hero.png'
import resume from '../assets/Sony_Resume_.pdf'
import { Mail } from 'lucide-react'
import { DownloadIcon } from 'lucide-react'


const Hero = ({darkMode}) => {

    const socialIcons = [
        { icon: FaInstagram, alt: 'Instagram', link: '#' },
        { icon: FaGithub, alt: 'GitHub', link: '#' },
        { icon: FaYoutube, alt: 'Youtube', link: '#' },
        { icon: FaLinkedin, alt: 'Linkedin', link: '#' },
    ]

    return (
        <section
            id="home"
            className="min-h-screen flex items-center relative overflow-hidden"
        >

            <div className="container mx-auto px-4 sm:px-8 lg:px-14 py-22 lg:py-12 lg:-mt-14 relative z-10">

                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

                    {/* LEFT SIDE - PROFILE IMAGE */}
                    <div
                        className="lg:w-2/5 w-full flex justify-center"
                        data-aos="fade-right"
                    >

                        <div className="relative group">

                            {/* Red Glow */}
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600 to-red-800 blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

                            {/* Outer Circle */}
                            <div className="absolute inset-[-25px] rounded-full border-2 border-red-500/20"></div>

                            {/* Inner Circle */}
                            <div className="absolute inset-[-12px] rounded-full border-2 border-red-500/30"></div>

                            {/* Image Container */}
                            <div className="relative w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full flex items-center justify-center overflow-hidden">

                                <img
                                    src={hero}
                                    alt="Sony Joseph"
                                    className="w-full h-full object-contain object-bottom relative z-10 transition-transform duration-500 group-hover:scale-105"
                                />

                            </div>

                        </div>

                    </div>


                    {/* RIGHT SIDE - INTRODUCTION */}
                    <div
                        className="lg:w-3/5 w-full flex flex-col items-center lg:items-start text-center lg:text-left"
                        data-aos="fade-left"
                    >

                        {/* Availability */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">

                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>

                            <span className={`text-sm font-medium ${
                                darkMode ? 'text-red-300' : 'text-red-700'
                            }`}>
                                Available for work
                            </span>

                        </div>


                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 dark:text-white text-gray-900">
                            Hi, I'm <span className="text-red-600 dark:text-red-300">Sony Joseph</span>
                        </h1>


                        {/* Role */}
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-5">
                            MERN Stack Developer
                        </h2>


                        {/* Description */}
                        <p className={`text-base sm:text-lg leading-relaxed max-w-xl mb-6 ${
                            darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                            A passionate Information Technology graduate and MERN Stack Developer
                            with an interest in building responsive, dynamic, and user-friendly
                            web applications. Skilled in React, Node.js, Express.js, and MongoDB,
                            with a passion for creating meaningful digital experiences.
                        </p>


                        {/* Social Icons */}
                        <div className={`flex gap-5 mb-8 ${
                                darkMode ? 'text-gray-300' : 'text-gray-600'
                            }`}>

                            {socialIcons.map((social, index) => {
                                const Icon = social.icon

                                return (
                                    <a
                                        key={index}
                                        href={social.link}
                                        aria-label={social.alt}
                                        className="text-2xl text-gray-300 hover:text-red-400 transition-colors duration-300"
                                    >
                                        <Icon />
                                    </a>
                                )
                            })}

                        </div>


                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4 justify-center lg:justify-start">

                            <a
                                href={resume}
                                download="Sony_Joseph_Resume.pdf"
                                className="px-7 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold transition-all duration-300"
                            >
                                <DownloadIcon size={18}/>
                                Download RESUME
                            </a>

                            <a
                                href="#contact"
                                className="px-7 py-3 border-2 border-red-500 text-red-200 bg-red-600 hover:bg-red-700 hover:text-white rounded-full font-semibold transition-all duration-300"
                            >
                                <Mail size={18}/>
                                Hire Me
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Hero
