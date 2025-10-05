'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export const CursorEffect = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [trail, setTrail] = useState<{ x: number; y: number; text: string }[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const isLinkOrButton = target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button');
      setIsHovering(isLinkOrButton !== null);

      setTrail(prev => [
        ...prev,
        { x: e.clientX, y: e.clientY, text: Math.random().toString(10).substring(2, 8) }
      ].slice(-20));
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {trail.map((t, index) => (
        <div
          key={index}
          className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 font-code text-primary"
          style={{
            left: t.x,
            top: t.y,
            zIndex: 9997,
            opacity: (index + 1) / trail.length,
            fontSize: `${8 + (index / trail.length) * 8}px`,
          }}
        >
          {t.text}
        </div>
      ))}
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
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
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
