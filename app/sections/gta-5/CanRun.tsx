// Can my PC run it, and Legacy or Enhanced: four picks give the answer, then the two versions side by side.
import { useEffect, useState } from 'react';
import { Fold, Icon, Key, Seg, Specs, Steps } from '~/sections/aaa';
import { Ico, Sec } from './bits';
import { GtaPage } from './GtaPage';
import { SPEC_ICONS, SPECS } from './data';
import { CPUS, GPUS, LINES } from './pc';

const SOURCES = [
  ['Steam: what Enhanced needs', 'https://store.steampowered.com/app/3240220/'], ['Steam: what Legacy needs', 'https://store.steampowered.com/app/271590/'], ['PassMark: graphics card scores', 'https://www.videocardbenchmark.net/gpu_list.php'],
  ['PC Gamer: what Enhanced changes', 'https://pcgamer.com/games/grand-theft-auto/gta-5-enhanced-release-date-features-upgrades'], ['Destructoid: Enhanced and Legacy', 'https://www.destructoid.com/gta-5-enhanced-vs-legacy-pc-versions-explained/'], ['Steam Deck HQ: Legacy or Enhanced', 'https://steamdeckhq.com/news/grand-theft-auto-v-legacy-vs-enhanced/'], ['Switchblade Gaming: GTA 5 on Steam Deck', 'https://www.switchbladegaming.com/game-settings/gta-5-steam-deck/'], ['PC Gamer: GTA Online and Steam Deck', 'https://pcgamer.com/games/grand-theft-auto/gta-online-is-no-longer-compatible-with-steam-deck-thanks-to-its-new-anti-cheat-software-despite-battleye-having-an-opt-in-system-for-this-sort-of-thing'],
] as const;
const ALL = GPUS.flatMap(g => g[1]), CPU = CPUS.flatMap(g => g[1]);
type Pick = { gpu: string; cpu: string; ram: '4' | '8' | '16'; disk: 'hdd' | 'ssd' };
const FIRST: Pick = { gpu: 'GTX 1060 6 GB', cpu: 'i5, 3000 to 7000 series', ram: '16', disk: 'ssd' };

type Grade = 'good' | 'ok' | 'no';
function grade(p: Pick) {
  const [, score, gb] = ALL.find(g => g[0] === p.gpu)!, lvl = CPU.find(c => c[0] === p.cpu)![1], ram = +p.ram, L = LINES, on: string[] = [], bad: string[] = [];
  const enh: Grade = score < L.enh.min || gb < L.enh.minGb || lvl < 2 || ram < 8 || p.disk === 'hdd' ? 'no' : score >= L.enh.rec && gb >= L.enh.recGb && lvl >= 4 && ram >= 16 ? 'good' : 'ok';
  const leg: Grade = score < L.leg.min || gb < L.leg.minGb || lvl < 1 ? 'no' : score >= L.leg.rec && gb >= L.leg.recGb && lvl >= 2 && ram >= 8 ? 'good' : 'ok';
  if (score < L.enh.min || gb < L.enh.minGb) on.push('The graphics card is below the GTX 1630 or RX 6400 with 4 GB.'); if (lvl < 2) on.push('The processor is too old.'); else if (lvl === 2) on.push('The processor is a little below what Rockstar asks for. Expect drops in the city.');
  if (ram < 8) on.push('It needs 8 GB of memory.'); if (p.disk === 'hdd') on.push('It needs an SSD.');
  if (score < L.leg.min) bad.push('The graphics card is too weak.'); if (lvl < 1) bad.push('The processor needs four cores.'); if (leg === 'ok') bad.push('Start with everything on Normal.');
  return { enh, leg, on, bad, ray: enh === 'good' };
}
const WORD: Record<Grade, string> = { good: 'Runs well', ok: 'Runs, on lower settings', no: 'Doesn’t run' };
const Choose = ({ icon, label, value, set, groups }: { icon: string; label: string; value: string; set: (v: string) => void; groups: readonly (readonly [string, readonly (readonly [string, ...unknown[]])[]])[] }) => (
  <label className="g5-sel"><span><Ico n={icon} />{label}</span><span><select value={value} onChange={e => set(e.target.value)}>{groups.map(([g, list]) => <optgroup key={g} label={g}>{list.map(x => <option key={x[0]}>{x[0]}</option>)}</optgroup>)}</select><Icon n="chev" /></span></label>
);
const DIFF = [
  ['eye', 'Looks', 'The PC version from 2015', 'Ray tracing, DLSS and FSR, faster loading'], ['mods', 'Mods', 'Nearly all of them', 'Only the ones made for it'], ['ssd', 'Disk', '125 GB, any disk', '105 GB, an SSD'], ['deck', 'Steam Deck', 'Story runs well, about 3 hours on a charge', 'Not supported, about 2 hours on a charge'],
  ['net', 'GTA Online', 'Yes, but only with other Legacy players', 'Yes, with the faster cars from the new consoles'], ['cash', 'Price', 'Both come with one buy', 'Free if you own Legacy'],
] as const;

export function CanRun() {
  const [p, put] = useState<Pick>(FIRST), g = grade(p), set = <K extends keyof Pick>(k: K) => (v: Pick[K]) => put(x => { const n = { ...x, [k]: v }; try { localStorage.setItem('pc-gta5-pc', JSON.stringify(n)); } catch { /* private mode */ } return n; });
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem('pc-gta5-pc')!) as Pick; if (ALL.some(x => x[0] === s.gpu) && CPU.some(x => x[0] === s.cpu)) put({ ...FIRST, ...s }); } catch { /* nothing saved */ } }, []);
  const best = g.enh === 'good' ? 'Take Enhanced.' : g.enh === 'ok' ? (g.leg === 'good' ? 'Take Legacy for smooth play, Enhanced for looks.' : 'Take Enhanced, on lower settings.') : g.leg === 'good' ? 'Take Legacy.' : g.leg === 'ok' ? 'Take Legacy, on low settings.' : 'This PC is too old for GTA 5.';
  return (
    <GtaPage pic="can-i-run-it" at="50% 45%" title="Can I run it" intro="Pick what is in your PC and see which version fits it. Your choice stays on this device." sources={SOURCES} noButtons noSpoilers>
      <Sec id="your-pc" title="Your PC" by="Franklin" say="Your exact card isn’t there? Take the one closest to it.">
        <div className="g5-run">
          <div className="aa-box g5-pad g5-form">
            <Choose icon="gpu" label="Graphics card" value={p.gpu} set={set('gpu')} groups={GPUS} /><Choose icon="cpu" label="Processor" value={p.cpu} set={set('cpu')} groups={CPUS} />
            <div><span><Ico n="ram" />Memory</span><Seg label="Memory" items={[['4', '4 GB'], ['8', '8 GB'], ['16', '16 GB or more']]} value={p.ram} pick={set('ram')} /></div>
            <div><span><Ico n="ssd" />Disk</span><Seg label="Disk" items={[['ssd', 'SSD'], ['hdd', 'Hard disk']]} value={p.disk} pick={set('disk')} /></div>
          </div>
          <div className="aa-box g5-pad g5-ans" aria-live="polite">
            <h3>{best}</h3>
            {([['Enhanced', g.enh, g.on], ['Legacy', g.leg, g.bad]] as const).map(([name, how, why]) => <div key={name} className={'is-' + how}><Icon n={how === 'no' ? 'x' : 'check'} /><p><b>{name}</b><span>{WORD[how]}</span>{why.map(w => <small key={w}>{w}</small>)}</p></div>)}
          </div>
        </div>
      </Sec>
      <Sec id="find-out" title="Find out what you have" ico="windows" say="On Windows 10 and 11.">
        <div className="aa-box g5-pad"><Steps steps={[<>Press <b>Ctrl</b>, <b>Shift</b> and <b>Esc</b> together. The Task Manager opens.</>, <>Open <b>Performance</b>. Click CPU, Memory and GPU: the name stands at the top right.</>, 'Click Disk. It says SSD or HDD under the name.']} /></div>
      </Sec>
      <Sec id="which" title="Legacy or Enhanced" ico="can-i-run-it" say="Both are the full game with the same story.">
        <div className="aa-box g5-cmp"><table><thead><tr><td /><th scope="col">Legacy</th><th scope="col">Enhanced</th></tr></thead><tbody>{DIFF.map(([icon, k, a, b]) => <tr key={k}><th scope="row"><span className="aa-spec-i"><Ico n={icon} />{k}</span></th><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div>
      </Sec>
      <Sec id="needs" title="What Rockstar asks for" ico="gpu" say="The official numbers."><Specs versions={SPECS} icons={SPEC_ICONS} /></Sec>
      <Sec id="weak" title="Weak PC or Steam Deck" ico="deck" say="What to change first.">
        <Fold title="On a weak PC" sub="These cost the most and show the least." open><ul className="g5-ul"><li>Turn MSAA off and FXAA on.</li><li>Set grass, water and shadows to Normal.</li><li>Leave textures on High if your card has 2 GB or more.</li><li>In the advanced graphics, set all the distance sliders to zero.</li><li>Cap the frame rate. A steady 40 feels better than a jumping 60.</li></ul></Fold>
        <Fold title="On a Steam Deck" sub="Take Legacy. The story plays well, GTA Online doesn’t work."><ul className="g5-ul"><li>Cap it at 40 frames a second and set the screen to 40 Hz.</li><li>Textures on High, everything else on Normal, MSAA off, FXAA on.</li><li>If the story won’t start, add <b>-nobattleye</b> to the launch options in Steam.</li><li>GTA Online needs BattlEye, and Rockstar hasn’t turned that on for the Deck.</li></ul></Fold>
        <div className="g5-more"><Key href="/gta-5/tools/fix" end="go">Fix my game</Key></div>
      </Sec>
    </GtaPage>
  );
}
