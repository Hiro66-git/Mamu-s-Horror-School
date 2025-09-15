
import React, { useState, useEffect, useCallback } from 'react';
import { generateMorsePuzzle } from '../services/geminiService';

interface TelegraphPuzzleProps {
    onSolve: (success: boolean) => void;
    isLoading: boolean;
}

const TelegraphPuzzle: React.FC<TelegraphPuzzleProps> = ({ onSolve, isLoading: isLogicLoading }) => {
    const [puzzle, setPuzzle] = useState<{ word: string; morse: string } | null>(null);
    const [userInput, setUserInput] = useState('');
    const [isGenerating, setIsGenerating] = useState(true);
    const [error, setError] = useState('');

    const fetchPuzzle = useCallback(async () => {
        setIsGenerating(true);
        setError('');
        try {
            const generatedPuzzle = await generateMorsePuzzle();
            setPuzzle(generatedPuzzle);
        } catch (err) {
            setError('Failed to generate puzzle. Using fallback.');
            setPuzzle({ word: 'SOS', morse: '... --- ...' });
        } finally {
            setIsGenerating(false);
        }
    }, []);

    useEffect(() => {
        fetchPuzzle();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSubmit = () => {
        if (puzzle && userInput.trim() === puzzle.word) {
            onSolve(true);
        } else {
            setError("Incorrect code. The signal failed. Try again!");
            onSolve(false);
        }
    };
    
    if (isGenerating) {
        return (
            <div className="flex flex-col items-center justify-center h-screen text-center p-4">
                <h1 className="text-5xl font-creepster text-yellow-400 animate-pulse">Calibrating Frequency...</h1>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen text-center p-4 bg-black bg-opacity-70">
            <div className="max-w-3xl w-full p-8 border-4 border-yellow-600 bg-gray-900 rounded-lg shadow-2xl shadow-yellow-900/50">
                <h1 className="text-5xl font-creepster text-yellow-400 mb-4">Distress Signal</h1>
                <p className="text-gray-300 mb-6">The machine crackles to life. You hear a faint, repeating signal over the static. You must decipher the message and input the correct word to broadcast a powerful distress call.</p>
                
                <div className="bg-black p-6 rounded-lg border-2 border-yellow-700 mb-6">
                    <p className="text-4xl text-yellow-300 font-mono tracking-[0.2em] animate-pulse">{puzzle?.morse}</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value.toUpperCase())}
                        placeholder="ENTER WORD"
                        className="w-full sm:w-auto flex-grow bg-gray-800 text-yellow-300 border-2 border-yellow-700 p-4 text-2xl font-mono text-center rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        disabled={isLogicLoading}
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={isLogicLoading}
                        className="w-full sm:w-auto px-8 py-4 bg-yellow-600 text-black font-bold text-2xl border-2 border-yellow-400 rounded-lg hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Transmit
                    </button>
                </div>
                {error && <p className="text-red-500 mt-4 text-lg">{error}</p>}
            </div>
        </div>
    );
};

export default TelegraphPuzzle;
