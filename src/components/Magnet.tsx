import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  disabled?: boolean;
  wrapperClassName?: string;
  innerClassName?: string;
}

/**
 * Mouse-following magnetic wrapper that gently pulls its child toward the cursor
 * while the cursor is within `padding` pixels of the element's bounds.
 */
export function Magnet({
  children,
  padding = 100,
  strength = 2,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  disabled = false,
  wrapperClassName = '',
  innerClassName = '',
}: MagnetProps) {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const magnetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      const node = magnetRef.current;
      if (!node) return;

      const { left, top, width, height } = node.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setIsActive(true);
        const rawX = (e.clientX - centerX) / strength;
        const rawY = (e.clientY - centerY) / strength;
        const maxShiftX = Math.max(0, (window.innerWidth - width) / 2 - 8);
        const offsetX = Math.max(-maxShiftX, Math.min(maxShiftX, rawX));
        setPosition({ x: offsetX, y: rawY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleReset = () => {
      setIsActive(false);
      setPosition({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleReset, { passive: true });
    document.addEventListener('mouseleave', handleReset);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleReset);
      document.removeEventListener('mouseleave', handleReset);
    };
  }, [padding, strength, disabled]);

  const activePosition = disabled ? { x: 0, y: 0 } : position;
  const activeTransitionStyle =
    !disabled && isActive ? activeTransition : inactiveTransition;

  return (
    <div ref={magnetRef} className={wrapperClassName}>
      <div
        className={innerClassName}
        style={{
          transform: `translate3d(${activePosition.x}px, ${activePosition.y}px, 0)`,
          transition: activeTransitionStyle,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
