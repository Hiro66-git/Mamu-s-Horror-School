
import React, { useEffect } from 'react';
import { GamePhase } from './types';
import { useGameLogic } from './hooks/useGameLogic';
import SplashScreen from './components/SplashScreen';
import Header from './components/Header';
import DialogueBox from './components/DialogueBox';
import Inventory from './components/Inventory';
import EndScreen from './components/EndScreen';
import TelegraphPuzzle from './components/TelegraphPuzzle';

export default function App() {
  const {
    gamePhase,
    currentLocation,
    inventory,
    storyLog,
    currentObjective,
    mamuPosition,
    isHidden,
    actions,
    isLoading,
    startGame,
    handleAction,
    solveTelegraphPuzzle,
  } = useGameLogic();

  useEffect(() => {
    if (gamePhase === GamePhase.PLAYING && currentLocation.id === mamuPosition && !isHidden) {
      handleAction({ type: 'GET_CAUGHT' });
    }
  }, [currentLocation, mamuPosition, gamePhase, isHidden, handleAction]);

  const renderGameContent = () => {
    switch (gamePhase) {
      case GamePhase.SPLASH:
        return <SplashScreen onStart={startGame} />;
      case GamePhase.WON:
        return <EndScreen won={true} onRestart={startGame} />;
      case GamePhase.LOST:
        return <EndScreen won={false} onRestart={startGame} />;
      case GamePhase.PUZZLE:
        return <TelegraphPuzzle onSolve={solveTelegraphPuzzle} isLoading={isLoading}/>;
      case GamePhase.PLAYING:
      default:
        return (
          <div className="h-full flex flex-col bg-cover bg-center transition-all duration-1000" style={{ backgroundImage: `url(${currentLocation.imageUrl})` }}>
            <div className="absolute inset-0 bg-black bg-opacity-30" aria-hidden="true"></div>
            <div className="relative z-10 flex flex-col h-full">
              <Header objective={currentObjective} mamuPosition={mamuPosition} currentLocationId={currentLocation.id} />
              <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-6 p-4 md:p-6 overflow-hidden">
                
                <div className="md:col-span-2 flex flex-col justify-between h-full overflow-hidden gap-4">
                  <div className="bg-black bg-opacity-75 backdrop-blur-sm p-4 rounded-lg border border-red-900 shadow-lg">
                      <h2 className="text-4xl font-creepster text-red-500 mb-2">{currentLocation.name}</h2>
                      <p className="text-gray-300 max-h-32 overflow-y-auto">{currentLocation.description}</p>
                  </div>
                  <DialogueBox log={storyLog} actions={actions} onAction={handleAction} isLoading={isLoading} />
                </div>
                
                <div className="md:col-span-1 h-full overflow-hidden">
                  <Inventory items={inventory} onAction={handleAction} />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <main className="bg-black text-gray-200 min-h-screen">
       {renderGameContent()}
    </main>
  );
}
