import React, { useState } from 'react';
import { Play, Plus, TrendingUp, Calendar } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useWorkout } from '../contexts/WorkoutContext';
import WorkoutGenerator from './WorkoutGenerator';
import Card from './ui/Card';
import Button from './ui/Button';

const Dashboard = ({ onStartWorkout }) => {
  const { user } = useUser();
  const { currentWorkout, workoutHistory } = useWorkout();
  const [showGenerator, setShowGenerator] = useState(false);

  const recentWorkouts = workoutHistory.slice(-3).reverse();
  const completedWorkouts = workoutHistory.filter(w => w.completed).length;
  const weeklyStreak = 3; // Mock data for MVP

  if (showGenerator) {
    return (
      <WorkoutGenerator 
        onClose={() => setShowGenerator(false)}
        onWorkoutGenerated={() => setShowGenerator(false)}
      />
    );
  }

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-sm">
          Welcome back, {user?.name || 'Athlete'}!
        </h2>
        <p className="text-text-secondary">
          Ready to crush your fitness goals today?
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-md">
        <Card className="p-md">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 bg-accent/20 rounded-md flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-lg font-semibold">{completedWorkouts}</p>
              <p className="text-xs text-text-secondary">Workouts Done</p>
            </div>
          </div>
        </Card>

        <Card className="p-md">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 bg-primary/20 rounded-md flex items-center justify-center">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-lg font-semibold">{weeklyStreak}</p>
              <p className="text-xs text-text-secondary">Week Streak</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Current Workout */}
      {currentWorkout ? (
        <Card className="p-lg">
          <div className="flex items-center justify-between mb-md">
            <h3 className="text-lg font-semibold">Today's Workout</h3>
            <span className="text-sm text-accent font-medium">
              {currentWorkout.duration} min
            </span>
          </div>
          <p className="text-text-secondary mb-md">
            {currentWorkout.focusAreas?.join(', ')} • {currentWorkout.difficulty}
          </p>
          <div className="mb-lg">
            <p className="text-sm font-medium text-text-primary mb-sm">
              Exercises ({currentWorkout.exercises?.length || 0})
            </p>
            <div className="space-y-xs">
              {currentWorkout.exercises?.slice(0, 3).map((exercise, index) => (
                <div key={index} className="text-sm text-text-secondary">
                  • {exercise.name}
                </div>
              ))}
              {currentWorkout.exercises?.length > 3 && (
                <div className="text-sm text-text-secondary">
                  + {currentWorkout.exercises.length - 3} more exercises
                </div>
              )}
            </div>
          </div>
          <Button 
            onClick={onStartWorkout}
            className="w-full"
            size="lg"
          >
            <Play className="w-4 h-4 mr-sm" />
            Start Workout
          </Button>
        </Card>
      ) : (
        <Card className="p-lg text-center">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-md">
            <Plus className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-lg font-semibold mb-sm">Generate Your Workout</h3>
          <p className="text-text-secondary mb-lg">
            Get a personalized AI-generated workout based on your goals and preferences.
          </p>
          <Button 
            onClick={() => setShowGenerator(true)}
            className="w-full"
            size="lg"
          >
            Generate New Workout
          </Button>
        </Card>
      )}

      {/* Recent Workouts */}
      {recentWorkouts.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-md">Recent Workouts</h3>
          <div className="space-y-sm">
            {recentWorkouts.map((workout) => (
              <Card key={workout.id} className="p-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">
                      {workout.focusAreas?.join(', ')} Workout
                    </p>
                    <p className="text-sm text-text-secondary">
                      {new Date(workout.createdAt).toLocaleDateString()} • {workout.duration} min
                    </p>
                  </div>
                  {workout.completed && (
                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;