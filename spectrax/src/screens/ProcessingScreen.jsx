import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { analyzeBodyImage } from '../services/aiService';
import { useAppContext } from '../state/AppContext';

const ProcessingScreen = () => {
  const navigate = useNavigate();
  const { sessionData, saveAnalysisResult } = useAppContext();

  useEffect(() => {
    let active = true;
    const processImg = async () => {
      // simulate the AI scan
      const result = await analyzeBodyImage(sessionData.imageUri);
      if (active) {
        saveAnalysisResult(result);
        navigate('/result');
      }
    };
    
    processImg();

    return () => { active = false; };
  }, [navigate, saveAnalysisResult, sessionData.imageUri]);

  return (
    <div style={{ flex: 1, background: 'var(--bg-color)' }} className="animate-fade-in">
      <Loader text="Analyzing your body type..." />
    </div>
  );
};

export default ProcessingScreen;
