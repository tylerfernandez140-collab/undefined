'use client';

import dynamic from 'next/dynamic';

const AnimatedCursor = dynamic(() => import('react-animated-cursor'), { ssr: false });

export default function AnimatedCursorComponent() {
  return (
    <AnimatedCursor
      innerSize={8}
      outerSize={35}
      color="255, 160, 0" // A vibrant orange for the outer cursor
      innerScale={1}
      outerScale={3} // Increased outerScale for a more prominent trail
      trailingSpeed={15} // Increased trailing speed for a smoother and longer trail
      outerAlpha={0.6} // Increased outerAlpha for better visibility of the trail
      outerStyle={{
        border: '2px solid var(--cursor-color)', // Thicker border for the trail
        mixBlendMode: 'difference', // A blend mode to make it stand out
      }}
      innerStyle={{
        backgroundColor: 'var(--cursor-color)',
      }}
      clickables={[
        'a',
        'input[type="text"]',
        'input[type="email"]',
        'input[type="number"]',
        'input[type="submit"]',
        'input[type="image"]',
        'label[for]',
        'select',
        'textarea',
        'button',
        '.link',
        '.clickable' // A generic class for other interactive elements
      ]}
    />
  );
}