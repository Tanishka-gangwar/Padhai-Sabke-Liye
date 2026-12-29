import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, FlaskConical, BookText, TrendingUp } from 'lucide-react';

const POP_STYLE = {
  maths: {
    Icon: Calculator,
    bg: 'linear-gradient(145deg, #fff5d6, #fffaeb)',
    iconColor: '#b45309'
  },
  science: {
    Icon: FlaskConical,
    bg: 'linear-gradient(145deg, #e2edff, #f2f7ff)',
    iconColor: '#1d4ed8'
  },
  english: {
    Icon: BookText,
    bg: 'linear-gradient(145deg, #fceee2, #fff7f0)',
    iconColor: '#9a3412'
  }
};

export default function PopularSection({ content, onSelectSubject }) {
  const { popular, subjects } = content;

  const handleOpen = (id) => {
    const found = subjects.items.find((s) => s.id === id);
    if (found) onSelectSubject(found);
  };

  return (
    <section className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            {popular.titleStart}{' '}
            <span className="accent-underline">{popular.titleAccent}</span>
          </h2>
          <p className="section-sub">{popular.sub}</p>
        </motion.div>

        <div className="popular-grid">
          {popular.items.map((item, idx) => {
            const st = POP_STYLE[item.id] || POP_STYLE.maths;
            const Icon = st.Icon;
            return (
              <motion.button
                key={item.id}
                type="button"
                className="popular-card"
                style={{ background: st.bg }}
                onClick={() => handleOpen(item.id)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="popular-top">
                  <div className="popular-icon" style={{ color: st.iconColor }} aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <span className="popular-pill">
                    <TrendingUp size={13} aria-hidden="true" />
                    <span>{popular.trendingLabel}</span>
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                <div className="progress-track" aria-hidden="true">
                  <motion.div
                    className="progress-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.9, delay: 0.15 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <span className="popular-reads">{item.reads}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
