// /minecraft/java/hcpc: our own Hardcore world, in pictures.
import { useState } from 'react';
import { u } from '../core';
import { Gallery, openGallery } from '../hub/Gallery';
import { JavaPage } from './JavaPage';

const PICS = [2, 1, 3, 4, 5].map(n => ({ src: u(`/minecrafticons/minecraft-hcpc/hcpc${n}-compresso.jpg`) }));
const FACTS = [['Days survived', '3,000'], ['Deaths', '0'], ['Version', 'Java 1.21.6'], ['Last updated', 'June 2026']];

export function Hcpc() {
  const [on, setOn] = useState(0);
  return (
    <JavaPage title="Hardcore Parcore" icon="/minecrafticons/nav/worlds.webp" art="/minecrafticons/minecraft-hcpc/hcpc3-compresso.jpg" line="In Hardcore, one death deletes the world. This one is still standing.">
      <div className="mr-box mr-tour">
        <div className="mr-tour-pics">
          <button type="button" className="mr-pic" aria-label={`Picture ${on + 1} of ${PICS.length}, open it full size`} onClick={() => openGallery(PICS, on)}><img src={PICS[on].src} alt="" decoding="async" /></button>
          <div className="mr-thumbs" role="group" aria-label="Pictures">
            {PICS.map((p, i) => <button key={p.src} type="button" aria-pressed={i === on} aria-label={'Picture ' + (i + 1)} onClick={() => setOn(i)}><img src={p.src} alt="" decoding="async" /></button>)}
          </div>
        </div>
        <div className="mr-tour-info">
          <h2>Parcorp Village</h2>
          <p>A medieval village by ACParcs, packed with automatic farms and built without dying once.</p>
          <dl className="mr-facts">{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p>The download isn’t up yet.</p>
          <a className="mr-key" href={u('/articles/minecraft/first-hardcore-world')}>Start your own Hardcore world</a>
        </div>
      </div>
      <Gallery bar={false} />
    </JavaPage>
  );
}
