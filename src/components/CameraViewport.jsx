import { motion } from 'framer-motion';
import { Focus, Image, Mic, NotebookPen, ScanLine, ZoomIn } from 'lucide-react';

const bubbleStyles = {
  system: 'bg-system-500 text-white',
  notes: 'bg-user-500 text-white',
  audio: 'bg-user-600 text-white',
  images: 'bg-brand-500 text-white',
};

const bubbleIcons = {
  system: NotebookPen,
  notes: NotebookPen,
  audio: Mic,
  images: Image,
};

export default function CameraViewport({ scene, selectedObject, onSelect, onOpenPanel }) {
  return (
    <div className="relative h-full min-h-[520px] overflow-hidden px-4 pb-4">
      <div className="absolute inset-4 rounded-[32px] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),linear-gradient(180deg,_rgba(15,23,42,0.2),_rgba(2,6,23,0.92))] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />
      <div className="absolute inset-x-8 top-8 z-10 flex items-center justify-between rounded-full border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80 backdrop-blur-md">
        <span className="inline-flex items-center gap-2"><ScanLine className="h-4 w-4 text-brand-300" /> Multi-object detection active</span>
        <span className="inline-flex items-center gap-2"><ZoomIn className="h-4 w-4 text-brand-300" /> Pinch to zoom</span>
      </div>

      {scene.objects.map((object, index) => {
        const isSelected = selectedObject?.id === object.id;
        return (
          <motion.button
            key={object.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 }}
            onClick={() => onSelect(object.id)}
            className="absolute rounded-[28px] text-left"
            style={{
              left: `${object.boundingBox.x}%`,
              top: `${object.boundingBox.y}%`,
              width: `${object.boundingBox.width}%`,
              height: `${object.boundingBox.height}%`,
            }}
          >
            <motion.div
              animate={isSelected ? { scale: [1, 1.02, 1], opacity: [0.9, 1, 0.9] } : { scale: 1, opacity: 0.65 }}
              transition={isSelected ? { duration: 1.8, repeat: Infinity } : { duration: 0.2 }}
              className={`h-full w-full rounded-[28px] border ${
                isSelected
                  ? 'border-brand-300 bg-brand-400/10 shadow-[0_0_0_2px_rgba(125,211,252,0.35),0_0_40px_rgba(56,189,248,0.18)]'
                  : 'border-white/25 bg-white/5'
              }`}
            >
              <div className="flex h-full flex-col justify-between p-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-black/35 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">
                    {object.label}
                  </span>
                  {isSelected && (
                    <span className="rounded-full bg-brand-500/80 p-2 text-white shadow-lg">
                      <Focus className="h-4 w-4" />
                    </span>
                  )}
                </div>
                <div className="text-sm text-white/75">{object.distance}</div>
              </div>
            </motion.div>

            {isSelected && (
              <div className="pointer-events-none absolute -right-5 -top-5 flex flex-col gap-3">
                {object.bubbles.map((bubble, bubbleIndex) => {
                  const Icon = bubbleIcons[bubble.type];
                  return (
                    <motion.button
                      key={bubble.type}
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
                      transition={{ delay: bubbleIndex * 0.08, duration: 2.2, repeat: Infinity, repeatType: 'mirror' }}
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenPanel(bubble.panel);
                      }}
                      className={`pointer-events-auto inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-xl ${bubbleStyles[bubble.type]}`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{bubble.count}</span>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
