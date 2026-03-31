import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Layers, Globe, Shield } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="auth-split-layout">
      {/* Left Column: Form */}
      <div className="auth-left-col">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: 'clamp(2rem, 10vh, 8rem)' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '0.4rem', borderRadius: '0.6rem' }}>
            <Layers size={20} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.5px' }}>4NEcotech</span>
        </div>

        <div className="fade-in" style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: '700', marginBottom: '0.75rem' }}>Welcome Back</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Enter your details to access your dashboard.</p>
          
          {error && (
            <div style={{ padding: '1rem', background: 'hsla(0, 70%, 50%, 0.1)', color: 'hsl(0, 70%, 50%)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: '500' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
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
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label>Password</label>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}>Forgot?</span>
              </div>
              <input 
                type="password" 
                placeholder="••••••••"
                required 
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Sign In</button>
          </form>

          <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '1rem', color: 'var(--text-muted)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '2rem', display: 'flex', gap: '2rem', opacity: 0.6, flexWrap: 'wrap' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><Shield size={14}/> Secure Auth</div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><Globe size={14}/> {Intl.DateTimeFormat().resolvedOptions().timeZone}</div>
        </div>
      </div>

      {/* Right Column: Decorative */}
      <div className="auth-right-col">
        {/* Background blobs */}
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '60%', height: '60%', background: 'var(--primary)', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.3 }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '50%', height: '50%', background: 'var(--secondary)', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.2 }} />
        
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem', color: 'white', maxWidth: '500px' }}>
           <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '2rem' }}>Experience Smarter Scheduling.</h2>
           <p style={{ fontSize: '1.25rem', color: 'hsla(0, 0%, 100%, 0.6)', lineHeight: 1.6, marginBottom: '3rem' }}>
             Join 4NEcotech today and streamline your appointments with our premium toolset. 
           </p>
           
           <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>10k+</div>
                 <div style={{ fontSize: '0.875rem', opacity: 0.5 }}>Active Users</div>
              </div>
              <div style={{ width: '1px', background: 'white', opacity: 0.1 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>99.9%</div>
                 <div style={{ fontSize: '0.875rem', opacity: 0.5 }}>Sync Uptime</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
