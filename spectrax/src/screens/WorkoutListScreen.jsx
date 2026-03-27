import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Dumbbell, Activity } from 'lucide-react';
import Button from '../components/Button';
import { useAppContext } from '../state/AppContext';

const WORKOUTS = [
  { id: 'squats', name: 'Bodyweight Squats', focus: 'Lower Body & Core', difficulty: 'Beginner', duration: '3 mins' },
  { id: 'pushups', name: 'Standard Pushups', focus: 'Chest & Arms', difficulty: 'Intermediate', duration: '2 mins' },
  { id: 'lunges', name: 'Alternating Lunges', focus: 'Legs & Stability', difficulty: 'Beginner', duration: '3 mins' }
];

const WorkoutListScreen = () => {
  const navigate = useNavigate();
  const { sessionData } = useAppContext();

  // Highlight recommended workouts based on previous ai scan
  const recommendations = sessionData?.recommendations?.workouts || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px', overflowY: 'auto' }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <button onClick={() => navigate('/result')} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>Workout Selection</h2>
      </div>

      <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>
        Select an exercise to enter the AR tracking session. The system will guide you and evaluate your form in real-time.
      </p>

      {/* Recommended Section */}
      {recommendations.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px' }}>Suggested for You</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recommendations.map((rec, idx) => (
              <div key={`rec-${idx}`} style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.1) 0%, rgba(123,47,255,0.1) 100%)', border: '1px solid rgba(0,229,255,0.2)', padding: '20px', borderRadius: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', color: 'var(--accent-cyan)' }}>
                  <Dumbbell size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '4px' }}>{rec.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{rec.details}</p>
                </div>
                {/* Always mapping recommendations to 'squats' as a working prototype for the AR tracker */}
                <button onClick={() => navigate('/workout/detail/squats')} style={{ width: '40px', height: '40px', background: 'var(--accent-cyan)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
                  <Play size={16} fill="#000" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Library Section */}
      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px' }}>Exercise Library</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '40px' }}>
        {WORKOUTS.map((workout) => (
          <div key={workout.id} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '20px', borderRadius: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ padding: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', color: '#fff' }}>
              <Activity size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '4px' }}>{workout.name}</h3>
              <div style={{ display: 'flex', gap: '8px', fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                <span>{workout.difficulty}</span> • <span>{workout.duration}</span>
              </div>
            </div>
            <button onClick={() => navigate(`/workout/detail/${workout.id}`)} style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <Play size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutListScreen;
