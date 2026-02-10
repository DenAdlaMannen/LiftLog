
import React, { useState, useEffect } from 'react';
import { Workout, Exercise } from '../types';
import { CheckCircle2, ChevronRight, ChevronLeft, X, Timer } from 'lucide-react';

interface ActiveWorkoutProps {
  workout: Workout;
  onFinish: (id: string) => void;
  onCancel: () => void;
}

export const ActiveWorkout: React.FC<ActiveWorkoutProps> = ({ workout, onFinish, onCancel }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval: any;
    if (!isPaused) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isPaused]);

  const currentExercise = workout.exercises[currentIndex];
  const progress = ((currentIndex + 1) / workout.exercises.length) * 100;

  const next = () => {
    if (currentIndex < workout.exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!currentExercise) return null;

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <button onClick={onCancel} className="p-2 text-slate-400">
          <X size={24} />
        </button>
        <div className="text-center">
          <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Session Active</p>
          <p className="text-lg font-bold">{workout.name}</p>
        </div>
        <div className="w-12"></div>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-slate-800">
        <div 
          className="h-full bg-blue-500 transition-all duration-300 ease-out" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-6 space-y-8 overflow-y-auto no-scrollbar">
        {/* Timer Box */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-6 py-3 rounded-full shadow-lg">
          <Timer size={20} className="text-blue-400" />
          <span className="text-2xl font-mono font-bold">{formatTime(timer)}</span>
        </div>

        {/* Exercise Card */}
        <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative">
          <div className="mb-8 text-center">
            <p className="text-slate-500 uppercase tracking-widest text-xs mb-2">Exercise {currentIndex + 1} of {workout.exercises.length}</p>
            <h2 className="text-3xl font-black text-white leading-tight">{currentExercise.name}</h2>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="text-center">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Sets</p>
              <p className="text-3xl font-bold">{currentExercise.sets}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Reps</p>
              <p className="text-3xl font-bold">{currentExercise.reps}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Weight</p>
              <p className="text-3xl font-bold text-blue-400">{currentExercise.weight}<span className="text-xs ml-1 text-slate-600">kg</span></p>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-4 text-sm text-slate-400 italic">
            {currentExercise.notes || 'No specific notes for this exercise.'}
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="p-6 bg-slate-900/80 backdrop-blur-md border-t border-slate-800 pb-10">
        <div className="flex items-center justify-between gap-4 max-w-sm mx-auto">
          <button 
            onClick={prev}
            disabled={currentIndex === 0}
            className={`p-4 rounded-2xl border border-slate-700 ${currentIndex === 0 ? 'opacity-20' : 'active:bg-slate-800'}`}
          >
            <ChevronLeft size={28} />
          </button>

          {currentIndex === workout.exercises.length - 1 ? (
            <button 
              onClick={() => onFinish(workout.id)}
              className="flex-1 py-4 bg-green-600 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg shadow-green-900/40 active:scale-95"
            >
              <CheckCircle2 size={24} />
              FINISH WORKOUT
            </button>
          ) : (
            <button 
              onClick={next}
              className="flex-1 py-4 bg-blue-600 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg shadow-blue-900/40 active:scale-95"
            >
              NEXT EXERCISE
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
