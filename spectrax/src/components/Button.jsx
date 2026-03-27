import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
  const baseStyles = {
    padding: '16px 24px',
    borderRadius: 'var(--btn-border-radius)',
    fontWeight: '600',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all 0.2s ease-in-out',
    width: '100%'
  };

  const variants = {
    primary: {
      background: 'linear-gradient(90deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)',
      color: '#ffffff',
      boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)',
    },
    secondary: {
      background: 'rgba(255, 255, 255, 0.05)',
      color: '#ffffff',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    },
    capture: {
      background: 'linear-gradient(135deg, rgba(0,229,255,0.7) 0%, rgba(123,47,255,0.7) 100%)',
      backdropFilter: 'blur(10px)',
      border: '2px solid var(--accent-cyan)',
      borderRadius: '50%',
      width: '80px',
      height: '80px',
      padding: '0',
      boxShadow: '0 0 20px rgba(0, 229, 255, 0.6), inset 0 0 20px rgba(0, 229, 255, 0.3)',
    }
  };

  const style = { ...baseStyles, ...variants[variant] };

  return (
    <button 
      onClick={onClick} 
      className={className} 
      style={{
        ...style,
        ...(variant === 'capture' && { transform: 'scale(1)' }),
        ...(props.style || {})
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = variant === 'capture' ? 'scale(0.95)' : 'scale(0.98)';
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = variant === 'capture' ? 'scale(1)' : 'scale(1)';
      }}
      {...Object.fromEntries(Object.entries(props).filter(([k]) => k !== 'style'))}
    >
      {variant === 'capture' ? (
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--text-primary)',
          margin: '0 auto',
        }}></div>
      ) : children}
    </button>
  );
};

export default Button;
