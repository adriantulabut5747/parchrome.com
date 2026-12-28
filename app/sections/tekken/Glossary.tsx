// The words, in plain English, and the little icons Tekken 8 puts next to its moves.
import { useState } from 'react';
import { ICONS } from './data';
import { GROUPS } from './glossary.data';
import { Find, Page, useGame } from './Page';
import { Cmd, pic, show } from './parts';

export function Glossary() {
  const game = useGame(), [q, setQ] = useState(''), n = q.trim().toLowerCase();
  const groups = GROUPS.map(([name, terms]) => [name, terms.filter(t => (!t.only || t.only === game) && (!n || `${t.word} ${t.text}`.toLowerCase().includes(n))).sort((a, b) => (n ? +b.word.toLowerCase().includes(n) - +a.word.toLowerCase().includes(n) : 0))] as const).filter(g => g[1].length);
  const icons = game === '8' ? ICONS.filter(i => !n || `${i[1]} ${i[2]}`.toLowerCase().includes(n)) : [], id = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-');
  return (
    <Page id="glossary" both pad line="What people mean when they say electric, whiff or oki. One plain sentence each.">
      <Find q={q} setQ={setQ} label="Find a word" hint="Find a word, like punish" />
      {!n && <nav className="gl-nav" aria-label="Groups">{[...groups.map(g => g[0]), ...(icons.length ? ['Move icons'] : [])].map(name => <button key={name} type="button" onClick={() => show(document.getElementById(id(name)))}>{name}</button>)}</nav>}
      {groups.map(([name, terms]) => (
        <section key={name} className="gl" id={id(name)}>
          <h2 className="tk-h2">{name}</h2>
          <dl className="tk-box">{terms.map(t => <div key={t.word}><dt>{t.word}{t.cmd && <Cmd cmd={t.cmd} />}</dt><dd>{t.text}</dd></div>)}</dl>
        </section>
      ))}
      {icons.length > 0 && <section className="gl" id="move-icons"><h2 className="tk-h2">Move icons</h2><p className="tp-lead">Tekken 8 puts these next to moves in the move list.</p>
        <ul className="ic">{icons.map(([k, name, line]) => <li key={k}><img src={pic('icon', k)} alt="" width="46" height="46" loading="lazy" /><p><b>{name}</b>{line}</p></li>)}</ul></section>}
      {!groups.length && !icons.length && <p className="tp-none">“{q.trim()}” isn’t in here. Try a shorter word.</p>}
    </Page>
  );
}
