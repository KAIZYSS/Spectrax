import React from 'react';
import { Activity } from 'lucide-react';

const Loader = ({ text = "Analyzing..." }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
      gap: '24px'
    }}>
      <div style={{ position: 'relative', width: '120px', height: '120px' }}>
        {/* Outer rotating ring */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          border: '2px solid rgba(0, 229, 255, 0.2)',
          borderTopColor: 'var(--accent-cyan)',
          borderRadius: '50%',
          animation: 'spin 1.5s linear infinite'
        }}></div>
        {/* Inner rotating ring */}
        <div style={{
          position: 'absolute',
          top: '15px', left: '15px', right: '15px', bottom: '15px',
          border: '2px solid rgba(123, 47, 255, 0.2)',
          borderRightColor: 'var(--accent-purple)',
          borderRadius: '50%',
          animation: 'spin reverse 2s linear infinite'
        }}></div>
        {/* Center Icon */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'var(--accent-cyan)'
        }}>
          <Activity size={40} />
        </div>
      </div>
      
      <div style={{ textAlign: 'center' }}>
        <h3 className="gradient-text animate-fade-in" style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
          {text}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Please hold still while we scan your biometrics
        </p>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loader;
