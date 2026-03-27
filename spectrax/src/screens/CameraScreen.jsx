import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Timer, Grid, Camera as CameraIcon, Home, BarChart2, User, RefreshCcw } from 'lucide-react';
import CameraView from '../components/CameraView';
import Button from '../components/Button';
import { captureSnapshot } from '../services/cameraService';
import { useAppContext } from '../state/AppContext';

const CameraScreen = () => {
  const navigate = useNavigate();
  const { saveAnalysisResult } = useAppContext();
  const [videoElement, setVideoElement] = useState(null);

  const handleCapture = () => {
    if (videoElement) {
      const uri = captureSnapshot(videoElement);
      saveAnalysisResult({ imageUri: uri });
      navigate('/processing');
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000', overflow: 'hidden' }}>
      {/* Target Video Feed */}
      <CameraView 
        onStreamReady={(stream) => {
          // hack to get the video element back from the stream? 
          // Usually we'd do this via ref, but let's query selector it
          const v = document.querySelector('video');
          setVideoElement(v);
        }} 
      />

      {/* UI Overlay */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        
        {/* Top Guide Card */}
        <div style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', borderRadius: '16px', border: '1px solid rgba(0,229,255,0.3)', padding: '16px', textAlign: 'center' }}>
            <h4 style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '8px' }}>POSITIONING GUIDE</h4>
            <p style={{ color: '#fff', fontSize: '0.95rem' }}>Stand straight and fit your body inside the frame</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ background: 'rgba(0,0,0,0.6)', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Timer size={20} color="#fff" />
              <span style={{ fontSize: '0.7rem', color: '#fff', marginTop: '4px' }}>3s</span>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.6)', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Grid size={20} color="var(--accent-cyan)" />
              <span style={{ fontSize: '0.7rem', color: '#fff', marginTop: '4px' }}>ON</span>
            </div>
          </div>
        </div>

        {/* Center Alignment Guide */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '250px', height: '450px', border: '2px dashed rgba(0,229,255,0.5)', borderRadius: '120px 120px 20px 20px' }}>
           {/* Abstract human outline */}
           <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', width: '80px', height: '100px', border: '2px dashed rgba(0,229,255,0.5)', borderRadius: '50%' }}></div>
           <div style={{ position: 'absolute', top: '35%', left: '10%', width: '80%', height: '5px', background: 'rgba(0,229,255,0.5)' }}></div>
        </div>

        {/* Bottom Controls */}
        <div style={{ padding: '24px 24px 0 24px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-cyan)' }}></div>
              <span style={{ color: 'var(--accent-cyan)', fontSize: '0.7rem', letterSpacing: '1px' }}>AI ALIGNMENT<br/>ACTIVE</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem', letterSpacing: '1px' }}>FOV 92° • AUTO-<br/>LOCK</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            {/* Gallery placeholder */}
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <div style={{ width: '24px', height: '24px', background: 'var(--accent-purple)', borderRadius: '4px' }}></div>
            </div>
            
            {/* Capture Button */}
            <Button variant="capture" onClick={handleCapture} />

            {/* Switch Camera */}
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <RefreshCcw size={20} color="#fff" />
            </div>
          </div>

        </div>

        {/* Bottom Nav */}
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '16px 0 24px', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }} onClick={() => navigate('/')}>
             <Home size={20} />
             <span style={{ fontSize: '0.6rem' }}>HOME</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', color: 'var(--accent-cyan)' }}>
             <CameraIcon size={20} />
             <span style={{ fontSize: '0.6rem' }}>CAPTURE</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }}>
             <BarChart2 size={20} />
             <span style={{ fontSize: '0.6rem' }}>INSIGHTS</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5 }}>
             <User size={20} />
             <span style={{ fontSize: '0.6rem' }}>PROFILE</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CameraScreen;
