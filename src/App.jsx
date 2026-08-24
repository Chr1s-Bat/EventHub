import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';

// --- MOCK DATA ---
const INITIAL_EVENTS = [
  { id: '1', title: 'Web Dev Night', date: 'March 15, 2026', description: 'An evening of sharing modern frontend techniques and UI tricks.' },
  { id: '2', title: 'React Router Workshop', date: 'March 22, 2026', description: 'Deep dive into dynamic client-side routing, nested routes, and parameters.' },
  { id: '3', title: 'UI/UX Design Sprint', date: 'April 5, 2026', description: 'Collaborative workshop on prototyping accessible user interfaces.' },
];

export default function App() {
  const [registeredData, setRegisteredData] = useState(null);

  return (
    <BrowserRouter>
      <div style={styles.appContainer}>
        {/* Navigation Bar */}
        <nav style={styles.navbar}>
          <h2 style={styles.logo}>EventHub</h2>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.link}>Home</Link>
            <Link to="/events" style={styles.link}>Events</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </div>
        </nav>

        {/* Routes */}
        <main style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events events={INITIAL_EVENTS} />} />
            <Route path="/events/:id" element={<EventDetail events={INITIAL_EVENTS} />} />
            <Route path="/register" element={<Register events={INITIAL_EVENTS} setRegisteredData={setRegisteredData} />} />
            <Route path="/confirmation" element={<Confirmation registeredData={registeredData} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

// --- PAGES ---

function Home() {
  return (
    <div style={styles.page}>
      <h1>Welcome to EventHub 🚀</h1>
      <p>Your ultimate platform to discover upcoming student organization events and secure your spot!</p>
      <Link to="/events" style={styles.button}>Browse Events</Link>
    </div>
  );
}

function Events({ events }) {
  return (
    <div style={styles.page}>
      <h1>Upcoming Events</h1>
      <div style={styles.grid}>
        {events.map((event) => (
          <div key={event.id} style={styles.card}>
            <h3>{event.title}</h3>
            <p style={styles.date}>{event.date}</p>
            <Link to={`/events/${event.id}`} style={styles.detailsLink}>View Details →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useParams, useNavigate } from 'react-router-dom';

function EventDetail({ events }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div style={styles.page}>
        <h2>Event not found</h2>
        <button onClick={() => navigate('/events')} style={styles.button}>Back to Events</button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1>{event.title}</h1>
      <p style={styles.date}><strong>Date:</strong> {event.date}</p>
      <p>{event.description}</p>
      <div style={styles.buttonGroup}>
        <button onClick={() => navigate('/events')} style={styles.secondaryButton}>Back</button>
        <Link to="/register" style={styles.button}>Register Now</Link>
      </div>
    </div>
  );
}

function Register({ events, setRegisteredData }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Validation Rules
    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!email.includes('@')) {
      newErrors.email = 'Email must contain an "@" symbol.';
    }
    if (!selectedEventId) {
      newErrors.event = 'Please select an event.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      const chosenEvent = events.find((e) => e.id === selectedEventId);
      setRegisteredData({ name, eventTitle: chosenEvent ? chosenEvent.title : 'an event' });
      navigate('/confirmation');
    }
  };

  return (
    <div style={styles.page}>
      <h1>Event Registration</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label>Full Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
          {errors.name && <span style={styles.error}>{errors.name}</span>}
        </div>

        <div style={styles.field}>
          <label>Email Address:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          {errors.email && <span style={styles.error}>{errors.email}</span>}
        </div>

        <div style={styles.field}>
          <label>Select Event:</label>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            style={styles.input}
          >
            <option value="">-- Choose an Event --</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>{ev.title}</option>
            ))}
          </select>
          {errors.event && <span style={styles.error}>{errors.event}</span>}
        </div>

        <button type="submit" style={styles.button}>Submit Registration</button>
      </form>
    </div>
  );
}

function Confirmation({ registeredData }) {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1>🎉 Registration Successful!</h1>
      <p>
        {registeredData 
          ? `Thanks, ${registeredData.name}! You're successfully registered for ${registeredData.eventTitle}.` 
          : "You have successfully completed your registration."}
      </p>
      <button onClick={() => navigate('/events')} style={styles.button}>Browse More Events</button>
    </div>
  );
}

// --- BASIC STYLES ---
const styles = {
  appContainer: { fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#f9f9f9', color: '#333' },
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', backgroundColor: '#ffffff', borderBottom: '1px solid #eaeaea' },
  logo: { margin: 0, color: '#4f46e5' },
  navLinks: { display: 'flex', gap: '1.5rem' },
  link: { textDecoration: 'none', color: '#4b5563', fontWeight: '600' },
  mainContent: { padding: '2rem', maxWidth: '800px', margin: '0 auto' },
  page: { background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  grid: { display: 'grid', gap: '1rem', marginTop: '1rem' },
  card: { padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '6px' },
  date: { color: '#6b7280', fontSize: '0.9rem' },
  detailsLink: { display: 'inline-block', marginTop: '0.5rem', color: '#4f46e5', textDecoration: 'none', fontWeight: '500' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.3rem' },
  input: { padding: '0.5rem', borderRadius: '4px', border: '1px solid #d1d5db', fontSize: '1rem' },
  error: { color: '#dc2626', fontSize: '0.85rem' },
  button: { padding: '0.6rem 1.2rem', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600', textDecoration: 'none', display: 'inline-block', textAlign: 'center' },
  secondaryButton: { padding: '0.6rem 1.2rem', backgroundColor: '#e5e7eb', color: '#374151', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' },
  buttonGroup: { display: 'flex', gap: '1rem', marginTop: '1.5rem' }
};