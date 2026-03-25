import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-cyan-400 font-mono relative overflow-hidden">
      {/* Glitch Overlays */}
      <div className="static-overlay" />
      <div className="crt-lines" />
      <div className="scanline" />

      <header className="relative z-10 p-6 border-b-4 border-magenta-500 flex justify-between items-center bg-black/80">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-magenta-500 flex items-center justify-center magenta-border animate-pulse">
            <Cpu size={32} className="text-black" />
          </div>
          <h1 
            className="text-3xl font-pixel uppercase tracking-tighter glitch-text" 
            data-text="SYSTEM_OVERRIDE"
          >
            SYSTEM_OVERRIDE
          </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-xs font-pixel uppercase tracking-widest text-cyan-500">
          <div className="flex items-center gap-2 animate-pulse">
            <Activity size={14} /> STATUS: NOMINAL
          </div>
          <div className="flex items-center gap-2">
            <Terminal size={14} /> AUTH: GRANTED
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col xl:flex-row items-center justify-center gap-16 min-h-[calc(100vh-120px)]">
        {/* Left: System Logs */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex flex-col gap-6 w-72"
        >
          <div className="p-4 bg-black/60 cyan-border">
            <h4 className="font-pixel text-[10px] text-magenta-500 mb-4 tracking-tighter">TERMINAL_LOGS</h4>
            <div className="space-y-2 text-[12px] font-mono leading-tight">
              <p className="text-green-500">{`> INITIALIZING_SNAKE_CORE...`}</p>
              <p className="text-cyan-500">{`> LOADING_AUDIO_BUFFERS...`}</p>
              <p className="text-magenta-500">{`> GLITCH_PROTOCOL_ACTIVE`}</p>
              <p className="text-yellow-500 animate-pulse">{`> WARNING: UNSTABLE_SIGNAL`}</p>
              <p className="text-cyan-500">{`> USER_REETHU_DETECTED`}</p>
            </div>
          </div>
          
          <div className="p-4 bg-black/60 magenta-border">
            <h4 className="font-pixel text-[10px] text-cyan-500 mb-4 tracking-tighter">UPTIME_METRICS</h4>
            <div className="space-y-1">
              <p className="text-2xl font-pixel text-white tracking-widest">00:42:15</p>
              <p className="text-[10px] text-magenta-500 uppercase tracking-widest">CYCLES_ELAPSED</p>
            </div>
          </div>
        </motion.div>

        {/* Center: The Core (Snake) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="absolute -inset-4 border-2 border-dashed border-cyan-500/30 animate-spin-slow pointer-events-none" />
          <SnakeGame />
        </motion.div>

        {/* Right: Audio Module */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-8"
        >
          <MusicPlayer />
          
          <div className="p-4 bg-black/60 cyan-border flex items-center gap-4 animate-pulse">
            <div className="w-10 h-10 bg-magenta-500 flex items-center justify-center">
              <Activity size={20} className="text-black" />
            </div>
            <div>
              <p className="font-pixel text-[10px] text-white">WAVE_FORM_SYNC</p>
              <p className="text-[12px] text-cyan-500">NEURAL_LINK_ESTABLISHED</p>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 py-6 text-center font-pixel text-[8px] tracking-[0.5em] text-magenta-500 bg-black/40 border-t-2 border-cyan-900">
        [ MACHINE_ID: AIS-BUILD-2026 ] // [ PROTOCOL: GLITCH_ART ]
      </footer>
    </div>
  );
}
