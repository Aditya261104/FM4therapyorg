'use client';

import { useEffect, useState } from 'react';

// ── Password that unlocks the bonuses (mirrors the WordPress page).
const BONUS_PASSWORD = '225781';
// Remembers the unlock for the rest of the browser session.
const UNLOCK_KEY = 'fm4_bonus_unlocked';

// ── The five FM4 Live Summit bonuses (titles/colors match the design).
// PDFs live in public/Bonus PDF/ → served at /Bonus%20PDF/<file> (folder has a space).
type Bonus = {
  n: number;
  color: string;
  title: string;
  href: string;
};

const BONUSES: Bonus[] = [
  {
    n: 1,
    color: '#FF1FA6',
    title: 'Comprehensive Guide to Spine Care Keeping Backbone Strong',
    href: '/Bonus%20PDF/Comprehensive-Guide-to-Spine-Care-Keeping-Your-Backbone-Strong-and-Healthy-1-1.pdf',
  },
  {
    n: 2,
    color: '#8B5CF6',
    title: 'Comprehensive Guide to Knee Care Exercise',
    href: '/Bonus%20PDF/Comprehensive-Guide-to-Knee-Care-Exercises-and-Tips-for-a-Healthy-Joint-1.pdf',
  },
  {
    n: 3,
    color: '#FF7A00',
    title: 'Lifting Techniques & Preventing Back Strain',
    href: '/Bonus%20PDF/Lifting-Techniques-and-Preventing-Back-Strain-1-1.pdf',
  },
  {
    n: 4,
    color: '#FFFFFF',
    title: 'Back to Basics a Guide to Spine Care',
    href: '/Bonus%20PDF/Back-to-Basics-A-Guide-to-Spine-Care.pdf',
  },
  {
    n: 5,
    color: '#1FC36B',
    title: 'Lifestyle Tips for Knee Care',
    href: '/Bonus%20PDF/Lifestyle-Tips-for-Knee-Care-1.pdf',
  },
];

export default function WebinarBonusGate() {
  const [unlocked, setUnlocked] = useState(false);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  // Restore unlock state on mount (avoids re-asking within the same session).
  useEffect(() => {
    try {
      if (sessionStorage.getItem(UNLOCK_KEY) === '1') setUnlocked(true);
    } catch {
      /* sessionStorage unavailable — fall back to asking */
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim() === BONUS_PASSWORD) {
      setUnlocked(true);
      setError(false);
      try {
        sessionStorage.setItem(UNLOCK_KEY, '1');
      } catch {
        /* ignore */
      }
    } else {
      setError(true);
    }
  }

  if (!unlocked) {
    return (
      <section className="bonus-page">
        <div className="bonus-gate">
          <h1 className="bonus-gate__title">This content is password protected</h1>
          <p className="bonus-gate__lead">
            To view the FM4 Live Summit bonuses, please enter your password below.
          </p>
          <form className="bonus-gate__form" onSubmit={handleSubmit}>
            <input
              type="password"
              className="bonus-gate__input"
              placeholder="Enter password"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(false);
              }}
              autoFocus
              aria-label="Password"
            />
            <button type="submit" className="bonus-gate__btn">
              Unlock
            </button>
          </form>
          {error ? (
            <p className="bonus-gate__error" role="alert">
              Incorrect password. Please try again.
            </p>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="bonus-page">
      <div className="bonus-inner">
        <h1 className="bonus-heading">FM4 LIVE SUMMIT BONUSES:</h1>
        <p className="bonus-sub">Exclusive!</p>

        <div className="bonus-grid">
          {BONUSES.map((b) => (
            <div className="bonus-card" key={b.n}>
              <div className="bonus-card__label" style={{ color: b.color }}>
                BONUS
                <span className="bonus-card__num">{b.n}</span>
              </div>
              <p className="bonus-card__title">{b.title}</p>
              <a
                className="btn btn--cta bonus-card__btn"
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                CLICK NOW
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
