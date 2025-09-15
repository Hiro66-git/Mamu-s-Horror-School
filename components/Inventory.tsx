
import React from 'react';
import { ItemId, ActionType } from '../types';
import { ITEMS } from '../constants';

interface InventoryProps {
  items: ItemId[];
  onAction: (action: ActionType) => void;
}

const Inventory: React.FC<InventoryProps> = ({ items, onAction }) => {
  const handleUseItem = (itemId: ItemId) => {
    onAction({ type: 'USE_ITEM', payload: itemId });
  };
  
  return (
    <div className="p-4 h-full flex flex-col bg-black bg-opacity-75 backdrop-blur-sm border border-red-900 rounded-lg shadow-lg">
      <h3 className="text-3xl font-creepster text-red-500 border-b-2 border-red-900 pb-2 mb-4 flex-shrink-0">Inventory</h3>
      {items.length === 0 ? (
        <p className="text-gray-400 italic">Your pockets are empty.</p>
      ) : (
        <ul className="space-y-3 flex-grow overflow-y-auto">
          {items.map(itemId => {
            const item = ITEMS[itemId];
            return (
              <li key={item.id} className="p-3 bg-gray-900 bg-opacity-70 border border-gray-700 rounded-md">
                <h4 className="font-bold text-red-400">{item.name}</h4>
                <p className="text-sm text-gray-300 mb-2">{item.description}</p>
                {item.id === ItemId.KEY && (
                   <button 
                    onClick={() => handleUseItem(item.id)}
                    className="text-xs bg-red-800 px-2 py-1 rounded hover:bg-red-700 transition">
                      Use Key
                   </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Inventory;
