// Radio numbers (Delta): pick your difficulty once, and every healing, cancel, fire support and door number is that one.
import { useState } from 'react';
import { Btn, Icon, matches, None, Search, Seg, useStored, useTicks, Section } from '~/sections/aaa';
import { MgPage, src } from '../core';
import { RADIO, type Kind } from '../data/radio';
import { PICS } from '../Rows';
import { G, Shots } from '../show';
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

/** The frog and the duck of each area: their photos show what the place looks like. */
const PLACE: Record<string, number> = {
  Dolinovodno: 4, 'Bolshaya Past South': 13, 'Bolshaya Past Base': 14, 'Ponizovje West': 20, 'Ponizovje Warehouse: Exterior': 21, 'Ponizovje Warehouse': 22, 'Graniny Gorki Lab: Exterior': 24, 'Graniny Gorki Lab 1F and 2F': 26, 'Graniny Gorki Lab B1 East': 27,
  'Svyatogornyj West': 30, 'Svyatogornyj East': 31, 'Krasnogorje Mountain Base': 36, 'Krasnogorje Mountainside': 37, 'Krasnogorje Mountaintop': 38, 'Groznyj Grad Southwest': 42, 'Groznyj Grad Northwest': 43, 'Groznyj Grad Southeast': 44, 'Groznyj Grad Northeast': 46, 'Weapons Lab: East Wing': 47, 'Zaozyorje East': 63,
};
const place = (k: Kind, name: string) => (PLACE[name] ? PICS[`d-${k === 'fire' ? 'gako' : 'kerotan'}-${PLACE[name]}`]?.find(p => !/-map/.test(p[0]))?.[0] : undefined);
/** The game's own list of songs on each difficulty. */
const LIST = ['mgs-healing-easy', 'mgs-healing-normal-1', 'mgs-healing-hard', 'mgs-healing-extreme'];

export function Radio() {
  const [lv, setLv] = useStored<string>('pc-aaa-metal-gear-level', '1'), [kind, setKind] = useState<string>(''), [q, setQ] = useState(''), used = useTicks('radio');
  const i = Number(lv) as 0 | 1 | 2 | 3, rows = RADIO.filter(r => (!kind || r.kind === kind) && matches([r.name, r.by].join(' '), q)), any = rows.some(r => r.at[i]);
  return (
    <MgPage only="delta" title="Radio numbers" art="d6" at="50% 30%" intro="Pick your difficulty and get the right number for every healing song, alert cancel, fire support call and locked door." sources={src(
      ['GamingBolt: healing radio frequencies', 'https://gamingbolt.com/?p=626916'], ['GamingBolt: cancel alert frequencies', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-all-cancel-alert-radio-frequencies'], ['GamingBolt: fire support frequencies', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-all-fire-support-radio-frequencies'],
      ['Game8: all radio frequencies', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546433'], ['RaiderKing: secret radio frequencies', 'https://raiderking.com/metal-gear-solid-delta-snake-eater-all-secret-radio-frequencies/'], ['GamesHorizon: secret frequencies', 'https://gameshorizon.com/guides/all-secret-frequencies-in-metal-gear-solid-delta-snake-eater/'], ['Photos: Gameranx, healing radio frequencies', 'https://gameranx.com/features/id/546820/article/metal-gear-solid-delta-snake-eater-all-weapon-locations/'])} checked="2026-12-30">
      <Section id="numbers" title="Every number" sub="They change with the difficulty. Very Easy uses the Easy ones. On European Extreme, try the Extreme one first.">
        <div className="mg-bar"><Seg label="Your difficulty" items={LEVELS} value={lv} pick={setLv} /><Seg label="What for" items={KINDS} value={kind} pick={setKind} /></div>
        <div className="aa-tools"><Search what="an area or a song" value={q} set={setQ} /></div>
        {(['heal', 'cancel', 'fire', 'door'] as const).map(k => {
          const all = rows.filter(r => r.kind === k), on = all.filter(r => r.at[i]), none = all.filter(r => !r.at[i]);
          return on.length > 0 && (
            <div key={k} className="mg-group">
              <h3><Ico n={ICO[k]} />{SAY[k][0]}<small>{on.length}</small></h3><p className="aa-note">{SAY[k][1]}</p>
              {(k === 'heal' || k === 'door') && <figure className="aa-box mg-seen"><G n={k === 'heal' ? LIST[i] : 'mgs-scorpion-open'} now={k === 'heal'} /><figcaption>{k === 'heal' ? <>The game keeps a list. Every song you found stays under Healing Radio, with its number. This is the one on {LEVELS[i][1]}.</> : <>Stand at the door, tune in and call. When the number is right, a voice says that the door has been unlocked.</>}</figcaption></figure>}
              <ul className="mg-radio">{on.map(r => {
                const id = r.at[i], done = k === 'heal' && used.has(id), pic = place(k, r.name);
                return (
                  <li key={r.name} className={'aa-box' + (done ? ' is-done' : '')}>{pic && <G n={pic} />}<span className="mg-freq">{id}</span><div><b>{r.name}</b>{r.by && <small>{r.by}</small>}</div>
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
        <Shots small items={[
          ['Healing song', <>Open the radio with <Btn ps="down" xbox="down" pc="2" />, go to Tune and turn to the number. The song fills your STAMINA. Each song works once.</>, 'mgs-healing-normal5-1'],
          ['Make a guard talk', <>For an alert cancel or fire support, sneak up and hold a guard with <Btn ps="R2" xbox="RT" pc="Left_Mouse" />. Then press <Btn ps="L3" xbox="LS" pc="Z" /> until he tells you the number.</>, 'mgs-relax'],
          ['Call from that area', 'The number only works in the area where the guard told you, and only after he said it. Before that nobody answers, even if you know the number.', 'mgs-scorpion-code'],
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
