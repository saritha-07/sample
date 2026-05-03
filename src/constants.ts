/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: number; // in seconds
  color: string; // Neon accent color
  coverUrl: string;
}

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyberpunk Drift',
    artist: 'AI Gen: SynthMaster',
    genre: 'Synthwave',
    duration: 164,
    color: '#ff00ff', // Neon Pink
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '2',
    title: 'Neon Rain',
    artist: 'AI Gen: ChillBot',
    genre: 'Lo-Fi',
    duration: 128,
    color: '#00ffff', // Neon Cyan
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '3',
    title: 'Glitch Core',
    artist: 'AI Gen: NeuroBeats',
    genre: 'Electronic',
    duration: 195,
    color: '#39ff14', // Neon Lime
    coverUrl: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=300&q=80',
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION = { x: 0, y: -1 };
export const GAME_SPEED = 100;
