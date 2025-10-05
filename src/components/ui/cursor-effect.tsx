'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export const CursorEffect = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const isLinkOrButton = target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button');
      setIsHovering(isLinkOrButton !== null);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          'pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 ease-out',
          isHovering ? 'scale-[2.5]' : 'scale-100'
        )}
        style={{ left: position.x, top: position.y, zIndex: 9999 }}
      >
        <div
          className={cn(
            'h-8 w-8 rounded-full border border-primary transition-all duration-300',
            isHovering ? 'opacity-50' : 'opacity-100'
          )}
        />
      </div>
      <div
        className={cn(
            "pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-300",
            isHovering ? "bg-deep-orange/10" : "bg-primary/10"
        )}
        style={{
          left: position.x,
          top: position.y,
          width: '150px',
          height: '150px',
          zIndex: 9998
        }}
      />
    </>
  );
};
