'use client';

import { motion } from 'framer-motion';
import { servicesData } from '@/data/portfolioData';

import { useEffect, useState } from 'react';
import { createCRUD } from '@/service/SkillService';

const serviceAPI = createCRUD("/services");

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  dark_gradient: string;
  bg_gradient: string;
  created_at: string;
  updated_at: string;
}


export function AboutSection() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    serviceAPI
      .getAll()
      .then((data) => {
        setServices(data.data || []);
      })
      .catch((error) => {
      });
  }, []);
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 mb-4 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-300 rounded-full text-sm font-medium">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
              Passionate About Technology & Digital Innovation
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
              I am a software engineer with hands-on experience in frontend and mobile development. I specialize in translating UI/UX designs into responsive, user-friendly applications using React, React Native, Node.js, Vue.js, and Next.js. I thrive in collaborative environments, enjoy solving complex problems, and am committed to delivering reliable and scalable solutions. Passionate about technology and digital innovation, I am eager to grow within dynamic teams and contribute to impactful products.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`text-center p-6 bg-gradient-to-br ${service.gradient} ${service.dark_gradient} rounded-xl`}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.bg_gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-white text-2xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
