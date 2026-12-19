import React, { useState, useMemo } from 'react';

function Hotel({ rooms }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', checkIn: '', nights: 1 });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredRooms = useMemo(() => {
    let list = rooms.filter(
      (r) =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [rooms, searchTerm, sortBy]);

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.checkIn) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedRoom(null);
      setBookingForm({ name: '', phone: '', checkIn: '', nights: 1 });
    }, 2400);
  };

  return (
    <div className="hotel-page">
      <style>{`
        .hotel-page {
          max-width: 1300px;
          margin: 0 auto;
          padding: 60px 6% 90px;
        }

        .hotel-hero {
          text-align: center;
          margin-bottom: 48px;
        }

        .hotel-kicker {
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .hotel-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 4.5vw, 3.3rem);
          color: #fff;
          margin-bottom: 14px;
        }

        .hotel-subtitle {
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
          font-size: 1rem;
          line-height: 1.6;
        }

        /* Toolbar */
        .hotel-toolbar {
          display: flex;
          gap: 16px;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 18px 22px;
          border-radius: 16px;
          margin-bottom: 40px;
        }

        .search-input {
          flex: 1;
          min-width: 240px;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: #fff;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.3s ease;
        }

        .search-input:focus {
          border-color: #d4af37;
        }

        .sort-select {
          padding: 12px 16px;
          background: #0a0d14;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #fff;
          font-size: 0.95rem;
          cursor: pointer;
          outline: none;
        }

        .sort-select:focus {
          border-color: #d4af37;
        }

        /* Grid */
        .catalog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
          gap: 28px;
        }

        .catalog-card {
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .catalog-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.45);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
        }

        .catalog-img-box {
          position: relative;
          height: 240px;
          overflow: hidden;
        }

        .catalog-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .catalog-card:hover .catalog-img-box img {
          transform: scale(1.07);
        }

        .price-tag {
          position: absolute;
          top: 14px;
          right: 14px;
          background: rgba(10, 13, 20, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid #d4af37;
          color: #f0cc5c;
          padding: 7px 14px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.95rem;
        }

        .catalog-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .catalog-content h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.45rem;
          color: #fff;
          margin-bottom: 10px;
        }

        .catalog-content p {
          color: #9ca3af;
          font-size: 0.94rem;
          line-height: 1.65;
          margin-bottom: 22px;
          flex: 1;
        }

        .book-btn {
          width: 100%;
          padding: 13px;
          background: linear-gradient(135deg, #d4af37, #b8911e);
          color: #0a0d14;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .book-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(212, 175, 55, 0.35);
        }

        .empty-state {
          grid-column: 1 / -1;
          text-align: center;
          padding: 70px 20px;
          color: #9ca3af;
          background: #121722;
          border-radius: 18px;
          border: 1px dashed rgba(255, 255, 255, 0.15);
        }

        /* Booking Modal */
        .book-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.78);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1100;
          padding: 20px;
        }

        .book-modal {
          background: #121722;
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 20px;
          padding: 36px;
          width: 100%;
          max-width: 460px;
          position: relative;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.65);
          animation: modalPop 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .total-box {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.3);
          padding: 14px 18px;
          border-radius: 12px;
          margin: 16px 0 20px;
        }

        .success-box {
          text-align: center;
          padding: 20px 0;
        }

        .success-icon {
          font-size: 3rem;
          margin-bottom: 12px;
        }
      `}</style>

      <div className="hotel-hero">
        <div className="hotel-kicker">Bizning Katalog</div>
        <h1 className="hotel-title">Barcha Xonalar va Lyukslar</h1>
        <p className="hotel-subtitle">
          O‘zingizga mos bo‘lgan qulaylik darajasini tanlang va bir necha soniya ichida onlayn bron qiling.
        </p>
      </div>

      {/* Search & Sort Toolbar */}
      <div className="hotel-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Xona nomi yoki tavsifi bo‘yicha qidirish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Saralash: Standart</option>
          <option value="price-asc">Narxi: Arzonidan qimmatiga</option>
          <option value="price-desc">Narxi: Qimmatidan arzoniga</option>
        </select>
      </div>

      {/* Rooms Grid */}
      <div className="catalog-grid">
        {filteredRooms.length === 0 ? (
          <div className="empty-state">
            <h3>Hech qanday xona topilmadi</h3>
            <p style={{ marginTop: '8px' }}>Boshqa so‘z bilan qidirib ko‘ring.</p>
          </div>
        ) : (
          filteredRooms.map((room) => (
            <div key={room.id} className="catalog-card">
              <div className="catalog-img-box">
                <img src={room.image} alt={room.name} />
                <div className="price-tag">${room.price} / kecha</div>
              </div>
              <div className="catalog-content">
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <button className="book-btn" onClick={() => setSelectedRoom(room)}>
                  Bron qilish
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Booking Modal */}
      {selectedRoom && (
        <div className="book-modal-overlay" onClick={() => setSelectedRoom(null)}>
          <div className="book-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedRoom(null)}
              style={{
                position: 'absolute',
                top: 16,
                right: 20,
                background: 'none',
                border: 'none',
                color: '#9ca3af',
                fontSize: '1.6rem',
                cursor: 'pointer'
              }}
            >
              ×
            </button>

            {bookingSuccess ? (
              <div className="success-box">
                <div className="success-icon">✅</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#d4af37' }}>
                  Muvaffaqiyatli bron qilindi!
                </h2>
                <p style={{ color: '#9ca3af', marginTop: '10px' }}>
                  Tez orada menejerimiz siz bilan bog‘lanadi.
                </p>
              </div>
            ) : (
              <>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: '#d4af37',
                    marginBottom: '6px'
                  }}
                >
                  {selectedRoom.name}
                </h2>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '22px' }}>
                  Bron qilish uchun ma’lumotlaringizni qoldiring
                </p>

                <form onSubmit={handleBookSubmit}>
                  <div className="input-group">
                    <label>Ismingiz</label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="Ism Familiya"
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label>Telefon raqam</label>
                    <input
                      type="tel"
                      required
                      className="input-field"
                      placeholder="+998 90 123 45 67"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: '12px' }}>
                    <div className="input-group">
                      <label>Kelish sanasi</label>
                      <input
                        type="date"
                        required
                        className="input-field"
                        value={bookingForm.checkIn}
                        onChange={(e) => setBookingForm({ ...bookingForm, checkIn: e.target.value })}
                      />
                    </div>
                    <div className="input-group">
                      <label>Kecha soni</label>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        className="input-field"
                        value={bookingForm.nights}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, nights: Math.max(1, Number(e.target.value)) })
                        }
                      />
                    </div>
                  </div>

                  <div className="total-box">
                    <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>Jami summa:</span>
                    <strong style={{ color: '#f0cc5c', fontSize: '1.25rem' }}>
                      ${Number(selectedRoom.price) * Number(bookingForm.nights)}
                    </strong>
                  </div>

                  <button type="submit" className="book-btn">
                    Tasdiqlash
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Hotel;