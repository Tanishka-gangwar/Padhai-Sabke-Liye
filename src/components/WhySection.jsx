import React from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, Heart, Languages, CheckCircle2 } from 'lucide-react';

const WHY_CONFIG = {
  free: { Icon: IndianRupee, bg: '#fff3cf', color: '#a16207' },
  everyone: { Icon: Heart, bg: '#ffe6ec', color: '#be123c' },
  bilingual: { Icon: Languages, bg: '#e3edff', color: '#1d4ed8' },
  practice: { Icon: CheckCircle2, bg: '#e0f3e4', color: '#0f766e' }
};

export default function WhySection({ content }) {
  const { why } = content;

  return (
    <div id="why" className="why-wrapper">
      <div className="ambient-orb why-orb-1 orb-animate" aria-hidden="true" />
      <div className="ambient-orb why-orb-2 orb-animate-slow" aria-hidden="true" />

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
              {why.titleStart}{' '}
              <span className="accent-underline">{why.titleAccent}</span>
            </h2>
            <p className="section-sub">{why.sub}</p>
          </motion.div>

          <div className="why-grid">
            {why.items.map((item, idx) => {
              const cfg = WHY_CONFIG[item.id] || WHY_CONFIG.free;
              const Icon = cfg.Icon;
              return (
                <motion.div
                  key={item.id}
                  className="why-card glass-light"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div
                    className="why-icon"
                    style={{ background: cfg.bg, color: cfg.color }}
                    aria-hidden="true"
                  >
                    <Icon size={23} strokeWidth={2.2} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
