// One section of the home page's long scroll: its title is in the built page, its body (and that body's data) loads as the reader
// gets near it, so the first screen stays as light as it was. The room it needs is held by --h and --hm (PC and phone) in play.css.
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { withBase as u } from '~/shell/paths';
import { Arrow } from './icons';
import './play.css';

export function Play({ id, title, say, link, more, load }: { id: string; title: string; say: ReactNode; link: string; more: string; load: () => Promise<{ default: ComponentType }> }) {
  const box = useRef<HTMLElement>(null);
  const [Body, setBody] = useState<ComponentType>(), [lost, setLost] = useState(false);
  useEffect(() => {
    const el = box.current!; // PCs scroll .coc-main, and a margin only counts on the box that scrolls
    const root = window.matchMedia('(min-width: 971px)').matches ? el.closest('.coc-main') : null;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      load().then(m => setBody(() => m.default), () => setLost(true));
    }, { root, rootMargin: '1000px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={box} className={'hh-col hq hq--' + id} aria-labelledby={'hq-' + id}>
      <div className="hh-head">
        <div><h2 className="hh-h" id={'hq-' + id}>{title}</h2><p>{say}</p></div>
        <a className="hh-key" href={u(link)}>{more} <Arrow /></a>
      </div>
      <div className="hq-in">{Body ? <Body /> : lost && <p className="hq-lost">This part didn't load. Reload the page to try again.</p>}</div>
    </section>
  );
}
