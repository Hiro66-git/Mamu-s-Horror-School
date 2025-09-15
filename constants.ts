
import { Location, Item, LocationId, ItemId } from './types';

export const ITEMS: Record<ItemId, Item> = {
  [ItemId.BAT]: { id: ItemId.BAT, name: 'Baseball Bat', description: 'Heavy and solid. Splintered and stained with something dark.' },
  [ItemId.PAN]: { id: ItemId.PAN, name: 'Frying Pan', description: 'A cast iron pan. Good for cooking, better for defending yourself.' },
  [ItemId.TELEGRAPH_WIRES]: { id: ItemId.TELEGRAPH_WIRES, name: 'Telegraph Wires', description: 'A heavy spool of copper wires, essential for the telegraph.' },
  [ItemId.TELEGRAPH_DIAL]: { id: ItemId.TELEGRAPH_DIAL, name: 'Telegraph Dial', description: 'A brass dial, cold to the touch. It belongs to the machine in the lab.' },
  [ItemId.BATTERIES]: { id: ItemId.BATTERIES, name: 'Dead Batteries', description: 'Large, heavy batteries leaking a foul-smelling acid. They are completely dead.' },
  [ItemId.CHARGED_BATTERIES]: { id: ItemId.CHARGED_BATTERIES, name: 'Charged Batteries', description: 'The batteries now hum with a dangerous energy. They are ready.' },
  [ItemId.KEY]: { id: ItemId.KEY, name: 'Rusted Key', description: 'A small, ornate key, covered in rust. It feels unnaturally cold.' },
  [ItemId.MAMUS_JOURNAL]: { id: ItemId.MAMUS_JOURNAL, name: "Mamu's Journal", description: "A leather-bound book filled with Mamu's twisted handwriting, detailing his drug experiments on students." },
  [ItemId.GAS_CAN]: { id: ItemId.GAS_CAN, name: 'Gasoline Can', description: "A red metal can, half-full of gasoline. The smell is overpowering." },
};

export const LOCATIONS: Record<LocationId, Location> = {
  [LocationId.CLASSROOM_A]: {
    id: LocationId.CLASSROOM_A,
    name: 'Classroom A',
    description: 'Desks are overturned as if in a panic. The air is thick with the smell of chalk and something metallic, like old blood. Eerie chemical formulas cover the blackboard, depicting compounds that don\'t look educational.',
    imageUrl: 'https://images.unsplash.com/photo-1598302522454-b5d86a6a5b28?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.HALLWAY],
    items: [ItemId.PAN],
    inspectables: ['blackboard', 'desks'],
  },
  [LocationId.HALLWAY]: {
    id: LocationId.HALLWAY,
    name: 'Main Hallway',
    description: 'The long, dark hallway seems to stretch into infinity. Lockers are dented from the inside, some hanging open like gaping mouths. A single bulb flickers violently, casting dancing, monstrous shadows on the walls.',
    imageUrl: 'https://images.unsplash.com/photo-1597873428114-2391add56d6a?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.CLASSROOM_A, LocationId.CHEM_LAB, LocationId.LIBRARY, LocationId.OFFICE],
    items: [],
    inspectables: ['lockers', 'flickering light'],
  },
  [LocationId.CHEM_LAB]: {
    id: LocationId.CHEM_LAB,
    name: 'Chemistry Lab',
    description: 'Shelves are filled with dusty beakers containing viscous, glowing liquids that pulse with a faint light. In the center of the room sits a large telegraph machine, covered in cobwebs but waiting for power.',
    imageUrl: 'https://images.unsplash.com/photo-1628857418438-957242c30a57?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.HALLWAY],
    items: [ItemId.BATTERIES],
    inspectables: ['shelves', 'telegraph machine'],
  },
  [LocationId.LIBRARY]: {
    id: LocationId.LIBRARY,
    name: 'Library',
    description: 'An oppressive silence hangs in the air, broken only by the sound of your own breathing. Books are torn from their shelves, their pages scattered like dead leaves. You feel unseen eyes watching you from between the stacks.',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.HALLWAY],
    items: [ItemId.TELEGRAPH_DIAL],
    inspectables: ['bookshelves', 'librarian desk'],
  },
  [LocationId.KITCHEN]: {
    id: LocationId.KITCHEN,
    name: 'Kitchen',
    description: 'The kitchen is a health hazard of rusted metal and rot. A thick, black mold creeps across the walls, and a truly foul smell emanates from the pantry. Something scurries in the shadows, just beyond your sight.',
    imageUrl: 'https://images.unsplash.com/photo-1610483163153-274853676b7c?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.BASEMENT],
    items: [ItemId.BAT, ItemId.GAS_CAN],
    locked: true,
    inspectables: ['pantry', 'stoves'],
  },
  [LocationId.BASEMENT]: {
    id: LocationId.BASEMENT,
    name: 'Basement',
    description: 'The air is cold and damp, filled with the smell of wet earth and decay. Water drips from overhead pipes, echoing in the darkness. A large generator sits silently in the corner, covered in rust and grime.',
    imageUrl: 'https://images.unsplash.com/photo-1598483384952-7880b95145b4?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.KITCHEN],
    items: [ItemId.TELEGRAPH_WIRES],
    inspectables: ['crates', 'generator'],
  },
  [LocationId.OFFICE]: {
    id: LocationId.OFFICE,
    name: "Headmaster's Office",
    description: "Mamu's office is chillingly neat. An imposing oak desk sits in the center. The walls are lined with anatomical charts of students, and strange, unsettling trophies are displayed on a high shelf.",
    imageUrl: 'https://images.unsplash.com/photo-1604685168921-6c8a0740b088?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3',
    connections: [LocationId.HALLWAY],
    items: [ItemId.KEY],
    inspectables: ['desk', 'filing cabinet'],
  }
};

export const CHARACTERS = {
  NILU: { name: 'Nilu', description: 'Your intelligent friend, an expert at puzzles.' },
  ZISNU: { name: 'Zisnu', description: 'Strong and brave, always ready for a fight.' },
  ROD: { name: 'Rod', description: 'Creative and resourceful, good at finding things.' },
  MAMU: { name: 'Mamu', description: 'The twisted headmaster, hunting you down.' },
  MAU: { name: 'Mau', description: 'A shadow-like creature that lurks in the dark.' },
};
