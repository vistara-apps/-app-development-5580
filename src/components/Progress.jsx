import React, { useState } from 'react';
import { TrendingUp, Calendar, Target, Award } from 'lucide-react';
import { useWorkout } from '../contexts/WorkoutContext';
import Card from './ui/Card';
import ProgressChart from './ProgressChart';

const Progress = () => {
  const { workoutHistory, workoutLogs } = useWorkout();
  const [timeframe, setTimeframe] = useState('week');

  const completedWorkouts = workoutHistory.filter(w => w.completed);
  const totalWorkouts = completedWorkouts.length;
  const thisWeekWorkouts = completedWorkouts.filter(w => {
    const workoutDate = new Date(w.completedAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return workoutDate >= weekAgo;
  }).length;

  const averageWorkoutDuration = totalWorkouts > 0 
    ? Math.round(completedWorkouts.reduce((sum, w) => sum + (w.duration || 30), 0) / totalWorkouts)
    : 0;

  const consistencyRate = totalWorkouts > 0 ? Math.round((thisWeekWorkouts / 7) * 100) : 0;

  const stats = [
    {
      icon: TrendingUp,
      label: 'Total Workouts',
      value: totalWorkouts,
      color: 'accent'
    },
    {
      icon: Calendar,
      label: 'This Week',
      value: thisWeekWorkouts,
      color: 'primary'
    },
    {
      icon: Target,
      label: 'Avg Duration',
      value: `${averageWorkoutDuration}m`,
      color: 'accent'
    },
    {
      icon: Award,
      label: 'Consistency',
      value: `${consistencyRate}%`,
      color: 'primary'
    }
  ];

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-sm">
          Your Progress
        </h2>
        <p className="text-text-secondary">
          Track your fitness journey and achievements
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-md">
        {stats.map(({ icon: Icon, label, value, color }, index) => (
          <Card key={index} className="p-md">
            <div className="flex items-center gap-sm mb-sm">
              <div className={`w-8 h-8 bg-${color}/20 rounded-md flex items-center justify-center`}>
                <Icon className={`w-4 h-4 text-${color}`} />
              </div>
            </div>
            <p className="text-xl font-bold text-text-primary">{value}</p>
            <p className="text-xs text-text-secondary">{label}</p>
          </Card>
        ))}
      </div>

      {/* Progress Chart */}
      <Card className="p-lg">
        <div className="flex items-center justify-between mb-md">
          <h3 className="font-semibold">Workout Frequency</h3>
          <div className="flex bg-surface rounded-md p-1">
            {['week', 'month', 'year'].map((period) => (
              <button
                key={period}
                onClick={() => setTimeframe(period)}
                className={`px-sm py-xs rounded text-xs font-medium transition-colors capitalize ${
                  timeframe === period
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
        <ProgressChart workouts={completedWorkouts} timeframe={timeframe} />
      </Card>

      {/* Recent Achievements */}
      <Card className="p-lg">
        <h3 className="font-semibold mb-md">Achievements</h3>
        {totalWorkouts === 0 ? (
          <div className="text-center py-lg">
            <Award className="w-12 h-12 text-text-secondary mx-auto mb-sm" />
            <p className="text-text-secondary">Complete your first workout to unlock achievements!</p>
          </div>
        ) : (
          <div className="space-y-sm">
            {totalWorkouts >= 1 && (
              <div className="flex items-center gap-md p-sm bg-accent/10 rounded-md">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-accent">First Workout Complete!</p>
                  <p className="text-xs text-text-secondary">You've started your fitness journey</p>
                </div>
              </div>
            )}
            {totalWorkouts >= 5 && (
              <div className="flex items-center gap-md p-sm bg-primary/10 rounded-md">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-primary">Consistency Builder</p>
                  <p className="text-xs text-text-secondary">Completed 5 workouts</p>
                </div>
              </div>
            )}
            {thisWeekWorkouts >= 3 && (
              <div className="flex items-center gap-md p-sm bg-accent/10 rounded-md">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-medium text-accent">Weekly Warrior</p>
                  <p className="text-xs text-text-secondary">3+ workouts this week</p>
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Workout History */}
      {completedWorkouts.length > 0 && (
        <Card className="p-lg">
          <h3 className="font-semibold mb-md">Recent Workouts</h3>
          <div className="space-y-sm">
            {completedWorkouts.slice(-5).reverse().map((workout) => (
              <div key={workout.id} className="flex items-center justify-between p-sm bg-surface rounded-md">
                <div>
                  <p className="font-medium text-sm">
                    {workout.focusAreas?.join(', ')} Workout
                  </p>
                  <p className="text-xs text-text-secondary">
                    {new Date(workout.completedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{workout.duration}m</p>
                  <p className="text-xs text-accent">✓ Completed</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Progress;