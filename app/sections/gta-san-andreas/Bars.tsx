// The stat bars of San Andreas, to pull: used on Girlfriends and on CJ's Stats.
export function Bars({ rows }: { rows: readonly (readonly [name: string, value: number, set: (n: number) => void])[] }) {
  return <div className="sa-bars">{rows.map(([name, v, set]) => <label key={name}><span>{name}</span><input type="range" min="0" max="100" step="5" value={v} onChange={e => set(+e.target.value)} aria-valuetext={v + '%'} style={{ '--at': v + '%' } as React.CSSProperties} /><b>{v}%</b></label>)}</div>;
}
