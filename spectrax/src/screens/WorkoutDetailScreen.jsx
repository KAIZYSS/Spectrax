import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Target, ShieldCheck, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

const INSTRUCTIONS = {
  squats: {
    name: 'Bodyweight Squats',
    description: 'A fundamental lower body movement that strengthens the quadriceps, hamstrings, and glutes.',
    steps: [
      'Stand with feet shoulder-width apart.',
      'Keep your back straight and chest up.',
      'Lower your hips back and down as if sitting in a chair.',
      'Ensure your knees do not bow inward.',
      'Push through your heels to return to standing.'
    ],
    tips: 'Watch the AR skeleton overlay. The neon arrow will guide your depth and back posture.'
  }
};

const WorkoutDetailScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const workout = INSTRUCTIONS[id] || INSTRUCTIONS['squats'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
          <ArrowLeft size={20} />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '16px', color: 'var(--accent-cyan)' }}>
          {workout.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '32px' }}>
          {workout.description}
        </p>

        <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={18} color="var(--accent-purple)" /> Execution Steps
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          {workout.steps.map((step, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(123,47,255,0.2)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: '700', flexShrink: 0 }}>
                {idx + 1}
              </div>
              <p style={{ color: '#fff', fontSize: '0.95rem', lineHeight: 1.5 }}>
                {step}
              </p>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)', padding: '20px', borderRadius: '16px', display: 'flex', gap: '12px' }}>
          <AlertCircle size={24} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem', fontWeight: '700', marginBottom: '4px' }}>Pro Tip</h4>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', lineHeight: 1.5 }}>{workout.tips}</p>
          </div>
        </div>
      </div>

      <Button variant="primary" onClick={() => navigate(`/workout/ar/${id}`)} style={{ padding: '20px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '800' }}>
        Start AR Session <span style={{ marginLeft: 8 }}>▶</span>
      </Button>
    </div>
  );
};

export default WorkoutDetailScreen;
