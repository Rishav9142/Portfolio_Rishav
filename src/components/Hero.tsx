import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 250]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const springEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '700px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background ambient radial blur */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60vw',
          height: '60vw',
          maxWidth: '800px',
          maxHeight: '800px',
          background: 'radial-gradient(circle, rgba(255, 77, 0, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Main Massive Center Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 10,
          y,
          opacity,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0 20px',
        }}
      >
        {/* RISHAV */}
        <div style={{ position: 'relative' }}>
          <h1
            className="text-massive"
            style={{
              color: 'var(--text-primary)',
              position: 'relative',
              zIndex: 2,
              userSelect: 'none',
            }}
          >
            RISHAV
          </h1>
        </div>

        {/* KUMAR. with outlined stroke and orange neon underglow */}
        <div style={{ position: 'relative', marginTop: '-4vw' }}>
          <h1
            className="text-massive"
            style={{
              color: 'transparent',
              WebkitTextStroke: '2px var(--border)',
              position: 'relative',
              zIndex: 1,
              userSelect: 'none',
            }}
          >
            KUMAR.
          </h1>
          <h1
            aria-hidden="true"
            className="text-massive"
            style={{
              position: 'absolute',
              top: '10px',
              left: '-10px',
              color: 'var(--accent)',
              zIndex: -1,
              filter: 'blur(8px)',
              opacity: 0.4,
              userSelect: 'none',
            }}
          >
            KUMAR.
          </h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: springEase }}
          style={{
            marginTop: '36px',
            fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
            color: 'var(--text-secondary)',
            letterSpacing: '0.3px',
            lineHeight: 1.6,
            maxWidth: '520px',
          }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
            Backend & AI Engineer
          </span>{' '}
           - Spring Boot REST APIs, RAG pipelines, and full-stack software systems.
        </motion.p>
      </motion.div>

      {/* Download Resume Button (Bottom Left) */}
      <motion.button
        onClick={onOpenResume}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '40px',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '24px 48px',
          borderRadius: '100px',
          backgroundColor: 'var(--accent)',
          color: '#000',
          border: 'none',
          cursor: 'pointer',
          textDecoration: 'none',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '2px',
          fontSize: '0.9rem',
          boxShadow: '0 0 40px rgba(255, 77, 0, 0.3)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-6px)';
          e.currentTarget.style.boxShadow = '0 0 60px rgba(255, 77, 0, 0.6)';
          e.currentTarget.style.backgroundColor = '#ffffff';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 0 40px rgba(255, 77, 0, 0.3)';
          e.currentTarget.style.backgroundColor = 'var(--accent)';
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span>DOWNLOAD RESUME</span>
      </motion.button>

      {/* Social Links (Bottom Right) */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '40px',
          zIndex: 100,
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
        }}
      >
        {[
          {
            label: 'GitHub',
            link: SOCIAL_LINKS.github,
            icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            ),
          },
          {
            label: 'LinkedIn',
            link: SOCIAL_LINKS.linkedin,
            icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            ),
          },
          {
            label: 'Email',
            link: SOCIAL_LINKS.email,
            icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            ),
          },
        ].map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '60px',
              height: '60px',
              backgroundColor: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              color: 'var(--text-primary)',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              textDecoration: 'none',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.backgroundColor = 'var(--text-primary)';
              e.currentTarget.style.color = '#000';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--text-primary)';
            }}
          >
            {item.icon}
          </a>
        ))}
      </motion.div>
    </section>
  );
};
