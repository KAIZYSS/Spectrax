import React, { useEffect, useRef } from 'react';
import { openCamera, stopCamera } from '../services/cameraService';

const CameraView = ({ onStreamReady }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    let active = true;
    const startCam = async () => {
      try {
        const stream = await openCamera(videoRef.current);
        if (active && onStreamReady) {
          onStreamReady(stream);
        }
      } catch (err) {
        console.error("Failed to start camera", err);
      }
    };
    startCam();

    return () => {
      active = false;
      stopCamera();
    };
  }, [onStreamReady]);

  return (
    <video 
      ref={videoRef} 
      autoPlay 
      playsInline 
      muted 
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 0
      }} 
    />
  );
};

export default CameraView;
