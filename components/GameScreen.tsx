
import React from 'react';
import { Location } from '../types';

interface GameScreenProps {
  location: Location;
}

const GameScreen: React.FC<GameScreenProps> = ({ location }) => {
  return (
    <div className="flex-grow flex flex-col p-4">
        <h2 className="text-4xl font-creepster text-red-500 mb-2">{location.name}</h2>
        <div className="w-full h-64 md:h-96 mb-4 border-2 border-red-900 shadow-md">
            <img src={location.imageUrl} alt={location.name} className="w-full h-full object-cover" />
        </div>
        <p className="text-gray-300 flex-grow overflow-y-auto">{location.description}</p>
    </div>
  );
};

export default GameScreen;
