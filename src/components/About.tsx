import React from 'react';
import { motion } from 'motion/react';
import { STATS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      style={{
        padding: '240px 0',
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-card)',
      }}
    >
      <div
        className="page-container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Massive About Statement */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '1360px' }}
        >
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
              textAlign: 'center',
            }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>
              Computer Science undergraduate building resilient backend systems and AI-powered applications.{' '}
            </span>
            Skilled in Java, Spring Boot, Python, and SQL- developing REST APIs, database workflows, and RAG architectures backed by strong CS fundamentals.
          </h2>
        </motion.div>

        {/* Bento Stats Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '40px',
            marginTop: '120px',
            width: '100%',
            justifyContent: 'center',
          }}
        >
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '60px 80px',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                backgroundColor: 'var(--bg-base)',
                transition: 'border-color 0.3s ease, transform 0.3s ease',
              }}
              whileHover={{
                y: -6,
                borderColor: 'rgba(255, 77, 0, 0.4)',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(3rem, 5vw, 6rem)',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  lineHeight: 1,
                  letterSpacing: '-0.05em',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  color: 'var(--accent)',
                  marginTop: '16px',
                  fontSize: '1rem',
                  letterSpacing: '4px',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
