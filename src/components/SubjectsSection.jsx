import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, FlaskConical, BookText, Globe2, ArrowRight } from 'lucide-react';

const SUBJECT_ICONS = {
  maths: Calculator,
  science: FlaskConical,
  english: BookText,
  social: Globe2
};

export default function SubjectsSection({ content, onSelectSubject }) {
  const { subjects } = content;

  return (
    <section id="subjects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            {subjects.titleStart}{' '}
            <span className="accent-underline">{subjects.titleAccent}</span>
          </h2>
          <p className="section-sub">{subjects.sub}</p>
        </motion.div>

        <div className="subjects-grid">
          {subjects.items.map((item, idx) => {
            const Icon = SUBJECT_ICONS[item.id] || BookText;
            return (
              <motion.button
                key={item.id}
                type="button"
                className={`subject-card ${item.id}`}
                onClick={() => onSelectSubject(item)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.98 }}
              >
                <div>
                  <div className="subject-top">
                    <div className="subject-icon" aria-hidden="true">
                      <Icon size={25} strokeWidth={2.2} />
                    </div>
                    <span className="subject-badge">{item.badge}</span>
                  </div>
                  <h3 className="subject-name">{item.name}</h3>
                  <p className="subject-desc">{item.desc}</p>
                </div>

                <span className="subject-cta">
                  <span>{subjects.openLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
