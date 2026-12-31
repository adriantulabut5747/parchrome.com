// Easter eggs in both games: the big secrets step by step with photos, then the small ones to tick off. Anything about the story stays shut until asked for.
import { useState, type ReactNode } from 'react';
import { Btn, Hush, Icon, Missable, Section, Seg, Spoiler, to, useTicks, VideoAt } from '~/sections/aaa';
import { HOME, MgPage, onMap, src, useWhich } from '../core';
import { BOMB, MONKEY } from '../data/eggs';
import { by } from '../data/shots';
import { Lines } from '../parts';
import { G, Jobs, PicSteps, Shots } from '../show';
import { Ico } from '../signs';

const DELTA = src(['GamesRadar: The End', 'https://www.gamesradar.com/games/metal-gear/metal-gear-solid-delta-the-end-old-age-kill-snipe-mgs-3'], ['Destructoid: secrets', 'https://www.destructoid.com/?p=1112422'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'], ['Push Square: time paradox', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-how-to-create-the-ocelot-time-paradox'],
  ['VideoGamer: Guy Savage', 'https://www.videogamer.com/guides/metal-gear-solid-delta-snake-eater-guy-savage-nightmare'], ['GamingBolt: Guy Savage', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-how-to-unlock-guy-savage-minigame'], ['Gameranx: the secret first person scenes, with pictures', 'https://gameranx.com/features/id/550371/'], ['Pictures: Gameranx', 'https://gameranx.com/'], ['Game8: Snake vs Monkey', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/548017'], ['Game8: Snake vs Bomberman', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/549134'], ['GamingBolt: 15 hidden tricks', 'https://gamingbolt.com/metal-gear-solid-delta-15-hidden-mechanics-and-tricks-you-probably-missed']);
const PAIN = src(['GamesRadar: birthday surprise', 'https://www.gamesradar.com/metal-gear-solid-5-phantom-pain-birthday-surprise'], ['PC Gamer: the birthday Easter egg', 'https://www.pcgamer.com/metal-gear-solid-5-has-the-best-birthday-easter-egg-ever'], ['GameSkinny: 16 Easter eggs', 'https://www.gameskinny.com/listicle/top-16-metal-gear-solid-5-easter-eggs/'], ['SegmentNext: Easter eggs', 'https://segmentnext.com/mgsv-phantom-pain-easter-eggs-guide/'],
  ['Metal Gear Wiki: secrets', 'https://metalgear.fandom.com/wiki/Metal_Gear_Solid_V:_The_Phantom_Pain/Secrets'], ['GamingBolt: 20 secrets', 'https://gamingbolt.com/20-amazing-secrets-and-gameplay-mechanics-in-metal-gear-solid-5-the-phantom-pain/4']);

const PRIZE = {
  ape: 'Finish all seven for the Banana Cap. An Astro Bot hides in every stage: find all of them for the gold one. Both are only for looks.',
  bomb: 'Finish all seven for the Bomb Cap. A Bomberman dressed like Snake hides in every stage: find all of them for the gold one. Both are only for looks.',
};
const VIDEOS = [
  ['UQ83EcnTbxo', 'Abyx Gaming', 'The End, shot before his fight'], ['C9x6cpBA1ec', 'Quick Guides', 'The End dies of old age'], ['loP8_kOa-Kc', 'GameCompareCentral', 'All Secret Theater scenes'], ['m6T7KtV9DKI', 'Rafael Molina', 'The nightmare in the save file'],
] as const;

/** One big secret: what to do in one line, the facts, then the steps with a photo each. */
function Egg({ id, title, answer, facts, steps, warn, link, children }: { id: string; title: string; answer: ReactNode; facts?: readonly (readonly [label: string, value: ReactNode])[]; steps?: readonly (readonly [text: ReactNode, pic: string])[]; warn?: readonly [title: string, text: string]; link?: readonly [text: string, href: string]; children?: ReactNode }) {
  const t = useTicks(), on = t.has(id);
  return (
    <div id={id} className="mg-part mg-egg">
      <div className="aa-box" data-done={on || undefined}>
        <header><h3>{title}</h3><button type="button" className="aa-tick" aria-pressed={on} aria-label={'Seen it: ' + title} onClick={() => t.toggle(id)}><Icon n="check" /></button></header>
        <p className="mg-egg-a">{answer}</p>
        {facts && <dl className="mg-facts">{facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
        {link && <a className="aa-link" {...to(link[1])}>{link[0]}</a>}
      </div>
      {steps && <PicSteps steps={steps} />}
      {children}
      {warn && <Missable title={warn[0]}>{warn[1]}</Missable>}
    </div>
  );
}

function Delta() {
  const [box, setBox] = useState<'ape' | 'bomb'>('ape');
  return (
    <>
      <Section id="end" title="Three ways to skip a boss" sub="The End is a very old man, and the game lets you use that.">
        <Egg id="egg-end-early" title="Shoot The End hours before his fight" answer={<>Bring a <b>sniper rifle</b> to the Warehouse Exterior and shoot him as he is rolled away in his <b>wheelchair</b>.</>}
          facts={[['Look for', 'The dock outside the warehouse, across the water from where you arrive.'], ['When', 'Only on your first visit, right after the scene there.'], ['You need', 'The SVD rifle from the weapons store in Ponizovje West.'], ['The shot', 'A scene plays when you arrive. Shoot the moment it ends: the guard first, then The End, before he is through the door.'], ['You get', 'The trophy The Early End. Later you fight Ocelot’s men instead of him.']]}
          steps={[['Take the left exit of Ponizovje South. It leads to Ponizovje West, a place most people walk past.', 'mgs-svd2-path'], ['Climb out of the water and walk along the boards into the building.', 'mgs-svd2-building'], ['Go through the yellow door.', 'mgs-svd2-door'], ['The SVD lies in this store. Put it in your hands before you go on, and leave by the river end.', 'mgs-svd2']]}
          warn={['No Moss camouflage and no Mosin-Nagant', 'Both come only from the real fight. Save first if you want them in this run.']} link={['The SVD on the map', onMap('d-gun-svd-2')]} />
        <Egg id="egg-end-old" title="Let him die of old age" answer={<>Start his fight, <b>save</b>, close the game, and come back <b>eight days</b> later.</>}
          facts={[['How', 'Save in the middle of the fight, in a new slot. Close the game fully, not only to the title screen. Then wait, or set the clock of your console or PC eight days ahead or more, and load that save.'], ['You get', 'The fight is over. No camouflage and no rifle, though.']]} />
        <Egg id="egg-paradox" title="Break time itself" answer={<>In the Virtuous Mission, shoot <b>Ocelot</b> with a real bullet while he lies <b>knocked out</b>.</>} facts={[['Look for', 'The ruin at Rassvet, right after you talk to Sokolov.'], ['You get', 'A special Game Over and the trophy Time Paradox.']]}
          steps={[['Save first. Then wait until the scene leaves Ocelot on the ground.', 'mgs-paradox-ocelot'], ['Take a gun that kills, not the tranquilizer, and keep shooting until he is dead.', 'mgs-paradox-aim'], ['The game tells you what you did. Load your save, and nothing is lost.', 'mgs-paradox']]} />
      </Section>
      <Section id="modes" title="Games inside the game">
        <Egg id="egg-theater" title="Secret Theater" answer={<>Certain guards carry a <b>film</b>. Shake it out of them, never by shooting them.</>} facts={[['Look for', 'One special guard per area, from Rassvet to Zaozyorje.'], ['You get', 'A joke scene per film, in the main menu under Secret Theater.']]}
          steps={[['Sneak up and hold him up. Aim at his head and body until he drops the film.', 'mgs-film5-holdup'], ['The game says so when you have it. Wrong guard, or he died? Load your save and he has it again.', 'mgs-film5'], ['Watch them in the main menu. They open once you have finished the story.', 'mgs-film-new1']]} link={['Every film guard on the map', HOME + '/map?game=delta&kind=film']} />
        <div className="mg-part"><Spoiler what="Where a nightmare hides in a save file">
          <div><Egg id="egg-savage" title="Guy Savage" answer={<>In the <b>prison cell</b>, save by radio, quit to the title and <b>load that save</b>.</>} facts={[['Look for', 'The cell in Groznyj Grad, after the torture scene.'], ['When', 'Only that one time in the story, until you break out.'], ['You get', 'A short sword fight against a whole horde, made by PlatinumGames.']]}
            steps={[['In the cell, open the radio and pick Save.', 'mgs-savage-save'], ['Para-Medic talks about a vampire film. That is the sign.', 'mgs-savage-renfield'], ['Go to the title screen. The save has turned red: load it.', 'mgs-savage-file'], ['You wake up as someone else, somewhere else.', 'mgs-savage'], ['Hold out a few minutes. The moon turns red and you become far stronger.', 'mgs-savage-moon'], ['It ends by itself, and Snake is back in his cell.', 'mgs-savage-end']]} /></div>
        </Spoiler></div>
      </Section>
      <Section id="apes" title="Snake vs Monkey and Bomberman" sub="Same idea, two guests: catch every one on the stage with a stun gun. PlayStation and Steam get the apes, Xbox gets Bomberman.">
        <div className="mg-bar"><Seg label="Mode" items={[['ape', 'Snake vs Monkey'], ['bomb', 'Snake vs Bomberman']] as const} value={box} pick={setBox} /></div>
        <div className="mg-two"><Lines items={(box === 'ape' ? MONKEY : BOMB).map(([n, c, o], i) => ({ id: `egg-${box}-${i}`, name: `${i + 1}. ${n}`, text: o, side: <span className="mg-num">{c}</span> }))} /></div>
        {box === 'ape' && <div className="mg-watch"><VideoAt id="81vFIW4ursM" at={0} by="Ben-Gun" title="Every stage, with each Astro Bot" /><div><h3 className="mg-h">What you get</h3><p className="mg-how">{PRIZE.ape}</p></div></div>}
        {box === 'bomb' && <p className="aa-note mg-gap">{PRIZE.bomb}</p>}
      </Section>
      <Section id="small" title="Small ones worth trying">
        <Jobs tick="Seen it" items={[
          { id: 'egg-look', name: 'Look through Snake’s eyes', pic: 'mgs-st08', text: <>In many scenes a small sign shows up. Hold <Btn ps="R1" pc="Middle_Mouse" /> and you see what he sees. Seven scenes show no sign: they are in the next part.</> },
          { id: 'egg-croc', name: 'Wear the Crocodile Cap', pic: 'mgs-st05', text: 'In water you look like the real thing. Guards get scared, and people on the radio have something to say.', link: ['On the map', onMap('d-gear-croc')] },
          { id: 'egg-food', name: 'Blow up the food store', pic: 'mgs-storage', text: 'Put TNT in a store full of food. The guards of that area get hungry, and will eat anything you throw at them. Even rotten food.' },
          { id: 'egg-spin', name: 'Make Snake sick', pic: 'mgs-fear-heal', at: '40% 30%', text: 'Open the Cure menu and spin him around for half a minute. Close it and see. There is a trophy for it, Ralph Called.' },
          { id: 'egg-mgs2', name: 'Say you like MGS2', pic: 'mgs-camo-mask', at: '40% 20%', text: 'Pick that answer when you start a new game. The opening gets a joke about a certain other hero.' },
          { id: 'egg-ammo', name: 'Blow up the ammo store', ico: <Ico n="grenade" />, text: 'The same with an ammo store: the guards nearby run short of bullets and grenades.' },
          { id: 'egg-johnny', name: 'Throw the food back', ico: <Ico n="ration-sign" />, text: <>A guard gives you food while you are locked up. <Hush>Throw it back at him a few times. He gets a stomach ache, and that is one way out of the cell.</Hush></> },
          { id: 'egg-film', name: 'Talk films with Para-Medic', ico: <Ico n="film" />, text: 'Save by radio and she tells you about a film from the time. She has a new one for nearly every save. The trophy is Cinephile.' },
        ]} />
      </Section>
      <Section id="views" title="Seven scenes to see through his eyes" sub="The first person button works here too, but the game never says so. Press it at the moment on the card.">
        <Spoiler what="All seven, up to the very last scene">
          <div><Shots items={[
            ['The Boss rides off', 'The ruins on the mountaintop. Press it when The Boss says she is going to get the Davy Crockett.', 'mgs-view'],
            ['EVA makes fun of Ocelot', 'The same scene. Press it when Ocelot has threatened EVA and turns to leave: she copies the sign he makes with his hand.', 'mgs-view1'],
            ['The Boss does it too', 'The torture scene. Press it as Ocelot walks out, and look at The Boss behind his back.', 'mgs-view2'],
            ['Somebody behind EVA', 'After the Shagohod, when Snake says “It’s finally over”. The Sorrow stands behind her.', 'mgs-view3'],
            ['Together again', 'After the last fight, when the horse of The Boss neighs. You see her with The Sorrow.', 'mgs-view4'],
            ['The man at the window', 'At the medal ceremony, when the President holds out his hand. Look left: Ocelot is outside. It gives the trophy Ocelot Always Gets His Man.', 'mgs-view5'],
            ['Through his tears', 'The very end, when he salutes at the grave. You read the stone the way he does.', 'mgs-view6'],
          ]} /></div>
        </Spoiler>
      </Section>
      <Section id="watch" title="Watch them" sub="Two things no photo shows well, all the joke scenes, and the nightmare."><div className="mg-vids">{VIDEOS.map(([id, by, title]) => <VideoAt key={id} id={id} at={0} by={by} title={title} />)}</div></Section>
    </>
  );
}

const Pain = () => (
  <>
    <Section id="big" title="Do these at least once">
      <Egg id="egg-birthday" title="Snake’s birthday party" answer={<>Fly to <b>Mother Base</b> on the <b>birthday</b> you typed in at the start of the game.</>}
        facts={[['When', 'On that date, by the clock of your console or PC. Mission 1 must be finished.'], ['Where', 'Any landing pad of Mother Base.'], ['You get', 'A surprise party with cake. If Quiet is your buddy there is a second scene in the helicopter.']]}
        steps={[['The game asks for a name and a birthday before the first mission. On that date, land at Mother Base. Did you forget what you typed? Then you have to wait for it: we found no proven way to change it later.', 'mgv-c-birthday-5'], ['Your people are waiting, and the scene plays by itself.', 'mgv-c-birthday-9']]} />
      <Egg id="egg-water" title="The water pistol is a real weapon" answer={<>Build it, then squirt <b>power boxes</b>, <b>radios</b> and <b>faces</b>.</>} facts={[['You need', 'The Children’s Reward, from finishing Mission 18.'], ['You get', 'A weapon that makes no noise, never kills and costs almost nothing.'], ['On a guard', 'A shot in the face makes him stumble, so you can walk up and grab him.'], ['On Quiet', 'She doesn’t like it at all.']]}
        steps={[['On a power box, open its cover first. A radio works too. The water shorts it out without a sound.', 'mgv-c-water-1'], ['On a burning enemy it hurts more than your rifle does.', 'mgv-c-water-5']]} link={['The Children’s Reward on the map', onMap('v-key-childrens-reward')]} />
      <Egg id="egg-paz" title="The room with the blue light" answer={<>Go to the <b>Medical Platform</b> and open the door with the <b>blue light</b>.</>} facts={[['Where', 'Up the stairs of the first deck.'], ['You need', 'The first deck of the Medical Platform, and a few more missions.']]} link={['The ten photos on the map', HOME + '/map?game=v&kind=photo']}>
        <Spoiler what="Who is in there"><div><Shots items={[['You meet Paz, alive', 'Bring her the ten photos from the Side Ops, and her story goes on. They end up on the wall of her room.', 'mgv-paz-2']]} /></div></Spoiler>
      </Egg>
    </Section>
    <Section id="lose" title="One that ends your game">
      <div className="aa-box mg-door"><G n="mgv-m01-6" at="100% 50%" /><div><h3>Free Miller in time</h3><p>If you wander around Afghanistan for three days before you free him, he dies and the game is over. Smoking the Phantom Cigar makes those days go by fast.</p></div></div>
    </Section>
    <Section id="small" title="Small ones worth trying">
      <Jobs tick="Seen it" items={[
        { id: 'egg-kept', name: 'Kept you waiting, huh?', pic: 'mgv-m01-5', text: <>When you find Miller in Mission 1, press <Btn ps="triangle" pc="E" /> as he speaks. Snake answers with the most famous line of the series.</> },
        { id: 'egg-kojima', name: 'Hire Hideo Kojima', pic: 'mgv-c-kojima-2', text: 'He is the man in the Side Op “Intel Agent Extraction”. Bring him home and he joins your staff.' },
        { id: 'egg-poster', name: 'Posters on the box', pic: 'mgv-posters-1', text: 'Take a poster off a wall, stick it on your cardboard box and stand up straight. Guards stop to look at it, or salute it.' },
        { id: 'egg-slide', name: 'Ride the box downhill', pic: 'mgv-c-boxslide-2', text: 'Run, jump into the box on a slope, and slide. It is faster than running.' },
        { id: 'egg-ocelot', name: 'Put Ocelot to sleep', pic: 'mgv-c-ocelotm-6', text: 'Shoot him with the tranquilizer gun at Mother Base, again and again. He says stranger things each time he wakes up.' },
        { id: 'egg-shower', name: 'Skip the shower', pic: 'mgv-c-shower-7', text: 'Stay in the field for days and Snake gets dirty and smells. People at Mother Base let him know. Then use the shower on a deck.' },
        { id: 'egg-box', name: 'The falling box', ico: <Ico n="hand" />, text: 'On Mother Base, find a sign that warns of building work and stand right by it for a moment. Better wear a helmet.' },
        { id: 'egg-mag', name: 'Throw an empty magazine', ico: <Ico n="rifle" />, text: 'Reload when it is empty and throw it far away. Guards walk to the sound. Hit one on the helmet and he goes down.' },
        { id: 'egg-hill', name: 'A radio from Silent Hills', ico: <Ico n="radio" />, text: 'In a tent at the Ngumba Industrial Zone a radio plays the news from P.T., the game Kojima never finished.' },
      ]} />
    </Section>
    <Section id="watch" title="Watch the party"><div className="mg-one"><VideoAt id="pNkchZbXfMo" at={0} by="Sixpack Games" title="The birthday party" /></div></Section>
  </>
);

export function EasterEggs() {
  const [which] = useWhich(), d = which === 'delta';
  return (
    <MgPage title="Easter eggs" art={d ? 'd10' : 'v8'} at={d ? '50% 45%' : '50% 25%'} checked="2026-12-30" sources={d ? DELTA : [...by('birthday-5', 'birthday-9', 'water-1', 'water-5', 'kojima-2', 'boxslide-2', 'ocelotm-6', 'shower-7'), ...PAIN, ['Photos of Mission 1: Gamer Guides', 'https://www.gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide']]}
      intro={d ? 'Bosses you can skip, a nightmare in a save file, apes to catch and the small jokes most people walk past.' : 'A birthday party, a water pistol that wins fights, a room behind a blue light and the jokes most people walk past.'}>
      {d ? <Delta /> : <Pain />}
    </MgPage>
  );
}
