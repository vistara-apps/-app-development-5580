import React, { useState } from 'react';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useWorkout } from '../contexts/WorkoutContext';
import Button from './ui/Button';
import Card from './ui/Card';
import { generateWorkout } from '../services/aiService';

const WorkoutGenerator = ({ onClose, onWorkoutGenerated }) => {
  const { user } = useUser();
  const { saveWorkout } = useWorkout();
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    duration: '30',
    focusAreas: [],
    equipment: user?.equipment || [],
    difficulty: user?.experienceLevel || 'beginner'
  });

  const focusOptions = [
    'Upper Body', 'Lower Body', 'Core', 'Cardio', 'Full Body', 'Flexibility'
  ];

  const equipmentOptions = [
    'Bodyweight', 'Dumbbells', 'Resistance Bands', 'Pull-up Bar', 'Kettlebell', 'Barbell'
  ];

  const handleFocusToggle = (focus) => {
    setPreferences(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(focus)
        ? prev.focusAreas.filter(f => f !== focus)
        : [...prev.focusAreas, focus]
    }));
  };

  const handleEquipmentToggle = (equipment) => {
    setPreferences(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipment)
        ? prev.equipment.filter(e => e !== equipment)
        : [...prev.equipment, equipment]
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const workout = await generateWorkout(user, preferences);
      saveWorkout(workout);
      onWorkoutGenerated();
    } catch (error) {
      console.error('Failed to generate workout:', error);
      // Fallback workout for MVP
      const fallbackWorkout = {
        duration: parseInt(preferences.duration),
        focusAreas: preferences.focusAreas.length > 0 ? preferences.focusAreas : ['Full Body'],
        difficulty: preferences.difficulty,
        exercises: [
          { name: 'Push-ups', sets: 3, reps: '10-15', description: 'Classic upper body exercise' },
          { name: 'Squats', sets: 3, reps: '15-20', description: 'Lower body strength builder' },
          { name: 'Plank', sets: 3, reps: '30-60 sec', description: 'Core stability exercise' },
          { name: 'Mountain Climbers', sets: 3, reps: '20-30', description: 'Cardio and core exercise' }
        ]
      };
      saveWorkout(fallbackWorkout);
      onWorkoutGenerated();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-lg animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-md">
        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
          className="p-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-xl font-semibold">Generate Workout</h2>
          <p className="text-sm text-text-secondary">Customize your AI workout</p>
        </div>
      </div>

      {/* Duration */}
      <Card className="p-lg">
        <h3 className="font-semibold mb-md">Workout Duration</h3>
        <div className="grid grid-cols-3 gap-sm">
          {['15', '30', '45', '60'].map((duration) => (
            <button
              key={duration}
              onClick={() => setPreferences(prev => ({ ...prev, duration }))}
              className={`p-md rounded-md border-2 text-center transition-colors ${
                preferences.duration === duration
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-surface text-text-secondary hover:border-primary/50'
              }`}
            >
              {duration} min
            </button>
          ))}
        </div>
      </Card>

      {/* Focus Areas */}
      <Card className="p-lg">
        <h3 className="font-semibold mb-md">Focus Areas</h3>
        <div className="grid grid-cols-2 gap-sm">
          {focusOptions.map((focus) => (
            <button
              key={focus}
              onClick={() => handleFocusToggle(focus)}
              className={`p-sm rounded-md border-2 text-sm transition-colors ${
                preferences.focusAreas.includes(focus)
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-surface text-text-secondary hover:border-accent/50'
              }`}
            >
              {focus}
            </button>
          ))}
        </div>
      </Card>

      {/* Equipment */}
      <Card className="p-lg">
        <h3 className="font-semibold mb-md">Available Equipment</h3>
        <div className="grid grid-cols-2 gap-sm">
          {equipmentOptions.map((equipment) => (
            <button
              key={equipment}
              onClick={() => handleEquipmentToggle(equipment)}
              className={`p-sm rounded-md border-2 text-sm transition-colors ${
                preferences.equipment.includes(equipment)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-surface text-text-secondary hover:border-primary/50'
              }`}
            >
              {equipment}
            </button>
          ))}
        </div>
      </Card>

      {/* Difficulty */}
      <Card className="p-lg">
        <h3 className="font-semibold mb-md">Difficulty Level</h3>
        <div className="grid grid-cols-3 gap-sm">
          {['beginner', 'intermediate', 'advanced'].map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => setPreferences(prev => ({ ...prev, difficulty }))}
              className={`p-md rounded-md border-2 text-center transition-colors capitalize ${
                preferences.difficulty === difficulty
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-surface text-text-secondary hover:border-primary/50'
              }`}
            >
              {difficulty}
            </button>
          ))}
        </div>
      </Card>

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={loading || preferences.focusAreas.length === 0}
        className="w-full"
        size="lg"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-sm animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 mr-sm" />
            Generate AI Workout
          </>
        )}
      </Button>
    </div>
  );
};

export default WorkoutGenerator;