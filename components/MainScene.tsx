import React, { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlacedOrnament } from '../types';
import { X, Plus, Minus } from 'lucide-react';

interface MainSceneProps {
  items: PlacedOrnament[];
  onRemoveItem: (id: string) => void;
  onUpdateItemPosition: (id: string, x: number, y: number) => void;
  onUpdateItemScale: (id: string, scale: number) => void;
}

export const MainScene = forwardRef<HTMLDivElement, MainSceneProps>(({ items, onRemoveItem, onUpdateItemPosition, onUpdateItemScale }, ref) => {
  return (
    <div 
      ref={ref} 
      className="absolute inset-0 z-0 overflow-hidden"
    >
      {/* --- Background Scenery --- */}
      
      {/* Sky/Moon */}
      <div className="absolute top-10 right-20 w-32 h-32 bg-[#F4F1DE] rounded-full shadow-[0_0_60px_rgba(244,241,222,0.6)] blur-sm opacity-90" />
      
      {/* Snow Hills (CSS Shapes) */}
      <div className="absolute bottom-0 w-[120%] -left-[10%] h-[40vh] bg-clay-white rounded-[100%] shadow-[inset_0_20px_50px_rgba(0,0,0,0.1)] z-10" />
      <div className="absolute bottom-10 w-[120%] -right-[10%] h-[50vh] bg-[#E6E6E6] rounded-[100%] shadow-[inset_0_20px_50px_rgba(0,0,0,0.1)] z-0" />

      {/* Houses in distance */}
      <div className="absolute bottom-[35vh] left-[15%] opacity-80 z-0 scale-75">
        <ClayHouse color="bg-clay-orange" />
      </div>
      <div className="absolute bottom-[38vh] right-[20%] opacity-70 z-0 scale-50">
        <ClayHouse color="bg-[#D64045]" />
      </div>
      <div className="absolute bottom-[28vh] left-[80%] opacity-90 z-10">
        <ClayHouse color="bg-[#E9C46A]" />
      </div>

      {/* --- Centerpiece Tree --- */}
      <div className="absolute left-1/2 bottom-[10vh] -translate-x-1/2 w-[80vmin] h-[80vmin] z-20 flex flex-col items-center pointer-events-none">
          {/* Tree Layers - Created with stacked divs for clay effect */}
          <ClayTreeLayer width="w-[60%]" color="bg-[#2D4A3E]" z="z-30" translate="-mb-12" />
          <ClayTreeLayer width="w-[75%]" color="bg-[#243D33]" z="z-20" translate="-mb-12" />
          <ClayTreeLayer width="w-[90%]" color="bg-[#1A2E2E]" z="z-10" translate="" />
          
          {/* Trunk */}
          <div className="w-[15%] h-[15%] bg-[#4E342E] rounded-xl shadow-clay-inset -mt-4 relative z-0" />
      </div>

      {/* --- Dropped Items Area --- */}
      <div className="absolute inset-0 z-30 pointer-events-auto">
        <AnimatePresence>
            {items.map((item) => (
                <PlacedItem 
                    key={item.id} 
                    data={item} 
                    onRemove={() => onRemoveItem(item.id)}
                    onUpdatePosition={onUpdateItemPosition}
                    onUpdateScale={onUpdateItemScale}
                />
            ))}
        </AnimatePresence>
      </div>

      {/* Overlay vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.5)] z-40" />
    </div>
  );
});

interface PlacedItemProps {
    data: PlacedOrnament;
    onRemove: () => void;
    onUpdatePosition: (id: string, x: number, y: number) => void;
    onUpdateScale: (id: string, scale: number) => void;
}

// Helper for draggable placed items
const PlacedItem: React.FC<PlacedItemProps> = ({ data, onRemove, onUpdatePosition, onUpdateScale }) => {
    // Local state for scaling interaction visual feedback
    const [isHovered, setIsHovered] = useState(false);

    const currentScale = data.scale || 1;
    const isAvatarOrCustom = data.type === 'avatar' || data.type === 'custom';

    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: currentScale, opacity: 1, rotate: data.rotation }}
            exit={{ scale: 0, opacity: 0 }}
            style={{ 
                left: data.x, 
                top: data.y, 
                position: 'absolute',
                x: '-50%',
                y: '-50%'
            }}
            drag
            dragMomentum={false}
            onDragEnd={(e, info) => {
                 // Update position on drag end to keep state in sync
                 // We use the visual position to update the underlying data
                 // Note: Ideally we calculate relative to parent, but for fullscreen absolute, point.x/y works
                 onUpdatePosition(data.id, info.point.x, info.point.y);
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => setIsHovered(true)} // Support touch tap to show controls
            className="group cursor-grab active:cursor-grabbing hover:z-50"
        >
             {/* Controls Container */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
               className="absolute -top-14 -left-10 -right-10 flex justify-center gap-2 pointer-events-none z-50"
             >
                <div className="bg-clay-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-lg flex gap-2 pointer-events-auto border border-white/40">
                    {/* Remove Button */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); onRemove(); }}
                        className="bg-clay-red text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-transform border-2 border-white/20"
                        title="Remove"
                    >
                        <X size={16} strokeWidth={3} />
                    </button>
                    
                    {/* Scale Down */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); onUpdateScale(data.id, currentScale - 0.1); }}
                        className="bg-clay-orange text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-transform border-2 border-white/20"
                        title="Shrink"
                    >
                        <Minus size={16} strokeWidth={3} />
                    </button>

                    {/* Scale Up */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); onUpdateScale(data.id, currentScale + 0.1); }}
                        className="bg-clay-green text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-transform border-2 border-white/20"
                        title="Grow"
                    >
                        <Plus size={16} strokeWidth={3} />
                    </button>
                </div>
             </motion.div>

            <div className={`
                relative transition-all duration-300
                ${isAvatarOrCustom 
                    ? 'rounded-[30%] border-[8px] border-[#F0EFE9] shadow-clay-float bg-white overflow-hidden w-24 h-24' 
                    : 'drop-shadow-2xl'
                }
            `}>
                {isAvatarOrCustom ? (
                    <img 
                        src={data.src} 
                        alt="ornament" 
                        className="w-full h-full object-cover sepia-[.3] saturate-[1.5] contrast-[1.1]"
                        draggable={false}
                    />
                ) : (
                    <span className="text-6xl select-none filter drop-shadow-lg block p-2">{data.src}</span>
                )}
                
                {/* Clay Gloss Overlay for figurines */}
                {isAvatarOrCustom && (
                     <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/40 pointer-events-none rounded-[25%]" />
                )}
            </div>
        </motion.div>
    )
}

// Visual Components for Background
const ClayTreeLayer = ({ width, color, z, translate }: { width: string, color: string, z: string, translate: string }) => (
    <div className={`${width} aspect-[4/3] ${color} rounded-[3rem] shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.3),inset_10px_10px_20px_rgba(255,255,255,0.1),0_10px_20px_rgba(0,0,0,0.3)] ${z} ${translate} relative`}>
         {/* Texture dots */}
         <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white/10 rounded-full blur-[1px]" />
         <div className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-black/10 rounded-full blur-[2px]" />
    </div>
);

const ClayHouse = ({ color }: { color: string }) => (
    <div className="relative w-32 h-32">
        <div className={`absolute bottom-0 w-full h-20 ${color} rounded-2xl shadow-clay-card border-2 border-black/5`}>
            {/* Door */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-12 bg-[#4E342E] rounded-t-lg shadow-inner" />
            {/* Windows */}
            <div className="absolute top-4 left-4 w-6 h-6 bg-[#E9C46A] rounded-lg shadow-[inset_0_0_10px_rgba(0,0,0,0.2)] border-2 border-white/30" />
            <div className="absolute top-4 right-4 w-6 h-6 bg-[#E9C46A] rounded-lg shadow-[inset_0_0_10px_rgba(0,0,0,0.2)] border-2 border-white/30" />
        </div>
        {/* Roof */}
        <div className="absolute top-0 -left-2 w-[115%] h-16 bg-white rounded-3xl shadow-lg z-10 flex items-center justify-center">
             <div className="w-full h-full bg-white rounded-3xl shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.1)]" />
        </div>
    </div>
);