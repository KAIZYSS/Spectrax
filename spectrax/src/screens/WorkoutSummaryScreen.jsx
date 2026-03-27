import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Flame, ShieldCheck, Dumbbell, Award, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAppContext } from '../state/AppContext';

const WorkoutSummaryScreen = () => {
  const navigate = useNavigate();
  const { sessionData } = useAppContext();
  
  const stats = sessionData?.workoutStats || {
    accuracy: 94,
    reps: 15,
    calories: 42,
    faults: 2
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px' }} className="animate-fade-in">
      
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '32px' }}>
        <div style={{ textAlign: 'center', marginTop: '32px', marginBottom: '40px' }}>
          <div style={{ display: 'inline-flex', padding: '16px', background: 'rgba(0,229,255,0.1)', borderRadius: '50%', marginBottom: '16px' }}>
            <Award size={48} color="var(--accent-cyan)" />
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '8px' }}>Session<br/>Complete</h1>
          <p style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>AI Validation Passed</p>
        </div>

        {/* Global Score */}
        <Card accentColor="var(--accent-cyan)" style={{ padding: '24px', textAlign: 'center', marginBottom: '24px' }}>
          <h4 style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginBottom: '8px' }}>Overall Accuracy</h4>
          <div style={{ fontSize: '4rem', fontWeight: '800', color: 'var(--accent-cyan)', lineHeight: 1 }}>
            {stats.accuracy}<span style={{ fontSize: '2rem' }}>%</span>
          </div>
          <p style={{ color: '#fff', fontSize: '0.9rem', marginTop: '8px' }}>
            {stats.accuracy > 90 ? "Excellent Form! Minimal deviations detected." : "Good Work! Focus on keeping a straight back next time."}
          </p>
        </Card>

        {/* Breakdown */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
            <Dumbbell size={24} color="var(--accent-purple)" style={{ marginBottom: '12px' }} />
            <span style={{ fontSize: '2rem', fontWeight: '700', color: '#fff' }}>{stats.reps}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Valid Reps</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
            <Flame size={24} color="#ff6b6b" style={{ marginBottom: '12px' }} />
            <span style={{ fontSize: '2rem', fontWeight: '700', color: '#fff' }}>{stats.calories} <span style={{ fontSize: '1rem', color: '#94a3b8' }}>kcal</span></span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Burned</span>
          </div>
        </div>

        {/* AI Insight */}
        <div style={{ background: 'rgba(123,47,255,0.1)', border: '1px solid rgba(123,47,255,0.3)', padding: '20px', borderRadius: '16px', display: 'flex', gap: '12px' }}>
          <ShieldCheck size={24} color="var(--accent-purple)" style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ color: 'var(--accent-purple)', fontSize: '0.9rem', fontWeight: '700', marginBottom: '4px' }}>AI Motion Insight</h4>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', lineHeight: 1.5 }}>
              Your depth was consistent on 85% of reps. You drifted forward slightly causing {stats.faults} tracking corrections. Keep your weight centered on your heels.
            </p>
          </div>
        </div>

      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Button variant="primary" onClick={() => navigate('/result')} style={{ padding: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Back to Body Profile
        </Button>
      </div>
    </div>
  );
};

export default WorkoutSummaryScreen;
