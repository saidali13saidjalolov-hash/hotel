import React from 'react';

function Footer({ onNavigate }) {
  return (
    <>
      <style>{`
        .site-footer {
          background: #07090e;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 60px 6% 30px;
          color: #9ca3af;
          margin-top: auto;
        }

        .footer-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 40px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .footer-brand {
          font-family: 'Playfair Display', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #d4af37;
          margin-bottom: 14px;
          display: inline-block;
        }

        .footer-desc {
          font-size: 0.93rem;
          line-height: 1.7;
          max-width: 360px;
        }

        .footer-heading {
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 18px;
          letter-spacing: 0.5px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-link-btn {
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 0.93rem;
          cursor: pointer;
          text-align: left;
          padding: 0;
          font-family: inherit;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .footer-link-btn:hover {
          color: #d4af37;
          transform: translateX(4px);
        }

        .footer-contact-item {
          font-size: 0.93rem;
          line-height: 1.7;
          margin-bottom: 8px;
        }

        .footer-bottom {
          max-width: 1300px;
          margin: 0 auto;
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 0.87rem;
          color: #6b7280;
        }

        @media (max-width: 820px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">LuxeStay Hotel</div>
            <p className="footer-desc">
              Shahar markazidagi 5 yulduzli hashamat, sokinlik va yuqori darajadagi
              mehmondo‘stlik maskani. Har bir kun — unutilmas xotira.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Sahifalar</h4>
            <ul className="footer-links">
              <li>
                <button
                  className="footer-link-btn"
                  onClick={() => onNavigate && onNavigate('home')}
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  className="footer-link-btn"
                  onClick={() => onNavigate && onNavigate('hotel')}
                >
                  Xonalar katalogi
                </button>
              </li>
              <li>
                <button
                  className="footer-link-btn"
                  onClick={() => onNavigate && onNavigate('about')}
                >
                  Biz haqimizda
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Aloqa</h4>
            <div className="footer-contact-item">📍 Toshkent sh., Amir Temur ko‘chasi, 108</div>
            <div className="footer-contact-item">📞 +998 71 200 00 00</div>
            <div className="footer-contact-item">✉️ info@luxestay.uz</div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 LuxeStay Hotel. Barcha huquqlar himoyalangan.</span>
          <span>Premium React Experience</span>
        </div>
      </footer>
    </>
  );
}

export default Footer;