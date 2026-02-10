
import React from 'react';
import { Workout } from '../types';
import { Play, Edit2, Trash2, Calendar, Plus } from 'lucide-react';

interface WorkoutListProps {
  workouts: Workout[];
  onStart: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
  onAiGenerate: () => void;
}

export const WorkoutList: React.FC<WorkoutListProps> = ({ 
  workouts, 
  onStart, 
  onEdit, 
  onDelete, 
  onNew,
  onAiGenerate
}) => {
  return (
    <div className="flex flex-col gap-6 pb-24">
      <div className="flex justify-between items-center px-4 pt-6">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          My Workouts
        </h1>
        <div className="flex gap-2">
          <button 
            onClick={onAiGenerate}
            className="p-2 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
          >
            <span className="text-xs font-bold px-1">AI</span>
          </button>
          <button 
            onClick={onNew}
            className="p-2 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-900/40"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      <div className="px-4 space-y-4">
        {workouts.length === 0 ? (
          <div className="text-center py-20 text-slate-500 border-2 border-dashed border-slate-800 rounded-3xl">
            <p className="mb-2">No workouts found.</p>
            <button onClick={onNew} className="text-blue-400 font-semibold">Create your first one</button>
          </div>
        ) : (
          workouts.map(workout => (
            <div key={workout.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 transition-all active:scale-[0.98]">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-100">{workout.name}</h3>
                  <p className="text-slate-400 text-sm line-clamp-1">{workout.description}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onEdit(workout.id)} className="p-2 text-slate-400 hover:text-white">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => onDelete(workout.id)} className="p-2 text-red-400/80 hover:text-red-400">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  {workout.lastPerformed ? new Date(workout.lastPerformed).toLocaleDateString() : 'Never'}
                </div>
                <div className="flex items-center gap-1">
                  <span>{workout.exercises.length} Exercises</span>
                </div>
              </div>

              <button 
                onClick={() => onStart(workout.id)}
                className="w-full py-3 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <Play size={18} fill="currentColor" />
                Start Session
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
