// /minecraft/java/commands: every command in app/data/mc/commands.json by kind, how to run one and who it can hit.
import { CopyBtn } from '../parts';
import { u } from '../core';
import { useCmdModal, type Cmd } from '../hub/parts';
import { TAGS, isLong } from './find';
import { JavaPage } from './JavaPage';
import { Find, None, Section, Steps, useFind, useList } from './parts';

interface Command extends Cmd { cat: string }
interface Data { commands: Command[] }

/** The commands, two across: what it does and Copy. The name shows it whole, with the versions it works in. */
export function CmdRows({ cmds, show }: { cmds: Cmd[]; show: (c: Cmd) => void }) {
  return (
    <div className="mr-cmds">
      {cmds.map(c => (
        <div key={c.name} className="mr-row">
          <span className="mr-slot"><img src={u(c.icon)} alt="" loading="lazy" /></span>
          <button type="button" className="mr-cmd" aria-label={'See the whole command: ' + c.name} onClick={() => show(c)}>
            <b>{c.name}</b><small>{c.note}</small>{isLong(c.cmd) && <em>Too long for chat, use a command block</em>}
          </button>
          <CopyBtn className="mr-key is-small" icon={null} text={c.cmd} aria-label={'Copy the command: ' + c.name} />
        </div>
      ))}
    </div>
  );
}

function CommandList() {
  const data = useList<Data>('commands');
  const tags = TAGS.commands;
  const { show, modal } = useCmdModal();
  const find = useFind(data && data.commands, c => [c.name, c.note, c.cmd, tags[c.cat]].join(' '), c => [c.cat]);
  return (
    <>
      <Find find={find} what="commands" tags={Object.entries(tags)} />
      {data === false ? <p className="mr-none">The commands did not load. Refresh the page to try again.</p>
        : data && !find.found.length ? <None what="commands" find={find} />
          : Object.entries(tags).map(([k, label]) => {
            const cmds = find.found.filter(c => c.cat === k);
            return cmds.length > 0 && <section key={k} className="mr-group" aria-label={label}><header className="mr-head"><div><h2>{label}</h2></div></header><CmdRows cmds={cmds} show={show} /></section>;
          })}
      {!data && data !== false && <div className="mr-cmds" aria-busy="true">{Array.from({ length: 24 }, (_, i) => <div key={i} className="mr-row" />)}</div>}
      {modal}
    </>
  );
}

const WHO = [['@p', 'The nearest player'], ['@s', 'You, when you type it'], ['@a', 'Every player'], ['@r', 'One random player'], ['@e', 'Everything: players, mobs, items'], ['@n', 'The nearest thing of any kind']];

export function Commands() {
  return (
    <JavaPage title="Commands" art="/minecrafticons/commands.jpeg" line="Copy one, paste it into chat, press Enter. A name opens the whole command and the versions it works in.">
      <CommandList />
      <Section title="Run a command">
        <Steps steps={[
          ['Allow commands', 'Turn it on when you make the world. In one you’re playing: Esc, Open to LAN, Allow Commands on, Start LAN World.'],
          ['Paste it into chat', 'Press T, paste, press Enter. Chat takes 256 characters.'],
          ['Too long? Use a block', <>Place a command block, paste it in, then push a button beside it.
            <span className="mr-paste"><code>/give @p command_block</code><CopyBtn className="mr-key is-small" icon={null} text="/give @p command_block" aria-label="Copy the command for a command block" /></span></>],
        ]} />
      </Section>
      <Section title="Who it hits" note="Swap the @ part of a command to change it.">
        <dl className="mr-box mr-defs">{WHO.map(([k, text]) => <div key={k}><dt><code>{k}</code></dt><dd>{text}</dd></div>)}</dl>
      </Section>
    </JavaPage>
  );
}
