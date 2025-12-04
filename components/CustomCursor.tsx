import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { User } from '../types';

interface CustomCursorProps {
  user: User;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ user }) => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x, y }}
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
    >
      <div className="relative">
        <div className="w-12 h-12 rounded-full overflow-hidden border-4 border-white shadow-clay-float bg-clay-white z-10 relative">
          {user.avatarUrl ? (
             <img src={user.avatarUrl} alt="Cursor" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-clay-orange flex items-center justify-center text-white font-bold text-xl">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        {/* Clay styling glint */}
        <div className="absolute top-1 left-2 w-3 h-2 bg-white/40 rounded-full z-20 pointer-events-none blur-[1px]" />
      </div>
      
      <div className="mt-1 bg-clay-white/90 px-2 py-0.5 rounded-full text-xs font-bold text-clay-green shadow-sm border border-white/50 backdrop-blur-sm">
        {user.name}
      </div>
    </motion.div>
  );
};
