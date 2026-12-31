// The aim lab’s six tasks. In a file of their own: Discover shows them without loading the lab.
export type TaskId = 'gridshot' | 'spidershot' | 'microshot' | 'sixshot' | 'strafetrack' | 'reflexshot';
export interface Task { id: TaskId; name: string; trains: string; how: string }
export const TASKS: Task[] = [
  { id: 'gridshot', name: 'Gridshot', trains: 'Speed', how: 'Three big orbs are always up. Hit one and the next appears.' },
  { id: 'spidershot', name: 'Spidershot', trains: 'Wide flicks', how: 'Hit the orb in the middle, flick to the one that appears, then come back.' },
  { id: 'microshot', name: 'Microshot', trains: 'Tiny flicks', how: 'Tiny orbs right next to each other, for the last bit of every flick.' },
  { id: 'sixshot', name: 'Sixshot', trains: 'Precision', how: 'Six small orbs, spread out. Take your time and land every shot.' },
  { id: 'strafetrack', name: 'Strafetrack', trains: 'Tracking', how: 'Don’t shoot. Stay on the orb while it strafes until it is empty.' },
  { id: 'reflexshot', name: 'Reflexshot', trains: 'Reaction', how: 'Wait for the orb, then shoot it as soon as you see it.' },
];
