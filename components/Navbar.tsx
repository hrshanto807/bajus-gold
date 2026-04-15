"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  HiMiniChevronDown,
  HiOutlineBars3,
  HiOutlineXMark,
} from "react-icons/hi2";

const navItems = [
  { label: "Home", href: "#", hasDropdown: false, active: true },
  { label: "About Us", href: "#", hasDropdown: false },
//   { label: "Organisation", href: "#", hasDropdown: false },
  { label: "Member", href: "#", hasDropdown: false },
  { label: "Policy", href: "#", hasDropdown: false },
  { label: "Gold Price", href: "#", hasDropdown: false },
  { label: "Notice", href: "#", hasDropdown: false },
  { label: "Events", href: "#", hasDropdown: false },
  { label: "Media", href: "#", hasDropdown: false },
  { label: "Gallery", href: "#", hasDropdown: false },
//   { label: "Institute", href: "#", hasDropdown: false },
  { label: "Contact Us", href: "#", hasDropdown: false },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav
        className="container nav-shell site-nav"
        aria-label="Primary navigation"
      >
        <div className="brand-wrap">
          <Link
            href="#"
            className="brand"
            aria-label="The Coimbatore Jewelers Association home"
          >
            <Image
              src="/logo.png"
              alt="The Coimbatore Jewelers Association Logo"
              width={435}
              height={80}
              className="logo-image"
            />
          </Link>
        </div>

        <button
          type="button"
          className={`menu-toggle${isOpen ? " is-open" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <HiOutlineXMark size={24} /> : <HiOutlineBars3 size={24} />}
        </button>

        <ul className={`nav-links${isOpen ? " is-open" : ""}`}>
          {navItems.map((item) => (
            <li key={item.label} className="nav-item">
              <Link
                href={item.href}
                className={`nav-link${item.active ? " is-active" : ""}`}
                onClick={() => setIsOpen(false)}
                aria-current={item.active ? "page" : undefined}
              >
                {item.label}
                {item.hasDropdown && (
                  <HiMiniChevronDown
                    className="caret-icon"
                    aria-hidden="true"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
