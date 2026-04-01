"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import profilePic from "@/assets/dp.jpeg";

export function HeroSection() {
  return (
    <section id="home" className="relative py-20 md:py-32 overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-950/30 dark:via-gray-900 dark:to-purple-950/30 -z-10"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-300/20 dark:bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-300/20 dark:bg-indigo-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-10 left-20 w-60 h-60 bg-blue-300/20 dark:bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-6 py-2 mb-6 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/40 dark:to-purple-900/40 text-indigo-800 dark:text-indigo-300 rounded-full text-sm font-medium shadow-lg"
            >
              ✨ Welcome to my portfolio
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Hi, I&apos;m{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                Nurcholis Ahmad Syarif
              </span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-4 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Software Engineer
            </motion.p>
            <motion.p
              className="text-lg text-indigo-600 dark:text-indigo-400 mb-8 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Frontend Developer & System Engineer
            </motion.p>
            <motion.p
              className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Specializing in translating UI/UX designs into responsive,
              user-friendly applications using React, React Native, Node.js,
              Vue.js, and Next.js. Passionate about technology and digital
              innovation with hands-on experience in frontend and mobile
              development.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-4 px-8 rounded-full transition-all shadow-lg hover:shadow-xl hover:shadow-indigo-500/25 dark:shadow-indigo-700/30 transform hover:-translate-y-1"
              >
                Let&apos;s Work Together
              </a>
              <a
                href="#projects"
                className="bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 font-medium py-4 px-8 rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                View My Work
              </a>
            </motion.div>
          </div>
          <div className="md:w-1/2 flex justify-center z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="relative w-72 h-72 md:w-96 md:h-96"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl transform rotate-6 shadow-2xl"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-3xl transform -rotate-6 shadow-2xl"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl flex items-center justify-center">
                <Image
                  src={profilePic}
                  alt="Profile Picture"
                  className="w-full h-full object-cover rounded-3xl"
                  priority
                />
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full animate-bounce delay-1000"></div>
                <div className="absolute top-1/4 -left-6 w-4 h-4 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
