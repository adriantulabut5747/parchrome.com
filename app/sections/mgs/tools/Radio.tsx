// Radio numbers (Delta): pick your difficulty once, and every healing, cancel, fire support and door number is that one.
import { useState } from 'react';
import { Btn, Icon, matches, None, Search, Seg, Steps, useStored, useTicks, Section } from '~/sections/aaa';
import { MgPage, src } from '../core';
import { RADIO, type Kind } from '../data/radio';
import { Ico, Tips } from '../signs';

const LEVELS = [['0', 'Easy'], ['1', 'Normal'], ['2', 'Hard'], ['3', 'Extreme']] as const;
const ICO: Record<Kind, string> = { heal: 'mic', cancel: 'hush', fire: 'fire', door: 'door' };
const KINDS = [['', 'All'], ['heal', 'Healing'], ['cancel', 'Cancel alert'], ['fire', 'Fire support'], ['door', 'Doors']] as const;
const SAY: Record<Kind, [title: string, sub: string]> = {
  heal: ['Healing songs', 'Each one fills your STAMINA once. No guard needed: just tune in and listen. Tick the ones you used.'],
  cancel: ['Cancel an alert', 'First make a guard in that same area talk. Then this number calls the search off.'],
  fire: ['Fire support', 'Shells from the sky, outdoors only. First make a guard in that same area talk.'],
  door: ['Doors', 'Locked doors in the Weapons Lab, and the cell you wake up in.'],
};

export function Radio() {
  const [lv, setLv] = useStored<string>('pc-aaa-metal-gear-level', '1'), [kind, setKind] = useState<string>(''), [q, setQ] = useState(''), used = useTicks('radio');
  const i = Number(lv) as 0 | 1 | 2 | 3, rows = RADIO.filter(r => (!kind || r.kind === kind) && matches([r.name, r.by].join(' '), q)), any = rows.some(r => r.at[i]);
  return (
    <MgPage only="delta" title="Radio numbers" art="d6" at="50% 30%" intro="Pick your difficulty and get the right number for every healing song, alert cancel, fire support call and locked door." sources={src(
      ['GamingBolt: healing radio frequencies', 'https://gamingbolt.com/?p=626916'], ['GamingBolt: cancel alert frequencies', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-all-cancel-alert-radio-frequencies'], ['GamingBolt: fire support frequencies', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-all-fire-support-radio-frequencies'],
      ['Game8: all radio frequencies', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546433'], ['RaiderKing: secret radio frequencies', 'https://raiderking.com/metal-gear-solid-delta-snake-eater-all-secret-radio-frequencies/'], ['GamesHorizon: secret frequencies', 'https://gameshorizon.com/guides/all-secret-frequencies-in-metal-gear-solid-delta-snake-eater/'])}>
      <Section id="numbers" title="Every number" sub="They change with the difficulty. Very Easy uses the Easy ones. On European Extreme, try the Extreme one first.">
        <div className="mg-bar"><Seg label="Your difficulty" items={LEVELS} value={lv} pick={setLv} /><Seg label="What for" items={KINDS} value={kind} pick={setKind} /></div>
        <div className="aa-tools"><Search what="an area or a song" value={q} set={setQ} /></div>
        {(['heal', 'cancel', 'fire', 'door'] as const).map(k => {
          const all = rows.filter(r => r.kind === k), on = all.filter(r => r.at[i]), none = all.filter(r => !r.at[i]);
          return on.length > 0 && (
            <div key={k} className="mg-group">
              <h3><Ico n={ICO[k]} />{SAY[k][0]}<small>{on.length}</small></h3><p className="aa-note">{SAY[k][1]}</p>
              <ul className="mg-radio">{on.map(r => {
                const id = r.at[i], done = k === 'heal' && used.has(id);
                return (
                  <li key={r.name} className={'aa-box' + (done ? ' is-done' : '')}><span className="mg-freq">{id}</span><div><b>{r.name}</b>{r.by && <small>{r.by}</small>}</div>
                    {k === 'heal' && <button type="button" className="aa-tick" aria-pressed={done} aria-label={(done ? 'Not used: ' : 'Used: ') + r.name} onClick={() => used.toggle(id)}><Icon n="check" /></button>}</li>
                );
              })}</ul>
              {none.length > 0 && !q && <p className="aa-note mg-gap">No number is known on {LEVELS[i][1]} for: {none.map(r => r.name).join(', ')}.</p>}
            </div>
          );
        })}
        {!any && <None clear={() => { setQ(''); setKind(''); }}>No number fits that on {LEVELS[i][1]}.</None>}
      </Section>
      <Section id="how" title="How to call">
        <Steps steps={[
          ['Healing song', <>Open the radio with <Btn ps="down" xbox="down" pc="2" />, tune it to the number and listen. The song fills your STAMINA. Each song works once.</>],
          ['Make a guard talk', <>For an alert cancel or fire support, sneak up and hold a guard with <Btn ps="R2" xbox="RT" pc="Left_Mouse" />. Then press <Btn ps="L3" xbox="LS" pc="Z" /> until he tells you the number. Only do it where no one can see you.</>],
          ['Call from that area', 'The number only works in the area where the guard told you, and only after he said it. Before that nobody answers, even if you know the number.'],
        ]} />
        <p className="aa-note mg-gap">These are the New Style buttons. In Legacy Style you grab with <Btn ps="circle" xbox="B" pc="C" />.</p>
      </Section>
      <Section id="when" title="When to use them">
        <Tips tips={[
          ['Save songs for a boss', 'A song in the middle of a fight fills your STAMINA without food. Eight songs is eight refills.', 'mic'],
          ['Shells are not quiet', 'Fire support is for a fight you can’t win or a tower you want gone, not for staying hidden.', 'bolt'],
          ['An alert still counts', 'Calling it off ends the search, but the alert stays on your record. For a no-alert run, load your last autosave.', 'binos'],
        ]} />
        <p className="aa-note mg-gap">Guides disagree on when the cancel call works. Some say during the alert, some only when the guards are already searching. If nobody answers, hide until the word ALERT is gone and try again.</p>
      </Section>
    </MgPage>
  );
}
