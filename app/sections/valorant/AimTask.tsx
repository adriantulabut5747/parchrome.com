// One task of the aim lab as a small drawing with its name: a key on /valorant/aim-lab, a link on Discover (styles: lobby.css).
import type { Task, TaskId } from './aimTasks';

// Every orb: x, y, size, and 1 for one that comes later
const ART: Record<TaskId, number[][]> = {
  gridshot: [[32, 18, 7], [80, 36, 7], [104, 54, 7], [56, 18, 7, 1], [80, 18, 7, 1], [104, 18, 7, 1], [32, 36, 7, 1], [56, 36, 7, 1], [104, 36, 7, 1], [32, 54, 7, 1], [56, 54, 7, 1], [80, 54, 7, 1]],
  spidershot: [[68, 36, 8], [22, 22, 7, 1], [112, 18, 7, 1], [32, 58, 7, 1], [118, 52, 7, 1]],
  microshot: [[68, 36, 4], [80, 30, 4, 1], [60, 46, 4, 1], [76, 44, 4, 1]],
  sixshot: [[26, 24, 4], [50, 50, 4], [64, 18, 4], [84, 42, 4], [106, 22, 4], [114, 54, 4]],
  strafetrack: [[78, 36, 9], [58, 36, 9, 1], [38, 36, 9, 1]],
  reflexshot: [[68, 36, 9]],
};
const Art = ({ id }: { id: TaskId }) => (
  <svg viewBox="0 0 136 72" aria-hidden="true">
    {id === 'spidershot' && <path d="M68 36 22 22M68 36l44-18M68 36 32 58M68 36l50 16" />}{id === 'strafetrack' && <path d="M22 36h92M30 28l-8 8 8 8M106 28l8 8-8 8" />}{id === 'reflexshot' && <><circle cx="68" cy="36" r="17" className="is-ring" /><circle cx="68" cy="36" r="26" className="is-ring" /></>}
    {ART[id].map(([x, y, r, later], i) => <circle key={i} cx={x} cy={y} r={r} className={later ? 'is-later' : 'is-up'} />)}
  </svg>
);
export const TaskTile = ({ t }: { t: Task }) => <><Art id={t.id} /><b>{t.name}</b><small>{t.trains}</small></>;
