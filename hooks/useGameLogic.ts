
import { useState, useCallback, useEffect, useMemo } from 'react';
import { GamePhase, LocationId, ItemId, ActionType } from '../types';
import { LOCATIONS, ITEMS } from '../constants';
import { generateRiddle } from '../services/geminiService';

const ALL_TELEGRAPH_PARTS = new Set([
  ItemId.TELEGRAPH_DIAL,
  ItemId.TELEGRAPH_WIRES,
  ItemId.CHARGED_BATTERIES,
]);

const MAMU_PATROL_LOCATIONS: LocationId[] = [
    LocationId.HALLWAY,
    LocationId.LIBRARY,
    LocationId.CHEM_LAB,
    LocationId.OFFICE,
];

export const useGameLogic = () => {
  const [gamePhase, setGamePhase] = useState<GamePhase>(GamePhase.SPLASH);
  const [currentLocationId, setCurrentLocationId] = useState<LocationId>(LocationId.CLASSROOM_A);
  const [inventory, setInventory] = useState<ItemId[]>([]);
  const [storyLog, setStoryLog] = useState<string[]>([]);
  const [currentObjective, setCurrentObjective] = useState('');
  const [locations, setLocations] = useState(LOCATIONS);
  const [mamuPosition, setMamuPosition] = useState<LocationId | null>(null);
  const [isHidden, setIsHidden] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mauIsEnraged, setMauIsEnraged] = useState(false);
  const [hasReadJournal, setHasReadJournal] = useState(false);

  const currentLocation = useMemo(() => locations[currentLocationId], [locations, currentLocationId]);

  const addToLog = useCallback((message: string) => {
    setStoryLog(prev => [...prev.slice(-10), message]);
  }, []);

  const startGame = useCallback(() => {
    setGamePhase(GamePhase.PLAYING);
    setCurrentLocationId(LocationId.CLASSROOM_A);
    setInventory([]);
    setLocations(LOCATIONS);
    setIsHidden(false);
    setMauIsEnraged(false);
    setHasReadJournal(false);
    setMamuPosition(LocationId.BASEMENT);
    setCurrentObjective("Something is wrong. Find out what's happening in this school.");
    setStoryLog([
      "You wake up with a pounding headache. The classroom door is locked from the outside.",
      "Nilu whispers, 'I heard screaming earlier... We have to figure out what Mamu is doing.'",
      "You need to find a way to escape. Start by searching for clues."
    ]);
  }, []);

  const moveMamu = useCallback(() => {
    if (gamePhase !== GamePhase.PLAYING) return;

    setMamuPosition(prevMamuPos => {
      if (!prevMamuPos) {
        return MAMU_PATROL_LOCATIONS[0];
      }
      
      const currentMamuLocation = locations[prevMamuPos];
      const possibleMoves = currentMamuLocation.connections.filter(c => MAMU_PATROL_LOCATIONS.includes(c));
      const nextPos = possibleMoves.length > 0 ? possibleMoves[Math.floor(Math.random() * possibleMoves.length)] : MAMU_PATROL_LOCATIONS[Math.floor(Math.random() * MAMU_PATROL_LOCATIONS.length)];

      const isAdjacent = locations[currentLocationId].connections.includes(nextPos);
      const isInSameRoom = nextPos === currentLocationId;

      if (isInSameRoom && isHidden) {
          addToLog("The door creaks open. Mamu's lantern casts long, dancing shadows. His heavy breathing fills the silence as he scans the room. After an eternity, he leaves. You were lucky.");
      } else if (isAdjacent) {
          addToLog(`A floorboard creaks in the ${nextPos}. You hear Mamu's low, guttural humming... he's close.`);
      } else {
          addToLog(`You hear heavy, distant footsteps echoing from the ${nextPos}...`);
      }
      return nextPos;
    });
  }, [gamePhase, locations, addToLog, currentLocationId, isHidden]);

  useEffect(() => {
    const mamuTimer = setInterval(moveMamu, 12000); // Mamu moves every 12 seconds
    return () => clearInterval(mamuTimer);
  }, [moveMamu]);

  const collectedTelegraphParts = useMemo(() => {
    return new Set(inventory.filter(id => ALL_TELEGRAPH_PARTS.has(id)));
  }, [inventory]);

  useEffect(() => {
    if (!hasReadJournal) return;

    if (collectedTelegraphParts.size === ALL_TELEGRAPH_PARTS.size) {
        setCurrentObjective("You have all the parts! Get to the Chemistry Lab to assemble the telegraph.");
    } else if (inventory.length > 0) {
        const needed = [];
        if(!inventory.includes(ItemId.CHARGED_BATTERIES) && !inventory.includes(ItemId.BATTERIES)) needed.push("Batteries");
        if(!inventory.includes(ItemId.TELEGRAPH_DIAL)) needed.push("Dial");
        if(!inventory.includes(ItemId.TELEGRAPH_WIRES)) needed.push("Wires");
        setCurrentObjective(`Find the remaining telegraph parts: ${needed.join(', ')}.`);
    }
  }, [inventory, hasReadJournal, collectedTelegraphParts]);


  const handleAction = useCallback(async (action: ActionType) => {
    if (isLoading) return;
    setIsLoading(true);

    if (action.type !== 'HIDE' && isHidden) {
        setIsHidden(false);
        addToLog("You step out of your hiding spot, your heart still pounding.");
    }

    switch (action.type) {
      case 'MOVE':
        if (currentLocation.connections.includes(action.payload)) {
          const nextLocation = locations[action.payload];
          if (nextLocation.locked) {
            addToLog(`The door to the ${nextLocation.name} is sealed shut.`);
          } else {
            setCurrentLocationId(action.payload);
            addToLog(`You sneak into the ${nextLocation.name}.`);
          }
        }
        break;

      case 'PICK_UP':
        setInventory(prev => [...prev, action.payload]);
        setLocations(prev => ({
          ...prev,
          [currentLocationId]: { ...prev[currentLocationId], items: prev[currentLocationId].items.filter(item => item !== action.payload) }
        }));
        addToLog(`You picked up: ${ITEMS[action.payload].name}.`);
        break;

      case 'INSPECT':
        switch (action.payload) {
          case 'telegraph machine':
            if (currentLocationId === LocationId.CHEM_LAB) {
              if (collectedTelegraphParts.size === ALL_TELEGRAPH_PARTS.size) {
                addToLog("You have all the parts. You can now try to assemble the telegraph.");
              } else {
                addToLog(`It's a telegraph machine, but it's missing parts. Nilu says you still need ${ALL_TELEGRAPH_PARTS.size - collectedTelegraphParts.size} components.`);
              }
            }
            break;
          case 'filing cabinet':
            if (currentLocationId === LocationId.OFFICE && !inventory.includes(ItemId.MAMUS_JOURNAL) && !hasReadJournal) {
                addToLog("You pry open a rusted filing cabinet and find a leather-bound journal. It's filled with Mamu's twisted notes on drug experiments... on students. You now understand the horror. You must escape and get help.");
                setInventory(prev => [...prev, ItemId.MAMUS_JOURNAL]);
                setHasReadJournal(true);
                setCurrentObjective("You know the truth. Assemble the telegraph to call for help.");
             } else {
                addToLog("The cabinet is filled with mundane, dusty school records.");
             }
            break;
           case 'librarian desk':
            if(currentLocationId === LocationId.LIBRARY) {
                const riddle = await generateRiddle(currentLocation.name);
                addToLog(`You find a hastily scrawled note on the desk: "${riddle}"`);
            }
            break;
           case 'pantry':
             if(currentLocationId === LocationId.KITCHEN && !mauIsEnraged){
                addToLog("As you reach for the pantry, a monstrous shadow with glowing red eyes lunges out! Zisnu yells, 'It's Mau! Fight it!'");
                setMauIsEnraged(true);
             } else {
                addToLog("The pantry is empty, save for dust and the lingering smell of decay.")
             }
             break;
            case 'generator':
                if (currentLocationId === LocationId.BASEMENT) {
                    if (inventory.includes(ItemId.GAS_CAN) && inventory.includes(ItemId.BATTERIES)) {
                        addToLog("You pour the gasoline into the generator. With a deafening roar, it sputters to life. You connect the batteries, and they begin to spark and glow, now fully charged.");
                        setInventory(inv => [...inv.filter(id => id !== ItemId.GAS_CAN && id !== ItemId.BATTERIES), ItemId.CHARGED_BATTERIES]);
                    } else if (inventory.includes(ItemId.BATTERIES)) {
                        addToLog("It's a generator. It's out of fuel. You can't charge the batteries without power.");
                    } else {
                        addToLog("A heavy-duty generator. It looks like it could power the whole school... if it had fuel.");
                    }
                }
                break;
          default:
            addToLog(`You inspect the ${action.payload}. Nothing seems out of the ordinary.`);
            break;
        }
        break;

      case 'USE_ITEM':
        if (action.payload === ItemId.KEY && currentLocationId === LocationId.HALLWAY) {
          addToLog(`The rusted key slides into the lock for the Kitchen. With a loud click, the door swings open.`);
          setLocations(prev => ({ ...prev, [LocationId.KITCHEN]: { ...prev[LocationId.KITCHEN], locked: false } }));
          setInventory(inv => inv.filter(id => id !== ItemId.KEY));
        } else {
            addToLog("You can't use that here.");
        }
        break;
      
      case 'HIDE':
        addToLog("You find a dark corner and hold your breath, trying to become one with the shadows.");
        setIsHidden(true);
        break;

      case 'FIGHT_MAU':
        if(mauIsEnraged) {
            if(inventory.includes(ItemId.BAT) || inventory.includes(ItemId.PAN)) {
                addToLog("You swing your weapon wildly and connect with a sickening thud. The shadow shrieks and dissipates into the darkness.");
                setMauIsEnraged(false);
            } else {
                addToLog("You are unarmed! Mau's shadowy claws tear into you. Your vision fades to black.");
                setGamePhase(GamePhase.LOST);
            }
        }
        break;
      
      case 'START_PUZZLE':
        if(currentLocationId === LocationId.CHEM_LAB && collectedTelegraphParts.size === ALL_TELEGRAPH_PARTS.size) {
            setGamePhase(GamePhase.PUZZLE);
            addToLog("You attach the final part. The machine hums with a dangerous energy. Nilu calibrates the frequency. 'Quick!' she says, 'Send the signal!'");
        } else {
            addToLog("You can't do that. The telegraph is still missing parts or power.");
        }
        break;

      case 'GET_CAUGHT':
        addToLog("Mamu's lantern light floods the room. 'Caught you,' he rasps, his twisted smile the last thing you see.");
        setGamePhase(GamePhase.LOST);
        break;

      default:
        break;
    }
    setIsLoading(false);
  }, [isLoading, isHidden, currentLocation, locations, inventory, currentLocationId, addToLog, collectedTelegraphParts.size, mauIsEnraged, hasReadJournal]);

  const solveTelegraphPuzzle = useCallback((success: boolean) => {
    if (success) {
      setGamePhase(GamePhase.WON);
    } else {
      addToLog("That's not right... The signal failed! Mamu's footsteps are getting closer!");
      setGamePhase(GamePhase.PLAYING);
      moveMamu();
    }
  }, [moveMamu, addToLog]);
  
  const actions = useMemo(() => {
    const availableActions: ActionType[] = [];

    currentLocation.connections.forEach(conn => availableActions.push({ type: 'MOVE', payload: conn }));
    currentLocation.items.forEach(item => availableActions.push({ type: 'PICK_UP', payload: item }));
    currentLocation.inspectables?.forEach(insp => availableActions.push({ type: 'INSPECT', payload: insp }));
    availableActions.push({ type: 'HIDE' });

    if (mauIsEnraged) {
      availableActions.length = 0;
      availableActions.push({ type: 'FIGHT_MAU' });
    }

    if (currentLocationId === LocationId.CHEM_LAB && collectedTelegraphParts.size === ALL_TELEGRAPH_PARTS.size) {
      availableActions.push({ type: 'START_PUZZLE' });
    }
    
    return availableActions;
  }, [currentLocation, mauIsEnraged, currentLocationId, collectedTelegraphParts.size]);


  return {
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
  };
};
