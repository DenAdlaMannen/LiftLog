
import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Workout, ViewState } from './types';
import { WorkoutList } from './components/WorkoutList';
import { WorkoutEditor } from './components/WorkoutEditor';
import { ActiveWorkout } from './components/ActiveWorkout';
import { AiGenerator } from './components/AiGenerator';

const App: React.FC = () => {
  const [workouts, setWorkouts] = useLocalStorage<Workout[]>('titan_workouts', []);
  const [view, setView] = useState<ViewState>('dashboard');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleCreate = () => {
    setEditingId(null);
    setView('editor');
  };

  const handleEdit = (id: string) => {
    setEditingId(id);
    setView('editor');
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this workout routine?')) {
      setWorkouts(workouts.filter(w => w.id !== id));
    }
  };

  const handleSaveWorkout = (workout: Workout) => {
    if (editingId) {
      setWorkouts(workouts.map(w => w.id === editingId ? workout : w));
    } else {
      setWorkouts([workout, ...workouts]);
    }
    setView('dashboard');
  };

  const handleStartWorkout = (id: string) => {
    setActiveId(id);
    setView('active');
  };

  const handleFinishWorkout = (id: string) => {
    setWorkouts(workouts.map(w => 
      w.id === id ? { ...w, lastPerformed: Date.now() } : w
    ));
    setView('dashboard');
  };

  const handleAiGenerated = (workout: Workout) => {
    setWorkouts([workout, ...workouts]);
    setView('dashboard');
  };

  return (
    <main className="min-h-screen max-w-lg mx-auto bg-slate-950 shadow-2xl shadow-black relative overflow-x-hidden">
      {view === 'dashboard' && (
        <WorkoutList 
          workouts={workouts}
          onStart={handleStartWorkout}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onNew={handleCreate}
          onAiGenerate={() => setView('ai-generator')}
        />
      )}

      {view === 'editor' && (
        <WorkoutEditor 
          workout={workouts.find(w => w.id === editingId) || null}
          onSave={handleSaveWorkout}
          onCancel={() => setView('dashboard')}
        />
      )}

      {view === 'active' && activeId && (
        <ActiveWorkout 
          workout={workouts.find(w => w.id === activeId)!}
          onFinish={handleFinishWorkout}
          onCancel={() => setView('dashboard')}
        />
      )}

      {view === 'ai-generator' && (
        <AiGenerator 
          onGenerated={handleAiGenerated}
          onCancel={() => setView('dashboard')}
        />
      )}
    </main>
  );
};

export default App;
