import React, { useEffect, useRef } from 'react';

const Cursor: React.FC = () => {
  // Use refs to store positions to avoid re-renders on every mouse move.
  // `mousePosition` tracks the actual cursor, `cursorPosition` tracks the follower.
  const mousePosition = useRef({ x: -100, y: -100 });
  const cursorPosition = useRef({ x: -100, y: -100 });
  
  // A ref for the DOM element to update its style directly, avoiding React state updates in the animation loop.
  const cursorRef = useRef<HTMLDivElement>(null);

  // The lag factor determines how much the follower lags behind the mouse.
  // A smaller value (e.g., 0.1) creates more lag, a larger value (e.g., 0.9) creates less.
  const lagFactor = 0.03; 

  useEffect(() => {
    // Update the target mouse position on every move.
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    let animationFrameId: number;

    // The animation loop that updates the follower's position.
    const animateCursor = () => {
      // Get the target (mouse) and current (follower) positions.
      const { x: targetX, y: targetY } = mousePosition.current;
      let { x: currentX, y: currentY } = cursorPosition.current;

      // Calculate the distance to move (interpolation).
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      // The follower moves a fraction of the distance towards the target on each frame.
      currentX += dx * lagFactor;
      currentY += dy * lagFactor;

      // Store the new follower position back in the ref.
      cursorPosition.current = { x: currentX, y: currentY };
      
      // Directly update the DOM element's transform style for maximum performance.
      if (cursorRef.current) {
        // We subtract 8px (half the width/height) to center the follower on the cursor.
        cursorRef.current.style.transform = `translate3d(${currentX - 8}px, ${currentY - 8}px, 0)`;
      }

      // Continue the animation loop on the next frame.
      animationFrameId = requestAnimationFrame(animateCursor);
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Start the animation loop.
    animateCursor();

    // Cleanup function to remove the event listener and cancel the animation frame when the component unmounts.
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []); // The empty dependency array ensures this effect runs only once.

  return (
    <div
      ref={cursorRef}
      className="fixed bg-gray-500 rounded-full pointer-events-none z-[9999]"
      style={{
        width: '12px',
        height: '12px',
        left: 0,
        top: 0,
        // The animation is now handled by JavaScript, so we only need an initial position.
        transform: `translate3d(-100px, -100px, 0)`,
      }}
    />
  );
};

export default Cursor;
