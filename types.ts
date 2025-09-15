
export enum GamePhase {
  SPLASH,
  PLAYING,
  PUZZLE,
  WON,
  LOST,
}

export enum LocationId {
  CLASSROOM_A = 'Classroom A',
  HALLWAY = 'Hallway',
  CHEM_LAB = 'Chemistry Lab',
  LIBRARY = 'Library',
  KITCHEN = 'Kitchen',
  BASEMENT = 'Basement',
  OFFICE = 'Headmaster\'s Office',
}

export enum ItemId {
  BAT = 'Baseball Bat',
  PAN = 'Frying Pan',
  TELEGRAPH_WIRES = 'Telegraph Wires',
  TELEGRAPH_DIAL = 'Telegraph Dial',
  BATTERIES = 'Dead Batteries',
  CHARGED_BATTERIES = 'Charged Batteries',
  KEY = 'Rusted Key',
  MAMUS_JOURNAL = "Mamu's Journal",
  GAS_CAN = 'Gasoline Can',
}

export interface Item {
  id: ItemId;
  name: string;
  description: string;
}

export interface Location {
  id: LocationId;
  name: string;
  description: string;
  imageUrl: string;
  connections: LocationId[];
  items: ItemId[];
  locked?: boolean;
  inspectables?: string[];
}

export type ActionType =
  | { type: 'MOVE'; payload: LocationId }
  | { type: 'PICK_UP'; payload: ItemId }
  | { type: 'INSPECT'; payload: string }
  | { type: 'USE_ITEM'; payload: ItemId }
  | { type: 'HIDE' }
  | { type: 'FIGHT_MAU' }
  | { type: 'START_PUZZLE' }
  | { type: 'GET_CAUGHT' };
