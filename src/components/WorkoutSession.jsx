import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, Pause, SkipForward, CheckCircle, Clock } from 'lucide-react';
import { useWorkout } from '../contexts/WorkoutContext';
import Button from './ui/Button';
import Card from './ui/Card';
import ExerciseDetails from './ExerciseDetails';

const WorkoutSession = ({ onComplete }) => {
  const { currentWorkout, logExercise, completeWorkout } = useWorkout();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showExerciseDetails, setShowExerciseDetails] = useState(false);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!currentWorkout || !currentWorkout.exercises) {
    return (
      <div className="text-center py-xl">
        <p className="text-text-secondary">No workout available</p>
        <Button onClick={onComplete} className="mt-md">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const currentExercise = currentWorkout.exercises[currentExerciseIndex];
  const isLastExercise = currentExerciseIndex === currentWorkout.exercises.length - 1;
  const progress = ((currentExerciseIndex + 1) / currentWorkout.exercises.length) * 100;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextExercise = () => {
    if (isLastExercise) {
      completeWorkout();
      onComplete();
    } else {
      setCurrentExerciseIndex(prev => prev + 1);
    }
  };

  const handleLogExercise = (exerciseData) => {
    logExercise({
      exerciseId: currentExercise.id || currentExerciseIndex,
      exerciseName: currentExercise.name,
      ...exerciseData
    });
    handleNextExercise();
  };

  if (showExerciseDetails) {
    return (
      <ExerciseDetails
        exercise={currentExercise}
        onBack={() => setShowExerciseDetails(false)}
        onComplete={handleLogExercise}
      />
    );
  }

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={onComplete}
          className="p-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="text-center">
          <p className="text-sm text-text-secondary">Exercise {currentExerciseIndex + 1} of {currentWorkout.exercises.length}</p>
          <div className="flex items-center gap-sm text-text-secondary">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{formatTime(timer)}</span>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-sm"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-surface rounded-full h-2">
        <div
          className="bg-accent h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Current Exercise */}
      <Card className="p-lg">
        <div className="text-center mb-lg">
          <h2 className="text-2xl font-bold text-text-primary mb-sm">
            {currentExercise.name}
          </h2>
          <p className="text-text-secondary mb-md">
            {currentExercise.description}
          </p>
          
          <div className="grid grid-cols-2 gap-md mb-lg">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{currentExercise.sets}</p>
              <p className="text-sm text-text-secondary">Sets</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">{currentExercise.reps}</p>
              <p className="text-sm text-text-secondary">Reps</p>
            </div>
          </div>

          <Button
            onClick={() => setShowExerciseDetails(true)}
            variant="outline"
            className="w-full mb-md"
          >
            View Exercise Details
          </Button>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-md">
        <Button
          onClick={() => handleLogExercise({ completed: true, notes: 'Completed as prescribed' })}
          className="w-full"
          size="lg"
        >
          <CheckCircle className="w-4 h-4 mr-sm" />
          Complete Set
        </Button>
        
        <Button
          onClick={handleNextExercise}
          variant="outline"
          className="w-full"
          size="lg"
        >
          <SkipForward className="w-4 h-4 mr-sm" />
          {isLastExercise ? 'Finish' : 'Skip'}
        </Button>
      </div>

      {/* Exercise Queue */}
      {currentExerciseIndex < currentWorkout.exercises.length - 1 && (
        <Card className="p-lg">
          <h3 className="font-semibold mb-md text-text-secondary">Up Next:</h3>
          <div className="space-y-sm">
            {currentWorkout.exercises.slice(currentExerciseIndex + 1, currentExerciseIndex + 3).map((exercise, index) => (
              <div key={index} className="flex items-center gap-md p-sm bg-surface rounded-md">
                <div className="w-6 h-6 bg-text-secondary/20 rounded-full flex items-center justify-center">
                  <span className="text-xs text-text-secondary">{currentExerciseIndex + index + 2}</span>
                </div>
                <div>
                  <p className="font-medium text-sm">{exercise.name}</p>
                  <p className="text-xs text-text-secondary">{exercise.sets} sets × {exercise.reps}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default WorkoutSession;