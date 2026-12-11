import React from 'react';

const updated = new Date(__BUILD_DATE__).toLocaleDateString('en-GB', {
  month: 'short',
  year: 'numeric',
});

const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="page-container site-footer__inner">
      <p className="site-footer__sign">
        <img
          src={`${import.meta.env.BASE_URL}images/logo/logo_by_germini.png`}
          alt="Maggie"
          width={64}
          height={28}
        />
        <span>Designed and built by hand with React.</span>
      </p>
      <div className="site-footer__meta meta">
        <span className="site-footer__tip">
          Tip: press <kbd>1</kbd>–<kbd>5</kbd> to jump between sections
        </span>
        <span>Last updated {updated}</span>
        <a href="#home" className="link">Back to top ↑</a>
      </div>
    </div>
  </footer>
);

export default Footer;
