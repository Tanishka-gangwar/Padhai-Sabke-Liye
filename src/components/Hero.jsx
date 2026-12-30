import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, GraduationCap, HeartHandshake, Star } from 'lucide-react';
import heroArt from '../assets/hero-art.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Hero({ content }) {
  const { hero } = content;

  return (
    <header id="home" className="hero">
      <div className="ambient-orb hero-orb-gold orb-animate" aria-hidden="true" />
      <div className="ambient-orb hero-orb-blue orb-animate-slow" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <Star size={13} fill="currentColor" aria-hidden="true" />
            <span>{hero.badge}</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-title">
            {hero.titleLine1}
            <br />
            <span className="gold-text">{hero.titleAccent}</span> {hero.titleEnd}
          </motion.h1>

          <motion.blockquote variants={itemVariants} className="hero-quote">
            “{hero.quote}
            <strong>{hero.quoteAccent}</strong>”
          </motion.blockquote>

          <motion.p variants={itemVariants} className="hero-desc">
            {hero.desc}
          </motion.p>

          <motion.div variants={itemVariants}>
            <div className="hero-pill">
              <Sparkles size={16} aria-hidden="true" />
              <span>{hero.pill}</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-actions">
            <a href="#subjects" className="btn btn-primary">
              <span>{hero.ctaPrimary}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#maqsad" className="btn btn-ghost">
              {hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-stats">
            <div className="hero-stat">
              <b>{hero.stat1Value}</b>
              <span>{hero.stat1Label}</span>
            </div>
            <div className="hero-stat">
              <b>{hero.stat2Value}</b>
              <span>{hero.stat2Label}</span>
            </div>
            <div className="hero-stat">
              <b>{hero.stat3Value}</b>
              <span>{hero.stat3Label}</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
        >
          <div className="hero-art-frame">
            <img
              src={heroArt}
              alt="Indian students studying together with glowing open books and geometric shapes"
              loading="eager"
              decoding="async"
            />
          </div>

          <motion.div
            className="float-chip float-chip-top"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="float-chip-icon" aria-hidden="true">
              <GraduationCap size={16} />
            </div>
            <span>CBSE → ICSE Bridge</span>
          </motion.div>

          <motion.div
            className="float-chip float-chip-bottom"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          >
            <div className="float-chip-icon" aria-hidden="true">
              <HeartHandshake size={16} />
            </div>
            <span>100% Free Forever</span>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
