import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { HiChevronRight } from "react-icons/hi2";
import { HiEnvelope, HiMapPin, HiPhone } from "react-icons/hi2";
import ScrollHeading from "./ScrollHeading";

const leftLinks = ["Home", "Membership", "News & Events", "Terms and Conditions"];
const middleLinks = ["About CJA", "Activities", "Gallery", "Privacy Policy"];
const rightLinks = ["Organisation", "Mission and Vision", "Vice President", "Contact Us"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-top">
          <div className="footer-logo-wrap">
            <Image src="/logo.png" alt="Coimbatore Jewellers Association logo" width={435} height={80} className="footer-logo" />
          </div>

          <div className="footer-links-grid">
            <ul className="footer-links-col">
              {leftLinks.map((item) => (
                <li key={item}>
                  <Link href="#" className="footer-link-item">
                    <HiChevronRight aria-hidden="true" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="footer-links-col">
              {middleLinks.map((item) => (
                <li key={item}>
                  <Link href="#" className="footer-link-item">
                    <HiChevronRight aria-hidden="true" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="footer-links-col">
              {rightLinks.map((item) => (
                <li key={item}>
                  <Link href="#" className="footer-link-item">
                    <HiChevronRight aria-hidden="true" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact-block">
            <p className="footer-contact-item">
              <HiMapPin aria-hidden="true" />
              <span>
                Coimbatore Jewellers Association,
                <br />
                70, Hanumantharayar Koil street,
                <br />
                Coimbatore, Tamilnadu, India - 641 001.
              </span>
            </p>

            <p className="footer-contact-item">
              <HiPhone aria-hidden="true" />
              <a href="tel:+914224357400">+91 - 422 - 4357400</a>
            </p>

            <p className="footer-contact-item">
              <HiEnvelope aria-hidden="true" />
              <a href="mailto:info@tcja.org.in">info[at]cja.org.in.</a>
            </p>

            <div className="footer-socials">
              <Link href="#" aria-label="Facebook" className="footer-social-btn">
                <FaFacebookF />
              </Link>
              <Link href="#" aria-label="Instagram" className="footer-social-btn">
                <FaInstagram />
              </Link>
              <Link href="#" aria-label="YouTube" className="footer-social-btn">
                <FaYoutube />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="footer-social-btn">
                <FaLinkedinIn />
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© Copyright 2025, Coimbatore Jewellers Association. All rights reserved</p>
          <p className="footer-powered">Powered by LOGIMAX</p>
        </div>
      </div>

      <ScrollHeading />
    </footer>
  );
}