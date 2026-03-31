import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Save, ChevronLeft, Clock, Globe, Shield, Calendar as LucideCalendar, LogOut } from 'lucide-react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Availability = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState({
    days: {
      monday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
      tuesday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
      wednesday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
      thursday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
      friday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
      saturday: { enabled: false, slots: [{ start: '09:00', end: '17:00' }] },
      sunday: { enabled: false, slots: [{ start: '09:00', end: '17:00' }] },
    },
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    meetingDuration: 30,
  });

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:5000/api/scheduling/user/${user.schedulingLink}`);
        if (res.data.availability) {
          setConfig(res.data.availability);
        }
      } catch (err) {
        console.error('Error fetching availability');
      }
      setLoading(false);
    };
    fetchAvailability();
  }, [user]);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put('http://localhost:5000/api/scheduling/availability', config, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Settings saved!');
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to save settings.');
    }
  };

  const toggleDay = (day) => {
    setConfig({
      ...config,
      days: {
        ...config.days,
        [day]: { ...config.days[day], enabled: !config.days[day].enabled }
      }
    });
  };

  if (loading) return <div className="auth-container">Loading...</div>;

  const navLinks = [
    { to: '/dashboard', label: 'Appointments', icon: LucideCalendar },
    { to: '/availability', label: 'Availability', icon: Clock },
  ];

  return (
    <div className="dashboard-layout fade-in">
      {/* Sidebar: Briefing */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-muted)', marginBottom: '2rem' }} onClick={() => navigate('/dashboard')}>
           <ChevronLeft size={20} />
           <span style={{ fontWeight: '600', fontSize: '0.8rem' }}>BACK</span>
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-1px' }}>Availability</h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '3rem', fontSize: '0.9rem' }}>
          Configure your working hours. Changes are synced instantly.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem', background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Globe size={16} style={{ color: 'var(--primary)' }} />
              <div>
                 <div style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-muted)' }}>TIMEZONE</div>
                 <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{config.timezone}</div>
              </div>
           </div>
        </div>
        
        <button className="btn" style={{ marginTop: 'auto' }} onClick={handleSave}>
          <Save size={18} />
          Save Settings
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="show-mobile" style={{ marginBottom: '2rem', display: 'none' }}>
           <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Availability</h1>
        </header>

        <section className="glass-card" style={{ maxWidth: 'none', padding: 'clamp(1.25rem, 5vw, 3rem)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
             <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Working Hours</h2>
             <button className="btn show-mobile" style={{ width: 'auto', display: 'none' }} onClick={handleSave}>Save</button>
          </div>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {Object.keys(config.days).map(day => (
              <div key={day} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', background: config.days[day].enabled ? 'white' : 'var(--bg-main)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <input 
                    type="checkbox" 
                    checked={config.days[day].enabled} 
                    onChange={() => toggleDay(day)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ textTransform: 'capitalize', fontWeight: '700', fontSize: '1rem' }}>{day}</span>
                </div>
                
                {config.days[day].enabled ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <input 
                      type="time" 
                      value={config.days[day].slots[0].start} 
                      onChange={e => {
                        const newDays = { ...config.days };
                        newDays[day].slots[0].start = e.target.value;
                        setConfig({ ...config, days: newDays });
                      }}
                      style={{ padding: '0.5rem', width: '110px', fontSize: '0.9rem', borderRadius: '4px', border: '1.1px solid var(--border)' }}
                    />
                    <span style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '0.8rem' }}>-</span>
                    <input 
                      type="time" 
                      value={config.days[day].slots[0].end} 
                      onChange={e => {
                        const newDays = { ...config.days };
                        newDays[day].slots[0].end = e.target.value;
                        setConfig({ ...config, days: newDays });
                      }}
                      style={{ padding: '0.5rem', width: '110px', fontSize: '0.9rem', borderRadius: '4px', border: '1.1px solid var(--border)' }}
                    />
                  </div>
                ) : (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>Closed</span>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn" style={{ width: 'auto', paddingLeft: '2.5rem', paddingRight: '2.5rem' }} onClick={handleSave}>
               Update Schedule
            </button>
          </div>
        </section>
      </main>

      {/* Mobile Nav Bar */}
      <nav className="mobile-nav">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} style={{ color: location.pathname === link.to ? 'var(--primary)' : 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}>
            <link.icon size={22} />
            <span style={{ fontSize: '0.7rem', fontWeight: '700' }}>{link.label}</span>
          </Link>
        ))}
        <button onClick={logout} style={{ background: 'none', border: 'none', color: 'hsl(0, 70%, 50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
          <LogOut size={22} />
          <span style={{ fontSize: '0.7rem', fontWeight: '700' }}>Logout</span>
        </button>
      </nav>
    </div>
  );
};

export default Availability;
