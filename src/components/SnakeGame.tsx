import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, RotateCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = Direction.UP;
const INITIAL_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<number | null>(null);
  const lastDirectionRef = useRef<Direction>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    lastDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case Direction.UP:
          newHead.y -= 1;
          break;
        case Direction.DOWN:
          newHead.y += 1;
          break;
        case Direction.LEFT:
          newHead.x -= 1;
          break;
        case Direction.RIGHT:
          newHead.x += 1;
          break;
      }

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed((s) => Math.max(s - 2, 60));
      } else {
        newSnake.pop();
      }

      lastDirectionRef.current = direction;
      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (lastDirectionRef.current !== Direction.DOWN) setDirection(Direction.UP);
          break;
        case 'ArrowDown':
          if (lastDirectionRef.current !== Direction.UP) setDirection(Direction.DOWN);
          break;
        case 'ArrowLeft':
          if (lastDirectionRef.current !== Direction.RIGHT) setDirection(Direction.LEFT);
          break;
        case 'ArrowRight':
          if (lastDirectionRef.current !== Direction.LEFT) setDirection(Direction.RIGHT);
          break;
        case ' ':
          if (gameOver) resetGame();
          else setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = window.setInterval(moveSnake, speed);
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused, speed]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/80 cyan-border relative overflow-hidden">
      {/* Glitch lines inside game container */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,255,0.1)_2px,rgba(0,255,255,0.1)_4px)]" />
      
      <div className="flex justify-between w-full px-2 z-10">
        <div className="flex flex-col">
          <span className="text-magenta-500 font-pixel text-[8px] uppercase tracking-tighter">DATA_COLLECTED</span>
          <span className="text-2xl font-pixel text-white">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-cyan-500 font-pixel text-[8px] uppercase tracking-tighter flex items-center gap-1">
            <Activity size={10} /> PEAK_SYNC
          </span>
          <span className="text-2xl font-pixel text-white">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-magenta-900/50 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={`${segment.x}-${segment.y}-${i}`}
            className={`absolute w-5 h-5 transition-all duration-150 ${
              i === 0 
                ? 'bg-cyan-400 z-10 shadow-[0_0_10px_#00ffff]' 
                : 'bg-cyan-900 border border-cyan-400/30'
            }`}
            style={{
              left: segment.x * 20,
              top: segment.y * 20,
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            opacity: [1, 0.4, 1],
            scale: [1, 1.2, 1],
          }}
          transition={{ repeat: Infinity, duration: 0.2 }}
          className="absolute w-5 h-5 bg-magenta-500 shadow-[0_0_15px_#ff00ff] z-5"
          style={{
            left: food.x * 20,
            top: food.y * 20,
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20"
            >
              {gameOver ? (
                <div className="text-center space-y-6">
                  <h2 className="text-3xl font-pixel text-magenta-500 glitch-text" data-text="CORE_FAILURE">CORE_FAILURE</h2>
                  <button
                    onClick={resetGame}
                    className="pixel-btn bg-cyan-500 text-black hover:bg-white flex items-center gap-2 mx-auto"
                  >
                    <RotateCcw size={14} /> REBOOT_SYSTEM
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-6">
                  <h2 className="text-3xl font-pixel text-cyan-500 glitch-text" data-text="HALT_SIGNAL">HALT_SIGNAL</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="pixel-btn bg-magenta-500 text-white hover:bg-white hover:text-black flex items-center gap-2 mx-auto"
                  >
                    <Play size={14} /> RESUME_PROCESS
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-magenta-500 font-pixel text-[8px] tracking-widest flex gap-6 z-10">
        <span className="animate-pulse">INPUT_VECTORS: ARROWS</span>
        <span className="animate-pulse">INTERRUPT: SPACE</span>
      </div>
    </div>
  );
};
