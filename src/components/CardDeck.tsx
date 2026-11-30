import React from 'react';
import { motion } from 'motion/react';
import { CardItem, PROJECTS, ACHIEVEMENTS } from '../data/portfolioData';

const ArrowUpRightIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

interface DeckProps {
  items: CardItem[];
}

export const Deck: React.FC<DeckProps> = ({ items }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '120px',
        position: 'relative',
      }}
    >
      {items.map((item, n) => {
        const isAccent = n % 2 === 0;
        return (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            style={{
              position: 'sticky',
              top: `${10 + n * 4}vh`,
              backgroundColor: isAccent ? 'var(--accent)' : 'var(--text-primary)',
              color: '#000',
              borderRadius: '40px',
              padding: 'clamp(40px, 6vw, 80px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transformOrigin: 'top center',
              boxShadow: '0 -20px 80px rgba(0,0,0,0.8)',
              minHeight: '70vh',
            }}
          >
            {/* Giant Card Index */}
            <div
              style={{
                fontWeight: 900,
                fontSize: 'clamp(5rem, 11vw, 13.5rem)',
                lineHeight: 0.72,
                letterSpacing: '-0.06em',
                opacity: 0.9,
                userSelect: 'none',
              }}
            >
              0{item.index}
            </div>

            {/* Card Content */}
            <div style={{ marginTop: '36px' }}>
              <h3
                style={{
                  fontSize: 'clamp(2rem, 4.5vw, 4.6rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.02,
                  marginBottom: '24px',
                }}
              >
                {item.title}
              </h3>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  marginBottom: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  maxWidth: '820px',
                }}
              >
                {item.bullets.map((b, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <span style={{ fontWeight: 900, flexShrink: 0, marginTop: '2px' }}>
                      —
                    </span>
                    <span
                      style={{
                        fontSize: 'clamp(0.95rem, 1.45vw, 1.12rem)',
                        lineHeight: 1.6,
                        opacity: 0.85,
                      }}
                    >
                      {b}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Bottom metadata and action buttons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '16px 24px',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(0, 0, 0, 0.15)',
                }}
              >
                <div
                  style={{
                    fontWeight: 800,
                    letterSpacing: 'clamp(2px, 0.25vw, 3.5px)',
                    fontSize: 'clamp(0.75rem, 1.3vw, 1rem)',
                    textTransform: 'uppercase',
                    flex: '1 1 320px',
                    minWidth: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {item.tech}
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '12px',
                    flexWrap: 'wrap',
                    flexShrink: 0,
                    marginLeft: 'auto',
                  }}
                >
                  {item.repoLink && (
                    <a
                      href={item.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 28px',
                        borderRadius: '100px',
                        backgroundColor: 'rgba(0,0,0,0.1)',
                        border: '2px solid rgba(0,0,0,0.25)',
                        color: '#000',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        letterSpacing: '2px',
                        textDecoration: 'none',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.1)';
                      }}
                    >
                      <span>VIEW ON GITHUB</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 28px',
                        borderRadius: '100px',
                        backgroundColor: 'rgba(0,0,0,0.15)',
                        border: '2px solid rgba(0,0,0,0.25)',
                        color: '#000',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        letterSpacing: '2px',
                        textDecoration: 'none',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.15)';
                      }}
                    >
                      <span>{item.label || 'VIEW PROJECT'}</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export const ProjectsAndResearch: React.FC = () => {
  return (
    <>
      {/* Production Builds (Projects) */}
      <section
        id="projects"
        style={{
          padding: '160px 0',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--bg-card)',
        }}
      >
        <div className="page-container">
          <h2
            className="text-h2"
            style={{ marginBottom: '120px', textAlign: 'center' }}
          >
            Architecture
            <br />
            <span style={{ color: 'var(--text-secondary)' }}>Builds.</span>
          </h2>
          <Deck items={PROJECTS} />
        </div>
      </section>

      {/* Achievements & Certifications */}
      <section
        id="achievements"
        style={{
          padding: '160px 0',
          borderTop: '1px solid var(--border)',
          backgroundColor: 'var(--bg-base)',
        }}
      >
        <div className="page-container">
          <h2
            className="text-h2"
            style={{ marginBottom: '120px', textAlign: 'center' }}
          >
            Achievements &amp;
            <br />
            <span style={{ color: 'var(--accent)' }}>Certifications.</span>
          </h2>
          <Deck items={ACHIEVEMENTS} />
        </div>
      </section>
    </>
  );
};
