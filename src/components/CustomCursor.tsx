/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth motion values for buttery movement
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable custom cursor if on a desktop device
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
      return;
    }

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.classList.contains('interactive-hover');

      setHovered(!!isInteractive);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer tech-ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-none border border-neon-green/60 pointer-events-none z-50 flex items-center justify-center mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hovered ? 1.5 : 1,
          rotate: hovered ? 90 : 0,
          borderColor: hovered ? '#00e5ff' : '#00ff66',
          boxShadow: hovered 
            ? '0 0 10px rgba(0, 229, 255, 0.4)' 
            : '0 0 6px rgba(0, 255, 102, 0.2)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {/* Futuristic target crosshairs in outer ring */}
        <div className="absolute w-[2px] h-[6px] bg-neon-green/80 top-[-3px] left-[14px]"></div>
        <div className="absolute w-[2px] h-[6px] bg-neon-green/80 bottom-[-3px] left-[14px]"></div>
        <div className="absolute w-[6px] h-[2px] bg-neon-green/80 left-[-3px] top-[14px]"></div>
        <div className="absolute w-[6px] h-[2px] bg-neon-green/80 right-[-3px] top-[14px]"></div>
      </motion.div>

      {/* Inner precise digital dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-neon-green pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: clicked ? 0.6 : hovered ? 1.2 : 1,
          backgroundColor: hovered ? '#00e5ff' : '#00ff66',
        }}
        transition={{ type: 'tween', duration: 0.1 }}
      />
    </>
  );
}
