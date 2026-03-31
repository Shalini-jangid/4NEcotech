import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  Calendar as LucideCalendar, 
  Link as LinkIcon, 
  User, 
  LogOut, 
  Clock, 
  ChevronRight, 
  Layers, 
  Globe,
  Bell,
  Home
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import UICalendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/scheduling/appointments', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(res.data);
      } catch (err) {
        console.error('Error fetching appointments');
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const shareLink = `${window.location.origin}/s/${user?.schedulingLink}`;

  const StatBadge = ({ icon: Icon, label, value, color }) => (
    <div className="stat-badge" style={{ borderLeft: `4px solid ${color}` }}>
      <Icon size={14} style={{ color }} />
      <span>{label}: <strong>{value}</strong></span>
    </div>
  );

  const navLinks = [
    { to: '/dashboard', label: 'Appointments', icon: LucideCalendar },
    { to: '/availability', label: 'Availability', icon: Clock },
  ];

  return (
    <div className="dashboard-layout fade-in">
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '0.4rem', borderRadius: '0.75rem' }}>
            <Layers size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.5px' }}>4NEcotech</h2>
        </div>
        
        <nav>
          {navLinks.map((link) => (
            <Link 
              key={link.to}
              to={link.to} 
              className={`sidebar-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              <link.icon size={20} />
              <span>{link.label}</span>
            </Link>
          ))}
          <div className="sidebar-link">
            <User size={20} />
            <span>Profile Settings</span>
          </div>
          <div className="sidebar-link">
            <Bell size={20} />
            <span>Notifications</span>
          </div>
        </nav>

        <button 
          onClick={logout}
          style={{ 
            marginTop: 'auto', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            padding: '1rem', 
            border: 'none', 
            background: 'hsla(0, 70%, 50%, 0.05)', 
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer', 
            color: 'hsl(0, 70%, 50%)',
            fontWeight: '600'
          }}
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </aside>

      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Overview</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back! You have {appointments.length} events scheduled.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: 'max-content' }}>
            <button 
              onClick={async () => {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/calendar/outlook/auth', {
                  headers: { Authorization: `Bearer ${token}` }
                });
                window.location.href = res.data.url;
              }}
              className="btn btn-secondary"
              style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem' }}
            >
              <Globe size={16} />
              <span className="hide-mobile">Connect Outlook</span>
              <span className="show-mobile">Outlook</span>
            </button>
          </div>
        </header>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <StatBadge icon={LucideCalendar} label="Active" value={appointments.length} color="var(--primary)" />
          <StatBadge icon={Clock} label="Hours" value="12h" color="var(--secondary)" />
          <StatBadge icon={Globe} label="Timezone" value={user?.timezone || 'UTC'} color="var(--accent)" />
        </div>

        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Upcoming Appointments</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', padding: '0.5rem 1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', maxWidth: '100%', overflow: 'hidden' }}>
              <LinkIcon size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shareLink.replace('http://', '').replace('https://', '')}</span>
              <button 
                onClick={() => {
                   navigator.clipboard.writeText(shareLink);
                   alert('Copied to clipboard!');
                }}
                style={{ padding: '0.2rem 0.6rem', fontSize: '0.7rem', cursor: 'pointer', border: 'none', background: 'var(--bg-main)', borderRadius: '4px', fontWeight: '600', flexShrink: 0 }}
              >
                Copy
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {loading ? (
              <p>Loading your schedule...</p>
            ) : appointments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '5rem', background: 'white', borderRadius: 'var(--radius)', border: '2px dashed var(--border)' }}>
                <div style={{ background: 'var(--bg-main)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                   <LucideCalendar size={32} style={{ color: 'var(--text-muted)' }} />
                </div>
                <h3 style={{ marginBottom: '0.5rem' }}>No events yet</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Share your scheduling link to start receiving bookings.</p>
                <button className="btn" style={{ width: 'auto' }} onClick={() => navigate('/availability')}>Set Availability</button>
              </div>
            ) : (
              appointments.map(app => (
                <div key={app._id} className="glass-card" style={{ maxWidth: 'none', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center', minWidth: '60px', padding: '0.5rem', background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                       <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--primary)' }}>{new Date(app.startTime).toLocaleString('en-US', { month: 'short' })}</div>
                       <div style={{ fontSize: '1.25rem', fontWeight: '800' }}>{new Date(app.startTime).getDate()}</div>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>{app.title}</h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={14}/> {new Date(app.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><User size={14}/> {app.guestName}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ color: 'var(--primary)', background: 'hsla(230, 80%, 60%, 0.1)', padding: '0.4rem 1rem', borderRadius: '2rem', fontSize: '0.85rem', fontWeight: '700', marginLeft: 'auto' }}>Confirmed</div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <div className="calendar-sidebar">
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Calendar View</h3>
        <div className="glass-card" style={{ padding: '1.25rem', maxWidth: 'none', background: 'white' }}>
          <UICalendar value={new Date()} />
        </div>
        
        <div style={{ marginTop: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>Next Highlight</h4>
          </div>
          {appointments.length > 0 ? (
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'white', padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
               <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white', padding: '0.6rem', borderRadius: '0.75rem' }}>
                 <Clock size={18} />
               </div>
               <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{appointments[0].title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500' }}>{new Date(appointments[0].startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • 30m</div>
               </div>
               <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
             </div>
          ) : (
            <div style={{ background: 'white', padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No events scheduled.</p>
            </div>
          )}
        </div>
      </div>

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

export default Dashboard;
