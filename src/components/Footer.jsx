import React from 'react';
import { Home, BookOpen, PlayCircle, FileText, MoreHorizontal } from 'lucide-react';

export default function Footer({ content, activeSection }) {
  const mobileNav = [
    { id: 'home', label: content.nav.home, href: '#home', Icon: Home },
    { id: 'subjects', label: content.nav.subjects, href: '#subjects', Icon: BookOpen },
    { id: 'videos', label: content.nav.videos, href: '#why', Icon: PlayCircle },
    { id: 'notes', label: content.nav.notes, href: '#subjects', Icon: FileText },
    { id: 'maqsad', label: content.nav.more, href: '#maqsad', Icon: MoreHorizontal }
  ];

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-brand">
            {content.brand.nameFirst} <span>{content.brand.nameSecond}</span>
          </div>
          <p className="footer-desc">{content.footer.desc}</p>
          <div className="footer-tagline">{content.footer.last}</div>
          <p className="footer-credit">{content.footer.madeWith}</p>
        </div>
      </footer>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {mobileNav.map(({ id, label, href, Icon }) => {
          const isActive = activeSection === id || (id === 'home' && !activeSection);
          return (
            <a
              key={id}
              href={href}
              className={`bottom-nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
