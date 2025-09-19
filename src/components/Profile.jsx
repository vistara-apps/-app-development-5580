import React, { useState } from 'react';
import { User, Target, Dumbbell, Clock, Save } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import Button from './ui/Button';
import Card from './ui/Card';

const Profile = ({ onComplete }) => {
  const { user, createUser, updateUser } = useUser();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    goals: user?.goals || [],
    experienceLevel: user?.experienceLevel || 'beginner',
    equipment: user?.equipment || [],
    preferences: user?.preferences || {
      workoutDuration: '30',
      workoutsPerWeek: '3'
    }
  });

  const goalOptions = [
    'Weight Loss', 'Muscle Gain', 'Strength Building', 
    'Endurance', 'Flexibility', 'General Fitness'
  ];

  const equipmentOptions = [
    'Bodyweight', 'Dumbbells', 'Resistance Bands', 
    'Pull-up Bar', 'Kettlebell', 'Barbell', 'Gym Access'
  ];

  const handleGoalToggle = (goal) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const handleEquipmentToggle = (equipment) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipment)
        ? prev.equipment.filter(e => e !== equipment)
        : [...prev.equipment, equipment]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user) {
      updateUser(formData);
    } else {
      createUser(formData);
    }
    onComplete();
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-md">
          <User className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-text-primary mb-sm">
          {user ? 'Update Profile' : 'Welcome to FitFlow AI'}
        </h2>
        <p className="text-text-secondary">
          {user ? 'Update your preferences anytime' : 'Let\'s personalize your fitness journey'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-lg">
        {/* Name */}
        <Card className="p-lg">
          <h3 className="font-semibold mb-md flex items-center gap-sm">
            <User className="w-4 h-4" />
            What's your name?
          </h3>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Enter your name"
            className="w-full p-md border border-surface rounded-md"
            required
          />
        </Card>

        {/* Goals */}
        <Card className="p-lg">
          <h3 className="font-semibold mb-md flex items-center gap-sm">
            <Target className="w-4 h-4" />
            What are your fitness goals?
          </h3>
          <div className="grid grid-cols-2 gap-sm">
            {goalOptions.map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => handleGoalToggle(goal)}
                className={`p-sm rounded-md border-2 text-sm transition-colors ${
                  formData.goals.includes(goal)
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-surface text-text-secondary hover:border-accent/50'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
        </Card>

        {/* Experience Level */}
        <Card className="p-lg">
          <h3 className="font-semibold mb-md">Experience Level</h3>
          <div className="grid grid-cols-1 gap-sm">
            {[
              { value: 'beginner', label: 'Beginner', desc: 'New to working out' },
              { value: 'intermediate', label: 'Intermediate', desc: '6+ months experience' },
              { value: 'advanced', label: 'Advanced', desc: '2+ years experience' }
            ].map((level) => (
              <button
                key={level.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level.value }))}
                className={`p-md rounded-md border-2 text-left transition-colors ${
                  formData.experienceLevel === level.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-surface text-text-secondary hover:border-primary/50'
                }`}
              >
                <p className="font-medium">{level.label}</p>
                <p className="text-xs">{level.desc}</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Equipment */}
        <Card className="p-lg">
          <h3 className="font-semibold mb-md flex items-center gap-sm">
            <Dumbbell className="w-4 h-4" />
            Available Equipment
          </h3>
          <div className="grid grid-cols-2 gap-sm">
            {equipmentOptions.map((equipment) => (
              <button
                key={equipment}
                type="button"
                onClick={() => handleEquipmentToggle(equipment)}
                className={`p-sm rounded-md border-2 text-sm transition-colors ${
                  formData.equipment.includes(equipment)
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-surface text-text-secondary hover:border-primary/50'
                }`}
              >
                {equipment}
              </button>
            ))}
          </div>
        </Card>

        {/* Preferences */}
        <Card className="p-lg">
          <h3 className="font-semibold mb-md flex items-center gap-sm">
            <Clock className="w-4 h-4" />
            Workout Preferences
          </h3>
          <div className="grid grid-cols-2 gap-md">
            <div>
              <label className="block text-sm font-medium mb-sm">Preferred Duration</label>
              <select
                value={formData.preferences.workoutDuration}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  preferences: { ...prev.preferences, workoutDuration: e.target.value }
                }))}
                className="w-full p-sm border border-surface rounded-md"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-sm">Workouts per Week</label>
              <select
                value={formData.preferences.workoutsPerWeek}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  preferences: { ...prev.preferences, workoutsPerWeek: e.target.value }
                }))}
                className="w-full p-sm border border-surface rounded-md"
              >
                <option value="2">2 times</option>
                <option value="3">3 times</option>
                <option value="4">4 times</option>
                <option value="5">5 times</option>
                <option value="6">6 times</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={!formData.name || formData.goals.length === 0}
          className="w-full"
          size="lg"
        >
          <Save className="w-4 h-4 mr-sm" />
          {user ? 'Update Profile' : 'Complete Setup'}
        </Button>
      </form>
    </div>
  );
};

export default Profile;