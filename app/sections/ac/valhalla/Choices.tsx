// Choices and romance: will your brother stay, who joins your village, who the traitors are, and everyone you can love.
import { withBase } from '~/shell/paths';
import { Icon, Section, Seg, Spoiler, Tips, useStored, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { Rows, src, type Row } from './Rows';
import { LIMIT, stays, STRIKES, type StrikeId } from './strikes';

const love = (at: number, title: string) => ({ id: 'xSB5UFJxtpo', at, title, by: 'Assassin’s Creed Series' });
export const ROMANCES: Row[] = ([
  ['randvi', 'Randvi', 'At home', 'Ravensthorpe', 849, 'After the story she costs you nothing. Before it, she is one of the five choices about Sigurd.', ['Go out with her in Taken for Granted, or skip that quest for now.', 'Your second chance is the wedding of Gunnar and Brigid, in The Forge and the Flame.'], 'raven alliance map sigurd wife'],
  ['petra', 'Petra', 'At home', 'Ravensthorpe, hunter’s hut', 285, 'She likes you after two quests, even if you win the shooting contest.', ['Build the hunter’s hut.', 'Do The Huntress and Have You Seen This Man?', 'Come back a few days later.'], ''],
  ['tarben', 'Tarben', 'At home', 'Ravensthorpe, bakery', 519, 'The baker. Talk to him when his quests are done.', ['Build the bakery and the fishing hut.', 'Do The Baker’s Plaint and Man of Mystery.', 'Talk to him again.'], ''],
  ['bil', 'Bil', 'On the road', 'Norway, Rygjafylke', 30, 'Find her comb at the bottom of the frozen pond and say yes.', ['Look for the comb with Odin’s Sight.', 'Dive in and out quickly. The cold hurts.'], 'comb of champions'],
  ['broder', 'Broder', 'On the road', 'East Anglia, the wedding', 1832, 'He asks you himself during Wedding Horns.', ['Sit down at one of the tables and have a look at it.', 'If he asks for his name later: Broder, not Brothir.'], 'brothir oswald valdis'],
  ['estrid', 'Estrid', 'On the road', 'Essexe', 2033, 'Look for her in Wulfaswic after Twists and Turns.', ['Never say “Is Rollo not the man to shake you awake?” That ends it.'], 'rollo birstan'],
  ['aldwyn', 'Aldwyn', 'On the road', 'Taedden’s Shelf', 2328, 'Do Historia de Cordibus Pathetic and tell him the truth about the poem.', undefined, 'poem bertha'],
  ['tewdwr', 'Tewdwr', 'On the road', 'Glowecestrescire', 2567, 'Pick the heart on the first night of Samhain, then visit him once the region is finished.', undefined, 'samhain'],
  ['stigr', 'Stigr', 'On the road', 'Snotinghamscire, Hemthorpe', 3117, 'Beat him at flyting and he asks you along.', undefined, 'flyting'],
  ['vili', 'Vili', 'On the road', 'Snotinghamscire', 3289, 'By the campfire in Under the Skin, after you get out of Odin Mine.', undefined, ''],
  ['stowe', 'Stowe', 'Only flirting', 'Lunden', 1593, 'You can flirt, but his heart belongs to Erke.', undefined, ''],
  ['gunlodr', 'Gunlodr', 'Other worlds', 'Jotunheim', 3637, 'Give her the circlet in the vault of Utgard.', ['Get Thor’s bridal circlet in A Gift From the Past.', 'In A Feast to Remember say “I came to bring you a gift”.'], 'asgard circlet'],
  ['ciara', 'Ciara', 'Other worlds', 'Ireland, Wrath of the Druids', -1, 'She turns you down the first time. The second time she says yes.', undefined, 'dlc'],
] as const).map(([id, name, group, sub, at, what, steps, k]) => ({ id: 'love-' + id, name, group, sub, k, what, steps, at: at < 0 ? { id: 'jmQidAODqqk', at: 709, title: name, by: 'Gamerpillar' } : love(at, name) }));

const JOIN: readonly [string, string, string, string, string][] = [
  ['Grantebridgescire', 'Birna joins you', 'join-birna', 'Who is the traitor among Birna, Lif and Galinn?', 'Galinn. Accuse one of the others and Birna stays away.'],
  ['East Anglia', 'Finnr joins you', 'join-finnr', 'What do you do with Rued?', 'Let him die after the first fight. If you spared him, fight him yourself at the wedding and don’t leave it to Oswald.'],
  ['Essexe', 'Rollo joins you', 'join-rollo', 'Who is the traitor, Gerhild or Lork?', 'Gerhild. Accuse Lork and Estrid gets hurt later. Rollo joins either way.'],
  ['Snotinghamscire', 'Vili joins you', 'join-vili', 'Who should be jarl?', 'Say “Snotinghamscire can’t lose another” so Trygve lives, then make him jarl. If you pick Vili, he stays there.'],
];
export function Choices() {
  const [bad, save] = useStored<StrikeId[]>('pc-aaa-ac-va-strikes', []), ok = stays(bad), left = LIMIT - bad.length;
  return (
    <AcPage game="valhalla" checked="2026-12-29" title="Story choices" art="choices-and-romance" at="50% 42%" noButtons noSpoilers intro="Will your brother stay? Tap your five choices and see. Below it: who joins your village, the traitors, and everyone you can love."
      sources={[['PowerPyx, story choices', 'https://www.powerpyx.com/assassins-creed-valhalla-story-choices-guide/'], ['xLetalis, the best ending', 'https://www.youtube.com/watch?v=e6zpEBYkTjQ'], ['GamesRadar, romances', 'https://www.gamesradar.com/assassins-creed-valhalla-romance-guide/'], ['Assassin’s Creed Series, all romances', 'https://www.youtube.com/watch?v=xSB5UFJxtpo'], ['Assassin’s Creed Wiki, pictures', 'https://assassinscreed.fandom.com/wiki/Assassin%27s_Creed:_Valhalla']]}>
      <Section id="brother" title="Will your brother stay?" sub="Three strikes and he goes back to Norway. It opens with no strike: change what you did.">
        <div className="ac-find">
          <ol className="ac-asks">{STRIKES.map(s => (
            <li key={s.id} className="aa-box ac-ask"><div><small>{s.when}</small><h3>{s.what}</h3><p>{s.tip}</p></div>
              <Seg label={s.what} items={[['good', s.good], ['bad', s.bad]] as const} value={bad.includes(s.id) ? 'bad' : 'good'} pick={v => save(b => v === 'bad' ? [...b.filter(y => y !== s.id), s.id] : b.filter(y => y !== s.id))} /></li>))}
          </ol>
          <div className="aa-box ac-end">
            <img className="va-brother" src={withBase(src('sigurd'))} alt="" data-gone={!ok || undefined} />
            <div aria-live="polite"><small>At the end of the story</small><h3>{ok ? 'Sigurd comes home with you' : 'Sigurd stays in Norway'}</h3>
              <p>{!ok ? 'He names what you did and stays behind. Change one answer to see what it takes.' : bad.length === 0 ? 'No strike at all. He has nothing to hold against you.' : `You can still make ${left - 1 === 0 ? 'no more mistakes' : `${left - 1} more mistake${left > 2 ? 's' : ''}`}.`}</p></div>
            <ol className="ac-strikes" aria-label={`${bad.length} of ${LIMIT} strikes`}>{[0, 1, 2].map(i => <li key={i} data-on={i < bad.length || undefined}><Icon n={i < bad.length ? 'x' : 'minus'} /></li>)}<li>{bad.length} {bad.length === 1 ? 'strike' : 'strikes'}</li></ol>
            <p>Only the last scene changes. You keep everything, and every region stays open.</p>
            <Watch clip={{ id: 'e6zpEBYkTjQ', at: 16, title: 'The five choices, no spoilers', by: 'xLetalis' }}>See the five moments</Watch>
          </div>
        </div>
      </Section>
      <Section id="join" title="Who joins your village" sub="Four of your friends move to Ravensthorpe if you decide well. The answers give away the traitors, so open only the one you need.">
        <ul className="ac-ways va-join">{JOIN.map(([where, who, pic, ask, answer]) => <li key={who} className="aa-box"><img src={withBase(src(pic))} alt="" loading="lazy" decoding="async" /><small>{where}</small><b>{who}</b><p>{ask}</p><Spoiler what="The answer">{answer}</Spoiler></li>)}</ul>
        <div className="ac-gap"><Tips tips={[
          ['Leofrith, Ledecestrescire', 'Spare him and the Zealots leave you alone. Kill him and they hunt you, which saves a lot of searching if you want all 45 of the Order. They are hard early on.'],
          ['The ealdorman of Lincolnscire', 'Vote for Aelfgar or Hunwald. The third one is not who he seems, and voting for him only delays that.'],
        ]} /></div>
      </Section>
      <Section id="romance" title="Everyone you can love" sub="One relationship at home at a time. Break up first if you want another."><Rows list={ROMANCES} what="romances" tick="Done" watch="Watch the scene" /></Section>
    </AcPage>
  );
}
