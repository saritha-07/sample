/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import { TRACKS, Track } from '../constants';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, ListMusic } from 'lucide-react';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isListOpen, setIsListOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + (100 / currentTrack.duration);
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setProgress(0);
    setIsPlaying(true);
    setIsListOpen(false);
  };

  return (
    <div className="w-full max-w-[500px] flex flex-col gap-4">
      {/* Visualizer (Fake) */}
      <div className="h-12 flex items-end justify-center gap-1 overflow-hidden px-4">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: isPlaying ? [10, Math.random() * 40 + 10, 10] : 4,
            }}
            transition={{
              duration: 0.5 + Math.random() * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ backgroundColor: currentTrack.color }}
            className="w-1.5 rounded-full opacity-60"
          />
        ))}
      </div>

      {/* Main Player Card */}
      <div className="relative bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-6 shadow-2xl overflow-hidden group">
        {/* Animated Background Glow */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ backgroundColor: currentTrack.color }}
          className="absolute -top-20 -right-20 w-64 h-64 blur-[80px] rounded-full pointer-events-none"
        />

        <div className="relative flex items-center gap-6">
          {/* Cover Art */}
          <div className="relative h-24 w-24 flex-shrink-0">
            <motion.div
              layoutId="cover-glow"
              style={{ backgroundColor: currentTrack.color }}
              className="absolute inset-0 blur-xl opacity-40 rounded-2xl group-hover:opacity-60 transition-opacity"
            />
            <motion.img
              key={currentTrack.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="relative h-full w-full object-cover rounded-2xl shadow-lg border border-white/10"
            />
          </div>

          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white truncate drop-shadow-sm">
              {currentTrack.title}
            </h3>
            <p className="text-zinc-500 text-sm font-medium mt-1">
              {currentTrack.artist}
            </p>
            <div className="mt-2 inline-flex items-center gap-2 px-2 py-0.5 bg-zinc-800/80 rounded-md border border-white/5">
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: currentTrack.color }} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                {currentTrack.genre}
              </span>
            </div>
          </div>

          <button 
            onClick={() => setIsListOpen(!isListOpen)}
            className="p-2 text-zinc-500 hover:text-white transition-colors"
          >
            <ListMusic className="w-6 h-6" />
          </button>
        </div>

        {/* Playback Controls */}
        <div className="mt-8 flex flex-col gap-4">
          {/* Progress Bar */}
          <div className="relative h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              initial={false}
              animate={{ width: `${progress}%` }}
              style={{ backgroundColor: currentTrack.color }}
              className="absolute left-0 top-0 h-full shadow-[0_0_10px_rgba(255,255,255,0.3)]"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-600">
              {Math.floor((progress / 100) * currentTrack.duration).toString().padStart(2, '0')}:{(Math.floor(((progress / 100) * currentTrack.duration) % 60)).toString().padStart(2, '0')}
            </span>
            
            <div className="flex items-center gap-6">
              <button 
                onClick={handlePrev}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <SkipBack className="w-6 h-6 fill-current" />
              </button>
              
              <button
                onClick={togglePlay}
                style={{ backgroundColor: currentTrack.color }}
                className="h-14 w-14 rounded-full flex items-center justify-center text-zinc-950 shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 fill-current" />
                ) : (
                  <Play className="w-8 h-8 fill-current ml-1" />
                )}
              </button>

              <button 
                onClick={handleNext}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <SkipForward className="w-6 h-6 fill-current" />
              </button>
            </div>

            <span className="text-[10px] font-mono text-zinc-600">
              {Math.floor(currentTrack.duration / 60).toString().padStart(2, '0')}:{(currentTrack.duration % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Track List Overlay */}
        <AnimatePresence>
          {isListOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 border-t border-white/5 pt-4"
            >
              <div className="space-y-2">
                {TRACKS.map((track, i) => (
                  <button
                    key={track.id}
                    onClick={() => selectTrack(i)}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl transition-colors ${i === currentTrackIndex ? 'bg-white/10' : 'hover:bg-white/5'}`}
                  >
                    <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={track.coverUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className={`text-sm font-bold truncate ${i === currentTrackIndex ? 'text-white' : 'text-zinc-400'}`}>
                        {track.title}
                      </div>
                      <div className="text-[10px] text-zinc-500 truncate">{track.artist}</div>
                    </div>
                    {i === currentTrackIndex && isPlaying && (
                      <Music className="w-4 h-4 text-white animate-bounce" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Meta Footer */}
      <div className="flex items-center justify-between px-6 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <Volume2 className="w-3 h-3" />
          <span>Surround Neon 5.1</span>
        </div>
        <span>Powered by Neuro-Synthetics</span>
      </div>
    </div>
  );
}
