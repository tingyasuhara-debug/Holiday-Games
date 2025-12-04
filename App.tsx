import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';

import { Onboarding } from './components/Onboarding';
import { CustomCursor } from './components/CustomCursor';
import { MainScene } from './components/MainScene';
import { Inventory } from './components/Inventory';
import { User, PlacedOrnament, OrnamentData } from './types';
import './index.css'; // Assuming Tailwind handles this via CDN, but good practice to link if we had one.

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [placedItems, setPlacedItems] = useState<PlacedOrnament[]>([]);
  
  // Track the item currently being dragged from the inventory
  const draggingItemRef = useRef<OrnamentData | null>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const handleOnboardingComplete = (newUser: User) => {
    setUser(newUser);
    // Add class to body to hide default cursor
    document.body.classList.add('hide-cursor');
  };

  const handleDragStart = (item: OrnamentData) => {
    draggingItemRef.current = item;
  };

  // This handles the global drop event to detect if we dropped OVER the scene
  const handleGlobalMouseUp = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggingItemRef.current || !sceneRef.current) return;

    // Get drop coordinates
    let clientX, clientY;
    if ('changedTouches' in e) {
        clientX = e.changedTouches[0].clientX;
        clientY = e.changedTouches[0].clientY;
    } else {
        clientX = (e as React.MouseEvent).clientX;
        clientY = (e as React.MouseEvent).clientY;
    }

    const sceneRect = sceneRef.current.getBoundingClientRect();

    // Check if drop is within scene bounds
    const isInScene = 
      clientX >= sceneRect.left && 
      clientX <= sceneRect.right &&
      clientY >= sceneRect.top &&
      clientY <= sceneRect.bottom;

    // Also check if it's NOT in the inventory area (bottom 150px approx)
    const isInventoryArea = clientY > window.innerHeight - 150;

    if (isInScene && !isInventoryArea) {
      // Calculate relative position within scene
      const relativeX = clientX - sceneRect.left;
      const relativeY = clientY - sceneRect.top;

      const newItem: PlacedOrnament = {
        ...draggingItemRef.current,
        id: uuidv4(),
        x: relativeX,
        y: relativeY,
        rotation: Math.random() * 20 - 10, // Slight random tilt for natural look
      };

      setPlacedItems((prev) => [...prev, newItem]);
    }

    draggingItemRef.current = null;
  };

  const handleAddCustomItem = (src: string) => {
      // Auto-add to center of screen for ease
      if (!sceneRef.current) return;
      const rect = sceneRef.current.getBoundingClientRect();
      const newItem: PlacedOrnament = {
          id: uuidv4(),
          type: 'custom',
          src: src,
          x: rect.width / 2,
          y: rect.height / 2,
          rotation: 0
      };
      setPlacedItems(prev => [...prev, newItem]);
  };

  const handleRemoveItem = (id: string) => {
      setPlacedItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateItemPosition = (id: string, x: number, y: number) => {
      setPlacedItems(prev => prev.map(item => item.id === id ? { ...item, x, y } : item));
  };

  const handleUpdateItemScale = (id: string, newScale: number) => {
      // Limit scale between 0.5x and 3x
      const clampedScale = Math.max(0.5, Math.min(3, newScale));
      setPlacedItems(prev => prev.map(item => item.id === id ? { ...item, scale: clampedScale } : item));
  };

  return (
    <div 
        className="h-screen w-screen relative bg-clay-green overflow-hidden"
        onMouseUp={handleGlobalMouseUp}
        onTouchEnd={handleGlobalMouseUp}
    >
      <AnimatePresence>
        {!user && <Onboarding onComplete={handleOnboardingComplete} />}
      </AnimatePresence>

      {user && (
        <>
          <CustomCursor user={user} />
          
          <MainScene 
            ref={sceneRef} 
            items={placedItems} 
            onRemoveItem={handleRemoveItem}
            onUpdateItemPosition={handleUpdateItemPosition}
            onUpdateItemScale={handleUpdateItemScale}
          />
          
          <Inventory 
            user={user} 
            onDragStart={handleDragStart}
            onAddCustomItem={handleAddCustomItem}
          />

          {/* Intro Fade In for Scene */}
          <motion.div 
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute inset-0 bg-clay-green pointer-events-none z-50"
          />
        </>
      )}
    </div>
  );
};

export default App;