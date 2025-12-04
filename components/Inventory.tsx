import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PRESET_ORNAMENTS } from '../constants';
import { User, OrnamentData } from '../types';

interface InventoryProps {
  user: User;
  onDragStart: (item: OrnamentData) => void;
  onAddCustomItem: (src: string) => void;
}

export const Inventory: React.FC<InventoryProps> = ({ user, onDragStart, onAddCustomItem }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onAddCustomItem(url);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 w-full z-40 pointer-events-auto">
      {/* Wooden/Clay Shelf Appearance */}
      <div className="relative mx-auto max-w-5xl">
        <div className="bg-[#5D4037] h-36 rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)] border-t-8 border-[#3E2723] flex items-center px-8 relative overflow-hidden">
          
          {/* Wood texture detail */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black to-transparent pointer-events-none" />
          
          <div className="flex items-center gap-6 overflow-x-auto w-full h-full pb-2 clay-scrollbar px-4">
            
            {/* Category 1: Presets */}
            {PRESET_ORNAMENTS.map((item) => (
              <InventoryItem 
                key={item.id} 
                item={item} 
                onDragStart={() => onDragStart(item)} 
              />
            ))}

            {/* Divider */}
            <div className="w-1 h-20 bg-[#3E2723]/50 rounded-full shrink-0 mx-2" />

            {/* Category 2: User Avatar */}
            {user.avatarUrl && (
              <InventoryItem 
                item={{ id: 'user-avatar', type: 'avatar', src: user.avatarUrl, scale: 1.5 }} 
                onDragStart={() => onDragStart({ id: 'user-avatar', type: 'avatar', src: user.avatarUrl!, scale: 1.5 })}
                isAvatar
              />
            )}

            {/* Category 3: Custom Upload Action */}
            <div className="shrink-0">
               <motion.button
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => fileInputRef.current?.click()}
                 className="w-20 h-20 rounded-2xl bg-clay-green/20 border-4 border-dashed border-clay-white/30 flex items-center justify-center text-clay-white hover:bg-clay-green/40 hover:border-clay-white transition-all shadow-clay-inset"
               >
                 <Plus size={32} />
               </motion.button>
               <input 
                 ref={fileInputRef}
                 type="file"
                 accept="image/*"
                 className="hidden"
                 onChange={handleFileUpload}
               />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

interface InventoryItemProps {
  item: OrnamentData;
  onDragStart: () => void;
  isAvatar?: boolean;
}

const InventoryItem: React.FC<InventoryItemProps> = ({ item, onDragStart, isAvatar }) => {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileDrag={{ scale: 1.2, zIndex: 100, cursor: 'grabbing' }}
      onDragStart={onDragStart}
      className="shrink-0 cursor-grab relative touch-none"
    >
      <div 
        className={`
          w-20 h-20 flex items-center justify-center
          bg-clay-white shadow-clay-btn transition-all duration-200
          ${isAvatar 
            ? 'rounded-[30%] border-[6px] border-[#F0EFE9] overflow-hidden p-0 shadow-lg' 
            : 'rounded-2xl border-2 border-white/50 p-2'
          }
        `}
      >
        {isAvatar || item.type === 'custom' ? (
          <img 
            src={item.src} 
            alt="ornament" 
            className={`w-full h-full object-cover ${isAvatar ? 'sepia-[.3] saturate-[1.5] contrast-[1.1]' : ''}`} 
            draggable={false}
          />
        ) : (
          <span className="text-4xl filter drop-shadow-md select-none">{item.src}</span>
        )}
        
        {/* Clay glossy overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none ${isAvatar ? 'rounded-[30%]' : 'rounded-2xl'}`} />
      </div>
    </motion.div>
  );
};