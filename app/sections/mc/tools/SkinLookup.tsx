// /minecraft/tools/skin-lookup. playerdb.co finds the account and hands back the official skin and cape files
// (textures.minecraft.net) and the arm model; ../player3d.ts draws it. If the 3D viewer can't load, a flat render from
// mc-heads.net stands in. Then the player's head as a command, and the UUID in three forms.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Bench, Command, Group, Seg, Select, Switch } from '../Bench';
import { itemPic, reducedMotion, u } from '../core';
import { ToolPage } from '../Hero';
import { Notes } from '../Ready';
import { player3d, pose3d, type Viewer } from '../player3d';
import './skins.css';

interface Player { name: string; uuid: string; skin: string; cape: string; slim: boolean; first?: boolean }
const POSES = [['walk', 'Walk', 'WalkingAnimation'], ['run', 'Run', 'RunningAnimation'], ['idle', 'Stand', 'IdleAnimation'], ['wave', 'Wave', 'WaveAnimation'], ['fly', 'Fly', 'FlyingAnimation']] as const;
const FAMOUS = ['Notch', 'Dinnerbone', 'Technoblade', 'Dream'];
const NAME_OK = /^[A-Za-z0-9_]{3,16}$/;
const raw = (p: Player) => p.uuid.replace(/-/g, '');
const skinSrc = (p: Player) => p.skin || 'https://mc-heads.net/skin/' + (p.first ? p.name : raw(p));
// UUID as NBT stores it since 1.16: four signed 32-bit ints.
const uuidInts = (hex: string) => '[I;' + hex.match(/.{8}/g)!.map(h => parseInt(h, 16) | 0).join(',') + ']';
// 1.20.5 moved item data to components; 1.13 renamed skull 1 3 to player_head.
const headCmd = (ver: number, n: string) => ver === 2 ? '/give @p minecraft:player_head[minecraft:profile={name:"' + n + '"}]'
  : ver === 1 ? '/give @p minecraft:player_head{SkullOwner:"' + n + '"}'
  : '/give @p minecraft:skull 1 3 {SkullOwner:"' + n + '"}';
/** The textures property is base64 JSON; its SKIN metadata says whether the arms are slim. */
function slimOf(pl: { properties?: { name: string; value: string }[] }) {
  try {
    const d = JSON.parse(atob((pl.properties || []).find(x => x.name === 'textures')!.value));
    return d.textures.SKIN.metadata?.model === 'slim';
  } catch { return false; }
}
const https = (x: string) => (x ? String(x).replace(/^http:/, 'https:') : '');

export function SkinLookup() {
  const [player, setPlayer] = useState<Player>({ name: 'Notch', uuid: '069a79f4-44e9-4726-a5be-fca90e38aaf5', skin: '', cape: '', slim: false, first: true });
  const [pose, setPose] = useState<string>('walk');
  const [show, setShow] = useState({ hat: true, outer: true, cape: true });
  const [ver, setVer] = useState(2);
  const [form, setForm] = useState<'dashed' | 'raw' | 'ints'>('dashed');
  const [msg, setMsg] = useState({ text: '', err: false });
  const [flat, setFlat] = useState(false);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState(false); // the viewer is up
  const [name, setName] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const asked = useRef(0);

  const lookup = (n: string, quiet = false) => {
    n = n.trim();
    if (!NAME_OK.test(n)) { setMsg({ text: 'Java usernames are 3 to 16 letters, numbers or underscores.', err: true }); return; }
    if (!quiet) setMsg({ text: 'Looking up ' + n + '…', err: false });
    const mine = ++asked.current; // a slow answer to an earlier name is dropped
    fetch('https://playerdb.co/api/player/minecraft/' + encodeURIComponent(n)).then(r => r.json().then(d => ({ ok: r.ok, pl: d?.data?.player }))).then(({ ok, pl }) => {
      if (mine !== asked.current) return;
      if (!ok || !pl) { setMsg({ text: 'No Java account is called ' + n + '. Check the spelling.', err: true }); return; }
      setMsg({ text: '', err: false });
      setPlayer({ name: pl.username, uuid: pl.id, skin: https(pl.skin_texture), cape: https(pl.cape_texture), slim: slimOf(pl) });
    }).catch(() => { if (!quiet && mine === asked.current) setMsg({ text: 'The player lookup did not answer. Try again in a moment.', err: true }); });
  };
  useEffect(() => {
    setPaused(reducedMotion());
    lookup('Notch', true); // once, for the real cape and arms
    const stop = player3d(canvas.current!, 0.82, v => { viewer.current = v; setLive(true); }, () => setFlat(true));
    return () => { stop(); viewer.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Back item: the cape, or an elytra while flying. The game paints the elytra with the player's cape, so without one there
  // is nothing to draw.
  const syncLayers = () => {
    const v = viewer.current;
    if (!v) return;
    const sk = v.playerObject.skin;
    sk.head.outerLayer.visible = show.hat;
    for (const k of ['body', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg']) sk[k].outerLayer.visible = show.outer;
    v.playerObject.backEquipment = player.cape && show.cape ? (pose === 'fly' ? 'elytra' : 'cape') : null;
  };
  const sync = useRef(syncLayers);
  sync.current = syncLayers;
  // both load their picture first and then reset the back item, so the switches go on again once each one lands
  useEffect(() => {
    const v = viewer.current;
    if (!v) return;
    for (const r of [v.loadSkin(skinSrc(player), { model: player.skin ? (player.slim ? 'slim' : 'default') : 'auto-detect' }), v.loadCape(player.cape || null)]) r?.then?.(() => sync.current(), () => {});
  }, [live, player]);
  useEffect(() => {
    const v = viewer.current;
    if (!v) return;
    v.animation = Object.assign(pose3d(POSES.find(p => p[0] === pose)![2], pose === 'run' ? 0.6 : 0.7), { paused });
    v.playerObject.rotation.y = pose === 'fly' ? -2.4 : -0.5; // flying tips the body flat, so it is seen from behind
  }, [live, pose]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (viewer.current?.animation) viewer.current.animation.paused = paused; }, [paused]);
  useEffect(syncLayers);

  const id = { dashed: player.uuid, raw: raw(player), ints: uuidInts(raw(player)) }[form];
  return (
    <ToolPage title="Skin Lookup" intro="Type a Java username to see the skin, save it or get the player’s head.">
      <Bench label="Skin lookup" className="sl" top={<>
        <form className="mb-cmdline" autoComplete="off" onSubmit={e => { e.preventDefault(); lookup(name); }}>
          <label className="mb-codebox"><span>Java username</span><input type="text" maxLength={16} spellCheck={false} autoCapitalize="none" placeholder="Notch" value={name} onChange={e => setName(e.target.value)} /></label>
          <button type="submit" className="mb-copy">Look up</button>
        </form>
        <div className="sl-under">
          {msg.text ? <p className={'mb-warn' + (msg.err ? '' : ' is-note')} role="status">{msg.text}</p>
            : <div className="mb-acts"><span>Try</span>{FAMOUS.map(p => <button key={p} type="button" data-player={p} onClick={() => { setName(p); lookup(p); }}>{p}</button>)}</div>}
        </div>
      </>} left={<>
        <div className="mb-stage sl-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/stone_bricks.png')})` } as CSSProperties}>
          {flat ? <img src={'https://mc-heads.net/body/' + raw(player) + '/320'} alt={player.name + '’s skin'} /> : <canvas ref={canvas} role="img" aria-label={player.name + '’s skin on a 3D player. Drag to turn.'} />}
          {!flat && <button type="button" className="mb-key" aria-label={paused ? 'Play' : 'Pause'} title={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true">{paused ? <path d="M7 4l12 8-12 8z" /> : <path d="M8 5v14M16 5v14" />}</svg></button>}
        </div>
        {!flat && <div className="mb-cmd"><Seg label="Pose" items={POSES.map(p => [p[0], p[1]] as const)} value={pose} pick={setPose} /></div>}
      </>}>
        <div>
          <div className="sl-who">
            <i style={{ backgroundImage: `url(https://mc-heads.net/avatar/${player.first ? player.name : raw(player)}/64)` }} />
            <h2>{player.name}<small>{player.slim ? 'Slim arms' : 'Classic arms'}{player.cape && ', with a cape'}</small></h2>
          </div>
          <div className="sl-files">
            <a className="mb-key" href={u('/minecraft/tools/skin-editor') + '?player=' + encodeURIComponent(player.name)}>Edit this skin</a>
            <a className="mb-key" href={skinSrc(player)} target="_blank" rel="noopener">Skin file</a>
            {player.cape && <a className="mb-key" href={player.cape} target="_blank" rel="noopener">Cape file</a>}
          </div>
        </div>
        {!flat && <Group title="Show">
          <Switch label="Hat layer" on={show.hat} set={hat => setShow({ ...show, hat })} />
          <Switch label="Jacket, sleeves and trousers" on={show.outer} set={outer => setShow({ ...show, outer })} />
          {player.cape && <Switch label="Cape" on={show.cape} set={cape => setShow({ ...show, cape })} />}
        </Group>}
        <Group title="Player head">
          <Command text={headCmd(ver, player.name)}>
            <Select label="Game version" value={ver} items={[[2, '1.20.5 and newer'], [1, '1.13 to 1.20.4'], [0, '1.8 to 1.12']]} pick={v => setVer(+v)} />
          </Command>
        </Group>
        <Group title="UUID">
          <Seg label="How it is written" items={[['dashed', 'Dashes'], ['raw', 'No dashes'], ['ints', 'Numbers']]} value={form} pick={setForm} />
          <Command text={id} label="UUID" long={false} />
          {form === 'ints' && <p className="mb-hint">Commands that look for a player or mob by UUID want it this way.</p>}
        </Group>
      </Bench>
      <Notes id="sk-wear" title="Put it on" list={[
        [itemPic('grass_block'), 'Java', 'In the launcher open Skins, press New skin and pick the file. It shows the next time you join.'],
        [itemPic('bedrock'), 'Bedrock', 'In the Dressing Room edit your character, open Classic skins, then Owned, and pick Choose new skin.'],
        [itemPic('name_tag'), 'Someone else’s skin', 'Save the skin file above and put it on the same way. Edit it first to make it your own.'],
      ]} />
    </ToolPage>
  );
}
