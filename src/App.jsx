import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import WorkoutSession from './components/WorkoutSession';
import Progress from './components/Progress';
import Profile from './components/Profile';
import { UserProvider, useUser } from './contexts/UserContext';
import { WorkoutProvider } from './contexts/WorkoutContext';

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { user } = useUser();

  if (!user) {
    return <Profile onComplete={() => setCurrentView('dashboard')} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onStartWorkout={() => setCurrentView('workout')} />;
      case 'workout':
        return <WorkoutSession onComplete={() => setCurrentView('dashboard')} />;
      case 'progress':
        return <Progress />;
      case 'profile':
        return <Profile onComplete={() => setCurrentView('dashboard')} />;
      default:
        return <Dashboard onStartWorkout={() => setCurrentView('workout')} />;
    }
  };

  return (
    <AppShell currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </AppShell>
  );
}

function App() {
  return (
    <UserProvider>
      <WorkoutProvider>
        <AppContent />
      </WorkoutProvider>
    </UserProvider>
  );
}

export default App;