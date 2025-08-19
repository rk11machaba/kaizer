"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Zap, Brain, Shield, Code, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--foreground)' }}>
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        background: 'linear-gradient(to bottom right, rgba(14, 165, 233, 0.05), transparent, rgba(6, 182, 212, 0.05))' 
      }} />
      
      <section style={{ position: 'relative', padding: '6rem 1.5rem', textAlign: 'center' }}>
        <div style={{ margin: '0 auto', maxWidth: '80rem' }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '5rem',
              height: '5rem',
              marginBottom: '2rem',
              borderRadius: '1rem',
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              boxShadow: '0 20px 25px -5px rgba(14, 165, 233, 0.25)'
            }}>
              <Bot style={{ width: '3rem', height: '3rem', color: 'white' }} />
            </div>
            
            <h1 style={{ 
              fontSize: 'clamp(3rem, 8vw, 6rem)', 
              fontWeight: 'bold', 
              marginBottom: '2rem',
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Kaizer
            </h1>
            
            <p style={{ 
              fontSize: 'clamp(1.25rem, 3vw, 2rem)', 
              color: 'var(--muted-foreground)', 
              marginBottom: '3rem', 
              maxWidth: '48rem', 
              margin: '0 auto 3rem' 
            }}>
              Professional AI Assistant powered by advanced NLP, ready to help with technical questions, project discussions, and more.
            </p>
            
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '1rem', 
              marginBottom: '4rem' 
            }}>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass"
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '9999px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem' 
                }}
              >
                <div style={{ 
                  width: '0.5rem', 
                  height: '0.5rem', 
                  backgroundColor: '#10b981', 
                  borderRadius: '50%', 
                  animation: 'pulse 2s infinite' 
                }} />
                <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Online Now</span>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass"
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '9999px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem' 
                }}
              >
                <Zap style={{ width: '1rem', height: '1rem', color: 'var(--primary)' }} />
                <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Instant Response</span>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass"
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '9999px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem' 
                }}
              >
                <Brain style={{ width: '1rem', height: '1rem', color: '#8b5cf6' }} />
                <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>AI Powered</span>
              </motion.div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'linear-gradient(to right, var(--primary), var(--accent))',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: 'var(--radius)',
                fontWeight: '600',
                fontSize: '1.125rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 15px -3px rgba(14, 165, 233, 0.25)'
              }}
            >
              Click the chat button to start →
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section style={{ position: 'relative', padding: '6rem 1.5rem' }}>
        <div style={{ margin: '0 auto', maxWidth: '80rem' }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 style={{ 
              fontSize: 'clamp(2rem, 5vw, 3rem)', 
              fontWeight: 'bold', 
              marginBottom: '1.5rem',
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Professional Features
            </h2>
            <p style={{ 
              fontSize: '1.125rem', 
              color: 'var(--muted-foreground)', 
              maxWidth: '32rem', 
              margin: '0 auto' 
            }}>
              Experience cutting-edge AI assistance with enterprise-grade capabilities
            </p>
          </motion.div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            {[
              {
                icon: <Code style={{ width: '2rem', height: '2rem' }} />,
                title: "Technical Expertise",
                description: "Deep knowledge of React, Next.js, TypeScript, and modern web technologies",
                gradient: "linear-gradient(to right, var(--primary), var(--accent))"
              },
              {
                icon: <Brain style={{ width: '2rem', height: '2rem' }} />,
                title: "Context Awareness",
                description: "Understands conversation context to provide relevant and accurate responses",
                gradient: "linear-gradient(to right, #8b5cf6, #ec4899)"
              },
              {
                icon: <Shield style={{ width: '2rem', height: '2rem' }} />,
                title: "Secure & Private",
                description: "Your conversations are private and secure with enterprise-grade protection",
                gradient: "linear-gradient(to right, #10b981, #14b8a6)"
              },
              {
                icon: <Zap style={{ width: '2rem', height: '2rem' }} />,
                title: "Lightning Fast",
                description: "Optimized for instant responses with zero latency",
                gradient: "linear-gradient(to right, #f59e0b, #f97316)"
              },
              {
                icon: <Sparkles style={{ width: '2rem', height: '2rem' }} />,
                title: "Smart Actions",
                description: "Quick actions, file downloads, and direct integrations",
                gradient: "linear-gradient(to right, #ec4899, #f43f5e)"
              },
              {
                icon: <Bot style={{ width: '2rem', height: '2rem' }} />,
                title: "Always Learning",
                description: "Continuously improving to provide better assistance",
                gradient: "linear-gradient(to right, #6366f1, #3b82f6)"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass glass-hover"
                style={{ padding: '2rem', borderRadius: 'var(--radius)' }}
              >
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  borderRadius: 'var(--radius)',
                  background: feature.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  color: 'white',
                  transition: 'transform 0.3s ease'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>
                  {feature.title}
                </h3>
                <p style={{ color: 'var(--muted-foreground)' }}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ 
        position: 'relative', 
        padding: '3rem 1.5rem', 
        borderTop: '1px solid var(--border)' 
      }}>
        <div style={{ margin: '0 auto', maxWidth: '80rem' }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '2rem' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: 'var(--radius)',
                background: 'linear-gradient(to right, var(--primary), var(--accent))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
              </div>
              <span style={{ fontWeight: '600', fontSize: '1.125rem' }}>Kaizer Chat</span>
            </div>
            
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '2rem',
              textAlign: 'center' 
            }}>
              <a 
                href="mailto:machabarotshidzwakaizer@gmail.com"
                style={{ 
                  color: 'var(--muted-foreground)', 
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.2s ease'
                }}
                onMouseOver={(e) => (e.target as HTMLElement).style.color = 'var(--primary)'}
                onMouseOut={(e) => (e.target as HTMLElement).style.color = 'var(--muted-foreground)'}
              >
                📧 machabarotshidzwakaizer@gmail.com
              </a>
              
              <a 
                href="https://machabakaizer.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  color: 'var(--muted-foreground)', 
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.2s ease'
                }}
                onMouseOver={(e) => (e.target as HTMLElement).style.color = 'var(--primary)'}
                onMouseOut={(e) => (e.target as HTMLElement).style.color = 'var(--muted-foreground)'}
              >
                💼 Portfolio
              </a>
              
              <a 
                href="https://github.com/rk11machaba"
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  color: 'var(--muted-foreground)', 
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.2s ease'
                }}
                onMouseOver={(e) => (e.target as HTMLElement).style.color = 'var(--primary)'}
                onMouseOut={(e) => (e.target as HTMLElement).style.color = 'var(--muted-foreground)'}
              >
                🐙 GitHub
              </a>
            </div>
            
            <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
              © 2024 Kaizer Chat. Built with Next.js & TypeScript.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}