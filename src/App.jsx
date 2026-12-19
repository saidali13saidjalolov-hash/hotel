import React, { useState, useEffect, useMemo } from 'react';
import Head from './components/Head';
import Footer from './components/Footer';
import Home from './pages/Home';
import Hotel from './pages/Hotel';
import About from './pages/About';

const DEFAULT_ROOMS = [
  {
    id: 1,
    name: 'Royal Penthouse Suite',
    price: 450,
    status: 'booked',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    description: 'Panoramik shahar manzarasi, shaxsiy jakuzi, king-size karavot va 24/7 butler xizmati bilan jihozlangan lyuks xona.',
    category: 'Lyuks'
  },
  {
    id: 2,
    name: 'Deluxe Ocean View',
    price: 280,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    description: 'Keng balkon, zamonaviy interyer, smart TV va bepul nonushta bilan shinam dam olish maskani.',
    category: 'Deluxe'
  },
  {
    id: 3,
    name: 'Executive Business Room',
    price: 195,
    status: 'booked',
    guests: 1,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
    description: 'Ishbilarmon mehmonlar uchun maxsus ish stoli, yuqori tezlikdagi Wi-Fi va sokin atmosfera.',
    category: 'Biznes'
  },
  {
    id: 4,
    name: 'Presidential Residence',
    price: 680,
    status: 'booked',
    guests: 4,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80',
    description: 'Ikki qavatli rezidensiya, shaxsiy oshxona, mehmonxona zali, kinoteatr va VIP transfer xizmati.',
    category: 'VIP'
  },
  {
    id: 5,
    name: 'Panoramic Sky Suite',
    price: 390,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
    description: 'Barcha devorlari oynadan iborat, tungi shahar manzarasi ochiladigan romantik lyuks xona.',
    category: 'Lyuks'
  },
  {
    id: 6,
    name: 'Classic Twin Room',
    price: 140,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80',
    description: 'Ikki kishilik alohida qulay karavotlar, mini-bar va barcha zarur gigiyena vositalari bilan.',
    category: 'Standart'
  },
  {
    id: 7,
    name: 'Family Grand Suite',
    price: 320,
    status: 'booked',
    guests: 4,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80',
    description: 'Oilaviy dam olish uchun keng ikki xonali suit, bolalar burchagi va qulay ovqatlanish zonasi.',
    category: 'Oila'
  },
  {
    id: 8,
    name: 'Junior King Suite',
    price: 230,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80',
    description: 'Katta king-size karavot, yumshoq divan burchagi va keng marmar vannaxona bilan jihozlangan.',
    category: 'Deluxe'
  },
  {
    id: 9,
    name: 'Emerald Garden Villa',
    price: 520,
    status: 'booked',
    guests: 3,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80',
    description: 'Shaxsiy bog‘ va kichik hovuzga chiqish imkoniyatiga ega, tabiat qo‘ynidagi sokin villa.',
    category: 'VIP'
  },
  {
    id: 10,
    name: 'Modern Loft Studio',
    price: 210,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
    description: 'Baland shiftli zamonaviy loft dizayni, qahva mashinasi va yorug‘ ish maydoni.',
    category: 'Biznes'
  },
  {
    id: 11,
    name: 'Superior Queen Room',
    price: 165,
    status: 'booked',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80',
    description: 'Qulaylik va nafislik uyg‘unlashgan, shahar markazidagi sokin hovliga qaragan xona.',
    category: 'Standart'
  },
  {
    id: 12,
    name: 'Honeymoon Romance Suite',
    price: 410,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80',
    description: 'Yangi turmush qurganlar uchun maxsus bezatilgan, jakuzili va shaxsiy terrasali lyuks xona.',
    category: 'Lyuks'
  },
  {
    id: 13,
    name: 'Executive Corner Room',
    price: 260,
    status: 'booked',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
    description: 'Ikki tomonga qaragan katta oynalar, premium akustika va ishbilarmonlar uchun lounge kirish huquqi.',
    category: 'Biznes'
  },
  {
    id: 14,
    name: 'Velvet Boutique Room',
    price: 185,
    status: 'available',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    description: 'Klassik va zamonaviy elementlar uyg‘unligidagi, iliq ranglarda ishlangan shinam butik xona.',
    category: 'Deluxe'
  },
  {
    id: 15,
    name: 'Comfort Single Room',
    price: 110,
    status: 'available',
    guests: 1,
    image: 'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?auto=format&fit=crop&w=1000&q=80',
    description: 'Yakka sayohatchilar va qisqa xizmat safarlari uchun barcha qulayliklarga ega ixcham xona.',
    category: 'Standart'
  }
];

const WEEKLY_GUESTS = [
  { day: 'Du', guests: 24 },
  { day: 'Se', guests: 31 },
  { day: 'Cho', guests: 28 },
  { day: 'Pa', guests: 42 },
  { day: 'Ju', guests: 56 },
  { day: 'Sha', guests: 68 },
  { day: 'Ya', guests: 52 }
];

const STORAGE_KEY = 'luxestay_rooms_v3';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [adminTab, setAdminTab] = useState('overview'); // 'overview' | 'rooms' | 'guests'
  const [rooms, setRooms] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore corrupted storage
    }
    return DEFAULT_ROOMS;
  });

  // Auth & Modal States
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  // Admin Form States
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: 'Lyuks',
    status: 'available',
    guests: 2
  });
  const [notification, setNotification] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
  }, [rooms]);

  const stats = useMemo(() => {
    const total = rooms.length;
    const booked = rooms.filter((r) => r.status === 'booked').length;
    const available = total - booked;
    const currentGuests = rooms
      .filter((r) => r.status === 'booked')
      .reduce((sum, r) => sum + Number(r.guests || 1), 0);
    const weeklyTotal = WEEKLY_GUESTS.reduce((s, d) => s + d.guests, 0) + currentGuests;
    const occupancyRate = total ? Math.round((booked / total) * 100) : 0;
    const avgPrice = total
      ? Math.round(rooms.reduce((acc, r) => acc + Number(r.price), 0) / total)
      : 0;
    const bookedRevenue = rooms
      .filter((r) => r.status === 'booked')
      .reduce((acc, r) => acc + Number(r.price), 0);

    return { total, booked, available, currentGuests, weeklyTotal, occupancyRate, avgPrice, bookedRevenue };
  }, [rooms]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.username.trim() === 'salom' && loginData.password === '0000') {
      setIsAdmin(true);
      setIsLoginOpen(false);
      setActivePage('admin');
      setAdminTab('overview');
      setLoginData({ username: '', password: '' });
      setLoginError('');
      showToast('Admin panelga muvaffaqiyatli kirdingiz!');
    } else {
      setLoginError('Login yoki parol noto‘g‘ri! (salom / 0000)');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setActivePage('home');
    showToast('Tizimdan chiqdingiz');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.image || !formData.description) {
      showToast('Barcha maydonlarni to‘ldiring!');
      return;
    }

    if (editingId) {
      setRooms(
        rooms.map((r) =>
          r.id === editingId
            ? {
                ...r,
                ...formData,
                price: Number(formData.price),
                guests: Number(formData.guests) || 1
              }
            : r
        )
      );
      showToast('Xona ma’lumotlari yangilandi!');
      setEditingId(null);
    } else {
      const newRoom = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
        guests: Number(formData.guests) || 1
      };
      setRooms([newRoom, ...rooms]);
      showToast('Yangi xona muvaffaqiyatli qo‘shildi!');
    }
    setFormData({
      name: '',
      price: '',
      image: '',
      description: '',
      category: 'Lyuks',
      status: 'available',
      guests: 2
    });
  };

  const handleEdit = (room) => {
    setEditingId(room.id);
    setAdminTab('rooms');
    setFormData({
      name: room.name,
      price: room.price,
      image: room.image,
      description: room.description,
      category: room.category || 'Lyuks',
      status: room.status || 'available',
      guests: room.guests || 2
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleStatus = (id) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextStatus = r.status === 'booked' ? 'available' : 'booked';
        showToast(
          nextStatus === 'booked'
            ? `${r.name} — Band holatiga o‘tkazildi`
            : `${r.name} — Bo‘sh holatiga o‘tkazildi`
        );
        return { ...r, status: nextStatus };
      })
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Haqiqatan ham bu xonani o‘chirmoqchimisiz?')) {
      setRooms(rooms.filter((r) => r.id !== id));
      showToast('Xona o‘chirildi');
    }
  };

  const handleResetRooms = () => {
    if (window.confirm('Standart 15 ta xona ro‘yxatini tiklamoqchimisiz?')) {
      setRooms(DEFAULT_ROOMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ROOMS));
      showToast('15 ta standart xona tiklandi!');
    }
  };

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Donut Chart geometry
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const bookedDash = stats.total ? (stats.booked / stats.total) * circumference : 0;
  const maxWeeklyGuest = Math.max(...WEEKLY_GUESTS.map((d) => d.guests), 1);

  return (
    <div className="app-wrapper">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --bg-dark: #0a0d14;
          --bg-card: #121722;
          --bg-sidebar: #0d121c;
          --gold: #d4af37;
          --gold-hover: #f0cc5c;
          --text-main: #f3f4f6;
          --text-muted: #9ca3af;
          --border: rgba(255, 255, 255, 0.08);
          --danger: #ef4444;
          --success: #10b981;
          --info: #3b82f6;
        }

        body {
          background-color: var(--bg-dark);
          color: var(--text-main);
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow-x: hidden;
        }

        .app-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes slideInRight {
          from { transform: translateX(120%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        @keyframes growBar {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }

        .page-transition {
          animation: fadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          flex: 1;
        }

        .toast {
          position: fixed;
          bottom: 30px;
          right: 30px;
          background: linear-gradient(135deg, #1e293b, #0f172a);
          border: 1px solid var(--gold);
          color: #fff;
          padding: 14px 24px;
          border-radius: 12px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.5);
          z-index: 9999;
          font-weight: 500;
          animation: slideInRight 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .btn-gold {
          background: linear-gradient(135deg, var(--gold), #b8911e);
          color: #0a0d14;
          border: none;
          padding: 10px 22px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(212, 175, 55, 0.25);
          font-family: inherit;
        }

        .btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(212, 175, 55, 0.4);
        }

        .btn-outline {
          background: transparent;
          color: var(--gold);
          border: 1px solid var(--gold);
          padding: 9px 20px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .btn-outline:hover {
          background: rgba(212, 175, 55, 0.12);
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.78);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 20px;
        }

        .modal-box {
          background: var(--bg-card);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 20px;
          padding: 40px;
          width: 100%;
          max-width: 420px;
          position: relative;
          box-shadow: 0 25px 60px rgba(0,0,0,0.65);
          animation: modalPop 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .modal-close {
          position: absolute;
          top: 18px;
          right: 20px;
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 1.5rem;
          cursor: pointer;
        }

        .modal-close:hover { color: #fff; }

        .modal-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: var(--gold);
          margin-bottom: 8px;
          text-align: center;
        }

        .modal-subtitle {
          color: var(--text-muted);
          text-align: center;
          font-size: 0.9rem;
          margin-bottom: 28px;
        }

        .input-group {
          margin-bottom: 16px;
        }

        .input-group label {
          display: block;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 6px;
        }

        .input-field {
          width: 100%;
          padding: 12px 15px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: #fff;
          font-size: 0.95rem;
          transition: border-color 0.3s ease;
          font-family: inherit;
        }

        .input-field:focus {
          outline: none;
          border-color: var(--gold);
          background: rgba(255, 255, 255, 0.07);
        }

        .error-text {
          color: var(--danger);
          font-size: 0.85rem;
          margin-bottom: 14px;
          text-align: center;
        }

        /* Admin Shell + Sidebar */
        .admin-shell {
          display: grid;
          grid-template-columns: 270px 1fr;
          min-height: calc(100vh - 76px);
        }

        .admin-sidebar {
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border);
          padding: 30px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          position: sticky;
          top: 76px;
          height: calc(100vh - 76px);
        }

        .sidebar-profile {
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.25);
          border-radius: 14px;
          padding: 16px;
          margin-bottom: 14px;
        }

        .sidebar-profile-name {
          font-weight: 700;
          color: #fff;
          font-size: 1rem;
        }

        .sidebar-profile-role {
          color: var(--success);
          font-size: 0.8rem;
          margin-top: 4px;
        }

        .sidebar-nav-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 16px;
          border-radius: 12px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-muted);
          font-size: 0.94rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
          font-family: inherit;
          text-align: left;
        }

        .sidebar-nav-btn:hover {
          background: rgba(255, 255, 255, 0.04);
          color: #fff;
        }

        .sidebar-nav-btn.active {
          background: linear-gradient(135deg, rgba(212, 175, 55, 0.18), rgba(212, 175, 55, 0.05));
          border-color: rgba(212, 175, 55, 0.45);
          color: var(--gold);
        }

        .sidebar-badge {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-size: 0.76rem;
          padding: 2px 8px;
          border-radius: 999px;
        }

        .sidebar-footer {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .admin-main {
          padding: 38px 4%;
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
          flex-wrap: wrap;
          gap: 14px;
        }

        .admin-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.1rem;
          color: var(--gold);
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 18px;
          margin-bottom: 28px;
        }

        .kpi-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .kpi-card:hover {
          transform: translateY(-4px);
          border-color: rgba(212, 175, 55, 0.4);
        }

        .kpi-label {
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .kpi-value {
          font-size: 1.95rem;
          font-weight: 700;
          color: #fff;
          margin-top: 8px;
        }

        .kpi-sub {
          font-size: 0.8rem;
          margin-top: 6px;
          color: var(--text-muted);
        }

        /* Charts */
        .charts-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr;
          gap: 22px;
          margin-bottom: 28px;
        }

        .chart-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 24px;
        }

        .chart-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 4px;
        }

        .chart-subtitle {
          font-size: 0.84rem;
          color: var(--text-muted);
          margin-bottom: 22px;
        }

        .bar-chart-wrap {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
          height: 210px;
          padding-top: 24px;
          border-bottom: 1px solid var(--border);
        }

        .bar-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          justify-content: flex-end;
          gap: 8px;
        }

        .bar-value {
          font-size: 0.78rem;
          color: var(--gold);
          font-weight: 700;
        }

        .bar-fill {
          width: 100%;
          max-width: 44px;
          border-radius: 9px 9px 0 0;
          background: linear-gradient(180deg, #f0cc5c, #b8911e);
          transform-origin: bottom;
          animation: growBar 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .bar-day {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-top: 8px;
        }

        .donut-layout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 28px;
          flex-wrap: wrap;
          min-height: 210px;
        }

        .donut-legend {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .legend-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.92rem;
        }

        .legend-dot {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* CRUD Layout */
        .admin-grid {
          display: grid;
          grid-template-columns: 360px 1fr;
          gap: 26px;
          align-items: start;
        }

        .admin-form-card,
        .admin-table-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 24px;
        }

        .admin-form-card {
          position: sticky;
          top: 96px;
        }

        .admin-room-item {
          display: flex;
          gap: 16px;
          padding: 16px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border);
          margin-bottom: 14px;
          align-items: center;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .admin-room-item:hover {
          transform: translateX(3px);
          border-color: rgba(212, 175, 55, 0.35);
        }

        .admin-room-img {
          width: 108px;
          height: 80px;
          object-fit: cover;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .admin-room-info {
          flex: 1;
        }

        .status-pill {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 700;
          margin-left: 8px;
        }

        .status-available {
          background: rgba(16, 185, 129, 0.16);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.35);
        }

        .status-booked {
          background: rgba(239, 68, 68, 0.16);
          color: #f87171;
          border: 1px solid rgba(239, 68, 68, 0.35);
        }

        .admin-actions {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .btn-sm {
          padding: 7px 12px;
          border-radius: 7px;
          border: none;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s;
          white-space: nowrap;
        }

        .btn-sm:hover { opacity: 0.86; }
        .btn-status { background: rgba(212, 175, 55, 0.18); color: #f0cc5c; border: 1px solid rgba(212, 175, 55, 0.4); }
        .btn-edit { background: var(--info); color: #fff; }
        .btn-del { background: var(--danger); color: #fff; }

        @media (max-width: 1050px) {
          .admin-shell {
            grid-template-columns: 1fr;
          }
          .admin-sidebar {
            position: static;
            height: auto;
            border-right: none;
            border-bottom: 1px solid var(--border);
          }
          .charts-grid,
          .admin-grid {
            grid-template-columns: 1fr;
          }
          .admin-form-card {
            position: static;
          }
        }
      `}</style>

      {notification && <div className="toast">{notification}</div>}

      <Head
        activePage={activePage}
        onNavigate={navigate}
        isAdmin={isAdmin}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
      />

      <main key={activePage} className="page-transition">
        {activePage === 'home' && <Home rooms={rooms} onNavigate={navigate} />}
        {activePage === 'hotel' && <Hotel rooms={rooms} />}
        {activePage === 'about' && <About />}

        {activePage === 'admin' && isAdmin && (
          <div className="admin-shell">
            {/* Sidebar */}
            <aside className="admin-sidebar">
              <div className="sidebar-profile">
                <div className="sidebar-profile-name">LuxeStay Admin</div>
                <div className="sidebar-profile-role">● Online · login: salom</div>
              </div>

              <button
                className={`sidebar-nav-btn ${adminTab === 'overview' ? 'active' : ''}`}
                onClick={() => setAdminTab('overview')}
              >
                <span>📊 Statistika & Grafik</span>
                <span className="sidebar-badge">{stats.occupancyRate}%</span>
              </button>

              <button
                className={`sidebar-nav-btn ${adminTab === 'rooms' ? 'active' : ''}`}
                onClick={() => setAdminTab('rooms')}
              >
                <span>🛏️ Xonalar (CRUD)</span>
                <span className="sidebar-badge">{stats.total}</span>
              </button>

              <button
                className={`sidebar-nav-btn ${adminTab === 'guests' ? 'active' : ''}`}
                onClick={() => setAdminTab('guests')}
              >
                <span>👥 Mehmonlar & Bandlik</span>
                <span className="sidebar-badge">{stats.booked}</span>
              </button>

              <div className="sidebar-footer">
                <button className="btn-outline" onClick={handleResetRooms}>
                  15 ta xonani tiklash
                </button>
                <button className="btn-gold" onClick={() => navigate('hotel')}>
                  Saytda ko‘rish →
                </button>
              </div>
            </aside>

            {/* Admin Content */}
            <section className="admin-main">
              <div className="admin-header">
                <div>
                  <h1 className="admin-title">
                    {adminTab === 'overview' && 'Statistika va Grafikalar'}
                    {adminTab === 'rooms' && 'Xonalarni Boshqarish'}
                    {adminTab === 'guests' && 'Mehmonlar va Bandlik Holati'}
                  </h1>
                  <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
                    Bo‘sh/band xonalar, kelgan mehmonlar oqimi va daromad ko‘rsatkichlari
                  </p>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-label">Hozirgi mehmonlar</div>
                  <div className="kpi-value">{stats.currentGuests} ta</div>
                  <div className="kpi-sub">Haftalik jami: {stats.weeklyTotal} odam</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Bo‘sh xonalar</div>
                  <div className="kpi-value" style={{ color: '#34d399' }}>
                    {stats.available} ta
                  </div>
                  <div className="kpi-sub">Jami {stats.total} ta xonadan</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Band xonalar</div>
                  <div className="kpi-value" style={{ color: '#f87171' }}>
                    {stats.booked} ta
                  </div>
                  <div className="kpi-sub">Bandlik darajasi: {stats.occupancyRate}%</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Band xonalar tushumi</div>
                  <div className="kpi-value" style={{ color: 'var(--gold)' }}>
                    ${stats.bookedRevenue}
                  </div>
                  <div className="kpi-sub">O‘rtacha narx: ${stats.avgPrice}/kecha</div>
                </div>
              </div>

              {/* Overview Tab: Charts */}
              {adminTab === 'overview' && (
                <div className="charts-grid">
                  {/* Guests Bar Chart */}
                  <div className="chart-card">
                    <div className="chart-title">Haftalik kelgan mehmonlar</div>
                    <div className="chart-subtitle">Kunlar kesimida tashrif buyurganlar soni</div>
                    <div className="bar-chart-wrap">
                      {WEEKLY_GUESTS.map((item) => {
                        const heightPercent = Math.round((item.guests / maxWeeklyGuest) * 100);
                        return (
                          <div key={item.day} className="bar-col">
                            <span className="bar-value">{item.guests}</span>
                            <div
                              className="bar-fill"
                              style={{ height: `${heightPercent}%` }}
                            />
                            <span className="bar-day">{item.day}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Rooms Donut Chart */}
                  <div className="chart-card">
                    <div className="chart-title">Xonalar holati (Bo‘sh / Band)</div>
                    <div className="chart-subtitle">Real vaqtdagi taqsimot</div>
                    <div className="donut-layout">
                      <svg width="170" height="170" viewBox="0 0 170 170">
                        <circle
                          cx="85"
                          cy="85"
                          r={radius}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="18"
                        />
                        <circle
                          cx="85"
                          cy="85"
                          r={radius}
                          fill="none"
                          stroke="#ef4444"
                          strokeWidth="18"
                          strokeDasharray={`${bookedDash} ${circumference}`}
                          transform="rotate(-90 85 85)"
                          style={{ transition: 'stroke-dasharray 0.5s ease' }}
                        />
                        <text
                          x="85"
                          y="80"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="26"
                          fontWeight="700"
                        >
                          {stats.occupancyRate}%
                        </text>
                        <text
                          x="85"
                          y="102"
                          textAnchor="middle"
                          fill="#9ca3af"
                          fontSize="12"
                        >
                          Band
                        </text>
                      </svg>

                      <div className="donut-legend">
                        <div className="legend-row">
                          <span className="legend-dot" style={{ background: '#10b981' }} />
                          <span>Bo‘sh xonalar: <strong>{stats.available} ta</strong></span>
                        </div>
                        <div className="legend-row">
                          <span className="legend-dot" style={{ background: '#ef4444' }} />
                          <span>Band xonalar: <strong>{stats.booked} ta</strong></span>
                        </div>
                        <div className="legend-row">
                          <span className="legend-dot" style={{ background: '#d4af37' }} />
                          <span>Jami mehmonlar: <strong>{stats.currentGuests} kishi</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Rooms CRUD Tab */}
              {adminTab === 'rooms' && (
                <div className="admin-grid">
                  <div className="admin-form-card">
                    <h3 style={{ marginBottom: '18px', color: 'var(--gold)' }}>
                      {editingId ? 'Xonani tahrirlash' : 'Yangi xona qo‘shish'}
                    </h3>
                    <form onSubmit={handleFormSubmit}>
                      <div className="input-group">
                        <label>Xona nomi</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Masalan: Presidential Suite"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div className="input-group">
                          <label>Kategoriya</label>
                          <select
                            className="input-field"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          >
                            <option value="Lyuks">Lyuks</option>
                            <option value="Deluxe">Deluxe</option>
                            <option value="Biznes">Biznes</option>
                            <option value="VIP">VIP</option>
                            <option value="Oila">Oila</option>
                            <option value="Standart">Standart</option>
                          </select>
                        </div>
                        <div className="input-group">
                          <label>Holati</label>
                          <select
                            className="input-field"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                          >
                            <option value="available">Bo‘sh</option>
                            <option value="booked">Band</option>
                          </select>
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div className="input-group">
                          <label>Narxi ($ / kecha)</label>
                          <input
                            type="number"
                            className="input-field"
                            placeholder="350"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          />
                        </div>
                        <div className="input-group">
                          <label>Mehmonlar soni</label>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            className="input-field"
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="input-group">
                        <label>Rasm URL manzili</label>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="https://images.unsplash.com/..."
                          value={formData.image}
                          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        />
                      </div>
                      {formData.image && (
                        <img
                          src={formData.image}
                          alt="Preview"
                          style={{
                            width: '100%',
                            height: '125px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            marginBottom: '14px',
                            border: '1px solid var(--border)'
                          }}
                        />
                      )}
                      <div className="input-group">
                        <label>Opisaniya (Ta’rif)</label>
                        <textarea
                          rows="3"
                          className="input-field"
                          placeholder="Xona qulayliklari haqida qisqacha..."
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" className="btn-gold" style={{ flex: 1 }}>
                          {editingId ? 'Saqlash' : 'Qo‘shish'}
                        </button>
                        {editingId && (
                          <button
                            type="button"
                            className="btn-outline"
                            onClick={() => {
                              setEditingId(null);
                              setFormData({
                                name: '',
                                price: '',
                                image: '',
                                description: '',
                                category: 'Lyuks',
                                status: 'available',
                                guests: 2
                              });
                            }}
                          >
                            Bekor qilish
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  <div className="admin-table-card">
                    <h3 style={{ marginBottom: '18px' }}>Xonalar ro‘yxati ({rooms.length})</h3>
                    {rooms.map((room) => (
                      <div key={room.id} className="admin-room-item">
                        <img src={room.image} alt={room.name} className="admin-room-img" />
                        <div className="admin-room-info">
                          <h4>
                            {room.name}
                            <span
                              className={`status-pill ${
                                room.status === 'booked' ? 'status-booked' : 'status-available'
                              }`}
                            >
                              {room.status === 'booked' ? 'Band' : 'Bo‘sh'}
                            </span>
                          </h4>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', marginTop: '4px' }}>
                            {room.description}
                          </p>
                          <div style={{ color: 'var(--gold)', fontWeight: 700, marginTop: '6px', fontSize: '0.95rem' }}>
                            ${room.price} / kecha · {room.category || 'Lyuks'} · {room.guests || 2} kishi
                          </div>
                        </div>
                        <div className="admin-actions">
                          <button className="btn-sm btn-status" onClick={() => handleToggleStatus(room.id)}>
                            {room.status === 'booked' ? 'Bo‘shatish' : 'Band qilish'}
                          </button>
                          <button className="btn-sm btn-edit" onClick={() => handleEdit(room)}>
                            Tahrirlash
                          </button>
                          <button className="btn-sm btn-del" onClick={() => handleDelete(room.id)}>
                            O‘chirish
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Guests & Occupancy Tab */}
              {adminTab === 'guests' && (
                <div className="admin-table-card">
                  <h3 style={{ marginBottom: '18px' }}>Xonalar bandlik nazorati</h3>
                  {rooms.map((room) => (
                    <div key={room.id} className="admin-room-item">
                      <img src={room.image} alt={room.name} className="admin-room-img" />
                      <div className="admin-room-info">
                        <h4>
                          {room.name}
                          <span
                            className={`status-pill ${
                              room.status === 'booked' ? 'status-booked' : 'status-available'
                            }`}
                          >
                            {room.status === 'booked' ? 'Band' : 'Bo‘sh'}
                          </span>
                        </h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', marginTop: '4px' }}>
                          Sig‘imi: {room.guests || 2} kishi · Narxi: ${room.price} / kecha
                        </p>
                      </div>
                      <button className="btn-sm btn-status" onClick={() => handleToggleStatus(room.id)}>
                        {room.status === 'booked' ? 'Bo‘sh holatga o‘tkazish' : 'Band holatga o‘tkazish'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {isLoginOpen && (
        <div className="modal-overlay" onClick={() => setIsLoginOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsLoginOpen(false)}>
              ×
            </button>
            <h2 className="modal-title">Admin Kirish</h2>
            <p className="modal-subtitle">Boshqaruv paneliga kirish uchun ma’lumotlarni kiriting</p>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label>Login</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="salom"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  autoFocus
                />
              </div>
              <div className="input-group">
                <label>Parol</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="0000"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                />
              </div>
              {loginError && <div className="error-text">{loginError}</div>}
              <button type="submit" className="btn-gold" style={{ width: '100%', padding: '13px' }}>
                Tizimga kirish
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;