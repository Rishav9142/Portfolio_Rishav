import React, { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="experience"
      ref={containerRef}
      style={{
        position: 'relative',
        padding: '160px 0',
        borderTop: '1px solid var(--border)',
        overflow: 'clip',
      }}
    >
      <div
        className="page-container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '80px',
        }}
      >
        {/* Sticky Sidebar on Left */}
        <div>
          <div
            style={{
              position: 'sticky',
              top: '20vh',
              height: 'fit-content',
            }}
          >
            <h2 className="text-h2">
              Career
              <br />
              <span style={{ color: 'var(--accent)' }}>Timeline.</span>
            </h2>

            {/* Glowing Scroll Progress Bar */}
            <div
              style={{
                position: 'relative',
                marginTop: '60px',
                height: '40vh',
                display: 'flex',
              }}
            >
              {/* Inactive track */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: '4px',
                  background: 'var(--border)',
                  borderRadius: '100px',
                }}
              />
              {/* Active illuminated orange progress */}
              <motion.div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: '4px',
                  background: 'var(--accent)',
                  scaleY: scrollYProgress,
                  transformOrigin: 'top',
                  borderRadius: '100px',
                  boxShadow: '0 0 20px rgba(255,77,0,0.5)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Roles List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '120px' }}>
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {/* Date Tag */}
              <div
                style={{
                  color: 'var(--accent)',
                  fontWeight: 800,
                  letterSpacing: '4px',
                  marginBottom: '16px',
                  fontSize: '1rem',
                  fontFamily: 'monospace',
                }}
              >
                [{exp.date}]
              </div>

              {/* Role */}
              <h3
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.8rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.1,
                  color: 'var(--text-primary)',
                }}
              >
                {exp.role}
              </h3>

              {/* Company */}
              <h4
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--text-secondary)',
                  marginTop: '8px',
                  marginBottom: '28px',
                  fontWeight: 600,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                }}
              >
                {exp.company}
              </h4>

              {/* Bullets */}
              <ul
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  listStyle: 'none',
                  padding: 0,
                  maxWidth: '640px',
                }}
              >
                {exp.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--accent)',
                        fontWeight: 800,
                        fontSize: '1rem',
                        marginTop: '3px',
                        flexShrink: 0,
                      }}
                    >
                      —
                    </span>
                    <span
                      style={{
                        fontSize: '1rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.75,
                      }}
                    >
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
