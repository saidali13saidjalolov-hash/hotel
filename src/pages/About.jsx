import React from 'react';

function About() {
  return (
    <div className="about-page">
      <style>{`
        .about-page {
          max-width: 1300px;
          margin: 0 auto;
          padding: 60px 6% 90px;
        }

        .about-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .about-kicker {
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .about-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 4.5vw, 3.4rem);
          color: #fff;
          margin-bottom: 14px;
        }

        .about-subtitle {
          color: #9ca3af;
          max-width: 650px;
          margin: 0 auto;
          font-size: 1.05rem;
          line-height: 1.7;
        }

        /* Split Story Section */
        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
          margin-bottom: 80px;
        }

        .story-img-wrap {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.25);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.45);
        }

        .story-img-wrap img {
          width: 100%;
          height: 440px;
          object-fit: cover;
          display: block;
          transition: transform 0.7s ease;
        }

        .story-img-wrap:hover img {
          transform: scale(1.05);
        }

        .story-content h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2.1rem;
          color: #fff;
          margin-bottom: 18px;
        }

        .story-content h2 span {
          color: #d4af37;
        }

        .story-content p {
          color: #cbd5e1;
          line-height: 1.8;
          margin-bottom: 18px;
          font-size: 1rem;
        }

        /* Stats Strip */
        .stats-strip {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 22px;
          margin-bottom: 80px;
        }

        .stat-box {
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 32px 24px;
          text-align: center;
          transition: transform 0.35s ease, border-color 0.35s ease;
        }

        .stat-box:hover {
          transform: translateY(-6px);
          border-color: rgba(212, 175, 55, 0.45);
        }

        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 2.6rem;
          font-weight: 700;
          color: #d4af37;
          margin-bottom: 8px;
        }

        .stat-text {
          color: #9ca3af;
          font-size: 0.95rem;
          font-weight: 500;
        }

        /* Contact Cards */
        .contact-section-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          text-align: center;
          color: #fff;
          margin-bottom: 40px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }

        .contact-card {
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 30px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.4);
        }

        .contact-icon {
          font-size: 2rem;
          margin-bottom: 14px;
        }

        .contact-card h4 {
          font-size: 1.15rem;
          color: #fff;
          margin-bottom: 8px;
        }

        .contact-card p {
          color: #9ca3af;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .story-img-wrap img {
            height: 320px;
          }
        }
      `}</style>

      {/* Header */}
      <div className="about-header">
        <div className="about-kicker">Bizning Tariximiz</div>
        <h1 className="about-title">LuxeStay Hotel Haqida</h1>
        <p className="about-subtitle">
          Mehmondo‘stlik san’atini yangi bosqichga olib chiqqan zamonaviy maskan.
        </p>
      </div>

      {/* Story Split Section */}
      <div className="story-grid">
        <div className="story-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"
            alt="LuxeStay Interior"
          />
        </div>
        <div className="story-content">
          <h2>
            Har bir mehmonimiz uchun <span>mukammal</span> tajriba
          </h2>
          <p>
            LuxeStay Hotel — bu nafaqat tunash joyi, balki hashamat, sokinlik va yuqori darajadagi servis
            uyg‘unlashgan makon. 2016-yildan buyon biz dunyoning turli burchaklaridan kelgan minglab
            mehmonlarga unutilmas dam olish onlarini taqdim etib kelmoqdamiz.
          </p>
          <p>
            Har bir xona zamonaviy dizaynerlar tomonidan puxta o‘ylangan bo‘lib, eng sifatli jihozlar,
            panoramik oynalar va qulay muhit bilan ta’minlangan. Bizning maqsadimiz — siz o‘zingizni
            xuddi uyingizdagidek, biroq 5 yulduzli qirollik qulayligida his qilishingizdir.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-strip">
        <div className="stat-box">
          <div className="stat-num">10+</div>
          <div className="stat-text">Yillik tajriba</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">25K+</div>
          <div className="stat-text">Mamnun mehmonlar</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">4.9★</div>
          <div className="stat-text">O‘rtacha reyting</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">24/7</div>
          <div className="stat-text">Uzliksiz xizmat</div>
        </div>
      </div>

      {/* Contact Info */}
      <h2 className="contact-section-title">Biz bilan bog‘lanish</h2>
      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">📍</div>
          <h4>Manzil</h4>
          <p>Toshkent shahri, Amir Temur shoh ko‘chasi, 108-uy</p>
        </div>
        <div className="contact-card">
          <div className="contact-icon">📞</div>
          <h4>Telefon</h4>
          <p>+998 71 200 00 00<br />+998 90 123 45 67</p>
        </div>
        <div className="contact-card">
          <div className="contact-icon">✉️</div>
          <h4>Elektron pochta</h4>
          <p>info@luxestay.uz<br />booking@luxestay.uz</p>
        </div>
      </div>
    </div>
  );
}

export default About;