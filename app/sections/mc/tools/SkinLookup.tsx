// /minecraft/tools/skin-lookup. playerdb.co finds the account and hands back the official skin and
// cape files (textures.minecraft.net) and the arm model; skinview3d (jsDelivr, loaded when the stage
// nears the screen) draws it with the poses and layer switches. If the 3D viewer can't load, a flat
// render from mc-heads.net stands in. Below: the player head command and the UUID in three forms.
import { Fragment, useEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { u, reducedMotion } from '../core';

interface Player { name: string; uuid: string; skin: string; cape: string; slim: boolean; first?: boolean }
type Anim = { paused: boolean; speed: number };
type Viewer = {
  loadSkin(src: string, o: object): Promise<void> | void; loadCape(src: string | null): Promise<void> | void; setSize(w: number, h: number): void;
  zoom: number; fov: number; animation: Anim | null; controls: { enableZoom: boolean };
  playerObject: { rotation: { y: number }; backEquipment: string | null; skin: Record<string, { outerLayer: { visible: boolean } }> };
};
const POSES: [string, string, string][] = [['walk', 'Walk', 'WalkingAnimation'], ['run', 'Run', 'RunningAnimation'], ['idle', 'Stand', 'IdleAnimation'], ['wave', 'Wave', 'WaveAnimation'], ['fly', 'Elytra', 'FlyingAnimation']];
const PICKS = ['Notch', 'jeb_', 'Dinnerbone', 'Technoblade', 'Dream'];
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
    const t = (pl.properties || []).filter(x => x.name === 'textures')[0];
    const d = JSON.parse(atob(t.value));
    return !!(d.textures.SKIN.metadata && d.textures.SKIN.metadata.model === 'slim');
  } catch { return false; }
}
const https = (x: string) => (x ? String(x).replace(/^http:/, 'https:') : '');
const OUT = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" /></svg>;

export function SkinLookup() {
  const [player, setPlayer] = useState<Player>({ name: 'Notch', uuid: '069a79f4-44e9-4726-a5be-fca90e38aaf5', skin: '', cape: '', slim: false, first: true });
  const [pose, setPose] = useState('walk');
  const [show, setShow] = useState({ hat: true, outer: true, cape: true });
  const [ver, setVer] = useState(2);
  const [msg, setMsg] = useState({ text: '', err: false });
  const [busy, setBusy] = useState(false);
  const [flat, setFlat] = useState(false);
  const [paused, setPaused] = useState<boolean | null>(null); // null until the viewer runs: the markup says playing
  const [name, setName] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [live, setLive] = useState(false); // the viewer is up

  const lookup = (n: string, quiet = false) => {
    n = n.trim();
    if (!NAME_OK.test(n)) { setMsg({ text: 'Java usernames are 3 to 16 letters, numbers or underscores.', err: true }); return; }
    if (!quiet) setMsg({ text: 'Looking up ' + n + '…', err: false });
    setBusy(true);
    fetch('https://playerdb.co/api/player/minecraft/' + encodeURIComponent(n))
      .then(r => r.json().then(d => ({ ok: r.ok, d })))
      .then(res => {
        const pl = res.d && res.d.data && res.d.data.player;
        if (!res.ok || !pl) { setMsg({ text: 'No Java account is called ' + n + '. Check the spelling.', err: true }); return; }
        setMsg({ text: '', err: false });
        setPlayer({ name: pl.username, uuid: pl.id, skin: https(pl.skin_texture), cape: https(pl.cape_texture), slim: slimOf(pl) });
      })
      .catch(() => { if (!quiet) setMsg({ text: 'The player lookup did not answer. Try again in a moment.', err: true }); })
      .then(() => setBusy(false));
  };

  // ---- the 3D viewer, booted once the stage is near the screen; the markup starts on Notch, fetched
  // once so the cape and arm model are real ----
  useEffect(() => {
    const cv = canvas.current!, st = stage.current!;
    let gone = false, ro: ResizeObserver | null = null;
    const boot = () => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js';
      s.onload = () => {
        if (gone) return;
        try {
          const v = (viewer.current = new window.skinview3d!.SkinViewer({ canvas: cv, width: st.clientWidth, height: st.clientHeight }) as unknown as Viewer);
          v.zoom = 0.82;
          v.fov = 40;
          v.controls.enableZoom = false;
          // OrbitControls sets touch-action: none, which traps phone scrolling on the model.
          // pan-y gives vertical swipes back to the page.
          cv.style.touchAction = 'pan-y';
          setPaused(reducedMotion());
          setLive(true);
          ro = new ResizeObserver(() => v.setSize(st.clientWidth, st.clientHeight));
          ro.observe(st);
        } catch { setFlat(true); }
      };
      s.onerror = () => setFlat(true);
      document.head.appendChild(s);
    };
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(en => { if (en[0].isIntersecting) { io!.disconnect(); boot(); } }, { rootMargin: '600px 0px' });
      io.observe(st);
    } else boot();
    lookup('Notch', true);
    return () => { gone = true; io?.disconnect(); ro?.disconnect(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Back item: the cape, or an elytra while gliding. The game paints the elytra with the player's
  // cape, so without a cape there is nothing to draw.
  const syncLayers = () => {
    const v = viewer.current;
    if (!v) return;
    const sk = v.playerObject.skin;
    sk.head.outerLayer.visible = show.hat;
    for (const k of ['body', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg']) sk[k].outerLayer.visible = show.outer;
    v.playerObject.backEquipment = player.cape && show.cape ? (pose === 'fly' ? 'elytra' : 'cape') : null;
  };
  // textures: both load the image first and then reset the back item, so the switches are
  // re-applied once each one lands. loadCape(null) clears.
  useEffect(() => {
    const v = viewer.current;
    if (!v) return;
    for (const r of [v.loadSkin(skinSrc(player), { model: player.skin ? (player.slim ? 'slim' : 'default') : 'auto-detect' }), v.loadCape(player.cape || null)]) {
      if (r && r.then) r.then(syncLayers, () => {});
    }
  }, [live, player]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const v = viewer.current;
    if (!v) return;
    v.animation = new (window.skinview3d as unknown as Record<string, new () => Anim>)[POSES.find(p => p[0] === pose)![2]]();
    v.animation.speed = pose === 'run' ? 0.6 : 0.7;
    v.animation.paused = !!paused;
    // Gliding tips the body flat; a higher camera angle keeps it readable.
    v.playerObject.rotation.y = pose === 'fly' ? -2.4 : -0.5;
  }, [live, pose]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (viewer.current?.animation && paused !== null) viewer.current.animation.paused = paused; }, [paused]);
  useEffect(syncLayers);

  const r = player.first ? player.name : raw(player);
  const cmd = headCmd(ver, player.name);
  const ids = { dashed: player.uuid, raw: raw(player), ints: uuidInts(raw(player)) };
  const playing = paused === null ? true : !paused;
  return (
    <ToolPage title="Skin" sub="Lookup.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Skin lookup">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Find a{' '}<em>player.</em></h3>
                <p className="mch-sec-sub">Type any username, or pick a famous skin to start.</p>
              </div>
            </header>
            <div className="mch-skin">
              <div className="mch-skin-stage" ref={stage}>
                <canvas id="skinCanvas" aria-label="3D view of the skin. Drag to turn it." ref={canvas} hidden={flat} />{' '}
                <img className="mch-skin-flat" id="skinFlat" alt="" hidden={!flat} src={flat ? 'https://mc-heads.net/body/' + raw(player) + '/320' : undefined} />{' '}
                <button type="button" className="mch-skin-play" id="skinPlay" aria-pressed={playing} aria-label={playing ? 'Pause the animation' : 'Play the animation'} hidden={flat}
                  onClick={() => { if (viewer.current?.animation) setPaused(p => !p); }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M8 5v14M16 5v14" /> : <path d="M7 4l12 8-12 8z" />}</svg>
                </button>{' '}
                <span className="mch-skin-tip">Drag to turn</span>
              </div>
              <div className="mch-skin-side">
                <form className="mch-skin-form" id="skinForm" autoComplete="off" aria-busy={busy || undefined} onSubmit={e => { e.preventDefault(); lookup(name); }}>
                  <label className="mch-skin-label" htmlFor="skinInput">Java username</label>{' '}
                  <div className="mch-skin-field">
                    <input id="skinInput" type="text" inputMode="text" maxLength={16} spellCheck="false" autoCapitalize="none" placeholder="Notch" pattern="[A-Za-z0-9_]{3,16}" required value={name} onChange={e => setName(e.target.value)} />{' '}
                    <button type="submit" className="mch-skin-go">Look up<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
                  </div>
                  <p className={'mch-skin-msg' + (msg.err ? ' is-error' : '')} id="skinMsg" role="status">{msg.text}</p>
                </form>
                <div className="mch-skin-picks" aria-label="Try a famous skin">
                  {PICKS.map(p => <button key={p} type="button" data-player={p} onClick={() => { setName(p); lookup(p); }}>{p}</button>)}
                </div>
                <dl className="mch-skin-card skl-card" id="skinCard">
                  <div className="mch-skin-who">
                    <img id="skinAvatar" src={'https://mc-heads.net/avatar/' + r + '/64'} alt="" width="48" height="48" />
                    <div><dt>Player</dt><dd id="skinName">{player.name}</dd></div>
                  </div>
                  <div><dt>Arms</dt><dd className="skl-val" id="skinModel">{player.slim ? 'Slim' : 'Classic'}</dd></div>
                  <div>
                    <dt>Cape</dt>
                    <dd className="skl-val skl-cape-val"><i className="skl-cape" id="skinCapeSw" hidden={!player.cape} style={player.cape ? { backgroundImage: 'url("' + player.cape + '")' } : undefined} /><span id="skinCape">{player.cape ? 'Official Mojang cape' : 'None'}</span></dd>
                  </div>
                </dl>
                <div className="skl-ctl" hidden={flat}>
                  <h4 className="mct-label">Pose</h4>
                  <div className="mch-chips" id="skinPose" role="group" aria-label="Pose">
                    {POSES.map(([id, label], i) => <Fragment key={id}>{i ? ' ' : null}<button type="button" className="mch-chip" data-pose={id} aria-pressed={pose === id} onClick={() => setPose(id)}>{label}</button></Fragment>)}
                  </div>
                </div>
                <div className="skl-ctl" hidden={flat}>
                  <h4 className="mct-label">Show</h4>
                  <div className="mch-chips" id="skinShow" role="group" aria-label="Show layers">
                    {([['hat', 'Hat layer'], ['outer', 'Jacket and sleeves'], ['cape', 'Cape']] as ['hat' | 'outer' | 'cape', string][]).map(([k, label], i) => <Fragment key={k}>{i ? ' ' : null}<button type="button" className="mch-chip" data-part={k} aria-pressed={show[k]} disabled={k === 'cape' && !player.cape} onClick={() => setShow(x => ({ ...x, [k]: !x[k] }))}>{label}</button></Fragment>)}
                  </div>
                </div>
                <div className="skl-files">
                  <a className="mch-more" id="skinFile" href={skinSrc(player)} target="_blank" rel="noopener">Skin file (PNG){OUT}</a>{' '}
                  <a className="mch-more" id="skinEdit" href={u('/minecraft/tools/skin-editor') + '?player=' + encodeURIComponent(player.name)}>Edit this skin<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>{' '}
                  <a className="mch-more" id="skinCapeFile" href={player.cape || '#'} target="_blank" rel="noopener" hidden={!player.cape}>Cape file (PNG){OUT}</a>
                </div>
              </div>
            </div>
          </section>
          <section className="mch-sec" id="mc-skin-cmds" aria-labelledby="mc-skin-cmds-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-skin-cmds-t">Use it in{' '}<em>commands.</em></h3>
                <p className="mch-sec-sub">The head and the UUID of{' '}<b id="skinCmdName">{player.name}</b>, ready to paste.</p>
              </div>
            </header>
            <div className="skl-cmds">
              <div className="skl-box">
                <h4 className="mct-label">Player head</h4>
                <div className="mch-chips" id="skinVer" role="group" aria-label="Game version">
                  {([[2, '1.20.5 and newer'], [1, '1.13 – 1.20.4'], [0, '1.8 – 1.12']] as [number, string][]).map(([v, label], i) => <Fragment key={v}>{i ? ' ' : null}<button type="button" className="mch-chip" data-ver={v} aria-pressed={ver === v} onClick={() => setVer(v)}>{label}</button></Fragment>)}
                </div>
                <div className="mch-term mct-term">
                  <code className="mct-code" id="skinCode">{cmd}</code>{' '}
                  <div className="mct-term-foot">
                    <span className="mct-meta">One head, given to the nearest player</span>{' '}
                    <CopyBtn id="skinCmd" text={cmd} aria-label="Copy the head command" />
                  </div>
                </div>
                <p className="mct-note">The head is tied to the name. If the player changes skin, the head shows the new one the next time the world loads.</p>
              </div>
              <div className="skl-box">
                <h4 className="mct-label">UUID</h4>
                <ul className="skl-uuids" id="skinUuids">
                  {([['dashed', 'With dashes', 'with dashes'], ['raw', 'No dashes', 'without dashes'], ['ints', 'Int array', 'as an int array']] as ['dashed' | 'raw' | 'ints', string, string][]).map(([f, k, aria]) => (
                    <li key={f}><span className="skl-uuid-k">{k}</span><code data-fmt={f}>{ids[f]}</code><CopyBtn text={ids[f]} aria-label={'Copy the UUID ' + aria} /></li>
                  ))}
                </ul>
                <p className="mct-note">NBT stores a player's UUID as this int array from 1.16 on, so commands that match one by UUID need it, for example{' '}<code>{'@e[nbt={UUID:[I;…]}]'}</code>.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
