import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { User } from '../types';
import { CLAY_CONTAINER, CLAY_BUTTON, CLAY_INPUT } from '../constants';
import { Upload, Camera, Sparkles } from 'lucide-react';

interface OnboardingProps {
  onComplete: (user: User) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onComplete({ name, avatarUrl });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-clay-green/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`${CLAY_CONTAINER} max-w-md w-full p-8 relative overflow-hidden`}
      >
        {/* Decorative snow layer at top of card */}
        <div className="absolute top-0 left-0 w-full h-4 bg-white opacity-60 rounded-t-3xl" />
        
        <div className="relative z-10 text-center">
          <motion.div 
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="flex justify-center mb-4 text-clay-red"
          >
            <Sparkles size={48} />
          </motion.div>

          <h1 className="text-3xl font-black mb-2 tracking-tight">Join the Village</h1>
          <p className="text-clay-green/70 mb-8 font-semibold">Customize your clay character to start decorating.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 text-left">
              <label className="text-sm font-bold ml-2">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Santa's Little Helper"
                className={CLAY_INPUT}
                required
              />
            </div>

            <div className="space-y-2 text-left">
              <label className="text-sm font-bold ml-2">Selfie (Optional)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="group relative h-32 w-32 mx-auto rounded-full bg-gray-100 shadow-clay-inset flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors border-4 border-transparent hover:border-clay-orange/30 overflow-hidden"
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center text-gray-400 group-hover:text-clay-orange">
                    <Camera size={32} />
                    <span className="text-xs font-bold mt-1">Upload</span>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
              {avatarUrl && (
                  <p className="text-center text-xs font-bold text-clay-orange cursor-pointer hover:underline" onClick={() => setAvatarUrl(null)}>Remove Photo</p>
              )}
            </div>

            <button type="submit" className={`w-full ${CLAY_BUTTON} flex items-center justify-center gap-2 mt-4`}>
              Enter Village <span className="text-xl">🎄</span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
