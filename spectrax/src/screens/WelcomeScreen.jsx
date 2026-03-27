import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, User, Activity } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '24px',
      position: 'relative'
    }} className="animate-fade-in">
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <Menu size={28} color="var(--accent-cyan)" />
        <h2 style={{ letterSpacing: '2px', fontSize: '1.1rem', fontWeight: '700' }} className="text-cyan">
          SPECTRAX
        </h2>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '8px',
          borderRadius: '50%',
        }}>
          <User size={20} color="#fff" />
        </div>
      </div>

      {/* Hero Text */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', lineHeight: '1.2', marginBottom: '16px', fontWeight: '800' }}>
          AI Fitness<br/>Coach
        </h1>
        <p style={{ color: 'var(--accent-cyan)', letterSpacing: '1px', fontSize: '0.85rem', textTransform: 'uppercase' }}>
          Precision Fitness Powered by AI.
        </p>
      </div>

      {/* Center Image / Silhouette Card */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '40px' }}>
        <Card className="glass-panel" style={{ width: '100%', height: '320px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          
          <div style={{
            position: 'absolute', top: 16, left: 16, display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 8px var(--accent-cyan)' }}></div>
            <span style={{ fontSize: '0.7rem', letterSpacing: '1px', color: '#fff' }}>BIOMETRICS ACTIVE</span>
          </div>

          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <User size={180} color="rgba(255,255,255,0.3)" strokeWidth={1} style={{ filter: 'drop-shadow(0 0 30px rgba(0,229,255,0.7))' }} />
          </div>

          <div style={{
            position: 'absolute', bottom: 16, right: 16, display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,0,0,0.5)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(123,47,255,0.3)'
          }}>
            <Activity size={14} color="var(--accent-purple)" />
            <span style={{ fontSize: '0.7rem', letterSpacing: '1px', color: 'var(--accent-purple)' }}>NEURAL LINK 98%</span>
          </div>
        </Card>
      </div>

      {/* Action Button */}
      <div style={{ textAlign: 'center' }}>
        <Button variant="primary" onClick={() => navigate('/camera')} style={{ height: '60px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Start Analysis <span style={{ marginLeft: 8 }}>→</span>
        </Button>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', marginTop: '20px', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Powered by Spectrax Engine V4.2
        </p>
      </div>

    </div>
  );
};

export default WelcomeScreen;
