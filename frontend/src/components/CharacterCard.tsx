import Image from 'next/image';
import { Humano } from '@/types/humano';

interface CharacterCardProps {
  character: Humano;
}

export default function CharacterCard({ character }: CharacterCardProps) {
    const { nombre, origen, imagen, status } = character;

    const isAlive = status.toLowerCase() === 'alive';

    return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative">
        <Image
          src={imagen}
          alt={nombre}
          width={300}
          height={300}
          className="w-full h-auto object-cover"
        />
        <span
          className={`absolute top-2 right-2 rounded-full text-white px-2 py-1 text-2xl font-bold ${
            isAlive ? 'bg-green-500' : 'bg-red-500'
          }`}
        >
          {status}
        </span>
      </div>
      <div className="p-2">
        <h2 className="text-xl font-bold text-gray-800">{nombre}</h2>
        <p className="text-gray-600">Origen: {origen}</p>
      </div>
    </div>
  );
}