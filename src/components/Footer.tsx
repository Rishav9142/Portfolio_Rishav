import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick: () => void;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({ children, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      style={{ position: 'relative', display: 'inline-block' }}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        animate={{ x: position.x * 0.5, y: position.y * 0.5 }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
        style={{
          padding: '40px 100px',
          backgroundColor: 'var(--accent)',
          borderRadius: '200px',
          color: '#000',
          fontWeight: 900,
          fontSize: 'clamp(1.2rem, 2vw, 2rem)',
          cursor: 'pointer',
          boxShadow: '0 20px 60px rgba(255, 77, 0, 0.3)',
          display: 'inline-block',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          userSelect: 'none',
          transition: 'box-shadow 0.3s ease',
        }}
        whileHover={{
          boxShadow: '0 25px 80px rgba(255, 77, 0, 0.6)',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer
      id="contact"
      style={{
        paddingTop: '240px',
        paddingBottom: '80px',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-base)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Infinite scrolling giant background marquee */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: 0,
          width: '200vw',
          whiteSpace: 'nowrap',
          opacity: 0.02,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 30, repeat: Infinity }}
          style={{
            fontSize: '35vh',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '-0.05em',
            userSelect: 'none',
          }}
        >
          INITIATE ARCHITECTURE — INITIATE ARCHITECTURE — INITIATE ARCHITECTURE —
        </motion.div>
      </div>

      <div
        className="page-container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Massive LET'S BUILD Heading */}
        <h2
          style={{
            fontSize: 'clamp(4rem, 15vw, 15rem)',
            fontWeight: 900,
            lineHeight: 0.8,
            letterSpacing: '-0.06em',
            color: 'var(--text-primary)',
            zIndex: 10,
            textAlign: 'center',
            userSelect: 'none',
          }}
        >
          LET&apos;S BUILD.
        </h2>

        {/* Magnetic Connect Action Button */}
        <div style={{ marginTop: '120px', zIndex: 10 }}>
          <MagneticButton
            onClick={() => {
              window.location.href = SOCIAL_LINKS.email;
            }}
          >
            CONNECT
          </MagneticButton>
        </div>

        {/* Bottom Metadata & Credits Bar */}
        <div
          style={{
            marginTop: '200px',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            color: 'var(--text-secondary)',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            borderTop: '1px solid var(--border)',
            paddingTop: '40px',
          }}
        >
          <div>BACKEND &amp; AI SYSTEMS</div>
          <div>(C) 2026 // RISHAV KUMAR</div>
        </div>
      </div>
    </footer>
  );
};
