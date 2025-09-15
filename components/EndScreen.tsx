
import React from 'react';

interface EndScreenProps {
  won: boolean;
  onRestart: () => void;
}

const EndScreen: React.FC<EndScreenProps> = ({ won, onRestart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-4">
      {won ? (
        <>
          <h1 className="text-7xl md:text-9xl font-creepster text-green-500 drop-shadow-[0_5px_5px_rgba(0,0,0,0.75)]">
            You Escaped!
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            The military received your signal. Explosions rock the school as soldiers storm the building. In the chaos, you and the other students are rescued. You are finally free from Mamu's grasp.
          </p>
        </>
      ) : (
        <>
          <h1 className="text-7xl md:text-9xl font-creepster text-red-600 drop-shadow-[0_5px_5px_rgba(0,0,0,0.75)]">
            You Were Caught
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            The shadows consumed you. Whether it was Mamu's lantern or Mau's claws, your escape has ended. You are now another permanent student of the Horror School.
          </p>
        </>
      )}
      <button
        onClick={onRestart}
        className="mt-8 px-8 py-4 bg-gray-700 text-white font-bold text-2xl border-2 border-gray-500 rounded-lg hover:bg-gray-600 transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default EndScreen;
