import React from "react";
import "./Footer.css";
function Footer() {
  const socialIcons = {
    instagram: (
      <svg className="social-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.2,5.2 0,0 1,16.2 22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.2,5.2 0,0 1,7.8 2M7.6,4A3.6,3.6 0,0 0,4 7.6V16.4A3.6,3.6 0,0 0,7.6 20H16.4A3.6,3.6 0,0 0,20 16.4V7.6A3.6,3.6 0,0 0,16.4 4H7.6M17.2,6.2A1.2,1.2 0,1 1,16 5A1.2,1.2 0,0 1,17.2 6.2M12,7A5,5 0,1 1,7 12A5,5 0,0 1,12 7M12,9A3,3 0,1 0,15 12A3,3 0,0 0,12 9Z" />
      </svg>
    ),
    twitter: (
      <svg className="social-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.5 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z" />
      </svg>
    ),
    facebook: (
      <svg className="social-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.32 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 12 2.04Z" />
      </svg>
    ),
    pinterest: (
      <svg className="social-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C8.84,21.5 8.5,20.17 8.5,19.5C8.5,18.83 9,18.17 9,17.5C9,16.83 8.33,16.17 8.33,15.5C8.33,14.83 8.83,14.17 9.33,14.17C9.83,14.17 10.17,14.67 10.17,15.17C10.17,15.67 9.83,16.5 9.83,17C9.83,17.5 10.33,18 10.83,18C12.17,18 13.5,16.33 13.5,14.17C13.5,12 11.83,10.33 9.67,10.33C7.5,10.33 6,12 6,14.17C6,15.08 6.5,16 6.5,16C6.5,16 6.17,17.17 6,17.5C6,17.83 6,18.17 6.17,18.5C6.17,18.5 7.33,18.83 8,18C8,18 8.67,16.33 8.83,15.83C9.17,17 10.17,17.83 11.17,17.83C12,17.83 12.83,17.5 13.5,16.83C13.83,18.5 14.17,20.17 14.17,21.5C18.17,20.17 21,16.42 21,12A10,10 0 0,0 12,2Z" />
      </svg>
    ),
    website: (
      <svg className="social-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.9,15.59C16.9,15.59 16.45,15.24 15.6,14.54C14.75,13.84 14.2,13.39 14.2,13.39C14.2,13.39 14.75,12.94 15.6,12.24C16.45,11.54 16.9,11.19 16.9,11.19C16.9,11.19 16.45,10.84 15.6,10.14C14.75,9.44 14.2,8.99 14.2,8.99C14.2,8.99 14.75,8.54 15.6,7.84C16.45,7.14 16.9,6.79 16.9,6.79L12,2.89L7.1,6.79C7.1,6.79 7.55,7.14 8.4,7.84C9.25,8.54 9.8,8.99 9.8,8.99C9.8,8.99 9.25,9.44 8.4,10.14C7.55,10.84 7.1,11.19 7.1,11.19C7.1,11.19 7.55,11.54 8.4,12.24C9.25,12.94 9.8,13.39 9.8,13.39C9.8,13.39 9.25,13.84 8.4,14.54C7.55,15.24 7.1,15.59 7.1,15.59L12,19.5L16.9,15.59Z" />
      </svg>
    ),
  };

  return (
    <>
      <footer className="footer-container">
        <div className="footer-content-wrapper">
          <div className="footer-top">
            <div className="footer-logo">NEWS HORIZON</div>
            <div className="social-icons">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="Instagram"
              >
                {socialIcons.instagram}
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="Twitter"
              >
                {socialIcons.twitter}
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="Facebook"
              >
                {socialIcons.facebook}
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="Pinterest"
              >
                {socialIcons.pinterest}
              </a>
              <a href="#" className="social-icon-link" aria-label="Website">
                {socialIcons.website}
              </a>
            </div>
          </div>
          <hr className="footer-divider" />
        </div>
      </footer>
    </>
  );
}

export default Footer;
