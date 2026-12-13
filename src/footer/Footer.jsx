import React from "react";
import "./Footer.css";
import { FaInstagramSquare } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} SAHYADRI Origins. All Rights Reserved.
        </span>

        <div className="footer-social">
          <a
            href="https://www.instagram.com/sahyadri_origins"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagramSquare />
          </a>

          <a href="mailto:sahyadriorigins@gmail.com">
            <MdEmail />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
