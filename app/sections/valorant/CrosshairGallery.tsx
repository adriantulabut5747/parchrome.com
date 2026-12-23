// /valorant/crosshair-gallery: ready-made codes from valorant-crosshair-gallery.json (Dec 22 2026 redesign, on the maker's
// styles: crosshairs.css). Pick a wall and every card is drawn on it; Copy takes the code, Edit opens it in the maker.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Banner } from './Banner';
import { Seg, useToast } from './Bench';
import { u } from './format';
import { Section } from './Section';
import { Walls } from './Walls';
import { BGS, drawCards, ok, savedBg, whenPictureLoads } from './crosshair';

interface Pick { id: string; name: string; cat: string; code: string; hot?: boolean }
interface Data { xh: Pick[]; cats: string[] }

const TABS: Record<string, string> = { Cross: 'Crosses', Dot: 'Dots' };

export function CrosshairGallery() {
  const [bg, setBg] = useState(BGS[0]);
  const [data, setData] = useState<Data | null | undefined>(undefined); // null = failed
  const [cat, setCat] = useState('All');
  const { toast, copy, done } = useToast();
  const grid = useRef<HTMLDivElement>(null);
  const bgRef = useRef(bg);
  bgRef.current = bg;
  const maker = u('/valorant/crosshairs');

  useEffect(() => {
    let live = true;
    setBg(savedBg());
    const draw = () => drawCards(grid.current, bgRef.current, 3);
    whenPictureLoads(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(grid.current!);
    fetch(u('/valorant-crosshair-gallery.json'))
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then((d: Data) => live && setData({ ...d, xh: d.xh.filter(p => ok(p.code)) }))
      .catch(() => live && setData(null));
    return () => {
      live = false;
      ro.disconnect();
      whenPictureLoads(null);
    };
  }, []);

  // the cards draw once they're on the page
  useLayoutEffect(() => drawCards(grid.current, bg, 3), [data, cat, bg]);

  return (
    <>
      <Banner agent="kay-o" color="#1c2a69" title="Crosshair Gallery">Copy one straight into the game, or <a href={maker}>make your own</a>.</Banner>

      <div className="xm">
        <div className="xm-bench xm-bench--strip"><Walls title="Try them on" bg={bg} pick={setBg} /></div>
      </div>

      <section className="ct-sec xm-starts" aria-labelledby="xgTitle">
        <div className="xm-bar">
          <h2 className="ct-title" id="xgTitle">Pick a crosshair</h2>
          <Seg label="Kind of crosshair" items={['All', ...(data?.cats ?? ['Cross', 'Dot', 'Shapes'])].map(c => [c, TABS[c] ?? c] as const)} value={cat} pick={setCat} />
        </div>
        <div className="xm-cards xm-cards--gal" ref={grid} aria-busy={data === undefined}>
          {data === null && <p className="xm-none">The gallery did not load. Refresh the page to try again.</p>}
          {data === undefined && Array.from({ length: 12 }, (_, i) => <div className="xm-card" key={i} aria-hidden="true"><span className="xm-pic" /><div className="xm-act" /></div>)}
          {data?.xh.filter(p => cat === 'All' || p.cat === cat).map(p => (
            <article className="xm-card" key={p.id} aria-label={p.name}>
              <div className="xm-pic"><canvas data-code={p.code} />{p.hot && <i className="xm-hot">Hot</i>}</div>
              <div className="xm-act">
                <b>{p.name}</b>
                <a href={maker + '?c=' + p.code} aria-label={`Edit ${p.name} in the maker`}>Edit</a>
                <button type="button" className={done === p.id ? 'is-done' : undefined} aria-label={`Copy ${p.name}`} onClick={() => copy(p.code, p.id, `${p.name} copied. In Valorant: Settings, Crosshair, Import Profile Code.`, 'Copy failed. Press Edit and copy the code from the maker.')}>{done === p.id ? 'Copied' : 'Copy'}</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {toast}

      <Section id="xgHowTitle" title="Put it in your game" last jett="Copy the code, paste it into your crosshair settings and you're set. Just don't blame it when you whiff!">
        <ol className="ct-steps">
          <li>Press <b>Copy</b> on a crosshair.</li>
          <li>In Valorant, open <b>Settings</b>, go to the <b>Crosshair</b> tab and pick the profile you want to replace.</li>
          <li>Press <b>Import Profile Code</b> next to the profile name, paste the code and import it.</li>
        </ol>
        <p className="xm-none xm-foot">Shapes made from see-through lines can look a little different in the game than they do here.</p>
      </Section>
    </>
  );
}
