import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';

export default function SearchSection({ content, onSelectSubject }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches = [];
    content.subjects.items.forEach((subject) => {
      const subjectMatch =
        subject.name.toLowerCase().includes(q) ||
        subject.desc.toLowerCase().includes(q);
      const chapterMatches = subject.chapters.filter((ch) =>
        ch.toLowerCase().includes(q)
      );
      if (subjectMatch || chapterMatches.length > 0) {
        matches.push({
          subject,
          matchedChapter: chapterMatches[0] || subject.desc
        });
      }
    });
    return matches;
  }, [query, content]);

  const handleQuickTag = (tag) => {
    setQuery(tag);
  };

  return (
    <div className="search-section">
      <motion.div
        className="search-shell"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="search-row">
          <Search size={20} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={content.search.placeholder}
            className="search-input"
            aria-label={content.search.placeholder}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
          <button
            type="button"
            className="search-btn"
            aria-label="Search"
            onClick={() => {
              if (results.length > 0) onSelectSubject(results[0].subject);
            }}
          >
            <Search size={20} strokeWidth={2.5} />
          </button>
        </div>
      </motion.div>

      <div className="search-quick">
        <span>{content.search.quickLabel}</span>
        {content.search.quickTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="quick-chip"
            onClick={() => handleQuickTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {query.trim().length > 0 && (
          <motion.div
            className="search-results"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {results.length > 0 ? (
              results.map(({ subject, matchedChapter }) => (
                <button
                  key={subject.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => {
                    onSelectSubject(subject);
                    setQuery('');
                  }}
                >
                  <div>
                    <div className="search-result-title">{subject.name}</div>
                    <div className="search-result-meta">
                      {matchedChapter} • {subject.chapters.length} {content.search.chaptersFound}
                    </div>
                  </div>
                  <ArrowUpRight size={18} color="#083482" aria-hidden="true" />
                </button>
              ))
            ) : (
              <div style={{ padding: '12px 14px', color: '#64748f', fontSize: '0.9rem' }}>
                {content.search.noResults}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
