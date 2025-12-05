import { motion, AnimatePresence } from 'motion/react';
import { CaptureAnimation } from '../App';

interface KillAnimationProps {
  animation: CaptureAnimation | null;
}

export function KillAnimation({ animation }: KillAnimationProps) {
  if (!animation) return null;

  const { position, piece } = animation;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 pointer-events-none flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="text-8xl"
          initial={{
            scale: 1,
            opacity: 1,
            rotate: 0,
          }}
          animate={{
            scale: [1, 1.5, 0],
            opacity: [1, 0.8, 0],
            rotate: [0, 180, 360],
            y: [0, -50, 100],
          }}
          transition={{
            duration: 0.5,
            ease: 'easeOut',
          }}
        >
          {piece}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
