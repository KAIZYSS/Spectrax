import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Timer, Dumbbell, Target, Flame, PauseCircle, StopCircle } from 'lucide-react';
import { initPoseTracker, calculateAngle } from '../services/poseService';
import { useAppContext } from '../state/AppContext';

const WorkoutScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { saveAnalysisResult } = useAppContext();
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  
  const [reps, setReps] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [calories, setCalories] = useState(0);
  const [advice, setAdvice] = useState('Align body within frame to start');
  const [isSquatting, setIsSquatting] = useState(false);

  // Stats refs to avoid state closures in callbacks
  const trackingStats = useRef({
    totalFrames: 0,
    cumulativeAccuracy: 0,
    faults: 0,
    lastRepState: false
  });

  useEffect(() => {
    let cameraInstance = null;
    let poseInstance = null;

    const onResults = (results) => {
      if (!canvasRef.current || !videoRef.current) return;
      const canvasCtx = canvasRef.current.getContext('2d');
      canvasCtx.save();
      canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      if (results.poseLandmarks) {
        // Draw the neon skeleton (using standard canvas APIs instead of drawing_utils for full styling control)
        const lm = results.poseLandmarks;
        
        // Custom neon drawing helper
        const drawLine = (startIdx, endIdx, color) => {
          const start = lm[startIdx];
          const end = lm[endIdx];
          if (start.visibility > 0.5 && end.visibility > 0.5) {
            canvasCtx.beginPath();
            canvasCtx.moveTo(start.x * canvasRef.current.width, start.y * canvasRef.current.height);
            canvasCtx.lineTo(end.x * canvasRef.current.width, end.y * canvasRef.current.height);
            canvasCtx.strokeStyle = color;
            canvasCtx.lineWidth = 4;
            canvasCtx.shadowColor = color;
            canvasCtx.shadowBlur = 10;
            canvasCtx.stroke();
          }
        };

        // Simplified skeleton mapping logic
        ['#00E5FF'].forEach(color => {
          drawLine(11, 12, color); // shoulders
          drawLine(11, 23, color); // left torso
          drawLine(12, 24, color); // right torso
          drawLine(23, 24, color); // hips
          drawLine(23, 25, color); // left quad
          drawLine(24, 26, color); // right quad
          drawLine(25, 27, color); // left calf
          drawLine(26, 28, color); // right calf
        });

        // Application Logic: MOCK Squat Tracker
        const leftHip = lm[23];
        const leftKnee = lm[25];
        const leftAnkle = lm[27];
        
        let frameAcc = 100;

        if (leftHip.visibility > 0.5 && leftKnee.visibility > 0.5 && leftAnkle.visibility > 0.5) {
           const kneeAngle = calculateAngle(leftHip, leftKnee, leftAnkle);
           
           // Simple Squat Logic
           if (kneeAngle < 100) {
              setAdvice('Hold depth... push up through heels');
              if (!trackingStats.current.lastRepState) {
                  trackingStats.current.lastRepState = true;
                  setReps(r => r + 1);
                  setCalories(c => c + 3);
              }
           } else if (kneeAngle > 160) {
              setAdvice('Keep back straight and lower hips');
              trackingStats.current.lastRepState = false;
           }

           // Form check (knees bowing) - simplified calculation based on x distance
           if (Math.abs(lm[25].x - lm[26].x) < 0.1) {
              frameAcc -= 20;
              setAdvice('Keep knees outward!');
              trackingStats.current.faults++;
              
              // Draw correction arrow (mocking the UI element)
              canvasCtx.beginPath();
              canvasCtx.arc(lm[26].x * canvasRef.current.width, lm[26].y * canvasRef.current.height, 20, 0, 2*Math.PI);
              canvasCtx.strokeStyle = 'var(--accent-purple)';
              canvasCtx.stroke();
           }
        }

        // Update ongoing averages
        trackingStats.current.totalFrames++;
        trackingStats.current.cumulativeAccuracy += frameAcc;
        const currentAvg = Math.floor(trackingStats.current.cumulativeAccuracy / trackingStats.current.totalFrames);
        setAccuracy(currentAvg);
      }
      canvasCtx.restore();
    };

    const startTracker = async () => {
      try {
        const { pose, camera } = initPoseTracker(videoRef.current, onResults);
        cameraInstance = camera;
        poseInstance = pose;
      } catch (e) {
        console.error("Camera failed", e);
      }
    };
    startTracker();

    return () => {
      if (cameraInstance) {
        // cleanup logic
        if(typeof cameraInstance.stop === 'function') cameraInstance.stop();
      }
      if (poseInstance) poseInstance.close();
    };
  }, []);

  const handleEndSession = () => {
    saveAnalysisResult({
      workoutStats: {
        accuracy: accuracy,
        reps: reps,
        calories: calories,
        faults: trackingStats.current.faults
      }
    });
    navigate('/workout/summary');
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Background Camera Feed Simulation */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}></video>
        <canvas ref={canvasRef} width={640} height={480} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}></canvas>
        
        {/* AR Scanline Overlay */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none', opacity: 0.2, background: 'linear-gradient(to bottom, transparent, rgba(0, 229, 255, 0.1) 50%, transparent)', backgroundSize: '100% 4px' }}></div>
      </div>

      {/* Top App Bar */}
      <header style={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 24px', backdropFilter: 'blur(8px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate(-1)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(24, 28, 34, 0.4)', border: '1px solid rgba(185, 202, 203, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
            <ArrowLeft size={20} />
          </button>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#94a3b8' }}>Session Active</span>
            <h1 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent-cyan)', margin: 0 }}>{id.toUpperCase()}</h1>
          </div>
        </div>
        <div style={{ background: 'rgba(24, 28, 34, 0.4)', border: '1px solid rgba(185, 202, 203, 0.15)', padding: '8px 16px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Timer size={18} color="var(--accent-purple)" />
          <span style={{ fontWeight: '700', fontSize: '1.2rem', color: '#fff', fontVariantNumeric: 'tabular-nums' }}>Live</span>
        </div>
      </header>

      {/* Floating Correction Label */}
      <div style={{ position: 'absolute', top: '52%', right: '5%', zIndex: 30, display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ height: '1px', width: '32px', background: 'var(--accent-purple)' }}></div>
        <div style={{ background: 'rgba(24, 28, 34, 0.7)', border: '1px solid rgba(185, 202, 203, 0.15)', padding: '4px 12px', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
          <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-purple)', fontWeight: '700', margin: 0 }}>{advice}</p>
        </div>
      </div>

      {/* Joint Accuracy HUD */}
      <div style={{ position: 'absolute', top: '38%', left: '10%', zIndex: 30 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.65rem', color: 'rgba(0,229,255,0.7)', textTransform: 'uppercase', letterSpacing: '1px' }}>Stability</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-cyan)', lineHeight: 1 }}>{accuracy}%</div>
          <div style={{ width: '48px', height: '4px', background: 'rgba(255,255,255,0.1)', marginTop: '4px', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--accent-cyan)', width: accuracy + '%' }}></div>
          </div>
        </div>
      </div>

      {/* Main HUD Elements */}
      <main style={{ position: 'relative', zIndex: 40, height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '120px', paddingLeft: '24px', paddingRight: '24px', pointerEvents: 'none' }}>
        
        {/* AR Guidance Message */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.2)', backdropFilter: 'blur(12px)', padding: '12px 24px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)', animation: 'pulse 1s infinite' }}></span>
            <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent-cyan)', fontWeight: '700', margin: 0 }}>AI Tracking Active</p>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', pointerEvents: 'auto' }}>
          {/* Reps */}
          <div style={{ background: 'rgba(24, 28, 34, 0.4)', border: '1px solid rgba(185, 202, 203, 0.15)', padding: '16px', borderRadius: '24px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)' }}>
            <div style={{ position: 'absolute', top: '8px', right: '8px', opacity: 0.1 }}><Dumbbell size={32} /></div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(0,229,255,0.6)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Total Reps</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff' }}>{reps}</div>
          </div>
          {/* Accuracy */}
          <div style={{ background: 'rgba(24, 28, 34, 0.4)', border: '1px solid rgba(185, 202, 203, 0.15)', padding: '16px', borderRadius: '24px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)' }}>
            <div style={{ position: 'absolute', top: '8px', right: '8px', opacity: 0.1 }}><Target size={32} /></div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(123,47,255,0.6)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Avg Acc</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent-purple)' }}>{accuracy}<span style={{ fontSize: '1rem' }}>%</span></div>
          </div>
          {/* Calories */}
          <div style={{ background: 'rgba(24, 28, 34, 0.4)', border: '1px solid rgba(185, 202, 203, 0.15)', padding: '16px', borderRadius: '24px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(10px)' }}>
            <div style={{ position: 'absolute', top: '8px', right: '8px', opacity: 0.1 }}><Flame size={32} /></div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(0,229,255,0.6)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Burned</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff' }}>{calories}<span style={{ fontSize: '0.75rem', marginLeft: '4px', textTransform: 'uppercase', color: '#94a3b8' }}>kcal</span></div>
          </div>
        </div>
      </main>

      {/* Session Controls */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: 50, display: 'flex', justifyContent: 'center', padding: '16px 24px 32px 24px', background: 'linear-gradient(to top, #0d0f17 20%, rgba(13,15,23,0) 100%)' }}>
        <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
          <button style={{ flex: 1, background: 'rgba(24, 28, 34, 0.4)', border: '1px solid rgba(185, 202, 203, 0.15)', padding: '20px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--accent-cyan)' }}>
            <PauseCircle size={20} />
            <span style={{ fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>Pause</span>
          </button>
          <button onClick={handleEndSession} style={{ flex: 1.5, background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)', padding: '20px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#fff', boxShadow: '0 0 30px rgba(0,229,255,0.3)', border: 'none', cursor: 'pointer' }}>
            <StopCircle size={20} />
            <span style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>End Session</span>
          </button>
        </div>
      </div>

    </div>
  );
};

export default WorkoutScreen;
