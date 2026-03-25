import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEON_DREAMS.SYS',
    artist: 'AI_SYNTH_01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'CYBER_RUNNER.EXE',
    artist: 'AI_BEATS_02',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '3',
    title: 'SYNTH_WAVE.LOG',
    artist: 'AI_WAVE_03',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/synth/400/400',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
      setProgress(newProgress);
    }
  };

  return (
    <div className="w-full max-w-md bg-black/80 magenta-border p-6 flex flex-col gap-6 relative overflow-hidden">
      {/* Glitch noise overlay for player */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://media.giphy.com/media/oEI9uWUicG3Pq/giphy.gif')] bg-cover" />

      <div className="flex items-center gap-6 z-10">
        <div className="relative">
          <motion.div
            animate={isPlaying ? { 
              rotate: 360,
              scale: [1, 1.05, 1],
              filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"]
            } : {}}
            transition={{ 
              rotate: { repeat: Infinity, duration: 4, ease: "linear" },
              scale: { repeat: Infinity, duration: 0.5 },
              filter: { repeat: Infinity, duration: 2 }
            }}
            className="w-24 h-24 bg-black border-4 border-cyan-500 overflow-hidden shadow-[4px_4px_0px_#ff00ff]"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover grayscale contrast-150"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-pixel text-[12px] text-white truncate glitch-text mb-2" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-cyan-400 font-mono text-[14px] flex items-center gap-2 uppercase tracking-widest">
            <Activity size={14} /> {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="space-y-2 z-10">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleProgressChange}
          className="w-full h-4 bg-black border-2 border-magenta-900 appearance-none cursor-pointer accent-cyan-500"
        />
        <div className="flex justify-between font-pixel text-[8px] text-magenta-500 tracking-tighter">
          <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : '00:00'}</span>
          <span>{audioRef.current ? formatTime(audioRef.current.duration) : '00:00'}</span>
        </div>
      </div>

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrev}
            className="p-2 text-cyan-500 hover:text-white transition-colors active:translate-y-1"
          >
            <SkipBack size={24} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center bg-magenta-500 text-white magenta-border hover:bg-white hover:text-black transition-all"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
          <button 
            onClick={handleNext}
            className="p-2 text-cyan-500 hover:text-white transition-colors active:translate-y-1"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-black border-2 border-cyan-900 px-3 py-2">
          <Volume2 size={16} className="text-magenta-500" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-2 bg-black appearance-none cursor-pointer accent-magenta-500"
          />
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      {/* Glitch visualizer */}
      <div className="flex items-end justify-center gap-2 h-12 opacity-50 z-10">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            animate={isPlaying ? { 
              height: [4, Math.random() * 40 + 4, 4],
              backgroundColor: ["#00ffff", "#ff00ff", "#00ffff"]
            } : { height: 4 }}
            transition={{ repeat: Infinity, duration: 0.2 + Math.random() * 0.3 }}
            className="w-2 bg-cyan-500"
          />
        ))}
      </div>
    </div>
  );
};

function formatTime(seconds: number): string {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
