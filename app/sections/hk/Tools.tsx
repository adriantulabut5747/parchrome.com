// The tools hub and the tool pages.
import { Hush, ModList, PuzzleCard, Section, Stops, ToolIndex } from '~/sections/aaa';
import { HkPage, useWhich } from './HkPage';
import { HK_MODS, HK_MOD_SOURCES, HK_PACKS } from './mods-hk';
import { CRESTS, CREST_SOURCES, JUDGE, JUDGE_SOURCES, MODS, MOD_SOURCES, SEA_BOSSES, SEA_PUZZLES, SEA_SOURCES } from './toolData';

export const Tools = () => (
  <HkPage title="Tools" intro="Answers first, then how to get there. Free, with nothing to install." noButtons noSpoilers>
    <Section id="all" title="Every tool"><ToolIndex /></Section>
  </HkPage>
);

export const Sea = () => (
  <HkPage only="ss" title="Sea of Sorrow" intro="Silksong’s free expansion: how to start it, the bell answer, the crest and the bosses." sources={SEA_SOURCES} noButtons>
    <Section id="steps" title="Way in, bells and crest" sub="In the order you meet them.">{SEA_PUZZLES.map((p, i) => <PuzzleCard key={p.id} {...p} shot={p.id} n={i + 1} tick />)}</Section>
    <Section id="bosses" title="The five bosses" sub="Where each one is, and what you get where two guides agree.">
      <ul className="hk-bosses">{SEA_BOSSES.map(b => <li key={b.name} className="aa-box">
        <h3>{b.secret ? <Hush>{b.name}</Hush> : b.name}{b.secret && <small className="aa-tag">Secret</small>}</h3>
        <dl><div><dt>Where</dt><dd>{b.where}</dd></div>{b.reach && <div><dt>Good to know</dt><dd>{b.reach}</dd></div>}{b.gets && <div><dt>You get</dt><dd>{b.gets}</dd></div>}</dl>
      </li>)}</ul>
    </Section>
  </HkPage>
);

export const Judge = () => (
  <HkPage only="ss" title="Last Judge" intro="The boss at the gate of the Citadel, and where four in ten Steam players have stopped so far." sources={JUDGE_SOURCES} noButtons noSpoilers>
    <Section id="stop" title="You are not alone"><Stops stops={[{ name: 'Beat the Last Judge', pct: 58.2, what: 'Of Silksong’s players on Steam, read on December 24, 2026. The number moves a little every day.' }]} /></Section>
    <Section id="fight" title="The fight" sub="From the climb to the last blast.">{JUDGE.map((p, i) => <PuzzleCard key={p.id} {...p} shot={p.id} n={i + 1} />)}</Section>
  </HkPage>
);

export const Crests = () => (
  <HkPage only="ss" title="Crests" intro="Where every Silksong crest is and what opens it. You start with the Hunter Crest." sources={CREST_SOURCES} noButtons noSpoilers>
    <Section id="crests" title="All seven to find" sub="Tick the ones you have. It is kept on this device.">{CRESTS.map((p, i) => <PuzzleCard key={p.id} {...p} shot={p.id} n={i + 1} tick />)}</Section>
  </HkPage>
);

export function Mods() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} title="Mods" intro={hk ? 'Mods for the first game on PC, from the official list, and four packs that work together.' : 'Silksong mods for PC, what each one needs and where to get it.'} sources={hk ? HK_MOD_SOURCES : MOD_SOURCES} noButtons noSpoilers>
      <Section id="mods" title="Before the first one" sub={hk ? 'All of them are free, on Windows, Mac and Linux.' : 'All of them run on BepInEx 5, on Windows.'}>
        {hk ? <ModList key="hk" mods={HK_MODS} packs={HK_PACKS} rules={<><b>Copy your save first.</b> The parts these mods stand on are made for game version 1.5.78. If your game is newer, pick that older version in Steam: right-click the game, Properties, Betas.</>} />
          : <ModList key="ss" mods={MODS} rules={<><b>Back up your save first.</b> None of these pages says it works with Sea of Sorrow yet, so read the newest comments on a mod before you install it.</>} />}
      </Section>
    </HkPage>
  );
}
