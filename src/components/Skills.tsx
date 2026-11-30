import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS, SKILL_CATEGORIES, Skill } from '../data/portfolioData';

const springTransition = { type: 'spring', stiffness: 400, damping: 30 } as const;
const cubicEase = [0.16, 1, 0.3, 1] as const;

interface SkillTagProps {
  skill: Skill;
  index: number;
}

const SkillTag: React.FC<SkillTagProps> = ({ skill, index }) => {
  const [hovered, setHovered] = useState(false);
  const delay = Math.min(index * 0.018, 0.18);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -6, filter: 'blur(4px)', transition: { duration: 0.15, ease: 'easeIn' } }}
      transition={{ duration: 0.4, delay, ease: cubicEase }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -2, transition: springTransition }}
      style={{
        padding: '10px 22px',
        borderRadius: '100px',
        border: hovered
          ? '1px solid rgba(255,77,0,0.7)'
          : skill.featured
          ? '1px solid rgba(255,77,0,0.55)'
          : '1px solid rgba(255,255,255,0.12)',
        backgroundColor: hovered
          ? 'rgba(255,77,0,0.18)'
          : skill.featured
          ? 'rgba(255,77,0,0.14)'
          : 'transparent',
        color: hovered || skill.featured ? '#fff' : 'rgba(255,255,255,0.45)',
        fontWeight: skill.featured ? 700 : 400,
        fontSize: '0.9rem',
        letterSpacing: '0.3px',
        cursor: 'default',
        transition: 'border-color 0.25s ease, background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease',
        boxShadow: hovered
          ? '0 4px 24px rgba(255,77,0,0.15)'
          : skill.featured
          ? '0 0 16px rgba(255,77,0,0.08)'
          : 'none',
        whiteSpace: 'nowrap',
        userSelect: 'none',
      }}
    >
      {skill.name}
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((s) => s.cat === activeCategory);

  return (
    <section
      id="skills"
      style={{
        padding: '160px 0',
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-base)',
      }}
    >
      <div className="page-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ marginBottom: '80px' }}
        >
          <h2 className="text-h2">
            The Precision
            <br />
            <span style={{ color: 'var(--accent)' }}>Arsenal.</span>
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              marginTop: '20px',
              fontSize: '1rem',
              letterSpacing: '3px',
              textTransform: 'uppercase',
            }}
          >
            Built for scale. Wired for performance.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: cubicEase }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '60px' }}
        >
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '100px',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '1px',
                  cursor: 'pointer',
                  border: '1px solid transparent',
                  backgroundColor: 'transparent',
                  color: isActive ? '#000' : 'var(--text-secondary)',
                  position: 'relative',
                  zIndex: 0,
                  transition: 'color 0.2s ease',
                }}
                onMouseOver={(e) => {
                  if (!isActive) e.currentTarget.style.color = '#fff';
                }}
                onMouseOut={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="tab-active"
                    transition={springTransition}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '100px',
                      backgroundColor: 'var(--accent)',
                      zIndex: -1,
                    }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Count Label */}
        <div
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.8rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '32px',
          }}
        >
          {filteredSkills.length} skills
        </div>

        {/* Animated Skill Tags */}
        <motion.div
          layout
          transition={springTransition}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <SkillTag key={skill.name} skill={skill} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: '48px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              padding: '6px 16px',
              borderRadius: '100px',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              border: '1px solid rgba(255,77,0,0.55)',
              backgroundColor: 'rgba(255,77,0,0.14)',
              color: '#fff',
            }}
          >
            Core strength
          </span>
          <span
            style={{
              padding: '6px 16px',
              borderRadius: '100px',
              fontSize: '0.75rem',
              fontWeight: 400,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.12)',
              backgroundColor: 'transparent',
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            Proficient
          </span>
        </motion.div>
      </div>
    </section>
  );
};
