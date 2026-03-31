import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Layers, Globe, Shield, CheckCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-split-layout">
      {/* Left Column: Form */}
      <div className="auth-left-col">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: 'clamp(2rem, 8vh, 6rem)' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '0.4rem', borderRadius: '0.6rem' }}>
            <Layers size={20} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.5px' }}>4NEcotech</span>
        </div>

        <div className="fade-in" style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: '700', marginBottom: '0.75rem' }}>Create Account</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Join the community of 10k+ professionals.</p>
          
          {error && (
            <div style={{ padding: '1rem', background: 'hsla(0, 70%, 50%, 0.1)', color: 'hsl(0, 70%, 50%)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '500' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                required 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="name@company.com"
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                required 
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Create Account</button>
          </form>

          <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '1rem', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none' }}>Sign In</Link>
          </p>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '2rem', display: 'flex', gap: '2rem', opacity: 0.6, flexWrap: 'wrap' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><Shield size={14}/> 256-bit Encryption</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><Globe size={14}/> Serving 50+ Countries</div>
        </div>
      </div>

      {/* Right Column: Decorative */}
      <div className="auth-right-col">
        <div style={{ position: 'absolute', top: '10%', left: '10%', width: '70%', height: '70%', background: 'var(--primary)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.25 }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '40%', height: '40%', background: 'var(--secondary)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.2 }} />
        
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem', color: 'white', maxWidth: '600px' }}>
           <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '2.5rem' }}>Automate Your Calendar, Reclaim Your Time.</h2>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div style={{ color: 'var(--accent)' }}><CheckCircle size={24} /></div>
                 <div style={{ fontSize: '1.1rem', fontWeight: '500', opacity: 0.8 }}>Effortless Outlook Integration</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div style={{ color: 'var(--accent)' }}><CheckCircle size={24} /></div>
                 <div style={{ fontSize: '1.1rem', fontWeight: '500', opacity: 0.8 }}>Intelligent Time Zone Management</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div style={{ color: 'var(--accent)' }}><CheckCircle size={24} /></div>
                 <div style={{ fontSize: '1.1rem', fontWeight: '500', opacity: 0.8 }}>Custom Availability & Booking Pages</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
