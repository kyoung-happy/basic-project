const socialLinks = [
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'LinkedIn', url: 'https://linkedin.com' },
  { label: 'Email', url: 'mailto:example@email.com' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-social">
          {socialLinks.map((link, idx) => (
            <span key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {link.label}
              </a>
              {idx < socialLinks.length - 1 && (
                <span className="footer-divider">|</span>
              )}
            </span>
          ))}
        </div>
        <p className="footer-copy">
          &copy; 2026 홍길동. All rights reserved.
        </p>
      </div>

      <style>{`
        .footer {
          background: #1a1a2e;
          padding: 40px 24px;
          text-align: center;
        }
        .footer-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .footer-social {
          margin-bottom: 16px;
        }
        .footer-link {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          transition: color 0.2s;
        }
        .footer-link:hover {
          color: #ffffff;
        }
        .footer-divider {
          margin: 0 16px;
          color: rgba(255, 255, 255, 0.3);
        }
        .footer-copy {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.5);
        }

        @media (max-width: 768px) {
          .footer-social {
            display: flex;
            flex-direction: column;
            gap: 12px;
            align-items: center;
          }
          .footer-divider {
            display: none;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer
