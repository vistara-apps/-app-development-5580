import React from 'react';
import { Activity, BarChart3, Home, User } from 'lucide-react';

const AppShell = ({ children, currentView, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'workout', icon: Activity, label: 'Workout' },
    { id: 'progress', icon: BarChart3, label: 'Progress' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col max-w-lg mx-auto">
      {/* Header */}
      <header className="bg-white shadow-card px-lg py-md">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">FitFlow AI</h1>
            <p className="text-sm text-text-secondary">Your AI-powered trainer</p>
          </div>
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-lg py-lg overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-surface px-lg py-sm">
        <div className="flex justify-around">
          {navItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center gap-1 py-sm px-md rounded-md transition-colors ${
                currentView === id
                  ? 'text-primary bg-primary/10'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default AppShell;