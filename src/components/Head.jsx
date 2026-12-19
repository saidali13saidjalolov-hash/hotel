import React from 'react';

function Head({ activePage, onNavigate, isAdmin, onOpenLogin, onLogout }) {
  return (
    <>
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 6%;
          background: rgba(10, 13, 20, 0.85);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .brand {
          font-family: 'Playfair Display', serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #d4af37;
          cursor: pointer;
          letter-spacing: 1px;
          transition: transform 0.3s ease;
        }

        .brand:hover {
          transform: scale(1.03);
        }

        .nav-links {
          display: flex;
          gap: 32px;
          align-items: center;
        }

        .nav-link {
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          position: relative;
          transition: color 0.3s ease;
          padding: 6px 0;
          font-family: inherit;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: #d4af37;
          transition: width 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #fff;
        }

        .nav-link.active::after,
        .nav-link:hover::after {
          width: 100%;
        }

        .nav-admin-group {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 14px 4%;
            flex-wrap: wrap;
            gap: 12px;
          }
          .nav-links {
            gap: 16px;
            flex-wrap: wrap;
          }
        }
      `}</style>

      <header className="navbar">
        <div className="brand" onClick={() => onNavigate('home')}>
          LuxeStay Hotel
        </div>

        <nav className="nav-links">
          <button
            className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Bosh sahifa
          </button>
          <button
            className={`nav-link ${activePage === 'hotel' ? 'active' : ''}`}
            onClick={() => onNavigate('hotel')}
          >
            Xonalar
          </button>
          <button
            className={`nav-link ${activePage === 'about' ? 'active' : ''}`}
            onClick={() => onNavigate('about')}
          >
            Biz haqimizda
          </button>

          {isAdmin ? (
            <div className="nav-admin-group">
              <button className="btn-gold" onClick={() => onNavigate('admin')}>
                Admin Panel
              </button>
              <button className="btn-outline" onClick={onLogout}>
                Chiqish
              </button>
            </div>
          ) : (
            <button className="btn-gold" onClick={onOpenLogin}>
              Kirish
            </button>
          )}
        </nav>
      </header>
    </>
  );
}

export default Head;