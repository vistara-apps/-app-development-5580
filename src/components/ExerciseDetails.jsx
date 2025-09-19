import React, { useState } from 'react';
import { ArrowLeft, Play, Info, CheckCircle } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

const ExerciseDetails = ({ exercise, onBack, onComplete }) => {
  const [sets, setSets] = useState(exercise.sets || 3);
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');

  const handleComplete = () => {
    onComplete({
      sets: parseInt(sets),
      reps: reps || exercise.reps,
      weight: weight ? parseFloat(weight) : null,
      notes: notes || 'Completed',
      completed: true
    });
  };

  return (
    <div className="space-y-lg animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-md">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="p-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h2 className="text-xl font-semibold">{exercise.name}</h2>
          <p className="text-sm text-text-secondary">Exercise Details</p>
        </div>
      </div>

      {/* Exercise Info */}
      <Card className="p-lg">
        <div className="flex items-start gap-md mb-lg">
          <div className="w-10 h-10 bg-accent/20 rounded-md flex items-center justify-center">
            <Info className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-sm">Instructions</h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              {exercise.description || 'Perform this exercise with proper form and controlled movement. Focus on the target muscle groups and maintain good posture throughout.'}
            </p>
          </div>
        </div>

        {/* Recommended Sets/Reps */}
        <div className="grid grid-cols-2 gap-md p-md bg-surface rounded-md">
          <div className="text-center">
            <p className="text-lg font-bold text-primary">{exercise.sets}</p>
            <p className="text-xs text-text-secondary">Recommended Sets</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-accent">{exercise.reps}</p>
            <p className="text-xs text-text-secondary">Recommended Reps</p>
          </div>
        </div>
      </Card>

      {/* Video/Demo Section - Mock */}
      <Card className="p-lg">
        <div className="aspect-video bg-surface rounded-md flex items-center justify-center mb-md">
          <div className="text-center">
            <Play className="w-12 h-12 text-text-secondary mx-auto mb-sm" />
            <p className="text-text-secondary">Exercise Demo Video</p>
            <p className="text-xs text-text-secondary">Coming Soon</p>
          </div>
        </div>
      </Card>

      {/* Performance Logging */}
      <Card className="p-lg">
        <h3 className="font-semibold mb-md">Log Your Performance</h3>
        
        <div className="grid grid-cols-2 gap-md mb-md">
          <div>
            <label className="block text-sm font-medium mb-xs">Sets Completed</label>
            <input
              type="number"
              value={sets}
              onChange={(e) => setSets(e.target.value)}
              className="w-full p-sm border border-surface rounded-md"
              min="1"
              max="10"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-xs">Reps per Set</label>
            <input
              type="text"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              placeholder={exercise.reps}
              className="w-full p-sm border border-surface rounded-md"
            />
          </div>
        </div>

        <div className="mb-md">
          <label className="block text-sm font-medium mb-xs">Weight (optional)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight in lbs"
            className="w-full p-sm border border-surface rounded-md"
            step="0.5"
          />
        </div>

        <div className="mb-lg">
          <label className="block text-sm font-medium mb-xs">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did it feel? Any modifications?"
            className="w-full p-sm border border-surface rounded-md h-20 resize-none"
          />
        </div>

        <Button
          onClick={handleComplete}
          className="w-full"
          size="lg"
        >
          <CheckCircle className="w-4 h-4 mr-sm" />
          Complete Exercise
        </Button>
      </Card>
    </div>
  );
};

export default ExerciseDetails;