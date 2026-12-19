import React from 'react';

function Home({ rooms, onNavigate }) {
  const featuredRooms = rooms.slice(0, 3);

  return (
    <div className="home-page">
      <style>{`
        .home-page {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: 86vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 6%;
          background:
            linear-gradient(to bottom, rgba(10, 13, 20, 0.55), rgba(10, 13, 20, 0.96)),
            url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=80') center/cover no-repeat;
          overflow: hidden;
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .hero-content {
          max-width: 820px;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          padding: 8px 18px;
          border-radius: 50px;
          border: 1px solid rgba(212, 175, 55, 0.5);
          background: rgba(212, 175, 55, 0.1);
          color: #f0cc5c;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 24px;
          animation: floatSlow 4s ease-in-out infinite;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.8rem, 6vw, 4.8rem);
          line-height: 1.12;
          margin-bottom: 22px;
          color: #ffffff;
        }

        .hero-title span {
          color: #d4af37;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: #cbd5e1;
          line-height: 1.7;
          margin-bottom: 38px;
          max-width: 650px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, #d4af37, #b8911e);
          color: #0a0d14;
          border: none;
          padding: 15px 34px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 28px rgba(212, 175, 55, 0.3);
        }

        .hero-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 36px rgba(212, 175, 55, 0.45);
        }

        .hero-btn-secondary {
          background: rgba(255, 255, 255, 0.06);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 15px 34px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
        }

        .hero-btn-secondary:hover {
          border-color: #d4af37;
          color: #d4af37;
        }

        /* Features Section */
        .section {
          max-width: 1300px;
          margin: 0 auto;
          padding: 90px 6%;
        }

        .section-head {
          text-align: center;
          margin-bottom: 56px;
        }

        .section-kicker {
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          color: #fff;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }

        .feature-card {
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 18px;
          padding: 34px 28px;
          transition: all 0.35s ease;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(212, 175, 55, 0.4);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
        }

        .feature-icon {
          font-size: 2rem;
          margin-bottom: 18px;
        }

        .feature-card h3 {
          font-size: 1.2rem;
          margin-bottom: 10px;
          color: #fff;
        }

        .feature-card p {
          color: #9ca3af;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Featured Rooms */
        .rooms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
          gap: 28px;
        }

        .room-card {
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          display: flex;
          flex-direction: column;
        }

        .room-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.45);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
        }

        .room-img-wrap {
          position: relative;
          height: 230px;
          overflow: hidden;
        }

        .room-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .room-card:hover .room-img-wrap img {
          transform: scale(1.08);
        }

        .room-price-badge {
          position: absolute;
          bottom: 14px;
          right: 14px;
          background: rgba(10, 13, 20, 0.85);
          backdrop-filter: blur(8px);
          border: 1px solid #d4af37;
          color: #f0cc5c;
          padding: 6px 14px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.95rem;
        }

        .room-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .room-body h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          margin-bottom: 10px;
          color: #fff;
        }

        .room-body p {
          color: #9ca3af;
          font-size: 0.93rem;
          line-height: 1.6;
          margin-bottom: 20px;
          flex: 1;
        }

        .room-card-btn {
          width: 100%;
          padding: 12px;
          background: transparent;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #d4af37;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .room-card-btn:hover {
          background: #d4af37;
          color: #0a0d14;
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">★ 5 Yulduzli Hashamatli Dam Olish</div>
          <h1 className="hero-title">
            Unutilmas Qulaylik va <span>Zamonaviy</span> Hasamat
          </h1>
          <p className="hero-subtitle">
            LuxeStay Hotel — shahar markazidagi sokin voha. Eng sara xonalar, premium servis va sizning
            rohatiniz uchun yaratilgan mukammal muhit.
          </p>
          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => onNavigate('hotel')}>
              Xonalarni ko‘rish
            </button>
            <button className="hero-btn-secondary" onClick={() => onNavigate('about')}>
              Biz haqimizda
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="section-head">
          <div className="section-kicker">Nega aynan biz?</div>
          <h2 className="section-title">Sizning rohatiniz uchun hamma narsa</h2>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🛎️</div>
            <h3>24/7 Butler Xizmati</h3>
            <p>Har qanday vaqtda sizning buyurtma va talablaringizni bajarishga tayyor professional jamoa.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💆‍♂️</div>
            <h3>SPA & Wellness</h3>
            <p>Issiq basseyn, sauna va tajribali mutaxassislar bilan to‘liq hordiq chiqaring.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🍽️</div>
            <h3>Fine Dining Restoran</h3>
            <p>Jahon va milliy taomlarning eng sara namunalari mashhur oshpazlar ijrosida.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Ideal Joylashuv</h3>
            <p>Shahar markaziga, biznes markazlar va diqqatga sazovor joylarga bir qadam masofada.</p>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div className="section-kicker">Tanlangan Xonalar</div>
          <h2 className="section-title">Eng mashhur lyuks takliflarimiz</h2>
        </div>
        <div className="rooms-grid">
          {featuredRooms.map((room) => (
            <div key={room.id} className="room-card">
              <div className="room-img-wrap">
                <img src={room.image} alt={room.name} />
                <div className="room-price-badge">${room.price} / kecha</div>
              </div>
              <div className="room-body">
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <button className="room-card-btn" onClick={() => onNavigate('hotel')}>
                  Batafsil ko‘rish →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;