import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import resumePdfDataUri from '../assets/Rishav_Kumar_Resume.pdf?inline';
import {
  ACHIEVEMENTS,
  EDUCATION_DATA,
  EXPERIENCES,
  PROJECTS,
  RESUME_SUMMARY,
  SKILLS,
  SOCIAL_LINKS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function isPdfBytes(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46    // F
  );
}

function dataUriToPdfBlob(dataUri: string): Blob {
  const base64Index = dataUri.indexOf('base64,');
  if (base64Index === -1) {
    throw new Error('Invalid embedded PDF data URI');
  }
  const base64 = dataUri.slice(base64Index + 7);
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      let pdfBlob: Blob | null = null;

      try {
        const res = await fetch(SOCIAL_LINKS.resume, { credentials: 'same-origin' });
        if (res.ok) {
          const buffer = await res.arrayBuffer();
          const bytes = new Uint8Array(buffer);
          if (isPdfBytes(bytes)) {
            pdfBlob = new Blob([bytes], { type: 'application/pdf' });
          }
        }
      } catch {
        // Fall back to embedded PDF bytes when network/iframe download proxy blocks direct fetch
      }

      if (!pdfBlob) {
        pdfBlob = dataUriToPdfBlob(resumePdfDataUri);
      }

      const objectUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = 'Rishav_Kumar_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            overscrollBehavior: 'contain',
          }}
          onClick={onClose}
        >
          <motion.div
            data-lenis-prevent
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#0a0a0a',
              border: '1px solid rgba(255, 77, 0, 0.4)',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '900px',
              height: '90vh',
              maxHeight: '92vh',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 25px 80px rgba(255, 77, 0, 0.25)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '20px 28px',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                backgroundColor: '#050505',
                flexShrink: 0,
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                  Rishav Kumar — Curriculum Vitae
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '2px' }}>
                  CS Undergraduate · {SOCIAL_LINKS.phone} · {SOCIAL_LINKS.rawEmail}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloading}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '100px',
                    backgroundColor: 'var(--accent)',
                    border: 'none',
                    color: '#000',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    cursor: isDownloading ? 'wait' : 'pointer',
                  }}
                >
                  {isDownloading ? 'Preparing PDF...' : 'Download PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '100px',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: '#fff',
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Document Body */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              style={{
                padding: '36px',
                overflowY: 'auto',
                minHeight: 0,
                flex: 1,
                overscrollBehavior: 'contain',
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: '#ddd',
                backgroundColor: '#080808',
              }}
            >
              {/* Header inside resume */}
              <div style={{ textAlign: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '24px', marginBottom: '24px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em' }}>
                  RISHAV KUMAR
                </h1>
                <p style={{ color: 'var(--accent)', fontWeight: 700, marginTop: '4px', fontSize: '1rem' }}>
                  Backend &amp; AI Software Engineer
                </p>
                <div style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.85rem', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  <span>{SOCIAL_LINKS.phone}</span>
                  <span>•</span>
                  <span>{SOCIAL_LINKS.rawEmail}</span>
                  <span>•</span>
                  <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    linkedin.com/in/rishav
                  </a>
                  <span>•</span>
                  <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>
                    github.com/rishav9142
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', borderBottom: '1px solid rgba(255,77,0,0.3)', paddingBottom: '4px' }}>
                  Summary
                </h2>
                <p style={{ color: '#ccc', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {RESUME_SUMMARY}
                </p>
              </div>

              {/* Education */}
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', borderBottom: '1px solid rgba(255,77,0,0.3)', paddingBottom: '4px' }}>
                  Education
                </h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <div style={{ fontWeight: 800, color: '#fff', fontSize: '1rem' }}>
                    {EDUCATION_DATA.school}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                    {EDUCATION_DATA.period}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ccc', marginTop: '2px', flexWrap: 'wrap' }}>
                  <div>{EDUCATION_DATA.degree}</div>
                  {EDUCATION_DATA.gpa !== undefined ? (
                    <div style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      GPA: {EDUCATION_DATA.gpa} {EDUCATION_DATA.gpaScale}
                    </div>
                  ) : (
                    EDUCATION_DATA.location && (
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        {EDUCATION_DATA.location}
                      </div>
                    )
                  )}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  <strong>Relevant Coursework:</strong> {EDUCATION_DATA.coursework.join(', ')}
                </div>
              </div>

              {/* Experience */}
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px', borderBottom: '1px solid rgba(255,77,0,0.3)', paddingBottom: '4px' }}>
                  Experience
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {EXPERIENCES.map((exp, idx) => (
                    <div key={idx}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                        <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.98rem' }}>
                          {exp.role}
                        </div>
                        <div style={{ color: 'var(--accent)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                          {exp.date}
                        </div>
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '8px' }}>
                        {exp.company}
                      </div>
                      <ul style={{ paddingLeft: '18px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx} style={{ color: '#ccc', fontSize: '0.85rem', lineHeight: 1.5 }}>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px', borderBottom: '1px solid rgba(255,77,0,0.3)', paddingBottom: '4px' }}>
                  Projects
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {PROJECTS.map((proj, idx) => (
                    <div key={idx}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ fontWeight: 700, color: '#fff' }}>{proj.title}</div>
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', fontFamily: 'monospace' }}
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', fontFamily: 'monospace' }}>
                        {proj.tech}
                      </div>
                      <ul style={{ paddingLeft: '18px', listStyleType: 'circle', marginTop: '4px' }}>
                        {proj.bullets.map((b, bIdx) => (
                          <li key={bIdx} style={{ color: '#ccc', fontSize: '0.85rem' }}>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px', borderBottom: '1px solid rgba(255,77,0,0.3)', paddingBottom: '4px' }}>
                  Achievements &amp; Certifications
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {ACHIEVEMENTS.map((item, idx) => (
                    <div key={idx}>
                      <div style={{ fontWeight: 700, color: '#fff' }}>{item.title}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', fontFamily: 'monospace', letterSpacing: '1px' }}>
                        {item.tech}
                      </div>
                      <ul style={{ paddingLeft: '18px', listStyleType: 'circle', marginTop: '4px' }}>
                        {item.bullets.map((b, bIdx) => (
                          <li key={bIdx} style={{ color: '#ccc', fontSize: '0.85rem' }}>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', borderBottom: '1px solid rgba(255,77,0,0.3)', paddingBottom: '4px' }}>
                  Technical Skills
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {SKILLS.map((s, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '6px',
                        backgroundColor: s.featured ? 'rgba(255, 77, 0, 0.15)' : 'rgba(255,255,255,0.05)',
                        border: s.featured ? '1px solid rgba(255, 77, 0, 0.4)' : '1px solid rgba(255,255,255,0.1)',
                        color: s.featured ? '#fff' : '#aaa',
                        fontSize: '0.8rem',
                        fontWeight: s.featured ? 700 : 400,
                      }}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
