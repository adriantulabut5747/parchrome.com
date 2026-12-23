// /minecraft/java/commands: every command from /mc-commands.json in one terminal per category,
// with a search and category chips, then where to paste them and the target selectors.
import { useState } from 'react';
import { CopyBtn } from '../parts';
import { Chips, Empty, Fail, SearchBar, TermRow, useCmdModal, useJson, type Cmd } from '../hub/parts';
import { JavaPage } from './JavaPage';

interface Command extends Cmd { cat: string; home?: number }
interface Data { categories: { key: string; label: string; sub: string }[]; commands: Command[] }

const hay = (c: Command) => (c.name + ' ' + c.tag + ' ' + c.note + ' ' + c.cmd).toLowerCase();

function CommandList() {
  const data = useJson<Data>('/mc-commands.json');
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');
  const { show, modal } = useCmdModal();
  const list = data ? data.commands : [];
  const cats = data ? data.categories.filter(c => list.some(x => x.cat === c.key)) : [];
  const needle = q.trim().toLowerCase();
  const hit = (c: Command) => !needle || hay(c).includes(needle);
  const n = (key: string) => list.filter(x => x.cat === key && hit(x)).length;
  const total = cats.reduce((t, c) => t + n(c.key), 0);
  const shown = active === 'all' ? total : n(active);
  return (
    <>
      <Bar q={q} setQ={setQ} count={!data ? '' : shown === list.length ? list.length + ' commands' : shown + ' of ' + list.length + ' commands'} />
      <Chips id="cmdChips" label="Filter commands" attr="cat" active={active} onPick={setActive}
        chips={!data ? [] : [{ key: 'all', label: 'All', n: total }, ...cats.map(c => ({ key: c.key, label: c.label, n: n(c.key), disabled: !n(c.key) && active !== c.key }))]} />
      <div id="cmdGroups">
        {data === false && <Fail what="command list" />}
        {cats.map(c => (
          <section key={c.key} className="mch-pgroup" id={'cat-' + c.key} aria-labelledby={'cat-' + c.key + '-t'} hidden={!(active === 'all' || active === c.key) || !n(c.key)}>
            <header className="mch-pgroup-head"><h4 id={'cat-' + c.key + '-t'}>{c.label}<span data-n="">{n(c.key)}</span></h4><p>{c.sub}</p></header>
            <ul className="mch-term mch-term-list">
              {list.filter(x => x.cat === c.key).map(x => <TermRow key={x.name} c={x} onOpen={show} hidden={!hit(x)} />)}
            </ul>
          </section>
        ))}
      </div>
      <Empty id="cmd" noun="commands" q={q} hidden={!data || shown > 0} onReset={() => { setQ(''); setActive('all'); }} />
      {modal}
    </>
  );
}

const Bar = ({ q, setQ, count }: { q: string; setQ: (v: string) => void; count: string }) => (
  <SearchBar id="cmdFind" label="Search commands" placeholder="Sword, horse, effect" value={q} onChange={setQ} countId="cmdCount" count={count} />
);

export function Commands() {
  return (
    <JavaPage title="Commands">
      <div className="mch-ch mch-ch--surface" id="ch-commands" role="region" aria-label="Commands">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-commands" aria-labelledby="mc-commands-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-commands-t">
                  Curated{' '}
                  <em>commands.</em>
                </h3>
                <p className="mch-sec-sub">Ready-made commands that work in vanilla, no mods needed. Copy one into chat; the long ones go in a command block. Click a name to see it whole.</p>
              </div>
            </header>
            <CommandList />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-cmdhelp" role="region" aria-label="Where to paste">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-paste" aria-labelledby="mc-paste-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-paste-t">
                  Where to{' '}
                  <em>paste.</em>
                </h3>
                <p className="mch-sec-sub">Commands only work with cheats on. Turn them on when you create the world, or in an open one: Esc, Open to LAN, Allow Commands: On, then Start LAN World.</p>
              </div>
            </header>
            <div className="mch-vs">
              <div className="mch-vs-col is-pick">
                <h4>Chat</h4>
                <ul>
                  <li>Press T, or / to open chat with the slash already typed.</li>
                  <li>Paste the command and press Enter.</li>
                  <li>Chat takes up to 256 characters. Anything longer is cut off and fails.</li>
                </ul>
              </div>
              <div className="mch-vs-col">
                <h4>Command block</h4>
                <ul>
                  <li>Get one with the command below, place it and right-click it.</li>
                  <li>Paste the command, then power the block with a button or lever, or set it to Always Active.</li>
                  <li>Holds up to 32,500 characters, so every command on this page fits.</li>
                </ul>
                <div className="mch-seedrow">
                  <code className="mch-seedval">/give @p command_block</code>
                  <div className="mch-seedacts">
                    <CopyBtn text="/give @p command_block" aria-label="Copy the command block command" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--solid mch-ch--cont" id="ch-selectors" role="region" aria-label="Target selectors">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-selectors" aria-labelledby="mc-selectors-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-selectors-t">
                  Target{' '}
                  <em>selectors.</em>
                </h3>
                <p className="mch-sec-sub">The @ part of a command decides who it hits. Swap it to change the target.</p>
              </div>
            </header>
            <div className="mch-sel">
              <dl className="mch-term mch-sel-list">
                <div>
                  <dt>
                    <code>@p</code>
                  </dt>
                  <dd>The nearest player. On your own, that is you.</dd>
                </div>
                <div>
                  <dt>
                    <code>@s</code>
                  </dt>
                  <dd>Whoever runs the command. In chat, that is you.</dd>
                </div>
                <div>
                  <dt>
                    <code>@a</code>
                  </dt>
                  <dd>Every player in the world.</dd>
                </div>
                <div>
                  <dt>
                    <code>@r</code>
                  </dt>
                  <dd>One random player.</dd>
                </div>
                <div>
                  <dt>
                    <code>@e</code>
                  </dt>
                  <dd>Every entity: players, mobs, items and more.</dd>
                </div>
                <div>
                  <dt>
                    <code>@n</code>
                  </dt>
                  <dd>The nearest entity of any kind.</dd>
                </div>
              </dl>
              <dl className="mch-term mch-sel-list">
                <div>
                  <dt>
                    <code>[type=zombie]</code>
                  </dt>
                  <dd>Only that kind of mob.</dd>
                </div>
                <div>
                  <dt>
                    <code>[limit=1,sort=nearest]</code>
                  </dt>
                  <dd>Just the closest one.</dd>
                </div>
                <div>
                  <dt>
                    <code>[distance=..10]</code>
                  </dt>
                  <dd>Only within 10 blocks.</dd>
                </div>
                <div>
                  <dt>
                    <code>[name=Steve]</code>
                  </dt>
                  <dd>Only things with that name.</dd>
                </div>
                <div>
                  <dt>
                    <code>[type=!player]</code>
                  </dt>
                  <dd>Everything except players.</dd>
                </div>
                <div>
                  <dt>
                    <code>@e[type=wolf,sort=nearest,limit=1]</code>
                  </dt>
                  <dd>Mixed together: the closest wolf. Immortal Wolf uses this.</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
