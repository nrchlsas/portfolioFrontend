'use client';

import { motion } from 'framer-motion';
import { experienceData } from '@/data/portfolioData';
import { useEffect, useState } from 'react';
import { createCRUD } from '@/service/SkillService';

const experienceAPI = createCRUD("/experience");

interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  created_at: string;
  updated_at: string;
}



export function ExperienceSection() {
  const [experience, setExperience] = useState<Experience[]>([]);
  
  useEffect(() => {
    experienceAPI
      .getAll()
      .then((data) => {
        setExperience(data.data || []);
      })
      .catch((error) => {
        console.error("Error fetching experience:", error);
      });
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <h3 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-white">Experience</h3>
      <div className="space-y-8">
        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex items-start space-x-4"
          >
            <div className="w-4 h-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-gray-800 dark:text-white">{exp.title}</h4>
              <p className="text-indigo-600 dark:text-indigo-400 font-medium">{exp.company}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{exp.period}</p>
              <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
