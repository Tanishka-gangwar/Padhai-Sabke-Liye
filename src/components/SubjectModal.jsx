import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

export default function SubjectModal({ subject, content, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (subject) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [subject, onClose]);

  return (
    <AnimatePresence>
      {subject && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-subject-title"
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: '#ffe47a',
                    marginBottom: 6
                  }}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  {content.subjects.modalBadge}
                </span>
                <h3
                  id="modal-subject-title"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    lineHeight: 1.15
                  }}
                >
                  {subject.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#c8daf8', marginTop: 4 }}>
                  {subject.desc}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#64748f'
                }}
              >
                {content.subjects.modalChapters}
              </div>

              <ul className="chapter-list">
                {subject.chapters.map((chapter, idx) => (
                  <li key={chapter} className="chapter-item">
                    <span className="chapter-num">{idx + 1}</span>
                    <span>{chapter}</span>
                  </li>
                ))}
              </ul>

              <div className="modal-note">{content.subjects.modalNote}</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
