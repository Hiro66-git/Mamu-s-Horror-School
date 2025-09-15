
import React from 'react';

interface SplashScreenProps {
  onStart: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-4">
      <h1 className="text-7xl md:text-9xl font-creepster text-red-600 drop-shadow-[0_5px_5px_rgba(0,0,0,0.75)]">
        Escape from Mamu's Horror School
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-300">
        You and your friends are trapped. The students are zombie-like, strange whispers echo in the halls, and the twisted headmaster Mamu hunts for you in the darkness. You must first uncover the school's terrible secret, then find the parts to a telegraph machine to call for help.
      </p>
      <button
        onClick={onStart}
        className="mt-8 px-8 py-4 bg-red-800 text-white font-bold text-2xl border-2 border-red-500 rounded-lg hover:bg-red-700 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-red-900/50"
      >
        Begin the Nightmare
      </button>
    </div>
  );
};

export default SplashScreen;
