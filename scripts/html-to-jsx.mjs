#!/usr/bin/env node
// A starting point for rebuilding an old page by hand: turns the old body
// markup (.legacy/content/<page>.html) into JSX with React's attribute names,
// so the static part of a page can be pasted into a component and the moving
// parts wired up after. A helper for the conversion, not part of the app.
//
// Usage: node scripts/html-to-jsx.mjs .legacy/content/valorant__ranks.html > /tmp/ranks.jsx

import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const html = fs.readFileSync(process.argv[2], 'utf8');
const { document, Node } = new JSDOM(`<body>${html}</body>`).window;

const RENAME = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', autofocus: 'autoFocus', spellcheck: 'spellCheck',
  inputmode: 'inputMode', novalidate: 'noValidate', contenteditable: 'contentEditable', crossorigin: 'crossOrigin',
  colspan: 'colSpan', rowspan: 'rowSpan', enterkeyhint: 'enterKeyHint', srcset: 'srcSet', datetime: 'dateTime',
  'xlink:href': 'xlinkHref', viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio',
};
const BOOL = new Set(['hidden', 'disabled', 'checked', 'selected', 'readonly', 'novalidate', 'multiple', 'open', 'required', 'autofocus', 'defer', 'async']);
const VOID = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const INLINE = new Set(['a', 'abbr', 'b', 'button', 'code', 'em', 'i', 'img', 'input', 'kbd', 'label', 'output', 'select', 'small', 'span', 'strong', 'sub', 'sup', 'svg', 'textarea', 'time', 'u']);
const camel = s => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

const attrName = (el, n) => {
  if (RENAME[n]) return RENAME[n];
  if (n.startsWith('data-') || n.startsWith('aria-')) return n;
  if (el.namespaceURI === 'http://www.w3.org/2000/svg' && n.includes('-')) return camel(n);
  return n;
};
const styleObj = css => '{{ ' + css.split(';').map(x => x.trim()).filter(Boolean).map(d => {
  const i = d.indexOf(':');
  const k = d.slice(0, i).trim();
  const v = d.slice(i + 1).trim();
  return `${k.startsWith('--') ? JSON.stringify(k) : camel(k)}: ${JSON.stringify(v)}`;
}).join(', ') + ' }}';
const text = t => t.replace(/[{}<>]/g, c => `{'${c}'}`).replace(/ /g, "{'\\u00a0'}");

function out(node, pad) {
  if (node.nodeType === Node.COMMENT_NODE) return `${pad}{/*${node.data.replace(/\*\//g, '* /')}*/}\n`;
  if (node.nodeType === Node.TEXT_NODE) {
    // HTML keeps one space between inline neighbours; JSX drops whitespace at line ends, so say it.
    // (Only ASCII whitespace: a no-break space is content.)
    const inl = n => n && n.nodeType === Node.ELEMENT_NODE && INLINE.has(n.localName);
    const prev = node.previousSibling, next = node.nextSibling;
    const body = node.data.replace(/^[ \t\n\r]+|[ \t\n\r]+$/g, '');
    if (!body) return prev && next && (inl(prev) || inl(next)) ? pad + "{' '}\n" : '';
    const lead = inl(prev) && /^[ \t\n\r]/.test(node.data) ? "{' '}" : '';
    const trail = inl(next) && /[ \t\n\r]$/.test(node.data) ? "{' '}" : '';
    return pad + lead + text(body.replace(/[ \t\n\r]+/g, ' ')) + trail + '\n';
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  const tag = node.localName;
  const attrs = [...node.attributes].map(a => {
    const n = attrName(node, a.name);
    if (a.name === 'style') return `style=${styleObj(a.value)}`;
    if (BOOL.has(a.name) && (a.value === '' || a.value === a.name)) return n;
    if (/^on/.test(a.name)) return `/* ${a.name}: ${a.value.replace(/\*\//g, '* /')} */`;
    return `${n}=${JSON.stringify(a.value)}`;
  });
  const open = `<${tag}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  if (VOID.has(tag) || !node.childNodes.length) return `${pad}${open} />\n`;
  const inner = [...node.childNodes].map(c => out(c, pad + '  ')).join('');
  if (!inner.includes('\n', inner.indexOf('\n') + 1) && !/^\s*</.test(inner)) return `${pad}${open}>${inner.trim()}</${tag}>\n`;
  return `${pad}${open}>\n${inner}${pad}</${tag}>\n`;
}

process.stdout.write('<>\n' + [...document.body.childNodes].map(n => out(n, '  ')).join('') + '</>\n');
