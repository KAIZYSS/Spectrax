import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, User, ShieldCheck, Dumbbell, Activity, Flame, Home, Camera as CameraIcon, BarChart2 } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAppContext } from '../state/AppContext';

const ResultScreen = () => {
  const navigate = useNavigate();
  const { sessionData, resetSession } = useAppContext();

  const handleRetake = () => {
    resetSession();
    navigate('/camera');
  };

  const bodyType = sessionData.bodyType || "Mesomorph";
  const confidence = sessionData.confidenceScore || 94;
  const recs = sessionData.recommendations || {
    diet: { title: "Balanced Macros", description: "Balanced macro ratio (40/30/30). Focus on lean proteins and complex carbohydrates to fuel explosive training cycles." },
    metabolism: { title: "Highly Efficient", description: "High efficiency detected. Your system processes energy rapidly with minimal subcutaneous fat storage retention." },
    workouts: [
      { name: "Power & Hypertrophy", details: "4 sets • 8-12 reps • Compound focus" },
      { name: "Explosive Agility", details: "20 mins • HIIT intervals • Core stability" }
    ]
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }} className="animate-fade-in">
      
      {/* Scrollable Content */}
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto', paddingBottom: '100px' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <Menu size={28} color="var(--accent-cyan)" />
          <h2 style={{ letterSpacing: '2px', fontSize: '1.1rem', fontWeight: '700' }} className="text-cyan">
            SPECTRAX
          </h2>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '8px', borderRadius: '50%' }}>
            <User size={20} color="#fff" />
          </div>
        </div>

        {/* Main Body Profile Card */}
        <Card className="mb-4" style={{ marginBottom: '24px', textAlign: 'center', padding: '32px 24px' }}>
          <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>
            Analysis Complete
          </h4>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px' }}>{bodyType}</h1>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: 'rgba(0,229,255,0.1)', borderRadius: '20px', border: '1px solid rgba(0,229,255,0.3)', marginBottom: '24px' }}>
            <ShieldCheck size={16} color="var(--accent-cyan)" />
            <span style={{ color: 'var(--accent-cyan)', fontWeight: '600', fontSize: '0.9rem' }}>{confidence}% Match</span>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Your skeletal structure and muscle distribution indicate a high capacity for hypertrophy and athletic performance. Spectrax has tailored your path for maximum power output.
          </p>
        </Card>

        {/* Diet Card */}
        <Card accentColor="var(--accent-purple)" style={{ marginBottom: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
            <div style={{ padding: '10px', background: 'rgba(123,47,255,0.2)', borderRadius: '12px' }}>
              <Activity size={20} color="var(--accent-purple)" />
            </div>
            <h3 style={{ fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Diet Plan</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            {recs.diet.description}
          </p>
        </Card>

        {/* Metabolism Card */}
        <Card accentColor="var(--accent-cyan)" style={{ marginBottom: '32px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
            <div style={{ padding: '10px', background: 'rgba(0,229,255,0.2)', borderRadius: '12px' }}>
               <Flame size={20} color="var(--accent-cyan)" />
            </div>
            <h3 style={{ fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Metabolism ({recs.metabolism.title})</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            {recs.metabolism.description}
          </p>
        </Card>

        <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' }}>
          Exercise Recommendation
        </h4>

        {/* Workout Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
          {recs.workouts.map((workout, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
               <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 {idx === 0 ? <Dumbbell size={32} color="var(--text-secondary)" /> : <Activity size={32} color="var(--text-secondary)" />}
               </div>
               <div style={{ flex: 1 }}>
                 <h4 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>{workout.name}</h4>
                 <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{workout.details}</p>
               </div>
               <div style={{ color: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent-cyan)' }}>
                 <Activity size={24} />
               </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          <Button variant="primary" onClick={() => navigate('/workouts')} style={{ padding: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Start Workout <span style={{ marginLeft: 8 }}>▶</span>
          </Button>
          <Button variant="secondary" onClick={handleRetake} style={{ padding: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Retake Analysis
          </Button>
        </div>

      </div>

      {/* Static Bottom Nav */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', display: 'flex', justifyContent: 'space-around', padding: '16px 0 24px', background: 'var(--bg-color)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }} onClick={() => navigate('/')}>
           <Home size={20} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }} onClick={handleRetake}>
           <CameraIcon size={20} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', color: 'var(--accent-cyan)', background: 'rgba(0,229,255,0.1)', padding: '12px', borderRadius: '50%', transform: 'translateY(-12px)' }}>
           <BarChart2 size={24} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }}>
           <User size={20} />
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
