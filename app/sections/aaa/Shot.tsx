// Our own screenshots. Drop app/sections/<game>/shots/<name>.webp (jpg or png work too) and the slot with that name shows it;
// a slot without its picture draws nothing. Each game lists its slots in docs/triple-a/<game>-shots.md.
import { useGame } from './store';

const files = import.meta.glob<string>('../*/shots/*.{webp,jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const byName: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) byName[path.replace(/^\.\.\//, '').replace('/shots/', '/').replace(/\.\w+$/, '')] = url;

/** (name) => the picture's address, or undefined while there is none. */
export const useShot = () => { const g = useGame(); return (name?: string) => (name ? byName[`${g}/${name}`] : undefined); };
export function Shot({ name, alt }: { name: string; alt: string }) {
  const src = useShot()(name);
  return src ? <img className="aa-shot" src={src} alt={alt} loading="lazy" decoding="async" /> : null;
}
