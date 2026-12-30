import React from 'react';
import { motion } from 'framer-motion';

export default function StorySection({ content }) {
  const { story } = content;

  return (
    <section id="story" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            {story.titleStart}{' '}
            <span className="accent-underline">{story.titleAccent}</span>
          </h2>
          <p className="section-sub">{story.sub}</p>
        </motion.div>

        <motion.div
          className="story-card glass-light"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="story-layout">
            <div className="founder-badge-box">
              <div className="founder-avatar" aria-hidden="true">
                TG
              </div>
              <div>
                <div className="founder-name">{story.founderName}</div>
                <div className="founder-role">{story.founderRole}</div>
              </div>
            </div>

            <div>
              <p className="story-text">{story.body}</p>
              <div className="story-signature-wrap">
                <span className="story-signature">~Tanishka Gangwar</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
