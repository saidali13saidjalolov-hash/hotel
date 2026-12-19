import React from 'react';

function HotelCard({ room, onAction, actionLabel = 'Bron qilish' }) {
  return (
    <>
      <style>{`
        .h-card {
          background: #121722;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          height: 100%;
        }

        .h-card:hover {
          transform: translateY(-8px);
          border-color: rgba(212, 175, 55, 0.45);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
        }

        .h-card-img-wrap {
          position: relative;
          height: 230px;
          overflow: hidden;
        }

        .h-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
          display: block;
        }

        .h-card:hover .h-card-img-wrap img {
          transform: scale(1.08);
        }

        .h-card-price {
          position: absolute;
          bottom: 14px;
          right: 14px;
          background: rgba(10, 13, 20, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid #d4af37;
          color: #f0cc5c;
          padding: 6px 14px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.95rem;
        }

        .h-card-category {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(212, 175, 55, 0.9);
          color: #0a0d14;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }

        .h-card-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .h-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          color: #ffffff;
          margin-bottom: 10px;
        }

        .h-card-desc {
          color: #9ca3af;
          font-size: 0.93rem;
          line-height: 1.65;
          margin-bottom: 22px;
          flex: 1;
        }

        .h-card-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #d4af37, #b8911e);
          color: #0a0d14;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .h-card-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(212, 175, 55, 0.35);
        }
      `}</style>

      <div className="h-card">
        <div className="h-card-img-wrap">
          <img src={room.image} alt={room.name} />
          {room.category && <span className="h-card-category">{room.category}</span>}
          <div className="h-card-price">${room.price} / kecha</div>
        </div>

        <div className="h-card-body">
          <h3 className="h-card-title">{room.name}</h3>
          <p className="h-card-desc">{room.description}</p>
          {onAction && (
            <button className="h-card-btn" onClick={() => onAction(room)}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default HotelCard;