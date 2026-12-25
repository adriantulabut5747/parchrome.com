// The tools hub and the tool pages.
import { Hush, ModList, Paste, PuzzleCard, SaveCheck, Section, Stops, ToolIndex } from '~/sections/aaa';
import { check, LINES } from './check';
import { HkPage } from './HkPage';
import { readSave } from './save';
import { CRESTS, CREST_SOURCES, JUDGE, JUDGE_SOURCES, MODS, MOD_SOURCES, SAVE_PLACES, SAVE_SOURCES, SEA_BOSSES, SEA_PUZZLES, SEA_SOURCES } from './tools';

export const Tools = () => (
  <HkPage title="Tools" intro="Answers first, then how to get there. Free, with nothing to install." noButtons noSpoilers>
    <Section id="all" title="Every tool"><ToolIndex /></Section>
  </HkPage>
);

export const Sea = () => (
  <HkPage title="Sea of Sorrow" intro="Silksong’s free expansion: how to start it, the bell answer, the crest and the bosses." sources={SEA_SOURCES} noButtons>
    <Section id="steps" title="Way in, bells and crest" sub="In the order you meet them.">{SEA_PUZZLES.map((p, i) => <PuzzleCard key={p.id} {...p} n={i + 1} tick />)}</Section>
    <Section id="bosses" title="The five bosses" sub="Where each one is, and what you get where two guides agree.">
      <ul className="hk-bosses">{SEA_BOSSES.map(b => <li key={b.name} className="aa-box">
        <h3>{b.secret ? <Hush>{b.name}</Hush> : b.name}{b.secret && <small className="aa-tag">Secret</small>}</h3>
        <dl><div><dt>Where</dt><dd>{b.where}</dd></div>{b.reach && <div><dt>Good to know</dt><dd>{b.reach}</dd></div>}{b.gets && <div><dt>You get</dt><dd>{b.gets}</dd></div>}</dl>
      </li>)}</ul>
    </Section>
  </HkPage>
);

export const Judge = () => (
  <HkPage title="Last Judge" intro="The boss at the gate of the Citadel, and where four in ten Steam players have stopped so far." sources={JUDGE_SOURCES} noButtons noSpoilers>
    <Section id="stop" title="You are not alone"><Stops stops={[{ name: 'Beat the Last Judge', pct: 58.2, what: 'Of Silksong’s players on Steam, read on December 24, 2026. The number moves a little every day.' }]} /></Section>
    <Section id="fight" title="The fight" sub="From the climb to the last blast.">{JUDGE.map((p, i) => <PuzzleCard key={p.id} {...p} n={i + 1} />)}</Section>
  </HkPage>
);

export const Crests = () => (
  <HkPage title="Crests" intro="Where every Silksong crest is and what opens it. You start with the Hunter Crest." sources={CREST_SOURCES} noButtons noSpoilers>
    <Section id="crests" title="All seven to find" sub="Tick the ones you have. It is kept on this device.">{CRESTS.map((p, i) => <PuzzleCard key={p.id} {...p} n={i + 1} tick />)}</Section>
  </HkPage>
);

export const Mods = () => (
  <HkPage title="Mods" intro="Silksong mods for PC, what each one needs and where to get it." sources={MOD_SOURCES} noButtons noSpoilers>
    <Section id="mods" title="Before the first one" sub="All of them run on BepInEx 5, on Windows.">
      <ModList mods={MODS} rules={<><b>Back up your save first.</b> None of these pages says it works with Sea of Sorrow yet, so read the newest comments on a mod before you install it.</>} />
    </Section>
  </HkPage>
);

const read = async (file: File) => {
  let save;
  try { save = readSave(new Uint8Array(await file.arrayBuffer())); } catch { throw new Error('This is not a Hollow Knight save. Pick the file called user1.dat, user2.dat, user3.dat or user4.dat.'); }
  return check(save);
};
const GROUPS = LINES.map(g => ({ id: g.id, name: g.name, sub: g.sub, items: g.lines.map(l => ({ id: l.id, name: l.name })) }));
export const SaveCheckPage = () => (
  <HkPage title="Save check" intro="Pick your Hollow Knight save and see what you still miss. On a console, tick it by hand." sources={SAVE_SOURCES} noButtons noSpoilers>
    <Section id="check" title="What you have" sub="Abilities, spells, nail upgrades and all 40 charms. Hollow Knight only, not Silksong.">
      <SaveCheck groups={GROUPS} read={read} accept=".dat" where={<>
        <p>The number in the name is your save slot: user1.dat is the first one.</p>
        {SAVE_PLACES.map(([name, path]) => <Paste key={name} tag={name} text={path} />)}
      </>} />
    </Section>
  </HkPage>
);
