import React from 'react';
import { AiFillInstagram, AiOutlineTwitter } from 'react-icons/ai';

const Footer = () => {
  return (
    <div className="footer-container">
      <span className="footer-brand">VM WEARABLES</span>
      <p className="footer-copy">&copy; 2026 Mihir Sen. All rights reserved.</p>
      <p className="icons">
        <AiFillInstagram aria-label="Instagram" />
        <AiOutlineTwitter aria-label="Twitter" />
      </p>
    </div>
  );
};

export default Footer;
