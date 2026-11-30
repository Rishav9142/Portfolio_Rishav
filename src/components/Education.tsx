import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { EDUCATION_DATA } from '../data/portfolioData';

const cubicEase = [0.16, 1, 0.3, 1] as const;

export const Education: React.FC = () => {
  const [gpaValue, setGpaValue] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });

  useEffect(() => {
    if (!isInView || EDUCATION_DATA.gpa === undefined) return;
    const targetGpa = EDUCATION_DATA.gpa;
    const duration = 1.6 * 1000;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // cubic ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setGpaValue(parseFloat((eased * targetGpa).toFixed(2)));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    const reqId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(reqId);
  }, [isInView]);

  return (
    <section
      id="education"
      ref={sectionRef}
      style={{
        padding: '160px 0',
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-card)',
      }}
    >
      <div className="page-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: cubicEase }}
          style={{ marginBottom: '80px' }}
        >
          <h2 className="text-h2">
            Academic
            <br />
            <span style={{ color: 'var(--accent)' }}>Foundation.</span>
          </h2>
        </motion.div>

        {/* Education Box */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1, ease: cubicEase }}
          style={{
            backgroundColor: 'var(--bg-base)',
            border: '1px solid var(--border)',
            borderRadius: '32px',
            padding: 'clamp(40px, 6vw, 72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '60px',
            position: 'relative',
            overflow: 'hidden',
            transition: 'border-color 0.35s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 77, 0, 0.3)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
          }}
        >
          {/* Subtle ambient radial glow */}
          <div
            style={{
              position: 'absolute',
              top: '-30%',
              left: '-10%',
              width: '50vw',
              height: '50vw',
              background: 'radial-gradient(circle, rgba(255, 77, 0, 0.05) 0%, transparent 60%)',
              pointerEvents: 'none',
            }}
          />

          {/* Left Column: School & GPA */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: cubicEase }}
              style={{
                color: 'var(--accent)',
                fontWeight: 800,
                letterSpacing: '4px',
                fontSize: '0.8rem',
                fontFamily: 'monospace',
                marginBottom: '20px',
              }}
            >
              {EDUCATION_DATA.period}
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.22, ease: cubicEase }}
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              {EDUCATION_DATA.school}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.29, ease: cubicEase }}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.1rem',
                fontWeight: 600,
                letterSpacing: '1px',
                marginBottom: '4px',
              }}
            >
              {EDUCATION_DATA.degree}
            </motion.p>

            {EDUCATION_DATA.location && (
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 }}
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  letterSpacing: '1px',
                }}
              >
                {EDUCATION_DATA.location}
              </motion.p>
            )}

            {/* GPA Badge (only shown if GPA is provided) */}
            {EDUCATION_DATA.gpa !== undefined && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4, ease: cubicEase }}
                style={{
                  marginTop: '32px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 28px',
                  backgroundColor: 'rgba(255, 77, 0, 0.1)',
                  border: '1px solid rgba(255, 77, 0, 0.25)',
                  borderRadius: '100px',
                }}
              >
                <span
                  style={{
                    color: 'var(--accent)',
                    fontWeight: 900,
                    fontSize: '1.6rem',
                    letterSpacing: '-0.02em',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {gpaValue.toFixed(2)}
                </span>
                <span
                  style={{
                    color: 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '2px',
                  }}
                >
                  {EDUCATION_DATA.gpaScale}
                </span>
              </motion.div>
            )}
          </div>

          {/* Right Column: Relevant Coursework */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <motion.h4
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                color: 'var(--text-secondary)',
                fontWeight: 700,
                letterSpacing: '3px',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                marginBottom: '28px',
              }}
            >
              Relevant Coursework
            </motion.h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {EDUCATION_DATA.coursework.map((course, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.08, ease: cubicEase }}
                  whileHover={{
                    y: -2,
                    borderColor: 'rgba(255, 77, 0, 0.4)',
                    transition: { duration: 0.2 },
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '100px',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    letterSpacing: '0.5px',
                    cursor: 'default',
                  }}
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
