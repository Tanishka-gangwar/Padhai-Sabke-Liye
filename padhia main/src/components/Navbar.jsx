import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { LANGUAGES } from '../data/content';

export default function Navbar({ lang, setLang, content, activeSection }) {
  const navItems = [
    { id: 'home', label: content.nav.home, href: '#home' },
    { id: 'subjects', label: content.nav.subjects, href: '#subjects' },
    { id: 'why', label: content.nav.why, href: '#why' },
    { id: 'maqsad', label: content.nav.mission, href: '#maqsad' },
    { id: 'story', label: content.nav.story, href: '#story' }
  ];

  return (
    <div className="navbar-wrap">
      <motion.nav
        className="navbar"
        aria-label="Primary navigation"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#home" className="brand">
          <div className="brand-mark" aria-hidden="true">
            <BookOpen size={19} strokeWidth={2.5} />
          </div>
          <div className="brand-text">
            <span className="brand-title">
              {content.brand.nameFirst} <span>{content.brand.nameSecond}</span>
            </span>
            <span className="brand-tag">{content.brand.tagline}</span>
          </div>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="lang-switch" role="group" aria-label="Language selector">
          {LANGUAGES.map((item) => {
            const isActive = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`lang-btn ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeLangPill"
                    className="lang-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
}
