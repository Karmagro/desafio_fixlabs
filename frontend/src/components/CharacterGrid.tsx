'use client';

import { useState, useEffect, useCallback } from 'react';
import CharacterCard from './CharacterCard';
import { HumanosResponse } from '@/types/humanos-response';

interface CharacterGridProps {
  searchTerm: string;
}

async function getHumanos(page: number = 1, nombre: string = ''): Promise<HumanosResponse> {
  const params = new URLSearchParams();
  params.append('page', page.toString());
  if (nombre) params.append('nombre', nombre);
  
  const response = await fetch(`http://localhost:3000/humanos?${params.toString()}`);
  
  if (!response.ok) {
    throw new Error('Error al conectar con el servidor');
  }
  
  const data = await response.json();
  return data;
}

export default function CharacterGrid({ searchTerm }: CharacterGridProps) {
  const [humanosResponse, setHumanosResponse] = useState<HumanosResponse | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getHumanos(currentPage, searchTerm);
      setHumanosResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
      setHumanosResponse(null);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleRetry = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando personajes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center bg-red-50 border border-red-200 rounded-lg p-8 max-w-md">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-red-700 mb-2">¡Oops! Algo salió mal</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  const humanos = humanosResponse?.results || [];
  const totalPages = humanosResponse?.info.pages || 0;

  if (humanos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-5xl mb-4">🔍</div>
        <p className="text-gray-600 text-xl">No se encontraron resultados</p>
        {searchTerm && (
          <p className="text-gray-500 mt-2">Intenta con otro término de búsqueda</p>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {humanos.map((humano) => (
          <CharacterCard key={humano.id} character={humano} />
        ))}
      </div>

      <div className="flex justify-center items-center gap-2 mt-8">
        <button
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600"
        >
          &lt;
        </button>

        {currentPage > 2 && (
          <>
            <button onClick={() => setCurrentPage(1)} className="px-4 py-2 text-black bg-white rounded shadow hover:bg-gray-200">
              1
            </button>
            {currentPage > 3 && <span className="px-2 text-black">...</span>}
          </>
        )}

        {currentPage > 1 && (
          <button onClick={() => setCurrentPage(currentPage - 1)} className="px-4 py-2 text-black bg-white rounded shadow hover:bg-gray-200">
            {currentPage - 1}
          </button>
        )}

        <button className="px-4 py-2 bg-blue-500 text-white rounded shadow font-bold">
          {currentPage}
        </button>

        {currentPage < totalPages && (
          <button onClick={() => setCurrentPage(currentPage + 1)} className="px-4 py-2 text-black bg-white rounded shadow hover:bg-gray-200">
            {currentPage + 1}
          </button>
        )}

        {currentPage < totalPages - 1 && (
          <>
            {currentPage < totalPages - 2 && <span className="px-2 text-black">...</span>}
            <button onClick={() => setCurrentPage(totalPages)} className="px-4 py-2 text-black bg-white rounded shadow hover:bg-gray-200">
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600"
        >
          &gt;
        </button>
      </div>
    </>
  );
}
