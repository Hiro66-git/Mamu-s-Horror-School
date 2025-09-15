
import React from 'react';
import { LocationId } from '../types';

interface HeaderProps {
  objective: string;
  mamuPosition: LocationId | null;
  currentLocationId: LocationId;
}

const Header: React.FC<HeaderProps> = ({ objective, mamuPosition, currentLocationId }) => {
    const isMamuClose = mamuPosition === currentLocationId;

  return (
    <header className="h-16 bg-black bg-opacity-75 backdrop-blur-sm border-b-2 border-red-900 p-4 flex items-center justify-between shadow-lg flex-shrink-0">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-red-400">Objective</h2>
        <p className="text-gray-200">{objective}</p>
      </div>
      {mamuPosition && (
         <div className={`p-2 rounded-md transition-colors ${isMamuClose ? 'bg-red-900 animate-pulse' : 'bg-gray-800 bg-opacity-70'}`}>
            <h2 className="text-sm font-bold uppercase tracking-widest text-red-400">Mamu's Location</h2>
            <p className="text-gray-200">{isMamuClose ? "HE'S HERE!" : mamuPosition}</p>
         </div>
      )}
    </header>
  );
};

export default Header;
