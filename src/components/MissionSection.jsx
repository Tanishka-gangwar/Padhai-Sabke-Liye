import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ArrowRight } from 'lucide-react';
import bannerArt from '../assets/banner-art.jpg';

export default function MissionSection({ content }) {
  const { mission } = content;

  return (
    <section id="maqsad" className="section">
      <div className="container">
        <div className="mission-grid">
          <motion.article
            className="mission-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">{mission.tag}</span>
            <h2>{mission.title}</h2>
            <p>{mission.p1}</p>
            <p>{mission.p2}</p>
            <blockquote className="mission-quote">{mission.quote}</blockquote>
            <p style={{ marginBottom: 0 }}>{mission.p3}</p>
          </motion.article>

          <motion.div
            className="impact-banner"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
            <div className="impact-banner-content">
              <Quote size={34} className="impact-quote-mark" aria-hidden="true" />
              <div className="impact-headline">
                {mission.bannerHighlight1}
                <span>{mission.bannerHighlight2}</span>
              </div>
              <p className="impact-team">{mission.bannerTeam}</p>
              <a href="#story" className="btn btn-gold">
                <span>{mission.bannerCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="impact-art">
              <img
                src={bannerArt}
                alt="An open book radiating golden light into a rising staircase toward hope and knowledge"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
