"use client";

import { useState } from 'react';
import type { DragEvent, SyntheticEvent, TouchEvent } from 'react';

// --- SVG Icons ---
// We define these as components for easy re-use.
const KeyIcon = ({ className }: { className: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v-2.25l1.5-1.5c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
  </svg>
);

const LockIcon = ({ className }: { className: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 00-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H4.5a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
  </svg>
);

// --- Main Page Component ---
export default function Home() {
  // State to track if the page is unlocked
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  
  // State to give visual feedback when dragging over the keyhole
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);

  // State to track touch-based dragging
  const [isTouchDragging, setIsTouchDragging] = useState<boolean>(false);

  // --- NEW STATE for ghost key position ---
  const [ghostKeyPosition, setGhostKeyPosition] = useState<{ x: number, y: number } | null>(null);

  // --- Drag and Drop Event Handlers (Desktop) ---

  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    // Set data to identify the "key"
    e.dataTransfer.setData("text/plain", "key");
    // Change opacity while dragging
    e.currentTarget.style.opacity = '0.4';
  };

  const handleDragEnd = (e: DragEvent<HTMLDivElement>) => {
    // Reset opacity
    e.currentTarget.style.opacity = '1';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    // This is CRITICAL. We must prevent default to allow a "drop"
    e.preventDefault(); 
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    // Add visual feedback
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    // Remove visual feedback
    setIsDraggingOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    // Prevent the browser's default "open" behavior
    e.preventDefault(); 
    setIsDraggingOver(false); // Reset visual feedback

    // Check if the item dropped is our "key"
    const droppedItem = e.dataTransfer.getData("text/plain");
    if (droppedItem === "key") {
      // Success! Unlock the page.
      setIsUnlocked(true);
    }
  };

  // --- Touch Event Handlers (Mobile) ---

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setIsTouchDragging(true);
    // Set the initial position of the ghost key
    const touch = e.touches[0];
    if (touch) {
      setGhostKeyPosition({ x: touch.clientX, y: touch.clientY });
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    if (!isTouchDragging) return;

    // Get the touch coordinates
    const touch = e.touches[0];
    if (!touch) return;

    // --- UPDATE ghost key position to follow finger ---
    setGhostKeyPosition({ x: touch.clientX, y: touch.clientY });

    // Check what element is under the finger
    const element = document.elementFromPoint(touch.clientX, touch.clientY);

    // Check if that element (or its parent) is the keyhole
    if (element?.closest('#keyhole-area')) {
      setIsDraggingOver(true);
    } else {
      setIsDraggingOver(false);
    }
  };

  const handleTouchEnd = () => {
    if (!isTouchDragging) return;

    // If the touch ended while over the keyhole, it's a success
    if (isDraggingOver) {
      setIsUnlocked(true);
    }

    // Reset states
    setIsTouchDragging(false);
    setIsDraggingOver(false);
    // --- HIDE the ghost key ---
    setGhostKeyPosition(null);
  };

  // --- Reset Button Handler ---
  const handleReset = () => {
    setIsUnlocked(false);
  };

  return (
    <main 
      className="h-dvh w-full flex flex-col items-center justify-center bg-rose-50 text-gray-800 p-4 transition-all duration-500"
      // Add touch move/end listeners to the main container to track finger movement everywhere
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      
      {/* ===== GHOST KEY (Mobile Only) ===== */}
      {/* This element will appear and follow the user's finger on touch drag */}
      {isTouchDragging && ghostKeyPosition && (
        <div 
          className="p-4 bg-rose-500 rounded-full shadow-lg absolute pointer-events-none z-50"
          style={{
            left: ghostKeyPosition.x,
            top: ghostKeyPosition.y,
            // Center the key on the fingertip and scale it up slightly
            transform: 'translate(-50%, -50%) scale(1.1)',
          }}
        >
          <KeyIcon className="w-10 h-10 text-white" />
        </div>
      )}

      {/* ===== UNLOCKED STATE ===== */}
      {isUnlocked ? (
        <div className="flex flex-col items-center text-center animate-fadeIn">
          <h1 className="text-5xl font-bold text-pink-500 mb-4">
            {/* TODO: Change this to your friend's name! */}
            Happy Birthday, Haris!
          </h1>
          <p className='text-2xl font-mono'>ฉันพัดลมไวไว</p>
          
          {/* TODO: 
            1. Get a birthday image (e.g., a photo, a GIF)
            2. Place it in your /public folder 
            3. Rename it to 'birthday-image.jpg' (or update the src below)
          */}
          <div className="relative w-full max-w-lg aspect-video shadow-xl rounded-lg overflow-hidden">
            <img
              src="/birthday-image.jpg" // This path points to /public/birthday-image.jpg
              alt="Happy Birthday!"
              className="w-full h-full object-cover"
              onError={(e: SyntheticEvent<HTMLImageElement, Event>) => {
                // Fallback in case the image is missing
                (e.currentTarget as HTMLImageElement).src = "https://placehold.co/600x400/FF69B4/FFFFFF?text=Happy+Birthday!&font=inter";
              }}
            />
          </div>

          <button
            onClick={handleReset}
            className="mt-8 bg-rose-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-rose-600 transition-colors"
          >
            Show Lock Again
          </button>
        </div>
      
      /* ===== LOCKED STATE ===== */
      ) : (
        <div className="flex flex-col items-center text-center animate-fadeIn">
          
          {/* 1. The Keyhole (Drop Target) */}
          <div 
            id="keyhole-area" // This ID is crucial for touch logic
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              bg-white rounded-xl shadow-lg p-8 w-full max-w-sm
              transition-all duration-300
              ${isDraggingOver ? 'scale-105 bg-rose-100 border-rose-400' : 'border-transparent'}
            `}
          >
            <h1 className="text-3xl font-bold text-rose-500 mb-2">A Secret Message Awaits!</h1>
            <p className="text-gray-600 mb-6">Drag the key to the lock to reveal it.</p>
            
            <div className={`
              w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mx-auto
              transition-all duration-300 border-4 border-dashed
              ${isDraggingOver ? 'border-rose-400 bg-rose-50' : 'border-gray-300'}
            `}>
              <LockIcon className={`w-16 h-16 transition-colors ${isDraggingOver ? 'text-rose-500' : 'text-gray-400'}`} />
            </div>
          </div>

          {/* 2. The Key (Draggable Item) */}
          <div className="mt-12 flex flex-col items-center">
            <p className="text-sm text-gray-500 mb-2">Your Key</p>
            <div 
              id="key" // This ID is crucial
              draggable="true" 
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              // Add touch start listener
              onTouchStart={handleTouchStart}
              className={`
                p-4 bg-rose-500 rounded-full shadow-lg cursor-grab active:cursor-grabbing
                transition-all duration-300 hover:scale-110
                ${isTouchDragging ? 'opacity-40 scale-90' : ''}
              `}
            >
              <KeyIcon className="w-10 h-10 text-white" />
            </div>
          </div>

        </div>
      )}

      {/* This style tag is for the fade-in animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}} />
    </main>
  );
}