
import React, { useState, useEffect } from 'react';
import { generateWorkoutFromGoal } from '../services/geminiService';
import { Workout } from '../types';
import { Sparkles, Loader2, ArrowLeft, Send, Key, ExternalLink } from 'lucide-react';

interface AiGeneratorProps {
  onGenerated: (workout: Workout) => void;
  onCancel: () => void;
}

// Fixed: Removed local 'declare global' to avoid conflict with pre-defined 'AIStudio' type on the window object.
// We will use type assertion (window as any).aistudio to interact with the API key selection tools.

export const AiGenerator: React.FC<AiGeneratorProps> = ({ onGenerated, onCancel }) => {
  const [goal, setGoal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasKey, setHasKey] = useState<boolean>(false);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    try {
      // Fixed: Using type assertion to access aistudio methods to avoid TypeScript modifier/type conflicts.
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } catch (e) {
      setHasKey(false);
    }
  };

  const handleConnectKey = async () => {
    // Fixed: Using type assertion to access aistudio methods to avoid TypeScript modifier/type conflicts.
    await (window as any).aistudio.openSelectKey();
    // After triggering, we assume success as per guidelines to avoid race conditions
    setHasKey(true);
  };

  const handleGenerate = async () => {
    if (!goal.trim()) return;
    setIsLoading(true);
    setError('');
    try {
      const result = await generateWorkoutFromGoal(goal);
      onGenerated({
        id: crypto.randomUUID(),
        name: result.name || 'AI Routine',
        description: result.description || goal,
        exercises: result.exercises || [],
        createdAt: Date.now()
      });
    } catch (err: any) {
      if (err.message?.includes("Requested entity was not found")) {
        setError('API Key invalid or not found. Please re-connect.');
        setHasKey(false);
      } else {
        setError('Failed to generate workout. Check your connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col h-full">
      <div className="p-4 flex items-center justify-between border-b border-slate-800">
        <button onClick={onCancel} className="p-2 text-slate-400">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold">AI Routine Builder</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-center items-center text-center space-y-8">
        {!hasKey ? (
          <div className="w-full max-w-md space-y-6">
            <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto">
              <Key size={40} className="text-amber-500" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-black">AI Setup Required</h1>
              <p className="text-slate-400 text-sm">
                To keep your account secure, you must connect your own Google API Key. 
                This key is not stored in our code and remains private to you.
              </p>
            </div>
            <div className="space-y-4">
              <button
                onClick={handleConnectKey}
                className="w-full py-4 bg-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <Key size={18} />
                CONNECT API KEY
              </button>
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 text-xs text-slate-500 hover:text-blue-400 transition-colors"
              >
                Learn about billing <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="w-20 h-20 bg-indigo-600/20 rounded-full flex items-center justify-center">
              <Sparkles size={40} className="text-indigo-400" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-black">What's your goal today?</h1>
              <p className="text-slate-400">E.g., "Full body hypertrophy for intermediate level" or "Quick 20-minute fat burn"</p>
            </div>

            <div className="w-full max-w-md space-y-4">
              <div className="relative">
                <textarea
                  value={goal}
                  onChange={e => setGoal(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 h-32 outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                  placeholder="Describe your desired routine..."
                />
                {isLoading && (
                  <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 size={32} className="animate-spin text-indigo-400" />
                      <p className="text-xs font-bold animate-pulse">Consulting Gemini...</p>
                    </div>
                  </div>
                )}
              </div>

              {error && <p className="text-red-400 text-sm font-medium">{error}</p>}

              <button
                onClick={handleGenerate}
                disabled={isLoading || !goal.trim()}
                className="w-full py-4 bg-indigo-600 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 transition-transform"
              >
                <Send size={18} />
                GENERATE ROUTINE
              </button>
              
              <button 
                onClick={handleConnectKey}
                className="text-xs text-slate-600 hover:text-slate-400"
              >
                Switch API Key
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
