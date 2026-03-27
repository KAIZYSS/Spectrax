import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './state/AppContext';
import WelcomeScreen from './screens/WelcomeScreen';
import CameraScreen from './screens/CameraScreen';
import ProcessingScreen from './screens/ProcessingScreen';
import ResultScreen from './screens/ResultScreen';

import WorkoutListScreen from './screens/WorkoutListScreen';
import WorkoutDetailScreen from './screens/WorkoutDetailScreen';
import WorkoutScreen from './screens/WorkoutScreen';
import WorkoutSummaryScreen from './screens/WorkoutSummaryScreen';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/camera" element={<CameraScreen />} />
            <Route path="/processing" element={<ProcessingScreen />} />
            <Route path="/result" element={<ResultScreen />} />
            
            <Route path="/workouts" element={<WorkoutListScreen />} />
            <Route path="/workout/detail/:id" element={<WorkoutDetailScreen />} />
            <Route path="/workout/ar/:id" element={<WorkoutScreen />} />
            <Route path="/workout/summary" element={<WorkoutSummaryScreen />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
