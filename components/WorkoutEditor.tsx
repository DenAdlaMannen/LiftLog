
import React, { useState } from 'react';
import { Workout, Exercise } from '../types';
import { ArrowLeft, Plus, Trash2, GripVertical, Save } from 'lucide-react';

interface WorkoutEditorProps {
  workout: Workout | null;
  onSave: (workout: Workout) => void;
  onCancel: () => void;
}

export const WorkoutEditor: React.FC<WorkoutEditorProps> = ({ workout, onSave, onCancel }) => {
  const [name, setName] = useState(workout?.name || '');
  const [description, setDescription] = useState(workout?.description || '');
  const [exercises, setExercises] = useState<Exercise[]>(workout?.exercises || []);

  const addExercise = () => {
    const newEx: Exercise = {
      id: crypto.randomUUID(),
      name: '',
      sets: 3,
      reps: '10',
      weight: '0',
    };
    setExercises([...exercises, newEx]);
  };

  const updateExercise = (id: string, field: keyof Exercise, value: any) => {
    setExercises(exercises.map(ex => ex.id === id ? { ...ex, [field]: value } : ex));
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const handleSave = () => {
    if (!name.trim()) return alert('Please enter a workout name');
    onSave({
      id: workout?.id || crypto.randomUUID(),
      name,
      description,
      exercises,
      createdAt: workout?.createdAt || Date.now(),
      lastPerformed: workout?.lastPerformed
    });
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950">
      <div className="p-4 flex items-center justify-between border-b border-slate-800 bg-slate-900/50 sticky top-0 z-20">
        <button onClick={onCancel} className="p-2 text-slate-400">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold">{workout ? 'Edit Routine' : 'New Routine'}</h2>
        <button onClick={handleSave} className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-bold">
          Save
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-20 no-scrollbar">
        <div className="space-y-4">
          <input 
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Workout Name (e.g. Push Day)"
            className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <textarea 
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Routine description..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-[80px] text-slate-400 outline-none"
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs">Exercises</h3>
            <button onClick={addExercise} className="text-blue-400 flex items-center gap-1 text-sm font-bold">
              <Plus size={16} /> Add Exercise
            </button>
          </div>

          {exercises.map((ex, index) => (
            <div key={ex.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 relative group">
              <div className="flex items-center gap-2 mb-4">
                <div className="text-slate-600"><GripVertical size={16} /></div>
                <input 
                  value={ex.name}
                  onChange={e => updateExercise(ex.id, 'name', e.target.value)}
                  placeholder={`Exercise ${index + 1}`}
                  className="flex-1 bg-transparent text-lg font-semibold outline-none border-b border-transparent focus:border-blue-500"
                />
                <button onClick={() => removeExercise(ex.id)} className="text-slate-600 hover:text-red-400">
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase block mb-1">Sets</label>
                  <input 
                    type="number"
                    value={ex.sets}
                    onChange={e => updateExercise(ex.id, 'sets', parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-800 rounded-lg p-2 text-center outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase block mb-1">Reps</label>
                  <input 
                    value={ex.reps}
                    onChange={e => updateExercise(ex.id, 'reps', e.target.value)}
                    className="w-full bg-slate-800 rounded-lg p-2 text-center outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase block mb-1">Weight (kg)</label>
                  <input 
                    value={ex.weight}
                    onChange={e => updateExercise(ex.id, 'weight', e.target.value)}
                    className="w-full bg-slate-800 rounded-lg p-2 text-center outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
