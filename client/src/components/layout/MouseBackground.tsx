import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function MouseBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsMoving(true);

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMoving(false);
      }, 100);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Moving gradient orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-30 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.4), transparent)',
        }}
        animate={
          isMoving
            ? {
                x: mousePosition.x - 192,
                y: mousePosition.y - 192,
              }
            : {
                x: window.innerWidth / 2 - 192,
                y: window.innerHeight / 2 - 192,
              }
        }
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />

      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl opacity-20 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4), transparent)',
        }}
        animate={
          isMoving
            ? {
                x: mousePosition.x - 160,
                y: mousePosition.y - 160,
              }
            : {
                x: window.innerWidth / 3 - 160,
                y: window.innerHeight / 3 - 160,
              }
        }
        transition={{ type: 'spring', stiffness: 30, damping: 25 }}
      />
    </div>
  );
}
