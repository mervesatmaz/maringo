import React from 'react';
import { useNavigate } from 'react-router-dom';

// SVG kodunu doğrudan döndürüyoruz
const ShipMascot = () => (
  <svg 
    width="160" 
    height="160" 
    viewBox="0 0 160 160" 
    style={{ 
      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))',
      display: 'block', // Bu, yatayda ortalama için önemlidir
      margin: '0 auto',  // SVG'yi yatayda ortalar
      marginBottom: '40px' // Başlıkla arasındaki boşluğu ayarlar
    }}
  >
    {/* SVG kodun burada */}
    <path d="M30 100 L130 100 L125 120 L35 120 Z" fill="#2C5AA0" />
    <path d="M35 120 L125 120 L120 130 L40 130 Z" fill="#1E3A8A" />
    <rect x="40" y="90" width="80" height="10" fill="#8B4513" />
    <rect x="78" y="30" width="4" height="60" fill="#654321" />
    <path d="M82 35 L120 40 L120 75 L82 70 Z" fill="#F8F8FF" stroke="#E0E0E0" strokeWidth="1" />
    <rect x="82" y="30" width="15" height="8" fill="#FF6B6B" />
    <rect x="60" y="75" width="40" height="15" fill="#4A90E2" />
    <rect x="65" y="80" width="8" height="6" fill="#87CEEB" />
    <rect x="75" y="80" width="8" height="6" fill="#87CEEB" />
    <rect x="85" y="80" width="8" height="6" fill="#87CEEB" />
    <circle cx="45" cy="85" r="3" fill="#696969" />
    <path d="M45 82 L45 88 M42 85 L48 85 M42 88 L42 90 M48 88 L48 90" stroke="#696969" strokeWidth="1" fill="none" />
    <path d="M0 130 Q20 125 40 130 T80 130 T120 130 T160 130 L160 160 L0 160 Z" fill="#4FC3F7" opacity="0.7" />
    <path d="M0 135 Q15 132 30 135 T60 135 T90 135 T120 135 T160 135 L160 160 L0 160 Z" fill="#29B6F6" opacity="0.5" />
    <path d="M100 25 Q105 20 110 25" stroke="#708090" strokeWidth="2" fill="none" />
    <path d="M120 20 Q125 15 130 20" stroke="#708090" strokeWidth="2" fill="none" />
  </svg>
);

export default function StartScreen() {
  const navigate = useNavigate();

  const handleStartLearning = () => {
    navigate('/dashboard');
  };

  return (
    <div style={styles.container}>
      <div style={styles.topContent}>
        <ShipMascot />
        <h1 style={styles.title}>Maringo</h1>
        <p style={styles.subtitle}>Learn Maritime English!</p>
      </div>
      <button
        onClick={handleStartLearning}
        style={styles.button}
      >
        <span style={styles.buttonText}>Start Learning</span>
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '40px 24px',
    fontFamily: 'sans-serif',
    maxWidth: '400px',
    margin: '0 auto',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    borderRadius: '16px',
  },
  topContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: '42px',
    fontWeight: '700',
    color: '#3A86FF',
    marginBottom: '10px',
    textAlign: 'center',
    margin: 0,
  },
  subtitle: {
    fontSize: '18px',
    color: '#7B8794',
    marginBottom: '40px',
    textAlign: 'center',
    margin: 0,
  },
  button: {
    backgroundColor: '#3A86FF',
    padding: '18px 60px',
    borderRadius: '30px',
    border: 'none',
    cursor: 'pointer',
    outline: 'none',
    width: '100%',
    maxWidth: '300px',
    marginBottom: '20px',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: '20px',
    fontWeight: '600',
  },
};