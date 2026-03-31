import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Clock, Globe, ChevronLeft, Calendar as CalIcon, User, MessageCircle } from 'lucide-react';
import moment from 'moment-timezone';

const Schedule = () => {
  const { username } = useParams();
  const [userData, setUserData] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [step, setStep] = useState(1); // 1: Date, 2: Time, 3: Form
  const [bookingData, setBookingData] = useState({ name: '', email: '', note: '' });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/scheduling/user/${username}`);
        setUserData(res.data);
        generateSlots(res.data.availability, new Date());
      } catch (err) {
        console.error('Error fetching user availability');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [username]);

  const generateSlots = (availability, date) => {
    if (!availability) {
      const defaultSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
      setSlots(defaultSlots);
      return;
    }
    const dayName = moment(date).format('dddd').toLowerCase();
    const dayConfig = availability.days[dayName];
    if (dayConfig && dayConfig.enabled) {
      const generated = dayConfig.slots.map(s => s.start);
      setSlots(generated);
    } else {
      setSlots([]);
    }
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    generateSlots(userData?.availability, date);
    setStep(2);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const startTime = moment(selectedDate).set({
        hour: parseInt(selectedSlot.split(':')[0]),
        minute: parseInt(selectedSlot.split(':')[1])
      }).toDate();
      
      const endTime = moment(startTime).add(userData?.availability?.meetingDuration || 30, 'minutes').toDate();

      await axios.post(`http://localhost:5000/api/scheduling/user/${username}/book`, {
        guestName: bookingData.name,
        guestEmail: bookingData.email,
        startTime,
        endTime,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        title: `Meeting with ${bookingData.name}`,
        description: bookingData.note
      });
      setSuccess(true);
    } catch (err) {
      alert('Booking failed. Please try again.');
    }
  };

  if (loading) {
    return <div className="auth-container">Loading...</div>;
  }

  if (success) {
    return (
      <div className="auth-container fade-in" style={{ background: 'var(--bg-main)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: 'clamp(1.5rem, 5vw, 4rem)', width: '90%', margin: '0 auto' }}>
          <div style={{ background: 'hsla(150, 80%, 40%, 0.1)', color: 'hsl(150, 80%, 40%)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
             <CalIcon size={32} />
          </div>
          <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', fontWeight: '800', marginBottom: '1rem' }}>Booking Confirmed!</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', lineHeight: 1.6 }}>
            You're scheduled with <strong style={{color: 'var(--text-main)'}}>{userData?.user.name}</strong>. <br/>
            A calendar invitation has been sent to <strong>{bookingData.email}</strong>.
          </p>
          <button className="btn" style={{ marginTop: '3rem', width: 'auto', paddingLeft: '2rem', paddingRight: '2rem' }} onClick={() => window.location.reload()}>Schedule Another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container fade-in" style={{ background: 'var(--bg-main)', minHeight: '100vh', padding: 'clamp(1rem, 5vw, 3rem)' }}>
      <div className="glass-card booking-split-layout" style={{ padding: 0 }}>
        {/* Left Side: Branding & Info */}
        <div className="booking-left-col">
          <div style={{ color: 'var(--text-muted)', fontWeight: '700', fontSize: '0.8rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{userData?.user.name}</div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-1px' }}>
            {userData?.availability?.meetingDuration || 30} Minute Meeting
          </h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
              <div style={{ background: 'var(--bg-main)', padding: '0.4rem', borderRadius: '0.5rem' }}><Clock size={16} /></div>
              <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{userData?.availability?.meetingDuration || 30} minutes</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
              <div style={{ background: 'var(--bg-main)', padding: '0.4rem', borderRadius: '0.5rem' }}><Globe size={16} /></div>
              <span style={{ fontWeight: '500', fontSize: '0.9rem', wordBreak: 'break-all' }}>{Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
            </div>
          </div>

          <div className="show-desktop" style={{ marginTop: '2rem', padding: '1.25rem', background: 'var(--bg-main)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
             <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
               Select a time that works for you. All appointments are automatically synced.
             </p>
          </div>
        </div>

        {/* Right Side: Step-based Booking */}
        <div className="booking-right-col">
          {step === 1 && (
            <div className="fade-in">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Select a Date</h3>
              <Calendar 
                onChange={handleDateChange} 
                value={selectedDate} 
                minDate={new Date()}
              />
            </div>
          )}

          {step === 2 && (
            <div className="fade-in">
              <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', cursor: 'pointer' }} onClick={() => setStep(1)}>
                <div style={{ background: 'white', padding: '0.4rem', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                   <ChevronLeft size={18} />
                </div>
                <div>
                   <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '700' }}>BACK TO CALENDAR</div>
                   <div style={{ fontWeight: '700', fontSize: '1rem' }}>{moment(selectedDate).format('MMM Do')}</div>
                </div>
              </header>

              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem' }}>Available Times</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.75rem', maxHeight: '400px', overflowY: 'auto' }}>
                {slots.length > 0 ? slots.map(slot => (
                  <button 
                    key={slot} 
                    className="btn btn-secondary" 
                    style={{ padding: '0.75rem 0.5rem', fontWeight: '700', fontSize: '0.9rem' }}
                    onClick={() => { setSelectedSlot(slot); setStep(3); }}
                  >
                    {slot}
                  </button>
                )) : (
                  <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    No slots available today.
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleBooking} className="fade-in">
              <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', cursor: 'pointer' }} onClick={() => setStep(2)}>
                <div style={{ background: 'white', padding: '0.4rem', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                   <ChevronLeft size={18} />
                </div>
                <div>
                   <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '700' }}>BACK TO SLOTS</div>
                   <div style={{ fontWeight: '700', fontSize: '1rem' }}>{moment(selectedDate).format('MMM Do')} at {selectedSlot}</div>
                </div>
              </header>

              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={12}/>Your Name</label>
                <input type="text" placeholder="Full Name" required value={bookingData.name} onChange={e => setBookingData({...bookingData, name: e.target.value})} />
              </div>
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Globe size={12}/>Email Address</label>
                <input type="email" placeholder="email@address.com" required value={bookingData.email} onChange={e => setBookingData({...bookingData, email: e.target.value})} />
              </div>
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MessageCircle size={12}/>Add a Note</label>
                <textarea 
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)', outline: 'none', minHeight: '80px' }}
                  placeholder="Anything else?" 
                  value={bookingData.note} 
                  onChange={e => setBookingData({...bookingData, note: e.target.value})} 
                />
              </div>
              <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Confirm Meeting</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
