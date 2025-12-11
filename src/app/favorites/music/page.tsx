import React from 'react';
import Image from 'next/image';

// 1. Type Definitions
interface Artist {
  id: string;
  name: string;
  imageUrl: string;
}

// 2. Mock Data
const FAVORITE_ARTISTS: Artist[] = [
  {
    id: '1',
    name: 'Daft Punk',
    imageUrl: '/music.webp',
  },
  {
    id: '2',
    name: 'Tame Impala',
    imageUrl: '/music1.webp',
  },
  {
    id: '3',
    name: 'Florence + The Machine',
    imageUrl: '/music2.webp',
  },
  {
    id: '4',
    name: 'The Weeknd',
    imageUrl: '/music3.webp',
  },
];

export default function FavoriteArtistsPage() {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 p-8">
      {/* Simple Header */}
      <h1 className="text-3xl font-bold mb-8 text-white tracking-tight">Favorite Artists</h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {FAVORITE_ARTISTS.map((artist) => (
          <div 
            key={artist.id} 
            className="group flex flex-col items-center p-4 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {/* Circular Artist Image with Hover Zoom */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 mb-4 shadow-lg overflow-hidden rounded-full">
              <Image
                src={artist.imageUrl}
                alt={artist.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
              />
            </div>

            {/* Artist Name */}
            <span className="text-base font-medium text-center text-white group-hover:text-white/90">
              {artist.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}