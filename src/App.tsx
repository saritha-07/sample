/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Github, Music, Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] rounded-full bg-pink-500/10 blur-[150px]"
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      {/* Navigation / Header */}
      <nav className="relative z-10 w-full px-6 py-6 flex justify-between items-center border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white uppercase italic">
              NEON<span className="text-cyan-400">GROOVE</span>
            </h1>
            <p className="text-[10px] font-mono text-zinc-500 tracking-[0.2em] uppercase">Synth & Serpents v1.0</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2 border-b-2 border-cyan-400 pb-1">
            <Gamepad2 className="w-4 h-4" /> Game
          </a>
          <a href="#" className="hover:text-pink-400 transition-colors flex items-center gap-2 pb-1">
            <Music className="w-4 h-4" /> Playlists
          </a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-2 pb-1">
            <Github className="w-4 h-4" /> Source
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-1 container mx-auto px-6 py-12 flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center lg:items-start max-w-7xl">
        
        {/* Left Side: Stats & Info (Hidden on mobile or different layout) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col gap-8 order-2 lg:order-1 pt-24">
          <div className="space-y-4">
            <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Global Ranking</h2>
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/50 border border-white/5">
                  <span className="text-zinc-600 font-mono text-xs">0{i}</span>
                  <span className="text-sm font-bold text-zinc-300">USER_{Math.random().toString(36).substring(7).toUpperCase()}</span>
                  <span className="text-xs font-mono text-cyan-400">{(4000 - i * 500).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/20">
            <p className="text-[10px] font-mono text-pink-500 uppercase tracking-widest mb-2 font-bold select-none">Mission Control</p>
            <p className="text-sm text-zinc-400 leading-relaxed italic">
              "Master the rhythm of the neon grid. Feed the serpent, feel the bass. High scores earn prestige in the digital void."
            </p>
          </div>
        </div>

        {/* Center: Snake Game */}
        <div className="lg:col-span-6 flex flex-col items-center gap-6 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <SnakeGame />
          </motion.div>
        </div>

        {/* Right Side: Music Player */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-8 order-3 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full"
          >
            <MusicPlayer />
          </motion.div>
          
          <div className="hidden lg:flex flex-col items-end gap-2 text-right">
            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Network Stable</span>
            </div>
            <p className="text-[9px] text-zinc-700 font-mono">LATENCY: 12MS | PL: 0.0%</p>
          </div>
        </div>
      </main>

      {/* Bottom Bar / Secondary Credits */}
      <footer className="relative z-10 px-8 py-4 border-t border-white/5 bg-black/50 backdrop-blur-xl flex justify-between items-center text-[9px] font-mono text-zinc-600 uppercase tracking-[0.3em]">
        <span>&copy; 2026 DIGITAL SERPENT SYSTEMS</span>
        <div className="flex gap-6">
          <span className="hover:text-cyan-500 cursor-pointer transition-colors">Privacy Neuralink</span>
          <span className="hover:text-pink-500 cursor-pointer transition-colors">Sector Status</span>
        </div>
      </footer>
    </div>
  );
}
