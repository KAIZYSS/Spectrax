/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [sessionData, setSessionData] = useState({
    imageUri: null,
    bodyType: null,
    confidenceScore: null,
    recommendations: null,
  });

  const saveAnalysisResult = (data) => {
    setSessionData((prev) => ({ ...prev, ...data }));
  };

  const resetSession = () => {
    setSessionData({
      imageUri: null,
      bodyType: null,
      confidenceScore: null,
      recommendations: null,
    });
  };

  return (
    <AppContext.Provider value={{ sessionData, saveAnalysisResult, resetSession }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
