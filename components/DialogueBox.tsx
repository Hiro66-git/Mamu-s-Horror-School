
import React, { useEffect, useRef } from 'react';
import { ActionType } from '../types';
import { ITEMS } from '../constants';

interface DialogueBoxProps {
  log: string[];
  actions: ActionType[];
  onAction: (action: ActionType) => void;
  isLoading: boolean;
}

const ActionButton: React.FC<{ action: ActionType; onAction: (action: ActionType) => void; disabled: boolean }> = ({ action, onAction, disabled }) => {
    const getActionText = (action: ActionType): string => {
        switch (action.type) {
            case 'MOVE': return `Go to ${action.payload}`;
            case 'PICK_UP': return `Pick up ${ITEMS[action.payload].name}`;
            case 'INSPECT': return `Inspect ${action.payload}`;
            case 'USE_ITEM': return `Use ${ITEMS[action.payload].name}`;
            case 'HIDE': return 'Hide in the shadows';
            case 'FIGHT_MAU': return 'FIGHT THE SHADOW!';
            case 'START_PUZZLE': return 'Assemble the Telegraph';
            default: return 'Unknown Action';
        }
    };

    return (
        <button
            onClick={() => onAction(action)}
            disabled={disabled}
            className="w-full text-left p-3 bg-gray-800 bg-opacity-70 border border-gray-700 rounded-md hover:bg-red-900 hover:border-red-700 transition duration-200 disabled:bg-gray-900 disabled:text-gray-500 disabled:cursor-not-allowed"
        >
            {getActionText(action)}
        </button>
    );
};

const DialogueBox: React.FC<DialogueBoxProps> = ({ log, actions, onAction, isLoading }) => {
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [log]);

  return (
    <div className="bg-black bg-opacity-75 backdrop-blur-sm border border-red-900 rounded-lg shadow-lg flex flex-col h-[28rem] overflow-hidden">
      <div className="flex-grow p-4 overflow-y-auto">
        {log.map((entry, index) => (
          <p key={index} className="mb-2 last:mb-0">&gt; {entry}</p>
        ))}
        <div ref={logEndRef} />
      </div>
      <div className="grid grid-cols-2 gap-2 p-4 border-t border-red-900 bg-black bg-opacity-50 max-h-48 overflow-y-auto">
        {isLoading ? (
            <div className="col-span-2 text-center text-lg text-red-500 animate-pulse">Processing...</div>
        ) : (
            actions.map((action, index) => (
                <ActionButton key={index} action={action} onAction={onAction} disabled={isLoading} />
            ))
        )}
      </div>
    </div>
  );
};

export default DialogueBox;
