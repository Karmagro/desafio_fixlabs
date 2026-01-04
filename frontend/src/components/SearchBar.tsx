'use client';

import { useState, useEffect } from 'react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  debounceMs?: number;
}

export default function SearchBar({ onSearch, debounceMs = 700 }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [searchTerm, debounceMs, onSearch]);

  return (
    <div className="max-w-md mx-auto mb-4">
      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="text-black rounded-lg w-full h-fit mb-4 p-1 border border-black focus:border-blue-500 outline-none"
      />
    </div>
  );
}
