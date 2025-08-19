'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Mail, Heart, Code } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Portfolio',
      url: 'https://machabakaizer.vercel.app',
      icon: ExternalLink,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/rk11machaba',
      icon: Github,
    },
    {
      name: 'Email',
      url: 'mailto:machabarotshidzwakaizer@gmail.com',
      icon: Mail,
    },
  ];

  const skills = [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'AI/ML'
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="feature-icon bg-gradient-to-br from-indigo-500 to-purple-500">
            <Code className="text-white" size={24} />
          </div>
          <h3 className="text-2xl font-bold">Machaba Kaizer</h3>
        </div>
        
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Full-Stack Developer & AI Enthusiast passionate about creating innovative 
          digital experiences. Built this intelligent chatbot system to showcase modern 
          web technologies and conversational AI capabilities.
        </p>
        
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 
                       dark:border-gray-700 rounded-full text-sm font-medium
                       hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="social-links">
          {socialLinks.map((link) => (
            <Link
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <link.icon size={20} />
              <span>{link.name}</span>
              <ExternalLink size={16} className="opacity-50" />
            </Link>
          ))}
        </div>
        
        <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span>Made with</span>
              <Heart size={16} className="text-red-500" />
              <span>by Machaba Kaizer</span>
            </div>
            
            <div className="text-center md:text-right">
              <p className="mb-1">
                © {currentYear} Kaizer Chatbot System. All rights reserved.
              </p>
              <p className="text-sm opacity-75">
                Powered by Next.js, TypeScript & AI Innovation
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}