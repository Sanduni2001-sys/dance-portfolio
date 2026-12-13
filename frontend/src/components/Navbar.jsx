import { useState } from 'react'
import nmLogo from '../assets/nm-logo.svg'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar" aria-label="Main navigation">

      {/* Custom NM Logo */}

      <a
        href="#home"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        <img
          src={nmLogo}
          alt="Nimesh Maduwantha"
          className="brand-logo"
        />
      </a>

      {/* Mobile Menu Button */}

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="navigation-links"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Navigation Links */}

      <ul
        id="navigation-links"
        className={`nav-links ${menuOpen ? 'active' : ''}`}
      >
        <li>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
        </li>

        <li>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </li>

        <li>
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Work
          </a>
        </li>

        <li>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </a>
        </li>

        <li>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </li>

        <li className="mobile-book">
          <a
            href="#booking"
            className="book-btn"
            onClick={() => setMenuOpen(false)}
          >
            LET'S TALK ↗
          </a>
        </li>
      </ul>

      {/* Desktop Booking Button */}

      <a href="#booking" className="book-btn desktop-book">
        LET'S TALK ↗
      </a>

    </nav>
  )
}

export default Navbar