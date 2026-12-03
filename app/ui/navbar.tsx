'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const links = [
  { href: '/#home', label: 'Home' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#work', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="wrap nav">
        <Link href="/" className="brand-logo">
          <Image src="/logo-img.png" alt="Logo" width={40} height={40} className="img" />
          katotodan
        </Link>

        <nav
          className={`navlinks${open ? ' open' : ''}`}
          id="navlinks"
          aria-label="Main navigation"
        >
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="link" onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="navright">
          <button
            className="menu-btn"
            id="menuBtn"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="navlinks"
            onClick={() => setOpen(o => !o)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}