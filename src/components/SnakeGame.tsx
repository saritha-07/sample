/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { Trophy, RotateCcw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setGameOver(false);
    setScore(0);
    setIsPaused(true);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const newHead = {
        x: (prevSnake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (prevSnake[0].y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ': // Space bar for pause/play
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      {/* HUD */}
      <div className="w-full max-w-[400px] flex justify-between items-center mb-4 px-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span className="font-mono text-xl text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="px-4 py-1 text-sm font-bold uppercase tracking-wider text-pink-500 border border-pink-500/50 rounded hover:bg-pink-500/10 transition-colors"
        >
          {isPaused ? 'Paused' : 'Playing'}
        </button>
      </div>

      {/* Game Board */}
      <div 
        ref={gameContainerRef}
        className="relative bg-zinc-950 border-2 border-zinc-900 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        style={{
          width: 'min(90vw, 400px)',
          aspectRatio: '1/1',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Background Grid */}
        <div className="absolute inset-0 grid grid-cols-[repeat(20,1fr)] grid-rows-[repeat(20,1fr)] opacity-5 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-white" />
          ))}
        </div>

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${segment.x}-${segment.y}-${i}`}
            layoutId={i === 0 ? 'snake-head' : `snake-body-${i}`}
            className={`
              ${i === 0 ? 'bg-cyan-400 z-10' : 'bg-cyan-600'} 
              rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.5)]
            `}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
          }}
          className="bg-pink-500 rounded-full shadow-[0_0_15px_rgba(236,72,153,0.8)] m-1"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Game Over Overlay */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-50"
            >
              <h2 className="text-4xl font-bold text-pink-500 mb-2 tracking-tighter italic">GAME OVER</h2>
              <p className="text-zinc-400 mb-8 font-mono">Final Score: {score}</p>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-3 bg-pink-500 text-white rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(236,72,153,0.4)]"
              >
                <RotateCcw className="w-5 h-5" />
                RETRY
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Overlay */}
        <AnimatePresence>
          {isPaused && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-40 pointer-events-none"
            >
              <div className="flex flex-col items-center pointer-events-auto">
                <button
                  onClick={() => setIsPaused(false)}
                  className="p-6 bg-cyan-500 rounded-full text-white shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:scale-110 active:scale-95 transition-all group"
                >
                  <Play className="w-10 h-10 fill-current group-hover:scale-110" />
                </button>
                <p className="mt-4 text-cyan-400/80 text-sm font-mono tracking-widest uppercase animate-pulse">
                  Press Space to Start
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Hint */}
      <div className="mt-4 flex gap-4 text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
        <div className="flex items-center gap-1"><span className="px-1 border border-zinc-700 rounded select-none">WASD</span> Movement</div>
        <div className="flex items-center gap-1"><span className="px-1 border border-zinc-700 rounded select-none">SPACE</span> Pause</div>
      </div>
    </div>
  );
}
