'use client';

import { useState, useCallback } from 'react';
import SearchBar from '@/components/SearchBar';
import CharacterGrid from '@/components/CharacterGrid';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-black mb-4">
          Humanos de Rick & Morty
        </h1>
        
        <SearchBar onSearch={handleSearch} />
        
        <CharacterGrid searchTerm={searchTerm} />
      </div>
    </main>
  );
}