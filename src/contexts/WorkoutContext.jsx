import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from './UserContext';

const WorkoutContext = createContext();

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};

export const WorkoutProvider = ({ children }) => {
  const { user } = useUser();
  const [currentWorkout, setCurrentWorkout] = useState(null);
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [workoutLogs, setWorkoutLogs] = useState([]);

  useEffect(() => {
    if (user) {
      // Load workout history from localStorage
      const savedHistory = localStorage.getItem(`fitflow_workouts_${user.id}`);
      if (savedHistory) {
        setWorkoutHistory(JSON.parse(savedHistory));
      }

      const savedLogs = localStorage.getItem(`fitflow_logs_${user.id}`);
      if (savedLogs) {
        setWorkoutLogs(JSON.parse(savedLogs));
      }
    }
  }, [user]);

  const saveWorkout = (workout) => {
    const newWorkout = {
      ...workout,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString()
    };
    
    const updatedHistory = [...workoutHistory, newWorkout];
    setWorkoutHistory(updatedHistory);
    localStorage.setItem(`fitflow_workouts_${user.id}`, JSON.stringify(updatedHistory));
    setCurrentWorkout(newWorkout);
  };

  const logExercise = (exerciseLog) => {
    const newLog = {
      ...exerciseLog,
      id: Date.now().toString(),
      workoutId: currentWorkout?.id,
      timestamp: new Date().toISOString()
    };
    
    const updatedLogs = [...workoutLogs, newLog];
    setWorkoutLogs(updatedLogs);
    localStorage.setItem(`fitflow_logs_${user.id}`, JSON.stringify(updatedLogs));
  };

  const completeWorkout = () => {
    if (currentWorkout) {
      const completedWorkout = {
        ...currentWorkout,
        completed: true,
        completedAt: new Date().toISOString()
      };
      
      const updatedHistory = workoutHistory.map(w => 
        w.id === currentWorkout.id ? completedWorkout : w
      );
      setWorkoutHistory(updatedHistory);
      localStorage.setItem(`fitflow_workouts_${user.id}`, JSON.stringify(updatedHistory));
      setCurrentWorkout(null);
    }
  };

  const value = {
    currentWorkout,
    workoutHistory,
    workoutLogs,
    setCurrentWorkout,
    saveWorkout,
    logExercise,
    completeWorkout
  };

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
};