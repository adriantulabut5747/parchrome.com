// Easter eggs in both games: what to do first, then the video of it. Anything about the story stays shut until asked for.
import { useState } from 'react';
import { Btn, Hush, Missable, Seg, Spoiler, VideoAt, Section } from '~/sections/aaa';
import { HOME, MgPage, onMap, src, Tabs, useWhich } from '../core';
import { BOMB, MONKEY } from '../data/eggs';
import { Cards, Lines } from '../parts';
import { Find } from '../signs';

const DELTA = src(['GamesRadar: The End', 'https://www.gamesradar.com/games/metal-gear/metal-gear-solid-delta-the-end-old-age-kill-snipe-mgs-3'], ['Destructoid: secrets', 'https://www.destructoid.com/?p=1112422'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'], ['Push Square: time paradox', 'https://www.pushsquare.com/guides/metal-gear-solid-delta-how-to-create-the-ocelot-time-paradox'],
  ['VideoGamer: Guy Savage', 'https://www.videogamer.com/guides/metal-gear-solid-delta-snake-eater-guy-savage-nightmare'], ['GamingBolt: Guy Savage', 'https://gamingbolt.com/metal-gear-solid-delta-snake-eater-guide-how-to-unlock-guy-savage-minigame'], ['Gameranx: first person views', 'https://gameranx.com/features/id/550371/'], ['Game8: Snake vs Monkey', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/548017'], ['Game8: Snake vs Bomberman', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/549134'], ['GamingBolt: 15 hidden tricks', 'https://gamingbolt.com/metal-gear-solid-delta-15-hidden-mechanics-and-tricks-you-probably-missed']);
const PAIN = src(['GamesRadar: birthday surprise', 'https://www.gamesradar.com/metal-gear-solid-5-phantom-pain-birthday-surprise'], ['PC Gamer: the birthday Easter egg', 'https://www.pcgamer.com/metal-gear-solid-5-has-the-best-birthday-easter-egg-ever'], ['GameSkinny: 16 Easter eggs', 'https://www.gameskinny.com/listicle/top-16-metal-gear-solid-5-easter-eggs/'], ['SegmentNext: Easter eggs', 'https://segmentnext.com/mgsv-phantom-pain-easter-eggs-guide/'],
  ['Metal Gear Wiki: secrets', 'https://metalgear.fandom.com/wiki/Metal_Gear_Solid_V:_The_Phantom_Pain/Secrets'], ['GamingBolt: 20 secrets', 'https://gamingbolt.com/20-amazing-secrets-and-gameplay-mechanics-in-metal-gear-solid-5-the-phantom-pain/4']);

const PRIZE = {
  ape: 'Finish all seven for the Banana Cap. An Astro Bot hides in every stage: find all of them for the gold one. Both are only for looks.',
  bomb: 'Finish all seven for the Bomb Cap. A Bomberman dressed like Snake hides in every stage: find all of them for the gold one. Both are only for looks.',
};
function Delta() {
  const [box, setBox] = useState<'ape' | 'bomb'>('ape');
  return (
    <>
      <Section id="end" title="Three ways to skip a boss" sub="The End is an old man. The game lets you use that.">
        <div className="mg-stack">
          <Find tick id="egg-end-early" shot="egg-end-early" title="Shoot The End hours before his fight" answer={<>Bring a <b>sniper rifle</b> to the Warehouse Exterior and shoot him as he is rolled away in his <b>wheelchair</b>.</>} landmark="The dock outside the warehouse, across the water from where you arrive."
            when="Only on your first visit, right after the scene there." needs="The SVD rifle from the weapons store in Ponizovje West." gets="The trophy The Early End. Later you fight Ocelot’s men instead of him."
            steps={[['Take the left exit of Ponizovje South', 'It leads to Ponizovje West, a place most people walk past.'], ['Open the weapons store', 'The SVD lies inside. Put it in your hands before you go on.'], ['Leave by the river end', 'It brings you to the Warehouse Exterior, and a scene plays.'], ['Shoot the moment it ends', 'The guard first, then The End, before he is through the door.']]}
            map={onMap('d-gun-svd-2')} video={{ id: 'UQ83EcnTbxo', at: 0, by: 'Abyx Gaming', title: 'The End, shot before his fight' }} lose={{ title: 'No Moss camouflage and no Mosin-Nagant', text: 'Both come only from the real fight. Save first if you want them in this run.' }} />
          <Find tick id="egg-end-old" shot="egg-end-old" title="Let him die of old age" answer={<>Start his fight, <b>save</b>, close the game, and come back <b>eight days</b> later.</>} landmark="Any save inside the fight at Sokrovenno." when="In the fight itself." gets="The fight is over. No camouflage and no rifle, though."
            steps={[['Save in the middle of the fight', 'Use a new slot.'], ['Close the game fully', 'Not only to the title screen.'], ['Wait, or move the clock of your console or PC', 'Set it eight days ahead or more. Then load the save.']]}
            video={{ id: 'C9x6cpBA1ec', at: 0, by: 'Quick Guides', title: 'The End dies of old age' }} />
          <Find tick id="egg-paradox" shot="egg-paradox" title="Break time itself" answer={<>In the Virtuous Mission, shoot <b>Ocelot</b> with a real bullet while he lies <b>knocked out</b>.</>} landmark="The ruin at Rassvet, right after you talk to Sokolov." gets="A special Game Over and the trophy Time Paradox."
            steps={['Save first.', 'Use a gun that kills, not the tranquilizer, and keep shooting until he is dead.', 'Load your save. Nothing is lost.']} video={{ id: '1SQccdTY9-o', at: 0, by: 'Platinum Zone', title: 'The Time Paradox trophy' }} />
        </div>
      </Section>
      <Section id="modes" title="Games inside the game">
        <div className="mg-stack">
          <Spoiler what="Where the Guy Savage nightmare hides">
            <Find tick id="egg-savage" shot="egg-savage" title="Guy Savage" answer={<>In the <b>prison cell</b>, save by radio, quit to the title and <b>load that save</b>.</>} landmark="The cell in Groznyj Grad, after the torture scene." when="Only that one time in the story, until you break out." gets="A short sword fight against a whole horde, made by PlatinumGames."
              steps={[['Call Para-Medic and save', 'She talks about a vampire film, and the save turns red. That is the sign.'], ['Go to the title screen and load it', 'You wake up as someone else, somewhere else.'], ['Hold out a few minutes', 'The moon turns red and you become far stronger. It ends by itself.']]} video={{ id: 'm6T7KtV9DKI', at: 0, by: 'Rafael Molina', title: 'How to play Guy Savage' }} />
          </Spoiler>
          <Find tick id="egg-theater" shot="egg-theater" title="Secret Theater" answer={<>Certain guards carry a <b>film</b>. Shake it out of them, never by shooting them.</>} landmark="One special guard per area, from Rassvet to Zaozyorje." gets="A joke scene per film, in the main menu under Secret Theater."
            steps={['Sneak up, hold him up, and aim at his head and body until he drops the film.', 'Picked the wrong guard, or he died? Load your save and he has it again.']} map={HOME + '/map?game=delta&kind=film'} video={{ id: 'loP8_kOa-Kc', at: 0, by: 'GameCompareCentral', title: 'All Secret Theater scenes' }} />
        </div>
      </Section>
      <Section id="apes" title="Snake vs Monkey and Bomberman" sub="Same idea, two guests: catch every one on the stage with a stun gun. PlayStation and Steam get the apes, Xbox gets Bomberman.">
        <div className="mg-bar"><Seg label="Mode" items={[['ape', 'Snake vs Monkey'], ['bomb', 'Snake vs Bomberman']] as const} value={box} pick={setBox} /></div>
        <div className="mg-two"><Lines items={(box === 'ape' ? MONKEY : BOMB).map(([n, c, o], i) => ({ id: `egg-${box}-${i}`, name: `${i + 1}. ${n}`, text: o, side: <span className="mg-num">{c}</span> }))} /></div>
        {box === 'ape' && <div className="mg-watch"><VideoAt id="81vFIW4ursM" at={0} by="Ben-Gun" title="Every stage, with each Astro Bot" /><div><h3 className="mg-h">What you get</h3><p className="mg-how">{PRIZE.ape}</p></div></div>}
        {box === 'bomb' && <p className="aa-note mg-gap">{PRIZE.bomb}</p>}
      </Section>
      <Section id="small" title="Small ones worth trying">
        <Cards tick items={[
          { id: 'egg-look', name: 'Look through Snake’s eyes', ico: 'eye', text: <>In many scenes a small sign shows up. Hold <Btn ps="R1" pc="Middle_Mouse" /> and you see what he sees. <Hush>Try it when EVA talks to him, when Ocelot shakes his hand and at the grave.</Hush></> },
          { id: 'egg-spin', name: 'Make Snake sick', ico: 'cure', text: 'Open the Cure menu and spin him around for half a minute. Close it and see. There is a trophy for it, Ralph Called.' },
          { id: 'egg-food', name: 'Blow up the food store', ico: 'c4', text: 'Put TNT in a store full of food. The guards of that area get hungry, and will eat anything you throw at them. Even rotten food.' },
          { id: 'egg-ammo', name: 'Blow up the ammo store', ico: 'grenade', text: 'The same with an ammo store: the guards nearby run short of bullets and grenades.' },
          { id: 'egg-croc', name: 'Wear the Crocodile Cap', ico: 'croc', text: 'In water you look like the real thing. Guards get scared, and people on the radio have something to say.', href: onMap('d-gear-croc') },
          { id: 'egg-mgs2', name: 'Say you like MGS2', ico: 'tape', text: 'Pick that answer when you start a new game. The opening gets a joke about a certain other hero.' },
          { id: 'egg-johnny', name: 'Throw the food back', ico: 'ration', text: <>A guard gives you food while you are locked up. <Hush>Throw it back at him a few times. He gets a stomach ache, and that is one way out of the cell.</Hush></> },
          { id: 'egg-film', name: 'Talk films with Para-Medic', ico: 'film', text: 'Save by radio and she tells you about a film from the time. She has a new one for nearly every save. The trophy is Cinephile.' },
        ]} />
      </Section>
    </>
  );
}

const Pain = () => (
  <>
    <Section id="big" title="Do these at least once">
      <div className="mg-stack">
        <Find tick id="egg-birthday" shot="egg-birthday" title="Snake’s birthday party" answer={<>Fly to <b>Mother Base</b> on the <b>birthday</b> you typed in at the start of the game.</>} landmark="Any landing pad of Mother Base." when="On that date, by the clock of your console or PC." needs="Mission 1 finished." gets="A surprise party with cake. If Quiet is your buddy there is a second scene in the helicopter."
          steps={['The game asks for a name and a birthday before the first mission. That date is Snake’s from then on.', 'Did you forget what you typed? Then you have to wait for it: we found no proven way to change it later.']} video={{ id: 'pNkchZbXfMo', at: 0, by: 'Sixpack Games', title: 'The birthday party' }} />
        <Find tick id="egg-water" shot="egg-water" title="The water pistol is a real weapon" answer={<>Build it, then squirt <b>power boxes</b>, <b>radios</b> and <b>faces</b>.</>} needs="The Children’s Reward, from finishing Mission 18." gets="A weapon that makes no noise, never kills and costs almost nothing."
          steps={[['On a power box or a radio', 'Open its cover first. The water shorts it out without a sound.'], ['On a guard', 'A shot in the face makes him stumble, so you can walk up and grab him.'], ['On a burning enemy', 'It hurts him more than your rifle does.'], ['On Quiet', 'She doesn’t like it at all.']]} map={onMap('v-key-childrens-reward')} />
        <Find tick id="egg-paz" shot="egg-paz" title="The room with the blue light" answer={<>Go to the <b>Medical Platform</b> and open the door with the <b>blue light</b>.</>} landmark="Up the stairs of the first deck." needs="The first deck of the Medical Platform, and a few more missions." gets={<Hush>You meet Paz, alive. Bring her the ten photos from the Side Ops and her story goes on.</Hush>} map={HOME + '/map?game=v&kind=photo'} />
      </div>
    </Section>
    <Section id="lose" title="One that ends your game">
      <Missable title="Free Miller in time" before="three days pass in Mission 1">If you wander around Afghanistan for three days before you free him, he dies and the game is over. Smoking the Phantom Cigar makes those days go by fast.</Missable>
    </Section>
    <Section id="small" title="Small ones worth trying">
      <Cards tick items={[
        { id: 'egg-kept', name: 'Kept you waiting, huh?', ico: 'bandana', text: <>When you find Miller in Mission 1, press <Btn ps="triangle" pc="E" /> as he speaks. Snake answers with the most famous line of the series.</> },
        { id: 'egg-box', name: 'The falling box', ico: 'hand', text: 'On Mother Base, find a sign that warns of building work and stand right by it for a moment. Better wear a helmet.' },
        { id: 'egg-ocelot', name: 'Put Ocelot to sleep', ico: 'revolver', text: 'Shoot him with the tranquilizer gun at Mother Base, again and again. He says stranger things each time he wakes up.' },
        { id: 'egg-shower', name: 'Skip the shower', ico: 'shower', text: 'Stay in the field for days and Snake gets dirty and smells. People at Mother Base let him know. Then use the shower on a deck.' },
        { id: 'egg-kojima', name: 'Hire Hideo Kojima', ico: 'staff', text: 'He is the man in the Side Op “Intel Agent Extraction”. Bring him home and he joins your staff.' },
        { id: 'egg-mag', name: 'Throw an empty magazine', ico: 'rifle', text: 'Reload when it is empty and throw it far away. Guards walk to the sound. Hit one on the helmet and he goes down.' },
        { id: 'egg-poster', name: 'Posters on the box', ico: 'poster', text: 'Stick a poster on your cardboard box and stand up straight. Guards stop to look at it, or salute it.' },
        { id: 'egg-slide', name: 'Ride the box downhill', ico: 'box', text: 'Run, jump into the box on a slope, and slide. It is faster than running.' },
        { id: 'egg-hill', name: 'A radio from Silent Hills', ico: 'radio', text: 'In a tent at the Ngumba Industrial Zone a radio plays the news from P.T., the game Kojima never finished.' },
      ]} />
    </Section>
  </>
);

export function EasterEggs() {
  const [which, pick] = useWhich(), d = which === 'delta';
  return (
    <MgPage title="Easter eggs" art={d ? 'd10' : 'v8'} at={d ? '50% 45%' : '50% 25%'} tabs={<Tabs which={which} pick={pick} />} sources={d ? DELTA : PAIN}
      intro={d ? 'Bosses you can skip, a nightmare in a save file, apes to catch and the small jokes most people walk past.' : 'A birthday party, a water pistol that wins fights, a room behind a blue light and the jokes most people walk past.'}>
      {d ? <Delta /> : <Pain />}
    </MgPage>
  );
}
