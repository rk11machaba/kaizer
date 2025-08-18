'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Mail, Heart, Code, Zap } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Portfolio',
      url: 'https://machabakaizer.vercel.app',
      icon: ExternalLink,
      color: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/machabakaizer',
      icon: Github,
      color: 'text-gray-700 dark:text-gray-300',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/machabakaizer',
      icon: Linkedin,
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      name: 'Email',
      url: 'mailto:hello@machabakaizer.com',
      icon: Mail,
      color: 'text-red-600 dark:text-red-400',
    },
  ];

  const skills = [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'AI/ML'
  ];

  return (
    <footer className="relative mt-20 bg-gradient-to-br from-slate-50 via-white to-indigo-50 
                     dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 border-t 
                     border-slate-200 dark:border-slate-700">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 
                    dark:from-indigo-400/5 dark:to-purple-400/5" />
      
      {/* Floating Orbs */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-indigo-400/20 
                    to-purple-400/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-purple-400/20 
                    to-pink-400/20 rounded-full blur-xl animate-float stagger-delay-300" />
      
      <div className="relative container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Content */}
          <div className="grid lg:grid-cols-12 gap-12 mb-16">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 
                              rounded-xl flex items-center justify-center animate-breathe">
                  <Code size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold gradient-text">Macha Kaizer</h3>
              </div>
              
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Full-Stack Developer & AI Enthusiast passionate about creating innovative 
                digital experiences. Specialized in modern web technologies and intelligent 
                chatbot systems like this one you're interacting with.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="px-3 py-1.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm 
                             border border-indigo-200 dark:border-indigo-800 rounded-full 
                             text-sm font-medium text-slate-700 dark:text-slate-300 
                             hover:bg-indigo-50 dark:hover:bg-indigo-900/30 
                             hover:border-indigo-300 dark:hover:border-indigo-700
                             transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            
            {/* Stats & Links Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-6"
            >
              {/* Project Stats */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="glass-card rounded-2xl p-6 text-center group hover:scale-105 
                              transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 
                                rounded-full flex items-center justify-center mx-auto mb-3
                                group-hover:animate-pulse-glow">
                    <Zap size={24} className="text-white" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Projects Built</div>
                </div>
                
                <div className="glass-card rounded-2xl p-6 text-center group hover:scale-105 
                              transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 
                                rounded-full flex items-center justify-center mx-auto mb-3
                                group-hover:animate-pulse-glow">
                    <Heart size={24} className="text-white" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">3+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="glass-card rounded-2xl p-6">
                <h4 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">
                  Let's Connect
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/50 
                                 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-700 
                                 border border-slate-200 dark:border-slate-700 
                                 hover:border-indigo-300 dark:hover:border-indigo-600
                                 transition-all duration-300 group"
                      >
                        <link.icon size={20} className={link.color} />
                        <span className="font-medium text-slate-700 dark:text-slate-300 
                                       group-hover:text-slate-900 dark:group-hover:text-slate-100">
                          {link.name}
                        </span>
                        <ExternalLink size={16} className="ml-auto opacity-0 group-hover:opacity-100 
                                                        transition-opacity text-slate-400" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-between 
                     pt-8 border-t border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <span className="text-slate-600 dark:text-slate-400">Made with</span>
              <Heart size={16} className="text-red-500 animate-pulse" />
              <span className="text-slate-600 dark:text-slate-400">by Macha Kaizer</span>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-1">
                © {currentYear} Kaizer Chatbot System. All rights reserved.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Powered by Next.js, TypeScript & AI Innovation
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}