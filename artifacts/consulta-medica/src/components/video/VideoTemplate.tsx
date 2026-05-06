import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';

export const SCENE_DURATIONS: Record<string, number> = { open: 4000, prototype: 4500, character: 4500, features: 4000, close: 5000 };

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  open: Scene1,
  prototype: Scene2,
  character: Scene3,
  features: Scene4,
  close: Scene5,
};

const backgroundPositions = [
  { x: '10vw', y: '10vh', scale: 1.5, rotate: 0 },
  { x: '70vw', y: '60vh', scale: 2, rotate: 45 },
  { x: '30vw', y: '80vh', scale: 1, rotate: 90 },
  { x: '80vw', y: '20vh', scale: 1.8, rotate: 135 },
  { x: '50vw', y: '50vh', scale: 3, rotate: 180 },
];

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => { onSceneChange?.(currentSceneKey); }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-bg-light text-text-primary">
      {/* Persistent Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--color-primary), transparent)' }}
          animate={{ x: ['-20%', '80%', '10%'], y: ['-10%', '60%', '20%'], scale: [1, 1.2, 0.9] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-3xl right-0 bottom-0"
          style={{ background: 'radial-gradient(circle, var(--color-success), transparent)' }}
          animate={{ x: ['20%', '-60%', '10%'], y: ['20%', '-40%', '-10%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Medical Cross persistent motif */}
        <motion.div
          className="absolute w-32 h-32 opacity-10 flex items-center justify-center"
          animate={backgroundPositions[sceneIndex] ?? backgroundPositions[0]}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-full h-8 bg-primary absolute rounded-full" />
          <div className="h-full w-8 bg-primary absolute rounded-full" />
        </motion.div>
      </div>

      {/* Scenes */}
      <AnimatePresence mode="popLayout">
        {SceneComponent && <SceneComponent key={currentSceneKey} />}
      </AnimatePresence>
    </div>
  );
}
