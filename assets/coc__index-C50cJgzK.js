import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t}from"./components-VCWsMfgv.js";import{t as n}from"./rebase-Db2_PDkp.js";import{K as r}from"./utils-qATIkrIa.js";import{t as i}from"./articles-Cm69885n.js";import{i as a}from"./paths-CmF7jUWv.js";import{t as o}from"./jsx-runtime-DsDUoChv.js";import{r as s}from"./lib-Df39HVut.js";import{A as c,B as l,F as u,H as d,I as f,L as p,M as m,N as h,P as g,R as _,U as ee,V as te,c as v,d as ne,j as re,l as ie,m as y,n as b,o as ae,p as oe,r as se,u as ce,z as le}from"./core-1Rsu-4CD.js";import{t as ue}from"./page-BaIc5HfR.js";import{t as de}from"./TabPage-BYkPjbuX.js";var x=e(r(),1),S=o(),C=i.articles.filter(e=>e.game===`coc`&&e.status===`live`);function fe(){let[e,t]=(0,x.useState)(C);return(0,x.useEffect)(()=>t(C.map(e=>({a:e,at:Math.random()})).sort((e,t)=>e.at-t.at).map(e=>e.a)),[]),(0,S.jsxs)(`section`,{className:`cpg`,id:`coc-articles`,"aria-labelledby":`cpgT`,children:[(0,S.jsxs)(`header`,{children:[(0,S.jsx)(`h2`,{id:`cpgT`,children:`Clash guides`}),(0,S.jsxs)(`a`,{className:`art-all`,href:a(`/articles/coc/`),children:[`All articles`,(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]}),(0,S.jsx)(`ul`,{children:e.map(e=>(0,S.jsx)(`li`,{children:(0,S.jsxs)(`a`,{href:a(`/articles/coc/${e.id}`),children:[(0,S.jsx)(`img`,{src:a(e.image),alt:``,width:800,height:450,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`span`,{children:[(0,S.jsx)(`h3`,{children:e.title}),(0,S.jsxs)(`small`,{children:[e.category,`, `,e.read,` min read`]})]})]})},e.id))})]})}var w=[{slug:`player-tracker`,name:`Player Tracker`,short:`Tracker`,line:`Search any player or clan, live from the game.`,tip:`Type any #tag to see that player’s profile, live from the game. Yes, you can check your rival. I won’t tell.`,icon:`/clashofclans/leagues/legend.webp`,shot:`/icons/home/tracker-ranks.webp`},{slug:`army-maker`,name:`Army Maker`,short:`Army Maker`,line:`Build an army for TH8 to TH18, open it in game.`,tip:`Tap units into your camps, then open the army straight in Clash. Fewer misclicks than training by hand.`,icon:`/clashofclans/coctools/army-camp.webp`,shot:`/icons/home/army-maker.webp`},{slug:`equipment`,name:`Equipment Library`,short:`Equipment`,line:`Compare stats and ore costs for all 44 hero items.`,tip:`All 44 hero items, with their stats at every level and the ore each one costs. My Eternal Tome is in there, naturally.`,icon:`/clashofclans/coctools/units/fireball.webp`,shot:`/clashofclans/home/tools/equipment.webp`},{slug:`damage-calculator`,name:`Damage Calculator`,short:`Damage`,line:`See what spells and equipment do to any building.`,tip:`Pick your spells and see what’s left of every building. Check it before you spend four Lightnings on one Cannon.`,icon:`/clashofclans/buildings/monolith/1.webp`,shot:`/clashofclans/home/tools/damage-calculator.webp`},{slug:`legend-tracker`,name:`Legend Tracker`,short:`Legends`,line:`Follow every Legend attack and defense of the day.`,tip:`Type a Legend player’s tag to see every attack and defense of their day. It refreshes itself every few minutes.`,icon:`/icons/legend-trophy.webp`,shot:`/clashofclans/home/tools/legend-tracker.webp`},{slug:`war-planner`,name:`War Planner`,short:`War Plan`,line:`Assign every attacker a target, then share the plan.`,tip:`Give every attacker a target, then send the plan to your clan. No more three people hitting number one.`,icon:`/icons/war-planner.webp`,shot:`/icons/home/tracker.webp`},{slug:`leaderboards`,name:`Leaderboards`,short:`Top 200`,line:`Check this week’s top 200 in PH and the world.`,tip:`This week’s top 200 in the world and in the Philippines, with how far each one moved since yesterday.`,icon:`/icons/leaderboards.webp`,shot:`/clashofclans/home/tools/leaderboards.webp`},{slug:`walls`,name:`Wall Calculator`,short:`Walls`,line:`Count wall costs with Hammer Jam savings.`,tip:`Pick your walls’ level, the level you want and how many. It counts the gold, Hammer Jam discount included.`,icon:`/clashofclans/coctools/walls/wall-18.webp`,shot:`/clashofclans/home/tools/walls.webp`},{slug:`tier-list`,name:`Clash Tier List`,short:`Tier List`,line:`Rank anything in Clash from S to F, then share it.`,tip:`Drag troops or equipment into S to F, then share the link or save the picture. Put me in S, please.`,icon:`/clashofclans/coctools/units/dragon.webp`,shot:`/clashofclans/home/tools/tier-list.webp`},{slug:`slang`,name:`Glossary`,short:`Glossary`,line:`Look up Clash slang and terms in plain English.`,tip:`Every word you’ll hear in clan chat and war, in plain English. Even “kiting”, which I do daily.`,icon:`/icons/Book_of_Everything.webp`,shot:`/clashofclans/home/tools/slang.webp`}],T=e=>`/coc/tools/${e.slug}`,E=()=>(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})}),D=({className:e})=>(0,S.jsxs)(`div`,{className:e,"aria-hidden":`true`,children:[(0,S.jsx)(`img`,{src:`/clashofclans/coctools/wardendragon-tight.webp`,alt:``,width:`339`,height:`414`,loading:`lazy`,decoding:`async`}),(0,S.jsx)(`span`,{className:`t18-band-fx`,children:Array.from({length:8},(e,t)=>(0,S.jsx)(`span`,{className:`t18-ember`},t))})]}),O=()=>(0,S.jsxs)(`h2`,{className:`lob-title`,id:`ptTitle`,children:[`Parchrome`,` `,(0,S.jsx)(`em`,{children:`tools.`})]}),pe=()=>(0,S.jsxs)(`a`,{className:`art-all`,href:`/coc/tools/`,children:[`All tools`,(0,S.jsx)(E,{})]});function me(){let[e,t]=(0,x.useState)(0),n=(0,x.useRef)(!1);(0,x.useEffect)(()=>{n.current=matchMedia(`(hover: none)`).matches},[]);let r=r=>i=>{n.current&&r!==e&&(i.preventDefault(),t(r))},i=w[e];return(0,S.jsx)(`section`,{className:`ptA`,id:`clash-tools`,"aria-labelledby":`ptTitle`,children:(0,S.jsxs)(`div`,{className:`ptA-in`,children:[(0,S.jsxs)(`header`,{className:`ptA-head`,children:[(0,S.jsx)(O,{}),(0,S.jsx)(`p`,{className:`ptA-sub`,children:`Built on the game’s own numbers, free and nothing to install. Pick a slot to see the tool.`})]}),(0,S.jsxs)(`div`,{className:`ptA-guide`,children:[(0,S.jsxs)(`p`,{className:`ptA-say`,"aria-live":`polite`,children:[(0,S.jsx)(`b`,{children:`Grand Warden`}),(0,S.jsx)(`span`,{children:i.tip},e)]}),(0,S.jsx)(D,{className:`ptA-fig`})]}),(0,S.jsx)(`div`,{className:`ptA-stage`,children:w.map((t,n)=>(0,S.jsxs)(`div`,{className:`ptA-view`+(n===e?` is-on`:``),"aria-hidden":n!==e,children:[(0,S.jsx)(`img`,{className:`ptA-shot`,src:t.shot,alt:``,width:`1280`,height:`720`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`div`,{className:`ptA-foot`,children:[(0,S.jsx)(`span`,{className:`ptA-key`,children:(0,S.jsx)(`img`,{src:t.icon,alt:``,width:`32`,height:`32`,loading:`lazy`,decoding:`async`})}),(0,S.jsxs)(`span`,{className:`ptA-copy`,children:[(0,S.jsx)(`b`,{children:t.name}),(0,S.jsx)(`span`,{children:t.line})]}),(0,S.jsxs)(`a`,{className:`ptA-open`,href:T(t),tabIndex:n===e?0:-1,children:[`Open`,(0,S.jsx)(E,{})]})]})]},t.slug))}),(0,S.jsxs)(`ol`,{className:`ptA-bar`,"aria-label":`Clash tools`,children:[w.map((n,i)=>(0,S.jsx)(`li`,{children:(0,S.jsxs)(`a`,{className:`ptA-slot`+(i===e?` is-on`:``),href:T(n),"aria-label":n.name,onMouseEnter:()=>t(i),onFocus:()=>t(i),onClick:r(i),children:[(0,S.jsx)(`img`,{src:n.icon,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,S.jsx)(`span`,{children:n.short})]})},n.slug)),(0,S.jsx)(`li`,{children:(0,S.jsxs)(`a`,{className:`ptA-slot ptA-slot--all`,href:`/coc/tools/`,children:[(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z`})}),(0,S.jsx)(`span`,{children:`All tools`})]})})]})]})})}var[k,A,he,ge,..._e]=w;function ve(){return(0,S.jsxs)(`section`,{className:`ptB`,id:`clash-tools`,"aria-labelledby":`ptTitle`,children:[(0,S.jsxs)(`header`,{className:`ptB-head`,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(O,{}),(0,S.jsx)(`p`,{className:`ptB-sub`,children:`Built on the game’s own numbers. Free, no sign-up, nothing to install.`})]}),(0,S.jsx)(pe,{})]}),(0,S.jsxs)(`div`,{className:`ptB-grid`,children:[(0,S.jsxs)(`a`,{className:`ptB-t ptB-pt`,href:T(k),children:[(0,S.jsx)(`img`,{className:`ptB-pic`,src:`/icons/home/tracker-ranks.webp`,alt:``,width:`960`,height:`540`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`span`,{className:`ptB-copy`,children:[(0,S.jsx)(`b`,{children:k.name}),(0,S.jsx)(`span`,{children:k.line})]}),(0,S.jsxs)(`span`,{className:`ptB-go`,children:[`Look up a tag`,(0,S.jsx)(E,{})]})]}),(0,S.jsxs)(`a`,{className:`ptB-t ptB-am`,href:T(A),children:[(0,S.jsxs)(`span`,{className:`ptB-copy`,children:[(0,S.jsx)(`b`,{children:A.name}),(0,S.jsx)(`span`,{children:A.line})]}),(0,S.jsx)(`img`,{className:`ptB-tilt`,src:A.shot,alt:``,width:`720`,height:`405`,loading:`lazy`,decoding:`async`})]}),[he,ge].map(e=>(0,S.jsxs)(`a`,{className:`ptB-t ptB-mid ptB-`+e.slug,href:T(e),children:[(0,S.jsx)(`img`,{className:`ptB-art`,src:e.icon,alt:``,width:`96`,height:`96`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`span`,{className:`ptB-copy`,children:[(0,S.jsx)(`b`,{children:e.name}),(0,S.jsx)(`span`,{children:e.line})]})]},e.slug)),(0,S.jsxs)(`div`,{className:`ptB-t ptB-wd`,children:[(0,S.jsxs)(`p`,{className:`ptB-say`,children:[(0,S.jsx)(`b`,{children:`Grand Warden`}),`New here, Chief? Build your army first, then check what your spells do to their base.`]}),(0,S.jsx)(D,{className:`ptB-fig`})]}),_e.map(e=>(0,S.jsxs)(`a`,{className:`ptB-t ptB-sm ptB-`+e.slug,href:T(e),children:[(0,S.jsx)(`img`,{className:`ptB-ico`,src:e.icon,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`span`,{className:`ptB-copy`,children:[(0,S.jsx)(`b`,{children:e.name}),(0,S.jsx)(`span`,{children:e.line})]}),(0,S.jsx)(E,{})]},e.slug))]})]})}function ye(){return(0,S.jsx)(`section`,{className:`ptC`,id:`clash-tools`,"aria-labelledby":`ptTitle`,children:(0,S.jsxs)(`div`,{className:`ptC-in`,children:[(0,S.jsxs)(`header`,{className:`ptC-head`,children:[(0,S.jsx)(O,{}),(0,S.jsxs)(`div`,{className:`cv-say`,children:[(0,S.jsx)(`img`,{className:`cv-face`,src:`/images/coc/villager/face-flat.webp`,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`p`,{children:[(0,S.jsx)(`b`,{children:`Villager`}),`Free tools, Chief! No sign-up, nothing to install.`]})]})]}),(0,S.jsx)(`ol`,{className:`ptC-list`,children:w.map(e=>(0,S.jsx)(`li`,{children:(0,S.jsxs)(`a`,{className:`ptC-row`,href:T(e),children:[(0,S.jsx)(`img`,{src:e.icon,alt:``,width:`40`,height:`40`,loading:`lazy`,decoding:`async`}),(0,S.jsx)(`b`,{children:e.name}),(0,S.jsx)(`span`,{children:e.line}),(0,S.jsx)(E,{})]})},e.slug))}),(0,S.jsxs)(`a`,{className:`ptC-all`,href:`/coc/tools/`,children:[`See every tool on one page`,(0,S.jsx)(E,{})]})]})})}var j={a:me,b:ve,c:ye};function M(){let[e]=s(),[t,n]=(0,x.useState)(`c`);(0,x.useEffect)(()=>{let t=(e.get(`tools`)||`c`).toLowerCase();n(t in j?t:`c`)},[e]);let r=j[t];return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:N+(t===`b`?be:t===`c`?xe:P)}}),(0,S.jsx)(r,{})]})}var N=`
/* Each section answers to its own width, not the window's: next to the
   desktop nav it gets as little as ~530px at a 971px window. Sizes below are
   the section's: >=1050 full, 740-1049 narrow desktop, under 740 stacked. */
.ptA, .ptB, .ptC {
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
}
.ptA svg, .ptB svg, .ptC svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ptA-say, .ptB-say, .ptC-say {
  position: relative;
  margin: 0;
  padding: 10px 14px 11px;
  border: 2px solid var(--lb-edge);
  border-radius: 8px;
  background: var(--lb-box);
  box-shadow: var(--lb-shadow);
  font: 400 13.5px/1.5 'Sora', sans-serif;
  color: #d4d6da;
  text-wrap: pretty;
}
.ptA-say b, .ptB-say b, .ptC-say b {
  display: block;
  margin-bottom: 4px;
  font: 800 11.5px/1 'Sora', sans-serif;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lb-red-text);
}
.ptA-say span, .ptC-say span { font-family: inherit; display: block; animation: pt-line 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes pt-line { from { opacity: 0; transform: translateY(4px); } }
/* Warden boxes keep the picture's shape so the ember points land on him. */
.ptA-fig, .ptB-fig, .ptC-fig { position: relative; aspect-ratio: 339 / 414; pointer-events: none; }
.ptA-fig img, .ptB-fig img, .ptC-fig img {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 16px 22px rgba(0, 0, 0, 0.6));
  transform-origin: 50% 100%;
  animation: pt-breathe 4.2s ease-in-out infinite alternate;
}
.ptA-fig .t18-band-fx, .ptB-fig .t18-band-fx, .ptC-fig .t18-band-fx { height: 100%; }
@keyframes pt-breathe { to { transform: scale(1.01, 1.02); } }
@media (prefers-reduced-motion: reduce) {
  .ptA-fig img, .ptB-fig img, .ptC-fig img, .ptA-say span, .ptC-say span { animation: none; }
}
.ptA-sub, .ptB-sub, .ptC-sub {
  max-width: 520px;
  margin: 12px 0 0;
  font: 400 15.5px/1.6 'Sora', sans-serif;
  color: #a3a7ae;
  text-wrap: pretty;
}
@media (max-width: 970px) {
  .ptA-sub, .ptB-sub, .ptC-sub { font-size: 14px; }
}
`,P=`
.ptA { padding: 88px 0 96px; }
.ptA-in {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  grid-template-areas: 'head head' 'guide stage' 'bar bar';
  column-gap: 28px;
  margin: 0 var(--coc-side);
}
.ptA-head { grid-area: head; margin-bottom: 32px; }
.ptA-guide {
  grid-area: guide;
  position: relative;
  z-index: 2; /* his boots go over the bar's top edge */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: -30px;
}
.ptA-say { display: flex; flex-direction: column; justify-content: center; align-self: stretch; min-height: 132px; box-sizing: border-box; }
.ptA-say::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  border: solid var(--lb-edge);
  border-width: 0 2px 2px 0;
  background: var(--lb-box);
  transform: rotate(45deg);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}
.ptA-fig { height: 296px; } /* fills the column under his bubble; under the file's 414px */

.ptA-stage {
  grid-area: stage;
  display: grid;
  overflow: hidden;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-box);
  box-shadow: var(--lb-shadow);
}
.ptA-view {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.22s ease, visibility 0s 0.22s;
}
.ptA-view.is-on { opacity: 1; visibility: visible; transition: opacity 0.22s ease; }
.ptA-shot {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: left top;
  border-bottom: 2px solid var(--lb-edge);
}
.ptA-view.is-on .ptA-shot { animation: ptA-in 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes ptA-in { from { transform: scale(1.03); filter: brightness(0.7); } }
.ptA-foot { display: flex; align-items: center; gap: 14px; padding: 14px 16px; min-width: 0; }
.ptA-key {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
}
.ptA-key img { width: 30px; height: 30px; object-fit: contain; }
.ptA-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.ptA-copy b { font: 800 18px/1.15 'Oxanium', sans-serif; text-transform: uppercase; color: #f2f3f5; }
.ptA-copy span { font: 400 13px/1.45 'Sora', sans-serif; color: #9aa0a8; }
.ptA-open {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  margin-left: auto;
  padding: 0 16px;
  box-sizing: border-box;
  border: 2px solid var(--lb-red-edge);
  border-radius: var(--lb-r);
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  color: #fff;
  font: 700 14px/1 'Sora', sans-serif;
  text-decoration: none;
  transition: background-color 0.15s ease;
}
.ptA-open svg { width: 16px; height: 16px; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
.ptA-open:hover { background: var(--lb-red-hover); }
.ptA-open:hover svg { transform: translateX(2px); }
.ptA-open:active { transform: translateY(1px); }
.ptA-open:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }

/* The bar: one sunken well, the slots raised keys in it; the picked one rises like a picked troop. */
.ptA-bar {
  grid-area: bar;
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(11, minmax(0, 1fr));
  gap: 8px;
  margin: 24px 0 0;
  padding: 18px 10px 10px;
  list-style: none;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: #0d0e11;
  box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);
}
.ptA-bar li { min-width: 0; }
.ptA-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  height: 96px;
  padding: 9px 4px 7px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.15s ease, box-shadow 0.2s ease, border-color 0.15s ease;
}
.ptA-slot img { width: 44px; height: 44px; object-fit: contain; filter: drop-shadow(0 4px 5px rgba(0, 0, 0, 0.5)); }
.ptA-slot span {
  display: grid;
  place-items: center;
  max-width: 100%;
  min-height: 2.2em;
  font: 800 10px/1.1 'Oxanium', sans-serif;
  letter-spacing: 0.03em;
  text-align: center;
  text-transform: uppercase;
  text-wrap: balance;
  color: #aeb2b9;
}
.ptA-slot:hover { background: var(--lb-raise-hover); }
.ptA-slot.is-on {
  transform: translateY(-10px);
  border-color: var(--lb-red-edge);
  box-shadow: var(--lb-btn), 0 14px 20px -10px rgba(194, 59, 59, 0.55);
}
.ptA-slot.is-on span { color: #fff; }
.ptA-slot:active { transform: translateY(-8px) scale(0.97); }
.ptA-slot:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }
.ptA-slot--all { justify-content: center; background: transparent; box-shadow: none; border-style: dashed; border-color: #2a2d33; }
.ptA-slot--all svg { width: 26px; height: 26px; color: #8b9099; }
.ptA-slot--all:hover { background: rgba(255, 255, 255, 0.03); }
.ptA-slot--all:hover svg { color: #fff; }

@container (max-width: 1049px) {
  .ptA-in { grid-template-columns: 190px minmax(0, 1fr); column-gap: 20px; }
  .ptA-say { min-height: 182px; font-size: 13px; }
  .ptA-fig { height: 190px; }
  .ptA-guide { margin-bottom: 0; } /* his boots would land on the picked slot here */
  /* two rows of six rather than a row cut off mid-slot */
  .ptA-bar { grid-template-columns: repeat(6, minmax(0, 1fr)); row-gap: 18px; }
}
@container (max-width: 739px) {
  .ptA-in { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'head' 'stage' 'guide' 'bar'; }
  .ptA-head { margin-bottom: 20px; }
  .ptA-guide { flex-direction: row; align-items: flex-end; gap: 8px; margin: 16px 0 -22px; }
  .ptA-say { flex: 1; align-self: center; min-height: 0; margin-bottom: 30px; }
  .ptA-say::after { left: auto; right: -9px; top: 50%; bottom: auto; margin: -7px 0 0; border-width: 2px 2px 0 0; clip-path: polygon(0 0, 100% 0, 100% 100%); }
  .ptA-fig { flex: none; height: 150px; }
  /* Open gets its own full-width row, so every tool's name + line fit in two lines */
  .ptA-foot { flex-wrap: wrap; padding: 12px; gap: 12px; }
  .ptA-copy { flex: 1 1 0; }
  .ptA-copy b { font-size: 16px; }
  .ptA-open { flex: 1 0 100%; justify-content: center; height: 44px; margin: 0; }
}
@container (max-width: 519px) {
  /* phones: one scrolling row like the battle bar; the fade says there's more */
  .ptA-bar {
    display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 10px; scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent);
    mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent);
  }
  .ptA-bar::-webkit-scrollbar { display: none; }
  .ptA-bar li { flex: none; width: 76px; scroll-snap-align: start; }
  .ptA-bar li:last-child { padding-right: 40px; }
  .ptA-slot { height: 92px; }
}
/* Phones: the bar runs edge to edge and is the section's floor, like the battle screen's. */
@media (max-width: 970px) {
  .ptA { padding: 56px 0 0; }
  .ptA-in { margin: 0 5%; }
  .ptA-bar { margin: 0 -5.5vw; padding: 18px 5vw 14px; scroll-padding-inline: 5vw; border-radius: 0; border-width: 2px 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ptA-view.is-on .ptA-shot { animation: none; }
  .ptA-slot { transition: none; }
}
`,be=`
.ptB { padding: 88px 0 96px; }
.ptB-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  margin: 0 var(--coc-side) 32px;
}
.ptB-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: 176px 176px 148px 148px;
  gap: 12px;
  grid-template-areas:
    'pt pt am am'
    'pt pt eq dc'
    'wd lt wp lb'
    'wd wc tl gl';
  margin: 0 var(--coc-side);
}
.ptB-pt { grid-area: pt; } .ptB-am { grid-area: am; } .ptB-equipment { grid-area: eq; } .ptB-damage-calculator { grid-area: dc; }
.ptB-wd { grid-area: wd; } .ptB-legend-tracker { grid-area: lt; } .ptB-war-planner { grid-area: wp; } .ptB-leaderboards { grid-area: lb; }
.ptB-walls { grid-area: wc; } .ptB-tier-list { grid-area: tl; } .ptB-slang { grid-area: gl; }
.ptB-t {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-width: 0;
  overflow: hidden;
  padding: 16px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-box);
  box-shadow: var(--lb-btn), 0 10px 22px -14px rgba(0, 0, 0, 0.85);
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
}
a.ptB-t:hover { transform: translateY(-3px); box-shadow: var(--lb-btn), 0 18px 30px -14px rgba(0, 0, 0, 0.95); }
a.ptB-t:active { transform: translateY(0); }
a.ptB-t:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }
.ptB-copy { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ptB-copy b { font: 800 16px/1.15 'Oxanium', sans-serif; text-transform: uppercase; color: #f2f3f5; }
.ptB-copy span { font: 400 12.5px/1.45 'Sora', sans-serif; color: #9aa0a8; }

/* Player Tracker: the league badges, the copy on a scrim at the foot. */
.ptB-pt { padding: 22px; }
.ptB-pic {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptB-pt::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(14, 15, 18, 0) 30%, rgba(14, 15, 18, 0.78) 62%, #0e0f12 100%);
}
.ptB-pt:hover .ptB-pic { transform: scale(1.04); }
.ptB-pt .ptB-copy b { font-family: 'Orbitron Title', sans-serif; font-weight: 900; font-size: 28px; }
.ptB-pt .ptB-copy span { font-size: 14px; color: #b5b8c0; }
.ptB-go {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 8px;
  height: 40px;
  margin-top: 16px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 2px solid var(--lb-red-edge);
  border-radius: var(--lb-r);
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  color: #fff;
  font: 700 14px/1 'Sora', sans-serif;
}
.ptB-go svg { width: 16px; height: 16px; transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
.ptB-pt:hover .ptB-go { background: var(--lb-red-hover); }
.ptB-pt:hover .ptB-go svg { transform: translateX(2px); }

/* Army Maker: the real screenshot leaning back on the right. */
.ptB-am { justify-content: center; padding-right: 50%; }
.ptB-tilt {
  position: absolute;
  top: 20px;
  right: -60px;
  width: 72%;
  height: auto;
  border: 2px solid var(--lb-edge);
  border-radius: 6px;
  box-shadow: 0 24px 40px -16px rgba(0, 0, 0, 0.9);
  transform: perspective(900px) rotateY(-16deg) rotateX(6deg);
  transform-origin: 100% 50%;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptB-am:hover .ptB-tilt { transform: perspective(900px) rotateY(-8deg) rotateX(3deg) translateX(-8px); }

/* Equipment + Damage: the tool's own art, big, top right. */
.ptB-art {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 84px;
  height: 84px;
  object-fit: contain;
  filter: drop-shadow(0 10px 14px rgba(0, 0, 0, 0.6));
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptB-mid:hover .ptB-art { transform: translateY(-4px) rotate(-4deg) scale(1.05); }
.ptB-mid::before {
  content: '';
  position: absolute;
  top: -30px;
  right: -30px;
  width: 170px;
  height: 170px;
  z-index: -1;
  background: radial-gradient(closest-side, rgba(255, 150, 70, 0.14), rgba(255, 150, 70, 0));
}

/* Small tiles: icon top left, the name and line at the foot, an arrow that slides in. */
.ptB-sm { justify-content: space-between; }
.ptB-ico { width: 44px; height: 44px; object-fit: contain; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.55)); }
.ptB-sm svg {
  position: absolute;
  top: 18px;
  right: 16px;
  width: 18px;
  height: 18px;
  color: #6f747c;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
}
.ptB-sm:hover svg { transform: translateX(3px); color: #fff; }

/* The Warden's tile: his line on top, him standing on the tile's floor. */
.ptB-wd {
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 14px 0;
  background:
    radial-gradient(70% 45% at 50% 78%, rgba(255, 140, 60, 0.18), rgba(194, 59, 59, 0.06) 60%, rgba(194, 59, 59, 0) 100%),
    var(--lb-box);
}
.ptB-say { align-self: stretch; }
.ptB-say::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 14px;
  height: 14px;
  margin-left: -7px;
  border: solid var(--lb-edge);
  border-width: 0 2px 2px 0;
  background: var(--lb-box);
  transform: rotate(45deg);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}
.ptB-fig { flex: none; height: 180px; margin-bottom: -6px; }

@container (max-width: 1049px) {
  .ptB-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: none;
    grid-auto-rows: 150px;
    grid-template-areas: 'pt pt am' 'pt pt wd' 'eq dc wd' 'lt wp lb' 'wc tl gl';
  }
  .ptB-am { padding-right: 46%; }
  .ptB-tilt { top: 20px; right: -50px; width: 64%; }
  .ptB-copy span { font-size: 12px; }
  .ptB-fig { height: 160px; }
  .ptB-say { font-size: 12.5px; }
}
@container (max-width: 739px) {
  .ptB-head { flex-direction: column; align-items: flex-start; gap: 12px; }
  .ptB-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 150px;
    gap: 10px;
    grid-template-areas: 'pt pt' 'pt pt' 'am am' 'eq dc' 'wd wd' 'lt wp' 'lb wc' 'tl gl';
  }
  .ptB-t { padding: 12px; }
  .ptB-pt { padding: 16px; }
  .ptB-pt .ptB-copy b { font-size: 22px; }
  .ptB-go { height: 44px; }
  .ptB-copy b { font-size: 14px; }
  .ptB-am { justify-content: center; padding-right: 46%; }
  .ptB-tilt { top: 20px; bottom: auto; right: -50px; width: min(64%, 300px); }
  .ptB-art { width: 60px; height: 60px; top: 10px; right: 10px; }
  .ptB-wd { flex-direction: row; align-items: flex-end; padding: 12px 8px 0 12px; }
  .ptB-say { flex: 1; align-self: center; margin-bottom: 8px; font-size: 12.5px; }
  .ptB-say::after { left: auto; right: -9px; top: 50%; bottom: auto; margin: -7px 0 0; border-width: 2px 2px 0 0; clip-path: polygon(0 0, 100% 0, 100% 100%); }
  .ptB-fig { height: 136px; margin-bottom: -4px; }
}
@container (max-width: 400px) {
  .ptB-am { padding-right: 40%; }
  .ptB-copy span { font-size: 11.5px; }
}
@media (max-width: 970px) {
  .ptB { padding: 56px 0 64px; }
  .ptB-head { margin: 0 5% 20px; }
  .ptB-grid { margin: 0 5%; }
}
@media (prefers-reduced-motion: reduce) {
  .ptB-t, .ptB-pic, .ptB-tilt, .ptB-art { transition: none; }
}
`,xe=`
.ptC { padding: 96px 0 104px; }
.ptC-in { margin: 0 var(--coc-side); }

/* The list: two tools to a row, a hairline between rows. */
.ptC-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 40px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}
.ptC-row {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 18px;
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 18px;
  row-gap: 3px;
  height: 100%;
  box-sizing: border-box;
  padding: 15px 14px 15px 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  text-decoration: none;
  transition: background-color 0.25s ease;
}
.ptC-list li:nth-last-child(-n + 2) .ptC-row { border-bottom: 1px solid rgba(255, 255, 255, 0.07); }
.ptC-row img {
  grid-row: 1 / 3;
  width: 40px;
  height: 40px;
  object-fit: contain;
  opacity: 0.8;
  filter: saturate(0.7);
  transition: filter 0.25s ease, opacity 0.25s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptC-row b {
  font: 900 22px/1.15 'Orbitron Title', sans-serif;
  letter-spacing: -0.3px;
  text-transform: uppercase;
  text-wrap: balance;
  color: #d4d6da;
  transition: color 0.2s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.ptC-row > span { grid-column: 2; text-wrap: pretty; font: 400 13px/1.45 'Sora', sans-serif; color: #8b9099; transition: color 0.2s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.ptC-row svg { grid-column: 3; grid-row: 1 / 3; width: 18px; height: 18px; color: #4b4f56; transition: color 0.2s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.ptC-row:is(:hover, :focus-visible) { background: linear-gradient(90deg, rgba(194, 59, 59, 0.1), rgba(194, 59, 59, 0) 80%); }
.ptC-row:is(:hover, :focus-visible) img { opacity: 1; filter: none; transform: scale(1.12) rotate(-4deg); }
.ptC-row:is(:hover, :focus-visible) b { color: #fff; transform: translateX(6px); }
.ptC-row:is(:hover, :focus-visible) > span { color: #c9ccd2; transform: translateX(6px); }
.ptC-row:is(:hover, :focus-visible) svg { color: var(--lb-red-text); transform: translateX(3px); }
.ptC-row:active b { transform: translateX(4px); }
.ptC-row:focus-visible { outline: 2px solid #f2f3f5; outline-offset: -2px; }
.ptC-all {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  font: 600 14px/1 'Sora', sans-serif;
  color: #c9ccd2;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.25);
  text-underline-offset: 4px;
}
.ptC-all svg { width: 16px; height: 16px; }
.ptC-all:hover { color: #fff; text-decoration-color: var(--lb-red-text); }

@container (max-width: 1049px) {
  .ptC-list { column-gap: 24px; }
  .ptC-row { grid-template-columns: 32px minmax(0, 1fr) 18px; column-gap: 14px; padding: 13px 10px 13px 8px; }
  .ptC-row img { width: 32px; height: 32px; }
  .ptC-row b { font-size: 17px; }
  .ptC-row > span { font-size: 12.5px; }
}
@container (max-width: 739px) {
  .ptC-row b { font-size: 15px; }
  .ptC-row img { opacity: 1; filter: none; }
}
/* Phone-width: one tool to a row, or the names break mid-word. */
@container (max-width: 479px) {
  .ptC-list { grid-template-columns: minmax(0, 1fr); }
  .ptC-list li:nth-last-child(2) .ptC-row { border-bottom: 0; }
  .ptC-row b { font-size: 16px; }
  .ptC-row svg { color: #6f747c; }
}
@media (max-width: 970px) {
  .ptC { padding: 56px 0 64px; }
  .ptC-in { margin: 0 5%; }
  .ptC-row:is(:hover, :focus-visible) b, .ptC-row:is(:hover, :focus-visible) img, .ptC-row:is(:hover, :focus-visible) > span { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ptC-row, .ptC-row b, .ptC-row img, .ptC-row > span { transition: none; }
}
`,Se=`/parchrome.com/assets/camp-DksBuM_S.webp`,Ce=`/parchrome.com/assets/phone-front-HRIeQNRH.webp`,we=`/parchrome.com/assets/phone-turn-B_Jx3mJ8.webp`,Te=[780,1385],F=[[175.55,24.1],[718.27,30.82],[588.03,1365.25],[44.85,1287.42]],I=[[89.26,21.5],[690.74,21.5],[690.74,1328.5],[89.26,1328.5]],L=[300,652];function R([[e,t],[n,r],[i,a],[o,s]]){let c=n-i,l=o-i,u=r-a,d=s-a,f=e-n+i-o,p=t-r+a-s,m=c*d-l*u,h=(f*d-l*p)/m,g=(c*p-f*u)/m;return[n-e+h*n,o-e+g*o,e,r-t+h*r,s-t+g*s,t,h,g,1]}var z=(e,t)=>e.map((n,r)=>[0,1,2].reduce((n,i)=>n+e[Math.floor(r/3)*3+i]*t[i*3+r%3],0));function B([e,t,n,r,i,a,o,s,c]){let l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=e*l+t*u+n*d;return[l,n*s-t*c,t*a-n*i,u,e*c-n*o,n*r-e*a,d,t*o-e*s,e*i-t*r].map(e=>e/f)}var V=e=>`matrix3d(${[e[0],e[3],0,e[6],e[1],e[4],0,e[7],0,0,1,0,e[2],e[5],0,e[8]].map(e=>+e.toPrecision(9)).join()})`;function H(e,t){let n=e/Te[0],r=e=>e.map(e=>e.map(e=>e*n)),i=R(r(F.map((e,n)=>e.map((e,r)=>e+(I[n][r]-e)*t))));return{turn:V(z(i,B(R(r(F))))),front:V(z(i,B(R(r(I))))),screen:V(z(i,[1/L[0],0,0,0,1/L[1],0,0,0,1]))}}function U(e,t){let n=H(e.clientWidth,t),[r,i,a]=e.children;r.style.transform=n.turn,i.style.transform=n.front,a.style.transform=n.screen,r.style.opacity=String(1-t**3),i.style.opacity=String(t),e.style.setProperty(`--glare`,String(1-t))}function Ee(e,t,n,r){let i=matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:560,a=performance.now(),o=0,s=requestAnimationFrame(function c(l){o+=Math.min(34,Math.max(0,l-a)),a=l;let u=i?Math.min(1,o/i):1,d=u<.5?4*u**3:1-(2-2*u)**3/2,f=t+(n-t)*d;U(e,f),r(f),u<1&&(s=requestAnimationFrame(c))});return()=>cancelAnimationFrame(s)}var De=Object.assign({"./tracker/art/clan.webp":ee,"./tracker/art/th10.webp":d,"./tracker/art/th11.webp":te,"./tracker/art/th12.webp":l,"./tracker/art/th13.webp":le,"./tracker/art/th14.webp":_,"./tracker/art/th15.webp":p,"./tracker/art/th16.webp":f,"./tracker/art/th17.webp":u,"./tracker/art/th18.webp":g,"./tracker/art/th19.webp":h,"./tracker/art/th8.webp":m,"./tracker/art/th9.webp":re}),Oe=`The tag sits under the name in the game.`,W=(e=>({small:`https://api-assets.clashofclans.com/badges/70/${e}.png`,medium:`https://api-assets.clashofclans.com/badges/200/${e}.png`}))(`hoeu9IEsBCOUOoPkJ6jquo0mG3J8ls4l7zA1wt0AjEA`),G=[{kind:`player`,tag:`LL9PUCG8V`,name:`Wild_Parkour`,th:19},{kind:`clan`,tag:`2GYPGPJP9`,name:`ASCENDERE`,icon:W.small}],ke={kind:`player`,d:{tag:`#LL9PUCG8V`,name:`Wild_Parkour`,townHallLevel:19,expLevel:241,warStars:2228,bestTrophies:6012,leagueTier:{name:`Legend League III`,iconUrls:{small:`https://api-assets.clashofclans.com/leaguetiers/125/BvEu_UE53UzADvTRiU9AdyOrlvb1RqvBmMau_uX6xm0.png`}},clan:{name:`ASCENDERE`,badgeUrls:W},achievements:[{name:`Conqueror`,value:6613},{name:`Friend in Need`,value:38693}],heroes:Object.entries({"Barbarian King":110,"Archer Queen":105,"Grand Warden":85,"Royal Champion":55,"Minion Prince":95,"Dragon Duke":25}).map(([e,t])=>({name:e,level:t,village:`home`}))}},K=e=>e.replace(`#`,``),q=(e,t)=>b(`type=${e}&tag=${K(t)}`).then(t=>({kind:e,d:t})),J=({th:e})=>y(e)?(0,S.jsx)(`img`,{src:a(y(e)),alt:``}):(0,S.jsxs)(`b`,{className:`cpt-th`,children:[`TH`,e]}),Y=({kind:e,d:t,big:n})=>e===`clan`?(0,S.jsx)(`img`,{src:t.badgeUrls[n?`medium`:`small`],alt:``}):(0,S.jsx)(J,{th:t.townHallLevel}),X=({of:e})=>(0,S.jsx)(`dl`,{className:`cpt-facts`,children:e.map(([e,t])=>(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`dt`,{children:e}),(0,S.jsx)(`dd`,{children:typeof t==`number`?ie(t):t})]},e))});function Z({of:e,wall:t,about:n}){return(0,S.jsxs)(`div`,{className:`cpt-top`,style:{"--wall":`url("${De[`./tracker/art/${t}.webp`]}")`},children:[(0,S.jsx)(Y,{...e,big:!0}),(0,S.jsx)(`h3`,{dir:`auto`,children:e.d.name}),(0,S.jsx)(`p`,{children:n})]})}function Ae({d:e}){let t=e.leagueTier||e.league,n=(e.heroes||[]).filter(e=>e.village===`home`).slice(0,6),r=(t,n)=>e.achievements?.find(e=>e.name===t)?.value??n;return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Z,{of:{kind:`player`,d:e},wall:`th${Math.min(19,Math.max(8,e.townHallLevel))}`,about:`Town Hall ${e.townHallLevel}, level ${e.expLevel}`}),(0,S.jsxs)(`div`,{className:`cpt-in`,children:[(0,S.jsxs)(`ul`,{className:`cpt-of`,children:[t&&(0,S.jsxs)(`li`,{children:[(0,S.jsx)(`img`,{src:t.iconUrls.small,alt:``}),(0,S.jsx)(`span`,{children:t.name})]}),(0,S.jsx)(`li`,{children:e.clan?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`img`,{src:e.clan.badgeUrls.small,alt:``}),(0,S.jsx)(`span`,{dir:`auto`,children:e.clan.name})]}):(0,S.jsx)(`span`,{children:`Not in a clan`})})]}),(0,S.jsx)(X,{of:[[`War stars`,e.warStars],[`Best trophies`,e.bestTrophies],[`Attacks won`,r(`Conqueror`,e.attackWins)],[`Donated`,r(`Friend in Need`,e.donations)]]}),(0,S.jsx)(`h4`,{children:`Heroes`}),n.length>0?(0,S.jsx)(`ul`,{className:`cpt-heroes`,children:n.map(e=>(0,S.jsxs)(`li`,{children:[(0,S.jsx)(`img`,{src:a(`/clashofclans/coctools/units/${e.name.toLowerCase().replace(/ /g,`-`)}.webp`),alt:`${e.name}, level`}),(0,S.jsx)(`b`,{children:e.level})]},e.name))}):(0,S.jsx)(`p`,{className:`cpt-none`,children:`None yet.`}),(0,S.jsx)(`a`,{className:`cpt-key cpt-open`,href:ce(e.tag),children:`Open full profile`})]})]})}function je({tag:e}){let[t,n]=(0,x.useState)();if((0,x.useEffect)(()=>{let t=!1;return b(`type=warcard&tag=`+e).then(e=>{t||n(e)},()=>{t||n(null)}),()=>{t=!0}},[e]),!t||t.state===`notInWar`)return(0,S.jsx)(`div`,{className:`cpt-war is-quiet`,children:(0,S.jsx)(`p`,{children:t===void 0?`Looking for their war`:t?t.private?`This clan keeps its wars private`:`Not in a war right now`:`The war can’t be read right now`})});let r=e=>{let t=Math.max(1,Math.round((e-Date.now())/6e4));return t<60?`${t}m`:`${Math.floor(t/60)}h ${t%60}m`},i=t.us.stars-t.them.stars||t.us.pct-t.them.pct,a=/^CWL/.test(t.label)?t.label.replace(`CWL`,`War League`)+`, `:``,o=t.state===`preparation`?`battle starts in ${r(t.start)}`:t.state===`inWar`?`${r(t.end)} left`:i>0?`won`:i<0?`lost`:`a draw`,s=e=>(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`img`,{src:e.badge,alt:``}),(0,S.jsx)(`b`,{dir:`auto`,children:e.name})]});return(0,S.jsxs)(`div`,{className:`cpt-war`,children:[s(t.us),(0,S.jsx)(`strong`,{children:t.state===`preparation`?`VS`:`${t.us.stars} – ${t.them.stars}`}),s(t.them),(0,S.jsx)(`p`,{children:(a||(t.state===`warEnded`?`Last war, `:``))+o})]})}function Me({d:e}){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Z,{of:{kind:`clan`,d:e},wall:`clan`,about:(e.location?e.location.name+`, clan`:`Clan`)+` level `+e.clanLevel}),(0,S.jsxs)(`div`,{className:`cpt-in`,children:[(0,S.jsx)(je,{tag:K(e.tag)},e.tag),(0,S.jsx)(X,{of:[[`Members`,`${e.members} of 50`],[`Wars won`,e.warWins],[`Win streak`,e.warWinStreak],[`Clan points`,e.clanPoints],[`War League`,e.warLeague?.name.replace(` League`,``)||`None`],[`Capital Hall`,e.clanCapital?.capitalHallLevel||`None`]]}),(0,S.jsx)(`a`,{className:`cpt-key cpt-open`,href:se(e.tag),children:`Open full clan page`})]})]})}function Ne({name:e,all:t,pick:n}){return(0,S.jsxs)(`div`,{className:`cpt-list`,children:[(0,S.jsxs)(`h3`,{children:[`Results for “`,e,`”`]}),(0,S.jsx)(`ul`,{children:t.map(({kind:e,d:t})=>(0,S.jsx)(`li`,{children:(0,S.jsxs)(`button`,{type:`button`,onClick:()=>n(e,t.tag),children:[(0,S.jsx)(Y,{kind:e,d:t}),(0,S.jsxs)(`span`,{children:[(0,S.jsx)(`b`,{dir:`auto`,children:t.name}),t.tag,t.location&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`br`,{}),t.location.name]})]}),(0,S.jsx)(`em`,{children:e===`clan`?`${t.members}/50`:`Player`})]})},e+t.tag))})]})}var Q=H(372,0);function Pe({up:e,children:t}){let n=(0,x.useRef)(null),r=(0,x.useRef)(0),[i,a]=(0,x.useState)(``);return(0,x.useEffect)(()=>{let e=new ResizeObserver(()=>U(n.current,r.current)),t=()=>a(new Date().toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).slice(0,-3));e.observe(n.current),t();let i=setInterval(t,2e4);return()=>{e.disconnect(),clearInterval(i)}},[]),(0,x.useEffect)(()=>r.current===+e?void 0:Ee(n.current,r.current,+e,e=>{r.current=e}),[e]),(0,S.jsxs)(`div`,{className:`cpt-phone`,ref:n,children:[(0,S.jsx)(`img`,{src:we,alt:``,width:780,height:1385,loading:`lazy`,style:{transform:Q.turn}}),(0,S.jsx)(`img`,{src:Ce,alt:``,width:780,height:1385,loading:`lazy`,style:{transform:Q.front,opacity:0}}),(0,S.jsxs)(`div`,{className:`cpt-screen`,style:{transform:Q.screen},children:[(0,S.jsxs)(`div`,{className:`cpt-status`,"aria-hidden":`true`,children:[(0,S.jsx)(`span`,{children:i}),(0,S.jsx)(`i`,{})]}),t]})]})}function $(){let[e,t]=(0,x.useState)(ke),[n,r]=(0,x.useState)(null),[i,a]=(0,x.useState)(``),[o,s]=(0,x.useState)([]),l=(0,x.useRef)(null),u=(0,x.useRef)(null),d=(0,x.useRef)(0);(0,x.useEffect)(()=>{let e=ne().slice(0,3),{kind:n=`player`,tag:r}=e[0]||G[0];s(e);let i=!1,a=new IntersectionObserver(([e])=>{e.isIntersecting&&(a.disconnect(),q(n,r).then(e=>{i||t(e)},()=>{}))},{rootMargin:`600px`});return a.observe(u.current),()=>{i=!0,a.disconnect()}},[]);async function f(e){let t=++d.current;a(``),r({kind:`wait`}),matchMedia(`(pointer: coarse)`).matches&&l.current.blur();let n=u.current.getBoundingClientRect();(n.top<86||n.bottom>innerHeight-60)&&u.current.scrollIntoView({block:`start`,behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`});let i=await e().catch(e=>v(`player`,e.message));t===d.current&&(typeof i==`string`?(r(null),a(i)):(r(i),(i.kind===`player`||i.kind===`clan`)&&oe({kind:i.kind,tag:K(i.d.tag),name:i.d.name,...i.kind===`clan`?{icon:i.d.badgeUrls.small}:{th:i.d.townHallLevel}})))}let p=(e,t)=>f(()=>q(e,t));function m(e){e.preventDefault();let t=l.current.value.trim(),n=c(t);if(!n.tag&&!n.name)return a(n.badTag?`That isn’t a tag. Tags only use the characters 0 2 8 9 P Y L Q G R J C U V.`:t?`Type at least 3 letters of the clan’s name.`:`Type a tag that starts with #, or a clan’s name, first.`);f(async()=>{let e=await ae(n),r=[...e.player?[{kind:`player`,d:e.player}]:[],...[...e.clan?[e.clan]:[],...e.clans.filter(t=>t.tag!==e.clan?.tag)].map(e=>({kind:`clan`,d:e}))];return r.length?r.length>1?{kind:`list`,name:t,all:r}:e.player||e.clan?r[0]:q(`clan`,r[0].d.tag):e.err?v(`player`,e.err):n.name?`No clan has that name. The game only finds players by their #tag.`:`Nobody has that tag. Check it against the one in the game.`})}function h(){d.current++,r(null),l.current.focus({preventScroll:!0})}let g=n||e,_=o.length?o:G;return(0,S.jsx)(`section`,{className:`cpt`,"aria-labelledby":`cptT`,children:(0,S.jsxs)(`div`,{className:`cpt-wrap`,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`h2`,{id:`cptT`,children:`Player tracker`}),(0,S.jsx)(`p`,{className:`cpt-sub`,children:`See anyone’s heroes, war record and what to upgrade next. It works for whole clans too.`}),(0,S.jsxs)(`form`,{className:`cpt-find`,role:`search`,noValidate:!0,onSubmit:m,children:[(0,S.jsxs)(`div`,{className:`cpt-bar`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`11`,cy:`11`,r:`7`}),(0,S.jsx)(`path`,{d:`M20 20l-3.6-3.6`})]}),(0,S.jsx)(`input`,{ref:l,type:`text`,"aria-label":`Player tag, clan tag or clan name`,placeholder:`#tag or clan name`,maxLength:90,autoComplete:`off`,autoCapitalize:`none`,spellCheck:!1,enterKeyHint:`search`,"aria-describedby":`cptH`,"aria-invalid":!!i,onInput:()=>a(``)}),(0,S.jsx)(`button`,{type:`submit`,className:`cpt-key is-red`,"aria-busy":n?.kind===`wait`,children:`Search`})]}),(0,S.jsx)(`p`,{className:`cpt-hint`+(i?` is-bad`:``),id:`cptH`,role:`status`,dangerouslySetInnerHTML:{__html:i||Oe}})]}),(0,S.jsxs)(`div`,{className:`cpt-late`,children:[(0,S.jsx)(`span`,{children:o.length?`Opened lately`:`Or try one`}),_.map(e=>(0,S.jsxs)(`button`,{type:`button`,className:`cpt-key`,onClick:()=>p(e.kind||`player`,e.tag),children:[e.kind===`clan`?(0,S.jsx)(`img`,{src:e.icon,alt:``}):(0,S.jsx)(J,{th:e.th||1}),(0,S.jsx)(`b`,{dir:`auto`,children:e.name})]},e.tag))]})]}),(0,S.jsxs)(`div`,{className:`cpt-stage`,ref:u,"aria-live":n?`polite`:`off`,children:[(0,S.jsx)(`span`,{className:`cpt-sky`}),(0,S.jsx)(`img`,{className:`cpt-camp`,src:Se,alt:``,width:1640,height:1034,loading:`lazy`,decoding:`async`}),(0,S.jsx)(`span`,{className:`cpt-fire`}),(0,S.jsx)(Pe,{up:!!n,children:(0,S.jsxs)(`div`,{className:`cpt-page`,children:[g.kind===`player`?(0,S.jsx)(Ae,{d:g.d}):g.kind===`clan`?(0,S.jsx)(Me,{d:g.d}):g.kind===`list`?(0,S.jsx)(Ne,{name:g.name,all:g.all,pick:p}):(0,S.jsx)(`p`,{className:`cpt-wait`,children:`Searching`}),n&&n.kind!==`wait`&&(0,S.jsx)(`button`,{type:`button`,className:`cpt-x`,onClick:h,"aria-label":`Close this result`,children:(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 5l14 14M19 5L5 19`})})})]},g.kind+(`d`in g?g.d.tag:``))})]})]})})}function Fe(){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`div`,{className:`ch-ticker`,"aria-hidden":`true`,children:(0,S.jsx)(`div`,{className:`ch-ticker-viewport`,children:(0,S.jsxs)(`div`,{className:`ch-ticker-track`,children:[(0,S.jsxs)(`div`,{className:`ch-ticker-set`,children:[(0,S.jsxs)(`span`,{"data-event":`raid`,children:[(0,S.jsx)(`b`,{children:`Raid Weekend`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`cwl`,children:[(0,S.jsx)(`b`,{children:`Clan War League`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`trader`,children:[(0,S.jsx)(`b`,{children:`Trader`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`season`,children:[(0,S.jsx)(`b`,{"data-name":``,children:`Battle Pass`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`legend`,children:[(0,S.jsx)(`b`,{children:`Legend League`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`clangames`,children:[(0,S.jsx)(`b`,{children:`Clan Games`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]})]}),(0,S.jsxs)(`div`,{className:`ch-ticker-set`,children:[(0,S.jsxs)(`span`,{"data-event":`raid`,children:[(0,S.jsx)(`b`,{children:`Raid Weekend`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`cwl`,children:[(0,S.jsx)(`b`,{children:`Clan War League`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`trader`,children:[(0,S.jsx)(`b`,{children:`Trader`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`season`,children:[(0,S.jsx)(`b`,{"data-name":``,children:`Battle Pass`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`legend`,children:[(0,S.jsx)(`b`,{children:`Legend League`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,S.jsxs)(`span`,{"data-event":`clangames`,children:[(0,S.jsx)(`b`,{children:`Clan Games`}),` `,(0,S.jsx)(`em`,{"data-label":`phrase`}),` `,(0,S.jsx)(`em`,{"data-timer":`long`})]})]})]})})}),(0,S.jsxs)(`div`,{className:`hero-section`,children:[` `,(0,S.jsx)(`img`,{className:`hero-video`,src:`/clashofclans/home/coc-hero.webp`,alt:``}),` `,(0,S.jsx)(`div`,{className:`hero-overlay`,children:(0,S.jsxs)(`div`,{className:`ch-hero`,children:[(0,S.jsxs)(`div`,{className:`ch-hero-left`,children:[(0,S.jsxs)(`div`,{className:`ch-kicker`,children:[(0,S.jsx)(`span`,{children:`Tested bases`}),` `,(0,S.jsxs)(`span`,{children:[`TH `,(0,S.jsx)(`b`,{children:`8 – 18`})]})]}),(0,S.jsxs)(`h1`,{className:`ch-title`,children:[(0,S.jsxs)(`span`,{className:`ch-title-line`,children:[`Stop copying`,(0,S.jsx)(`br`,{}),`bases that`]}),(0,S.jsx)(`br`,{}),(0,S.jsx)(`em`,{children:`don't work.`})]}),(0,S.jsx)(`p`,{className:`ch-desc`,children:`Every base here has held up in real attacks. Pick your Town Hall and copy it straight into the game.`})]}),(0,S.jsxs)(`div`,{className:`ch-hero-cards`,children:[(0,S.jsxs)(`ol`,{className:`ch-clocks`,id:`chClocks`,"aria-label":`Live in Clash`,children:[(0,S.jsxs)(`li`,{className:`ch-clock is-shown`,"data-clock":`raid`,"data-days":`3`,children:[(0,S.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,S.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,S.jsx)(`span`,{className:`ch-clock-pic`,children:(0,S.jsx)(`img`,{src:`/clashofclans/coctools/capital-hall-10.webp`,alt:``,width:`461`,height:`428`,decoding:`async`})})]}),(0,S.jsx)(`b`,{className:`ch-clock-name`,children:`Raid Weekend`}),(0,S.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,S.jsx)(`span`,{className:`ch-clock-till`}),(0,S.jsx)(`span`,{className:`ch-clock-step`}),(0,S.jsx)(`span`,{className:`ch-clock-when`})]}),(0,S.jsxs)(`li`,{className:`ch-clock`,"data-clock":`clangames`,"data-days":`6`,children:[(0,S.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,S.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,S.jsx)(`span`,{className:`ch-clock-pic`,children:(0,S.jsx)(`img`,{src:`/clashofclans/home/clock-clan-games.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,S.jsx)(`b`,{className:`ch-clock-name`,children:`Clan Games`}),(0,S.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,S.jsx)(`span`,{className:`ch-clock-till`}),(0,S.jsx)(`span`,{className:`ch-clock-step`}),(0,S.jsx)(`span`,{className:`ch-clock-when`})]}),(0,S.jsxs)(`li`,{className:`ch-clock`,"data-clock":`cwl`,"data-days":`8`,children:[(0,S.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,S.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,S.jsx)(`span`,{className:`ch-clock-pic`,children:(0,S.jsx)(`img`,{src:`/clashofclans/home/clock-war-league.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,S.jsx)(`b`,{className:`ch-clock-name`,children:`War League`}),(0,S.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,S.jsx)(`span`,{className:`ch-clock-till`}),(0,S.jsx)(`span`,{className:`ch-clock-step`}),(0,S.jsx)(`span`,{className:`ch-clock-when`})]}),(0,S.jsxs)(`li`,{className:`ch-clock`,"data-clock":`trader`,children:[(0,S.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,S.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,S.jsx)(`span`,{className:`ch-clock-pic`,children:(0,S.jsx)(`img`,{src:`/clashofclans/home/clock-trader.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,S.jsx)(`b`,{className:`ch-clock-name`,children:`Trader`}),(0,S.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,S.jsx)(`span`,{className:`ch-clock-till`}),(0,S.jsx)(`span`,{className:`ch-clock-step`}),(0,S.jsx)(`span`,{className:`ch-clock-when`})]}),(0,S.jsxs)(`li`,{className:`ch-clock`,"data-clock":`legend`,children:[(0,S.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,S.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,S.jsx)(`span`,{className:`ch-clock-pic`,children:(0,S.jsx)(`img`,{src:`/clashofclans/leagues/legend.webp`,alt:``,width:`96`,height:`96`,decoding:`async`})})]}),(0,S.jsx)(`b`,{className:`ch-clock-name`,children:`Legend League`}),(0,S.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,S.jsx)(`span`,{className:`ch-clock-till`}),(0,S.jsx)(`span`,{className:`ch-clock-step`}),(0,S.jsx)(`span`,{className:`ch-clock-when`})]}),(0,S.jsxs)(`li`,{className:`ch-clock`,"data-clock":`season`,children:[(0,S.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,S.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,S.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,S.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,S.jsx)(`span`,{className:`ch-clock-pic`,children:(0,S.jsx)(`img`,{src:`/clashofclans/home/clock-pass.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,S.jsx)(`b`,{className:`ch-clock-name`,children:`Battle Pass`}),(0,S.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,S.jsx)(`span`,{className:`ch-clock-till`}),(0,S.jsx)(`span`,{className:`ch-clock-step`}),(0,S.jsx)(`span`,{className:`ch-clock-when`})]})]}),(0,S.jsx)(`button`,{type:`button`,className:`ch-clock-next`,id:`chClockNext`,"aria-label":`Next timer`,title:`Next timer`,children:(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`m8 9 4-4 4 4M8 15l4 4 4-4`})})})]})]})})]}),(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(Ie)}}),(0,S.jsx)(`div`,{className:`coc-content`,children:(0,S.jsxs)(`div`,{className:`grid-container`,children:[(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(Le)}}),(0,S.jsx)(`link`,{rel:`stylesheet`,href:`/coc-cards.css?v=20261211cl`}),(0,S.jsx)(`link`,{rel:`stylesheet`,href:`/coc-lobby.css?v=20261211cl`}),(0,S.jsx)(`link`,{rel:`stylesheet`,href:`/coc-villager.css?v=20261101ed`}),(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(Re)}}),(0,S.jsx)(`div`,{className:`layouts-army-container`,children:(0,S.jsxs)(`div`,{className:`layouts-box`,children:[(0,S.jsx)(`div`,{className:`lob-head lob-head--first`,id:`featured-townhalls`,children:(0,S.jsxs)(`div`,{className:`lob-head-text`,children:[(0,S.jsxs)(`h2`,{className:`lob-title`,children:[`Featured Meta`,` `,(0,S.jsx)(`em`,{children:`Layouts`})]}),(0,S.jsxs)(`div`,{className:`cv-say`,children:[(0,S.jsx)(`img`,{className:`cv-face`,src:`/images/coc/villager/face-flat.webp`,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`p`,{children:[(0,S.jsx)(`b`,{children:`Villager`}),`Hey Chief! Every base here is curated by Parcore, once the #1 Legend League player in PH rankings.`]})]})]})}),(0,S.jsxs)(`div`,{className:`th-pick`,children:[(0,S.jsxs)(`div`,{className:`layouts-list`,children:[` `,(0,S.jsxs)(`a`,{className:`th-card th-card--wide th-card--feat`,href:`/coc/town-hall-18/layouts`,children:[(0,S.jsxs)(`picture`,{children:[(0,S.jsx)(`source`,{media:`(min-width: 971px)`,srcSet:`/clashofclans/th18layouts/th18-25.webp`}),(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th18-face.webp`,alt:``,loading:`lazy`,decoding:`async`})]}),` `,(0,S.jsx)(`span`,{className:`th-tag`,children:`Latest`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th18icon.png`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`18`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th18-layouts.json`,children:`21 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card th-card--wide`,href:`/coc/town-hall-17/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/th17layouts/th17-4-compresso.jpg`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th17icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`17`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th17-layouts.json`,children:`30 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-16/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th16-3.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th16icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`16`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th16-layouts.json`,children:`24 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-15/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th15-5_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th15icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`15`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th15-layouts.json`,children:`34 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-14/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th14-6_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th14icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`14`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th14-layouts.json`,children:`12 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-13/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th13-3_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th13icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`13`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th13-layouts.json`,children:`39 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-12/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th12-3_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th12icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`12`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th12-layouts.json`,children:`13 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-11/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th11-2_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th11icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`11`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th11-layouts.json`,children:`22 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-10/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th10-4_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th10icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`10`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th10-layouts.json`,children:`23 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,S.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-9/layouts`,children:[(0,S.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th9-4_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th9icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`9`}),` `,(0,S.jsxs)(`span`,{className:`th-count`,children:[(0,S.jsx)(`span`,{"data-count-from":`/th9-layouts.json`,children:`26 layouts`}),` `,(0,S.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,` `,(0,S.jsx)(`a`,{className:`th-card th-card--soon`,href:`/coc/town-hall-8/layouts`,children:(0,S.jsxs)(`div`,{className:`th-foot`,children:[(0,S.jsx)(`img`,{className:`th-icon`,src:`/icons/th8icon.webp`,alt:``}),` `,(0,S.jsxs)(`div`,{className:`th-meta`,children:[(0,S.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,S.jsx)(`span`,{className:`th-name`,children:`8`}),` `,(0,S.jsx)(`span`,{className:`th-count`,children:`Coming soon`})]})]})})]}),(0,S.jsxs)(`div`,{className:`pk-view`,children:[(0,S.jsx)(`div`,{className:`pk-shots`}),` `,(0,S.jsx)(`svg`,{width:`0`,height:`0`,style:{position:`absolute`},"aria-hidden":`true`,focusable:`false`,children:(0,S.jsx)(`defs`,{children:(0,S.jsxs)(`linearGradient`,{id:`heartActiveFill`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,S.jsx)(`stop`,{offset:`0`,stopColor:`#ffd36b`}),(0,S.jsx)(`stop`,{offset:`.55`,stopColor:`#ff8a3d`}),(0,S.jsx)(`stop`,{offset:`1`,stopColor:`#e2531f`})]})})}),` `,(0,S.jsxs)(`div`,{className:`pk-info`,children:[(0,S.jsxs)(`div`,{className:`pk-id`,children:[(0,S.jsx)(`img`,{id:`pkIcon`,src:`/icons/th18icon.png`,alt:``,width:`56`,height:`56`}),` `,(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`span`,{className:`pk-title`,id:`pkTitle`,children:`Town Hall 18 · Base 1`}),` `,(0,S.jsx)(`span`,{className:`pk-cc`,id:`pkCc`})]})]}),(0,S.jsxs)(`div`,{className:`pk-actions`,children:[` `,(0,S.jsxs)(`button`,{type:`button`,className:`pk-like`,id:`pkLike`,"aria-pressed":`false`,"aria-label":`Like this base`,title:`Like this base`,children:[(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`pk-flame`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z`})}),(0,S.jsx)(`span`,{id:`pkLikeN`,hidden:!0,children:`0`})]}),` `,(0,S.jsx)(`a`,{className:`ch-btn ch-btn-primary pk-btn`,id:`pkCopy`,href:`/coc/town-hall-18/layouts`,target:`_blank`,rel:`noopener`,children:`Copy layout`}),` `,(0,S.jsx)(`a`,{className:`pk-all`,id:`pkAll`,href:`/coc/town-hall-18/layouts`,children:`All TH18 bases`})]})]})]})]}),(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(ze)}}),(0,S.jsxs)(`div`,{className:`lob-swap`,children:[(0,S.jsx)($,{}),(0,S.jsx)(M,{})]}),(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(Be)}}),(0,S.jsx)(fe,{}),(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(Ve)}}),(0,S.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(He)}}),(0,S.jsxs)(`section`,{className:`gt`,id:`worldTop`,"aria-labelledby":`gtTitle`,hidden:!0,children:[` `,(0,S.jsx)(`img`,{className:`gt-bg`,src:`/clashofclans/coctools/world-top-bg.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,S.jsxs)(`div`,{className:`gt-inner`,children:[(0,S.jsxs)(`div`,{className:`gt-top`,children:[(0,S.jsxs)(`div`,{className:`lb-head`,children:[(0,S.jsx)(`p`,{className:`lb-kicker lb-kicker--ivory`,id:`gtKicker`,children:(0,S.jsxs)(`span`,{children:[`Global top `,(0,S.jsx)(`b`,{children:`10`})]})}),(0,S.jsxs)(`h2`,{className:`lb-title`,id:`gtTitle`,children:[`Top players`,` `,(0,S.jsx)(`em`,{children:`of the week`})]}),(0,S.jsxs)(`div`,{className:`cv-say`,children:[(0,S.jsx)(`img`,{className:`cv-face`,src:`/images/coc/villager/face-flat.webp`,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,S.jsxs)(`p`,{children:[(0,S.jsx)(`b`,{children:`Villager`}),`Whoa… the world’s 10 best when this week’s leaderboard closed. Tap a player to see their profile.`]})]})]}),` `,(0,S.jsxs)(`a`,{className:`art-all`,href:`/coc/tools/leaderboards?region=global`,children:[`Full leaderboard`,(0,S.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,S.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]}),(0,S.jsx)(`ol`,{className:`gt-board`,id:`gtBoard`})]})]})]})})]})})]})}var Ie=`
/* ===================================================
   COC HERO

   Structure: .hero-overlay is the in-flow element that defines the
   section's height, and .hero-video is the absolutely-positioned art
   behind it. That is what lets the hero grow with its content instead of
   being pinned to a fixed band.

   Layout follows the reference the section was redesigned against: a
   small mono kicker, a statement headline with one phrase in the accent,
   readable body copy, a primary + secondary button pair, a proof row under
   a hairline, and a flush 2x2 of image cards with solid chip labels.
   Desktop puts copy left / cards right; mobile stacks and centres.

   Accent is #c23b3b throughout -- headline phrase, primary button, card
   chips, kicker dots. Everything else is neutral so those read as one
   system rather than competing.
   =================================================== */
/* auto, not a fixed 80vh: the section has overflow:hidden, so a fixed
   height silently cropped the bottom of the stack on shorter screens --
   at 700px tall the proof row was landing inside the 63px band the stepped
   divider overlaps, and being sliced by it. The 80vh floor moved to
   .hero-overlay (min-height there still centres the content when it is
   shorter than the floor, but lets the box grow when it is taller). */
.hero-section {
  min-height: 0;
  max-height: none;
  height: auto;
  text-align: left;
  background: #0c0c0d;
}

/* King fade-in: animates from near-black to the element's own filter
   (no "to" keyframe, so desktop's 0.64 and the phone's 0.86 both work). */
@keyframes ch-king-in {
  from { filter: brightness(0.1) saturate(0.6); }
}
.hero-video.is-lit { animation: ch-king-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  display: block;
  object-fit: cover;
  /* 54% x (was 50%): nudges the art left so the King sits a little clear
     of the cards, between them and the copy. */
  object-position: 54% 30%;
  z-index: 0;
  filter: brightness(0.64) saturate(0.9);
}

.hero-overlay {
  position: relative;
  inset: auto;
  z-index: 2;
  height: auto;
  /* Hugs its content (Nov 12 2026, Adrian: the full-screen banner "looks so boring" and hid everything below). */
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  /* stretch, not center: an older .hero-overlay rule near the top of the
     file sets align-items:center and would otherwise fall through, which
     shrink-wraps .ch-hero to its content and makes its margins meaningless. */
  align-items: stretch;
  /* 48px clears the fixed secondary top bar at >=971px. Sides = the page column. */
  /* Nov 12 2026: the top 48px sits under the fixed 64px bar, so 150 / 104 leaves the same ~104px of visible air
     above and below the tallest column (the Raid Weekend + cards stack) (it was ~50 above vs ~120 below). */
  padding: 150px var(--coc-side) 104px;
  /* Dark where the copy needs contrast (left), lighter toward the cards
     (right) -- they carry their own scrim. The first layer is a soft warm
     light on the King (he stands at ~48% across, between the copy and the
     cards, ~45% after the 54% nudge), and the left-to-right fade eases off around him (Oct 2026). */
  background:
    radial-gradient(ellipse 22% 42% at 45% 46%, rgba(255, 200, 140, 0.12) 0%, rgba(255, 200, 140, 0) 100%),
    linear-gradient(to bottom, rgba(10,10,11,0.42) 0%, rgba(10,10,11,0.45) 55%, rgba(10,10,11,0.65) 85%, rgba(10,10,11,0.88) 100%),
    linear-gradient(to right, rgba(10,10,11,0.94) 0%, rgba(10,10,11,0.82) 30%, rgba(10,10,11,0.42) 48%, rgba(10,10,11,0.5) 62%, rgba(10,10,11,0.2) 100%);
  overflow: hidden;
}

/* Ambient light behind the headline: a soft red radial that drifts a few
   percent and breathes over ~14s. This is what keeps the dark left half
   from reading as a flat black slab. It lives on a pseudo-element, not on
   .hero-video, because the parallax script owns that image's transform
   and a CSS animation on it would fight the scroll handler. transform +
   opacity only, so it stays on the compositor. */
.hero-overlay::before {
  content: "";
  position: absolute;
  z-index: 0;
  pointer-events: none;
  left: -10%;
  top: 10%;
  width: 60%;
  height: 80%;
  background: radial-gradient(ellipse at center, rgba(194, 59, 59, 0.16) 0%, rgba(194, 59, 59, 0.06) 40%, transparent 68%);
  animation: ch-ambient 14s ease-in-out infinite alternate;
}

@keyframes ch-ambient {
  from { transform: translate(0, 0) scale(1);     opacity: 0.7; }
  to   { transform: translate(6%, -5%) scale(1.12); opacity: 1;   }
}

/* No side margin: hero-overlay's padding is already the page column
   (--coc-side). Never margin auto -- that makes flexbox shrink-wrap this grid. */
.ch-hero {
  position: relative;
  z-index: 1;
  max-width: 1280px;
  display: grid;
  margin: 0;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  align-items: center;
  gap: 56px;
}

/* LEFT COLUMN ------------------------------------------------------- */
.ch-hero-left {
  min-width: 0;
}

/* KICKER (Dec 21 2026, Adrian: use the Genshin hero's "Klee's guide to" colour here). Two eyebrows in
   that lockup style -- the title face, wide tracking, warm ivory lit from the King's side -- sitting
   tight over the headline at 0.26 of its size, so they read as part of it rather than as a separate
   strip. One still red diamond between them (the pulsing dots read as "live", and nothing here is). */
.ch-kicker,
.lb-kicker.lb-kicker--ivory {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  margin-bottom: 14px;
  font: 900 calc((clamp(33px, 3.6vw, 60px) + 5px) * 0.26)/1 'Orbitron Title', sans-serif;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--lb-ivory);
  text-shadow: var(--lb-ivory-glow);
}
/* Section eyebrows (coc-lobby.css's .lb-kicker) sit over ~39px titles, not the hero's 57px; no live square. */
.lb-kicker.lb-kicker--ivory { overflow: visible; font-size: clamp(10px, 0.82vw, 12px); }
.lb-kicker.lb-kicker--ivory::before { content: none; }

.ch-kicker span,
.lb-kicker--ivory span {
  display: inline-flex;
  align-items: center;
  gap: 0.3em; /* flex drops the spaces between words and <b> */
  font-family: inherit; /* the page's * { font-family: oxanium } reset would win otherwise */
  white-space: nowrap;
}
.ch-kicker span + span,
.lb-kicker--ivory span + span { color: var(--lb-ivory-dim); }
/* The old import (.legacy/css/coc__index.1.css) still gives every eyebrow a pulsing square. */
.ch-kicker span::before { content: none; }
/* Digits in the clocks' face: the title face's 8 reads as a B at this size. */
.ch-kicker b,
.lb-kicker--ivory b { font: 800 1em/1 'Oxanium', sans-serif; letter-spacing: 0.12em; }
.ch-kicker span + span::before,
.lb-kicker--ivory span + span::before {
  content: "";
  animation: none;
  box-shadow: none;
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  margin-right: 0.4em;
  background: var(--lb-red);
  transform: rotate(45deg);
}


/* TITLE ------------------------------------------------------------- */
/* Size matches /web-resources/'s .hero-title exactly, so the two
   hero headlines on the site are the same scale. Negative tracking is the
   "pulled-in" display setting esports sites use for impact. */
.ch-title {
  font-family: 'Orbitron Title', sans-serif;
  font-size: calc(clamp(33px, 3.6vw, 60px) + 5px); /* +3px Nov 1 2026 (Adrian) */
  font-weight: 900;
  line-height: 1.02;
  letter-spacing: -1px;
  text-transform: uppercase;
  margin: 0 0 22px;
}

/* Sheen across the white lines only -- the red line is flat colour (see em
   below). Loops now: a 1.7s sweep, a long hold, a sweep back, a long hold,
   on a 10s cycle. The hold is most of the cycle on purpose -- a highlight
   that passes every few seconds reads as light moving across a surface;
   one that never stops reads as a loading bar. background-position stays
   inside 100% -> 0%: with a 250% background any value outside that range
   leaves a hole clean through the text, not an unhighlighted patch, and
   the ping-pong shape is what lets it loop without a visible reset jump. */
.ch-title-line {
  font-family: inherit; /* same reset as the em below -- else Oxanium */
  display: inline-block;
  background-repeat: no-repeat;
  background-size: 250% 100%;
  color: transparent;
  -webkit-background-clip: text;
          background-clip: text;
  animation: ch-title-shine 10s cubic-bezier(0.3, 0.7, 0.3, 1) 0.5s infinite both;
  background-image: linear-gradient(100deg,
    #c7ccd4 0%, #eef0f3 30%, #ffffff 42%, #eef0f3 54%, #c7ccd4 100%);
  filter: drop-shadow(0 3px 12px rgba(0, 0, 0, 0.55));
}

/* The glow breathes -- shadow radius and alpha only, colour never moves,
   so it reads as the light behind the word swelling, not the word itself
   changing. */
/* font-family: inherit -- the page's \`* { font-family: oxanium }\` reset
   (line ~75) otherwise wins over inheritance and set this line in a
   different face from the white lines above it. */
.ch-title em {
  font-family: inherit;
  font-style: normal;
  color: #c23b3b;
  text-shadow: 0 0 18px rgba(194, 59, 59, 0.4), 2px 4px 8px rgba(0, 0, 0, 0.4);
  animation: ch-red-breathe 4.5s ease-in-out infinite alternate;
}

@keyframes ch-title-shine {
  0%   { background-position: 100% 0; }
  17%  { background-position: 0% 0; }
  50%  { background-position: 0% 0; }
  67%  { background-position: 100% 0; }
  100% { background-position: 100% 0; }
}

@keyframes ch-red-breathe {
  from { text-shadow: 0 0 18px rgba(194, 59, 59, 0.40), 2px 4px 8px rgba(0, 0, 0, 0.4); }
  to   { text-shadow: 0 0 30px rgba(194, 59, 59, 0.75), 2px 4px 8px rgba(0, 0, 0, 0.4); }
}

/* COPY -------------------------------------------------------------- */
.ch-desc {
  font-family: 'Sora', sans-serif;
  font-size: 15.5px;
  font-weight: 400;
  line-height: 1.65;
  color: #a3a7ae;
  max-width: 500px;
  margin: 0; /* last in the column since the search went: a bottom margin pushed the text off-centre */
  text-wrap: balance; /* no lone "player." on the last line */
}

.ch-desc strong {
  font-family: inherit;
  color: #e2e5ea;
  font-weight: 600;
}



/* Jump targets for the hero buttons: clear the fixed top bar + secondary
   bar (~88px) with a little air, so the heading isn't tucked under them. */
#featured-townhalls,
#clash-tools { scroll-margin-top: 104px; }

/* Flat controls (Oct 2026; the hard 4px offset shadows went with the store
   buttons). 48px tall, 10px radius -- same family as the tracker's bar. */
.ch-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 48px;
  padding: 0 22px;
  border-radius: 0;
  border: 1px solid transparent;
  font-family: 'Sora', sans-serif;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease,
              transform 0.15s ease, box-shadow 0.15s ease;
}

.ch-btn svg {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.ch-btn-primary {
  border: 2px solid var(--lb-red-edge);
  border-radius: var(--lb-r);
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  color: #fff;
}
.ch-btn-primary:hover { border-color: var(--lb-red-edge); background: var(--lb-red-hover); }
.ch-btn-primary:hover svg { transform: translateY(2px); }

.ch-btn-ghost {
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  color: #e6e8ec;
  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;
}
.ch-btn-ghost:hover {
  border-color: var(--lb-edge);
  background: var(--lb-raise-hover);
  color: #fff;
}
.ch-btn:active { transform: scale(0.98); }

.ch-btn:focus-visible {
  outline: 2px solid #c23b3b;
  outline-offset: 3px;
}

/* Every hero loop switches off for people who have asked the OS for less
   motion. The one-shot title shine used to be the only animation here;
   now that there are five loops, this is not optional. */
@media (prefers-reduced-motion: reduce) {
  .ch-title-line,
  .ch-title em,
  .hero-overlay::before,
  .ch-btn-primary svg {
    animation: none;
  }
}

/* RIGHT COLUMN (Oct 24 2026) --------------------------------------------
   The Raid Weekend clock across the top, then two cards side by side: Base
   layouts and Army Maker, each with a HOT tag. All three are the same raised box. A card: the
   screenshot on top (its own sunken edge under it), then a footer strip --
   the nav icon on a grey key, the name in the title face, a live count, and
   an arrow in a well that turns into the red key on hover. */
.ch-hero-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  min-width: 0;
  /* width:100% is load-bearing: justify-self:end takes the item out of
     \`stretch\`, so without it the column shrinks to its content. */
  width: 100%;
  /* 470px (was 560, Oct 24 2026: Adrian wanted the column smaller). */
  max-width: 470px;
  justify-self: end;
}

/* LIVE CLOCKS (Dec 21 2026): six glass tiles, three across, time-limited
   events first. Sizes follow the column (cqi), which runs ~357px at a 1280
   window to 470px. Grey throughout (Adrian: the red live tile was "too
   colorful"): the ring fills dark grey for the always-on clocks and a
   lighter grey for an event that is live; one that hasn't started has an
   empty ring. At 1150px and under: one line with a switch, below. */
.ch-clock-till,
.ch-clock-next { display: none; }
.ch-clocks {
  grid-column: 1 / -1;
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ch-clock {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  min-width: 0;
  padding: 14px 4px 12px;
  box-sizing: border-box;
  text-align: center;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: rgba(17, 18, 21, 0.82);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 24px 60px -24px rgba(0, 0, 0, 0.8);
}
.ch-clock.is-live { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 24px 60px -24px rgba(0, 0, 0, 0.8); }
.ch-clock-ring {
  position: relative;
  flex: none;
  width: clamp(54px, 16.7cqi, 70px);
  aspect-ratio: 1;
  margin-bottom: 3px;
}
.ch-clock-ring svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  fill: none;
  stroke: #0b0c0e;
  stroke-width: 5;
}
.ch-clock-arc {
  stroke: transparent;
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 0.6s var(--lb-ease);
}
.ch-clock.is-running .ch-clock-arc { stroke: #6f747c; }
.ch-clock.is-live .ch-clock-arc { stroke: #b4b8bf; }
.ch-clock-pic {
  position: absolute;
  inset: 13%;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: #121317;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);
}
.ch-clock-pic img { width: 88%; height: 88%; object-fit: contain; }
.ch-clock-name,
.ch-clock-when {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* Clock titles in the secondary ivory (Dec 21 2026, Adrian), as in the Town Hall pages' clock band. */
.ch-clock-name {
  font: 900 clamp(9.5px, 2.5cqi, 10.5px)/1.1 'Orbitron Title', sans-serif;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lb-ivory);
  text-shadow: var(--lb-ivory-glow);
}
.ch-clock-time {
  font: 800 clamp(14px, 4.1cqi, 17px)/1 'Oxanium', monospace;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: #c8cbcd;
}
.ch-clock.is-near .ch-clock-time { color: #eff2f5; }
.ch-clock.is-live .ch-clock-time { color: #fff; }
.ch-clock-step {
  font: 700 9.5px/1 'Oxanium', sans-serif;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8b9099;
}
.ch-clock.is-live .ch-clock-step { color: #c8cbcd; }
.ch-clock-when {
  margin-top: auto;
  font: 500 clamp(10px, 2.75cqi, 10.5px)/1.2 'Sora', sans-serif;
  color: #8b9099;
}
@media (prefers-reduced-motion: reduce) {
  .ch-clock-arc { transition: none; }
}

/* NARROW DESKTOP / TABLET -------------------------------------------- */
/* Two columns need real room, and the viewport width isn't the space
   available: the sidebar takes ~245px of it, so a 1000px window leaves the
   hero only ~755px. That fits two columns only by squeezing both -- the
   buttons wrap onto separate lines and the cards shrink. Staying stacked
   until 1150px (the same threshold the page's old side art used for the
   same "is there actually room" reason) keeps both at full size. */
@media (max-width: 1150px) {
  /* Stacking begins at this width, but the height:auto fix for that was only
     ever applied at max-width:970px below. Between 971-1150px the hero kept
     the desktop height:75vh while its content switched to a single tall
     column (headline + paragraph + buttons + stats + four cards) -- more
     content than 75vh of most laptop/tablet screens holds, and
     .hero-section's overflow:hidden silently cropped the top of it instead
     of erroring, which is what made this easy to miss. */
  .hero-section {
    min-height: 0;
    max-height: none;
    height: auto;
  }

  .ch-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
  /* Stacked: only the raid clock stays (the bottom nav / menus carry
     Layouts and Armies), under the copy at the copy's width. */
  .ch-hero-cards {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    max-width: 520px;
    justify-self: start;
    border: 2px solid var(--lb-edge);
    border-radius: var(--lb-r);
    background: var(--lb-box);
    box-shadow: var(--lb-shadow);
  }
  /* One timer on one line: ring | name over "Ends in" | the time | the key that shows the next one. */
  .ch-clocks { display: block; flex: 1; min-width: 0; }
  .ch-clock { display: none; }
  .ch-clock.is-shown {
    display: grid;
    grid-template: 'ring name time' auto 'ring till time' auto / 38px minmax(0, 1fr) auto;
    align-items: center;
    gap: 3px 9px;
    padding: 9px 0 9px 11px;
    border: 0;
    background: none;
    box-shadow: none;
    -webkit-backdrop-filter: none;
            backdrop-filter: none;
    text-align: left;
  }
  .ch-clock-ring { grid-area: ring; width: 38px; margin: 0; }
  .ch-clock-name { grid-area: name; align-self: end; font: 600 14px/1.25 'Sora', sans-serif; letter-spacing: 0; text-transform: none; text-shadow: none; color: #f2f3f5; }
  .ch-clock-till { display: block; grid-area: till; align-self: start; font: 400 12px/1.25 'Sora', sans-serif; color: #a3a7ae; }
  .ch-clock.is-live .ch-clock-till { color: var(--lb-red-text); }
  .ch-clock-time { grid-area: time; font-size: 17px; color: #fff; }
  .ch-clock-step,
  .ch-clock-when { display: none; }
  .ch-clock-next {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    margin-left: -8px; /* its icon is small: the room goes to the name */
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: none;
    color: #8b9099;
    cursor: pointer;
  }
  .ch-clock-next svg { width: 18px; height: 18px; }
  .ch-clock-next:active { color: #fff; }
  .ch-clock-next:focus-visible { outline: 2px solid #f2f3f5; outline-offset: -4px; }
}
@media (max-width: 1150px) and (hover: hover) { .ch-clock-next:hover { color: #fff; } }
@media (max-width: 350px) {
  .ch-clock.is-shown { grid-template-columns: 28px minmax(0, 1fr) auto; column-gap: 7px; }
  .ch-clock-ring { width: 28px; }
  .ch-clock-name { font-size: 13px; }
  .ch-clock-time { font-size: 15px; }
}

/* MOBILE / TABLET ---------------------------------------------------- */
/* Compact poster (Oct 24 2026, Adrian: "compress it"; was a full-screen
   poster with the King in the middle). The banner is only as tall as its
   content now: headline + one line of copy on the left with the King peeking
   in from the right beside them, then the tag search, then the raid clock as
   one strip. No kicker (the secondary bar already says Clash of Clans) and no
   Capital Hall / day bars -- the countdown carries the raid on its own. */
@media (max-width: 970px) {
  /* Undoes the base 200px letterbox (declared twice, base + mobile). */
  .hero-section {
    min-height: 0;
    max-height: none;
    margin-top: 0;
    height: auto;
  }

  /* The art is a box on the banner's top-right, not the whole banner: the
     King (~47% across the file) lands in its middle, so he stands to the right
     of the headline. The mask fades the box's left and bottom edges into the
     page dark, so there is no seam where the picture stops. */
  .hero-video {
    inset: 0 0 auto auto;
    width: 66%;
    height: 330px;
    margin-top: 0;
    object-position: 38% 18%;
    filter: brightness(0.9) saturate(1.05);
    /* King = the focal point (Adrian, Oct 27 2026): zoom in on him, which
       pushes the Builder's face up and out; the overlay darkens what's left. */
    transform: translate(3%, -8%) scale(1.45);
    transform-origin: 60% 56%;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 38%), linear-gradient(to bottom, #000 62%, transparent 100%);
    -webkit-mask-composite: source-in;
            mask-image: linear-gradient(to right, transparent 0%, #000 38%), linear-gradient(to bottom, #000 62%, transparent 100%);
            mask-composite: intersect;
  }

  /* No min-height: the banner hugs its content. Layers: dark on the left
     behind the headline, clear on the King's side, solid page dark from the
     search down so the bar and clock sit on a calm ground. */
  .hero-overlay {
    align-items: stretch;
    justify-content: flex-start;
    /* 50px clears the secondary top bar over the banner's top edge. */
    padding: 50px 5% 20px;
    min-height: 0;
    background:
      linear-gradient(to bottom, rgba(10,10,11,0.85) 0, rgba(10,10,11,0.45) 80px, rgba(10,10,11,0) 140px),
      radial-gradient(ellipse 34% 150px at 76% 165px, rgba(10,10,11,0) 55%, rgba(10,10,11,0.55) 100%),
      linear-gradient(to right, rgba(10,10,11,0.9) 0%, rgba(10,10,11,0.6) 46%, rgba(10,10,11,0) 74%),
      linear-gradient(to bottom, rgba(10,10,11,0) 200px, rgba(10,10,11,0.9) 280px, #0c0c0d 330px);
  }

  /* Warm light on the King's spot (moves with .hero-video). */
  .hero-overlay::before {
    left: 0;
    top: 0;
    width: 100%;
    height: 330px;
    background: radial-gradient(ellipse 30% 36% at 76% 50%,
      rgba(255, 190, 110, 0.28) 0%,
      rgba(255, 190, 110, 0) 70%);
    animation: none;
    opacity: 1;
  }

  .ch-hero {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
    margin: 0;
  }
  .ch-hero-left {
    display: flex;
    flex-direction: column;
    container-type: inline-size; /* the title's cqi size below */
  }

  .ch-kicker { display: none; }

  /* Left ~60%: the King has the rest. */
  /* Max 3 lines (Adrian, Oct 27 2026): "STOP COPYING", the widest line, is
     ~10.4em in Orbitron, so the size follows the column to keep it on one. */
  .ch-title {
    max-width: 84%;
    font-size: min(36px, calc(84cqi / 10.4 + 2px)); /* +2px Nov 1 2026 (Adrian) */
    line-height: 1;
    letter-spacing: -0.5px;
    margin: 6px 0 10px;
  }
  /* Solid white here. The desktop shine is a moving gradient clipped to
     the letters; paused or under reduced motion it rests on its grey end,
     which left the headline dimmer than the stat numbers below it. */
  .ch-title-line {
    animation: none;
    background: none;
    color: #f4f5f7;
  }
  /* No red glow: over warm art it blurred the letters into the background.
     A dark shadow gives the red line its edge instead. */
  .ch-title em {
    animation: none;
    color: #d64545;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
  }

  .ch-desc {
    max-width: 60%; /* stops before the King */
    font-size: 14px;
    line-height: 1.5;
    margin: 0;
    color: #c3c7cd;
    text-wrap: pretty;
  }


  /* RAID CLOCK STRIP: medal + name on the left, the four wells on the right,
     one row. The "Live" chip gives way to the state line turning red. */
  .ch-hero-cards { max-width: none; }
}
`,Le=`

.layouts-army-container { display: flex;}


/*reddddd*/
/* No texture. Two soft light sources on a near-black base -- a wide
   neutral glow at the top centre (the section reads as lit from the hero
   above it) and a whisper of the #c23b3b accent at the very top edge so
   the seam feels intentional. Both fade out well before the cards, so the
   base screenshots on the tiles are the only busy thing in view. */
.layouts-box {
  position: relative;
  z-index: 3;
  width: 100%;
  /* No min-height (was 1200px): it padded the section with ~700px of
     empty space under the Clash tools grid once Sites we use was removed. */
  /* No border of its own: the .ch-ticker band directly above carries the
     seam (its own top and bottom hairlines). The two top glows below still
     make the section read as lit from above. */
  /* Was 120px -- with nothing placed in it, that read as dead space before
     the feature banner rather than a deliberate gap. Trimmed to pair with
     the banner's own top fade (.cl-feature-scrim) instead of doing all the
     separating work alone. */
  padding-bottom: 0;
}
/* Ported from /web-resources/'s .layouts-title-box system
   (hwr-css.css ~line 2779) instead of this page's own centered version --
   left-aligned, a flex column instead of a centered block. No divider
   (the line + red stub under the subtitle were removed, Oct 2026). This page's four .layouts-title-box instances all have
   plain text directly inside .layouts-title (no icon, no wrapping <span>)
   so the gradient clip below is applied straight to .layouts-title itself
   rather than requiring the child-span markup HWR's version uses -- same
   look, no markup changes needed at any of the four call sites. */
/* First heading under the seam ticker. 84 + the box's own 12px padding
   puts the title text 96px below the band, matching the ~96px between the
   hero's proof row and the band above it at a standard desktop height.
   That top figure is not fixed -- the hero is a min-height:80vh box with
   centred content, so its leftover height splits above and below -- but
   96 is what a 1080p window lands on, and the two only drift apart on
   unusually tall or short screens. */
.layouts-box > .layouts-title-box:first-child {
  margin-top: 68px;
}
/* One rhythm for every section heading on this page (Oct 2026): 56px from
   the section above, 20px to its own cards (10px on phones). Two classes so
   it beats coc-cards.css's .tools-title-box, which loads after this. */
.layouts-box > .layouts-title-box {
  margin-top: 68px;
  margin-bottom: 20px;
}
.layouts-title-box {
  /* page-column side insets (--coc-side) -- shared with .layouts-list /
     .guides-list / .ct-grid below and with the hero, so all stay lined up. */
  margin: 50px var(--coc-side) 20px var(--coc-side);
  border-radius: 0;
  padding: 12px 0;
  text-align: left;
  background: transparent;
  border-bottom: none;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Quiet "View more" link, right end of a heading, sitting on the divider. */
.ltb-more {
  position: absolute;
  right: 0;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: 500 12px/1 'Sora', sans-serif;
  color: #7a7d82;
  text-decoration: none;
  transition: color 0.2s;
}
.ltb-more svg {
  width: 13px;
  height: 13px;
  transition: transform 0.2s;
}
.ltb-more:hover,
.ltb-more:focus-visible {
  color: #fff;
}
.layouts-title-box:has(.ltb-more) .layouts-subtitle {
  padding-right: 92px; /* keeps a wrapping subtitle clear of the link */
}
.ltb-more:hover svg {
  transform: translateX(2px);
}
/* Popular Articles: the title is a link (keeps the gradient -- the parent's
   background-clip paints through it), and the ‹ › pair sits at the right
   end with "View all" just left of it. Phones hide the pair (they swipe). */
.layouts-title a {
  color: inherit;
  font: inherit; /* a site-wide link rule sets Oxanium */
  letter-spacing: inherit;
  text-decoration: none;
}
.layouts-title a:hover,
.layouts-title a:focus-visible {
  text-decoration: underline;
  text-decoration-color: #c23b3b;
  text-underline-offset: 6px;
}
.layouts-title-box .art-nav {
  position: absolute;
  right: 0;
  bottom: 8px;
}
.layouts-title-box:has(.art-nav) .ltb-more {
  right: 98px;
}
.layouts-title-box:has(.art-nav) .layouts-subtitle {
  padding-right: 190px;
}
.art-track,
.art-pager {
  --art-side: var(--coc-side, 5%);
}
@media (max-width: 970px) {
  .layouts-title-box:has(.art-nav) .ltb-more {
    right: 0;
  }
  .layouts-title-box:has(.art-nav) .layouts-subtitle {
    padding-right: 92px;
  }
}
.layouts-title {
  display: flex;
  align-items: center;
  gap: 8px;
  /* Matched to /web-resources/'s .layouts-title exactly (was
     clamp(16px, 2vw, 22px) here) -- one clamp covers both ends since the
     2vw middle term is what makes it shrink on its own toward mobile,
     there's no separate mobile override on either page. */
  font-size: calc(clamp(19px, 2.2vw, 30px) + 2px);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-family: 'Orbitron Title', sans-serif;
  background: linear-gradient(90deg, #ffffff, #c0c9d4);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.layouts-subtitle {
  font-family: 'Sora', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #7a7d82;
  letter-spacing: 0.2px;
  text-transform: none;
  margin-top: 0;
}
@media (max-width: 970px) {
  .layouts-box > .layouts-title-box:first-child {
    margin-top: 44px;
  }
  .layouts-box > .layouts-title-box {
    margin-top: 44px;
    margin-bottom: 12px;
    gap: 8px;
  }
  .layouts-title-box {
    margin-left: 5%;
    margin-right: 5%;
    margin-top: 80px;
  }
  .layouts-subtitle {
    font-size: 11px;
  }
}

/* LOBBY SECTION HEADS (Oct 2026) -------------------------------------
   Statement heading with a red last phrase, like the hero's "DON'T WORK."
   Used by the Town Hall section and the Articles band; .lob-more is the
   "see all" link. font-family is set on every text element: the page's
   \`* { oxanium }\` reset beats inheritance.
   .lob-head, .lob-title, .lob-go and the Articles band (.as-band) live in
   coc-hub-menus.css "CLASH GUIDES BAND": the TH layouts / army pages show
   the same band. Only the lobby-only pieces stay here. */
.lob-head--first { padding-top: 80px; }
.lob-head-text {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 760px;
  min-width: 0;
}
.lob-sub,
.lob-sub span {
  margin: 0;
  font-family: 'Sora', sans-serif;
  line-height: 1.6;
  color: #a3a7ae;
}
/* font-family inherit: the page's \`* { oxanium }\` reset beats inheritance. */
.lob-sub strong {
  font-family: inherit;
  font-weight: 600;
  color: #e6e8ec;
}
.lob-more {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  color: #e6e8ec;
  transition: background-color 0.15s ease, transform 0.1s ease, box-shadow 0.1s ease;
}
.lob-more span { font-family: inherit; }
.lob-more:hover { border-color: var(--lb-edge); background: var(--lb-raise-hover); color: #fff; }
.lob-more svg {
  width: 15px;
  height: 15px;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.lob-more:hover svg { transform: translateX(3px); }
.lob-more:focus-visible { outline: 2px solid #c23b3b; outline-offset: 4px; }

@media (max-width: 970px) {
  /* TH18 is a small two-per-row card on phones: its "Latest" tag moves to
     the top-right corner, clear of the Town Hall icon. */
  .layouts-list .th-card .th-tag {
    top: 6px;
    right: 6px;
    left: auto;
    padding: 2px 6px;
    font-size: 8px;
  }
  .lob-head-text { gap: 8px; }
  .lob-head--first { padding-top: 56px; }
  .lob-sub-more { display: none; }
}


`,Re=`
.ch-ticker {
  position: relative;
  z-index: 3;
  box-sizing: border-box;
  height: 36px;
  margin-top: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  background: #0e0e10;
}
/* The ticker sits after the banner at every width (Oct 20: phones had it
   above). On phones the hero carries the 38px that clears the secondary bar
   overlapping .coc-main (see the 970px block below). */
.hero-section { order: -1; }

/* The mask lives here, not on .ch-ticker -- on the band it would fade the
   borders and background at the ends too, not just the text. */
.ch-ticker-viewport {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%);
}

.ch-ticker-track {
  display: flex;
  width: max-content;
  /* Negative delay starts the loop a third of the way in, so the first
     item is never sitting under the left-edge fade on load looking cut
     off. Both sets are identical, so where it starts is invisible. */
  animation: ch-ticker 130s linear infinite;
  animation-delay: -24s;
  will-change: transform;
  backface-visibility: hidden;
}

/* Pause on hover -- but only where hover is a real thing. On touch, :hover
   sticks after a tap, which froze the band until the next tap somewhere
   else. */
@media (hover: hover) {
  .ch-ticker:hover .ch-ticker-track { animation-play-state: paused; }
}

.ch-ticker-set {
  display: flex;
  align-items: center;
  padding: 12px 0;
}

/* Same dot as the hero kicker, held still -- pulsing dozens of them would
   turn the band into a light show. */
.ch-ticker-set span {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-right: 40px;
  font-family: 'Oxanium', sans-serif;
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: #a3a7ae;
  white-space: nowrap;
}

.ch-ticker-set span::before {
  content: "";
  flex-shrink: 0;
  width: 5px;
  height: 5px;
  border-radius: 0;
  background: #4a4e55;
}
/* Event name brighter than its timer (Oct 12: was all one 9.5px grey). */
.ch-ticker-set span b,
.ch-ticker-set span em {
  font: inherit;
  color: inherit;
}
.ch-ticker-set span b { color: #e6e8ec; }

/* translate3d, not translateX: forces the track onto its own compositor
   layer for the whole run, so the text is rasterised once and slid, not
   re-painted at fractional positions every frame (the "shimmer" a long
   marquee gets otherwise). -50% of the track is exactly one set. */
@keyframes ch-ticker {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}

/* Phones: same strip under the banner, as on desktop (Oct 20). Fixed
   height so the hero can subtract it and land the ticker right on the
   bottom nav on load (see .hero-overlay's min-height in the 970px block). */
@media (max-width: 970px) {
  :root { --ch-ticker-h: 34px; }
  .ch-ticker { height: var(--ch-ticker-h); margin-top: 0; display: flex; align-items: center; }
  .ch-ticker-viewport { flex: 1; min-width: 0; }
  .ch-ticker-set { padding: 0; }
  .ch-ticker-set span { font-size: 9px; letter-spacing: 1px; margin-right: 28px; }
}
/* Hero -> Town Halls seam (the ticker used to sit here). */
.layouts-box { border-top: 1px solid rgba(255, 255, 255, 0.07); }

@media (prefers-reduced-motion: reduce) {
  .ch-ticker-track { animation: none; }
}
`,ze=`
    /* TH8 filler is phones-only; the picker's display:flex would show it. */
    @media (min-width: 971px) { .th-pick .layouts-list .th-card.th-card--soon, .th-pick .th-card .th-tag { display: none; } }
    /* TOWN HALL PICKER (>=1200px). Placed after coc-cards.css on purpose, so
       equal-specificity rules here win over the grid's. The rail is quiet --
       solid rows, colour icon, name, count, arrow -- so the big preview is
       the only picture (Oct 2026: art-backed rows made the two fight).
       Below 1200px none of this applies: laptops get the card grid, phones
       their two-per-row art cards. */
    .pk-view { display: none; }
    .pk-view {
      border: 2px solid var(--lb-edge);
      border-radius: var(--lb-r);
      background-color: var(--lb-box);
      box-shadow: var(--lb-shadow);
    }
    .th-pick { margin-bottom: 80px; }
    .th-pick .layouts-list { margin-top: 0; }
    @media (max-width: 970px) { .th-pick { margin-bottom: 56px; } }
    @media (min-width: 1200px) {
      .th-pick {
        display: grid;
        grid-template-columns: 348px minmax(0, 1fr);
        gap: 32px;
        margin: 0 var(--coc-side) 80px;
      }
      /* One panel, rows split by hairlines (Oct 12): ten separately boxed
         rows 4px apart read as a cramped settings list. */
      .th-pick .layouts-list {
        display: flex;
        flex-direction: column;
        gap: 0;
        margin: 0;
        background: #121317;
        overflow: hidden;
      }
      .th-pick .th-card,
      .th-pick .th-card.th-card--wide,
      .th-pick .th-card:not(.th-card--wide) {
        grid-column: auto;
        aspect-ratio: auto;
        min-height: 0;
        flex: 1 0 52px;
        height: auto;
        flex-direction: row;
        align-items: center;
        padding: 0 18px 0 14px;
        border: 0;
        background: transparent;
        transition: background 0.15s ease;
      }
      .th-pick .th-card + .th-card { border-top: 1px solid rgba(255, 255, 255, 0.06); }
      .th-pick .th-card .th-bg,
      .th-pick .th-card::after { display: none; }
      .th-pick .th-card:hover {
        transform: none;
        background: #17181c;
      }
      .th-pick .th-card.is-on { background: #202127; }
      .th-pick .th-card.is-on .th-name { color: #fff; }
      .th-pick .th-card .th-foot,
      .th-pick .th-card.th-card--wide .th-foot,
      .th-pick .th-card:not(.th-card--wide) .th-foot { flex: 1; min-width: 0; gap: 12px; }
      .th-pick .th-card .th-icon,
      .th-pick .th-card.th-card--wide .th-icon,
      .th-pick .th-card:not(.th-card--wide) .th-icon { width: 30px; height: 30px; filter: none; }
      .th-pick .th-card:hover .th-icon { transform: none; }
      /* One line: "Town Hall 18  [Latest]" ...... "21 layouts  >" */
      .th-pick .th-card .th-meta {
        flex: 1;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        text-shadow: none;
      }
      .th-pick .th-card .th-label { display: none; }
      .th-pick .th-card .th-name,
      .th-pick .th-card.th-card--wide .th-name,
      .th-pick .th-card:not(.th-card--wide) .th-name {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        margin: 0;
        font-family: 'Sora', sans-serif;
        font-size: calc(15px + 2px);
        font-weight: 600;
        letter-spacing: 0;
        color: #c9ccd2;
      }
      .th-pick .th-card .th-name::before { content: 'Town Hall '; white-space: pre; margin-right: -8px; }
      /* No "Latest" on desktop (Adrian, Oct 27 2026). */
      .th-pick .th-card .th-tag { display: none; }
      .th-pick .th-card .th-count,
      .th-pick .th-card.th-card--wide .th-count,
      .th-pick .th-card:not(.th-card--wide) .th-count {
        gap: 10px;
        font-size: 12.5px;
        color: #6f747c;
      }
      .th-pick .th-card .th-arrow,
      .th-pick .th-card:not(.th-card--wide) .th-arrow { width: 15px; height: 15px; color: #8b9098; }
      .th-pick .th-card:hover .th-count,
      .th-pick .th-card.is-on .th-count { color: #c9ccd2; }
      .th-pick .th-card:hover .th-arrow,
      .th-pick .th-card.is-on .th-arrow { color: #fff; }

      /* The preview: every TH's art stacked, .is-on fades in. scale 1.08 from
         the bottom edge hides the game's blue/white top bar (screenshots). */
      /* Art on top, title + actions on a solid strip under it (Oct 12):
         over the busy base screenshot they needed a heavy fade. */
      .pk-view {
        display: flex;
        flex-direction: column;
        position: relative;
        min-height: 0;
        overflow: hidden;
        background: #121317;
      }
      .pk-shots { position: relative; flex: 1; min-height: 0; overflow: hidden; }
      .pk-shots img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: scale(1.08);
        transform-origin: 50% 100%;
        opacity: 0;
        transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .pk-shots img.is-on { opacity: 1; }
      .pk-info {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 16px 24px;
        padding: 16px 20px 16px 22px;
      }
      .pk-info {
        border: 0;
        border-radius: var(--lb-r);
        background-color: rgba(0, 0, 0, 0.25);
        box-shadow: var(--lb-ring-well);
      }
      .pk-id { display: flex; align-items: center; gap: 16px; min-width: 0; }
      .pk-id img {
        flex: none;
        width: 44px;
        height: 44px;
        object-fit: contain;
        filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.7));
      }
      .pk-id > div { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .pk-title {
        font-family: 'Sora', sans-serif;
        font-size: calc(18px + 2px);
        font-weight: 700;
        color: #f2f3f5;
      }
      .pk-cc {
        font-family: 'Sora', sans-serif;
        font-size: 13.5px;
        color: #c9ccd2;
      }
      .pk-cc b { font-family: inherit; font-weight: 600; color: #f2f3f5; }
      .pk-cc:empty { display: none; }
      .pk-actions {
        --pk-control-bg: linear-gradient(180deg, #26282e, #1b1c21);
        --pk-control-hover-bg: linear-gradient(180deg, #31343b, #24262b);
        --pk-control-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 10px -4px rgba(0, 0, 0, 0.45);
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .pk-all {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 40px;
        margin-left: 0;
        padding: 0 13px;
        border: 0;
        border-radius: 0;
        background: var(--pk-control-bg);
        box-shadow: var(--pk-control-shadow);
        font-family: 'Sora', sans-serif;
        font-size: 13px;
        font-weight: 600;
        color: #c9ccd2;
        text-decoration: none;
        transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
      }
      .pk-all::after { content: '→'; display: inline-block; transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); }
      .pk-all:hover { background: var(--pk-control-hover-bg); color: #eff2f5; }
      .pk-all:hover::after { transform: translateX(3px); }
      .pk-all:active { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }
      .pk-all:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.35); outline-offset: 2px; }
      .pk-btn,
      .pk-btn span {
        font-family: 'Sora', sans-serif;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0;
        text-transform: none;
      }
      .pk-btn { height: 46px; padding: 0 20px; }
      .pk-btn:hover svg { transform: translate(2px, -2px); }

      /* Flame like: the same keycap face as Copy layout, grey outline at
         rest, ember-filled once lit (th-layouts.css .corner-like). */
      .pk-like {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        min-width: 40px;
        height: 40px;
        padding: 0 13px;
        border: 0;
        border-radius: 0;
        background: var(--pk-control-bg);
        box-shadow: var(--pk-control-shadow);
        color: #8b9099;
        font-family: 'Sora', sans-serif;
        font-size: 13px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .pk-like:hover { background: var(--pk-control-hover-bg); color: #eff2f5; }
      .pk-like:active { transform: translateY(1px); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45); }
      .pk-like:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.35); outline-offset: 2px; }
      .pk-like:disabled { cursor: progress; }
      .pk-flame {
        width: 18px;
        height: 18px;
        flex: none;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: fill 0.15s ease, stroke 0.15s ease;
      }
      .pk-like.is-liked { color: #fff; }
      .pk-like.is-liked .pk-flame {
        fill: url(#heartActiveFill);
        stroke: #ffb26b;
        filter: drop-shadow(0 2px 5px rgba(255, 138, 61, 0.45));
      }
      .pk-like.just-liked .pk-flame { animation: pk-like-pop 0.32s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes pk-like-pop { 40% { transform: scale(1.25); } }
      @media (prefers-reduced-motion: reduce) { .pk-like.just-liked .pk-flame { animation: none; } }
    }
    `,Be=`
.lob-swap { display: flex; flex-direction: column; }
@media (min-width: 971px) {
  .lob-swap > .cpt { order: 2; }
}
/* the shared ground runs out into the footer's black */
.layouts-box::after { content: ''; position: absolute; z-index: -1; inset: auto 0 0; height: 140px; background: linear-gradient(transparent, #000); pointer-events: none; }
`,Ve=`
/* SPACING. Clash tools -> tracker promo: the grid's 56 margin + the box's 64 padding
   made a 120 gap. Now 88 on desktop, 64 on phones. (The FAQ and the Live
   band below it were removed from /coc/, Dec 21 2026.) */
.coc-content .tc-grid{ margin-bottom:24px; }
@media (max-width:970px){
  .coc-content .tc-grid{ margin-bottom:0; }
}
`,He=`
/* KEYCAP BUTTONS (Oct 2026, his pick): the Town Hall preview buttons and
   the tracker's Track + Clan/Player switch use the TH
   layouts/army pages' buttons (th-layouts.css: .layout-link = "COPY
   LAYOUT", the TH chips' selected key). Values copied from th-layouts.css's
   --key-* tokens -- keep the two in step. (The hero's two stay red +
   outlined, his call.) Placed after the picker and tracker styles so it
   wins over them. */
.ch-btn.pk-btn {
  border: 0;
  border-radius: 0;
  background: linear-gradient(180deg, #26282e, #1b1c21);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 10px -4px rgba(0, 0, 0, 0.45);
  color: #c9ccd2;
  -webkit-backdrop-filter: none;
          backdrop-filter: none;
}
.ch-btn.pk-btn:hover {
  background: linear-gradient(180deg, #31343b, #24262b);
  color: #eff2f5;
}
.ch-btn.pk-btn:active {
  transform: translateY(1px);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
}
.ch-btn.pk-btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}
/* Copy layout (Oct 12, his pick): the one red keycap in the preview strip,
   Sora sentence case like the rest of the block. Hover goes darker, not
   lighter -- white on a lighter red fell under 4.5:1. */
.ch-btn.pk-btn {
  height: 40px;
  padding: 0 20px;
  background: linear-gradient(180deg, #c94040, #b23333);
  color: #fff;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
}
.ch-btn.pk-btn:hover { background: linear-gradient(180deg, #b83939, #9e2d2d); color: #fff; }

/* Keep the featured-base actions together as one small control dock. The
   raised grey keys match the TH cards; Copy layout carries the CoC red. */
.pk-actions {
  gap: 6px;
  padding: 5px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: var(--lb-r);
  background: rgba(8, 9, 11, 0.42);
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.38);
}
.pk-actions .pk-like,
.pk-actions .pk-all {
  height: 40px;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  color: #c9ccd2;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}
/* Raised keys press in (Dec 21 2026, Adrian: the well's buttons should read raised). */
.pk-actions .pk-like:active,
.pk-actions .pk-all:active,
.pk-actions .ch-btn.pk-btn:active {
  transform: translateY(1px);
  box-shadow: var(--lb-btn-down);
}
.pk-actions .pk-like:hover,
.pk-actions .pk-all:hover {
  border-color: var(--lb-edge);
  background: var(--lb-raise-hover);
  color: #fff;
}
.pk-actions .pk-like:focus-visible,
.pk-actions .pk-all:focus-visible,
.pk-actions .pk-btn:focus-visible {
  outline: 2px solid var(--lb-red-text);
  outline-offset: 2px;
}
.pk-actions .ch-btn.pk-btn {
  height: 40px;
  border: 2px solid var(--lb-red-edge);
  border-radius: var(--lb-r);
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  color: #fff;
}
.pk-actions .ch-btn.pk-btn:hover {
  border-color: var(--lb-red-edge);
  background: var(--lb-red-hover);
  color: #fff;
}
/* FEATURED TOWN HALLS, RAISED (Oct 24 2026, Adrian: "the boxes don't feel
   like they belong to the page", phones most of all). Layout untouched; every
   piece now wears the site's recipes (11layout.css --lb-*):
   - phones / laptops: each Town Hall is a key (2px edge, light ring, darker
     bottom ledge) that presses in on tap; the art dims behind the label;
     TH8 "Coming soon" sits sunken (a well) because it isn't a button yet.
   - desktop >=1200px: the rail is one sunken well, its rows flat until the
     picked one rises as the grey key (CoC's tab rule); the preview is one
     raised box with the art on top and its title + actions as the footer.
   After the picker + keycap styles on purpose, so equal selectors win. */
.layouts-list .th-card {
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background-color: var(--lb-box);
  box-shadow: var(--lb-btn), 0 10px 22px -14px rgba(0, 0, 0, 0.85);
}
.layouts-list .th-card:hover {
  border-color: var(--lb-edge);
  box-shadow: var(--lb-btn), 0 16px 28px -14px rgba(0, 0, 0, 0.9);
}
.layouts-list .th-card .th-tag {
  padding: 4px 8px 3px;
  border: 2px solid var(--lb-red-edge);
  border-radius: 4px;
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
}
@media (max-width: 970px) {
  .layouts-list .th-card:not(.th-card--feat) .th-bg {
    filter: brightness(0.62) saturate(0.95);
  }
  .layouts-list .th-card:not(.th-card--feat)::after {
    background: linear-gradient(90deg, rgba(14, 15, 18, 0.94) 0%, rgba(14, 15, 18, 0.7) 55%, rgba(14, 15, 18, 0.35) 100%);
  }
  .layouts-list .th-card:not(.th-card--feat):active,
  .layouts-list .th-card.th-card--feat:active {
    transform: translateY(1px);
    border-color: var(--lb-edge);
    box-shadow: var(--lb-btn-down);
  }
  .layouts-list .th-card:not(.th-card--feat) .th-name {
    font-weight: 900;
    letter-spacing: 0.2px;
  }
  .layouts-list .th-card:not(.th-card--feat) .th-count {
    color: #9aa0a8;
  }
  .layouts-list .th-card.th-card--soon {
    background: var(--lb-well);
    box-shadow: var(--lb-ring-well);
  }
  .layouts-list .th-card.th-card--soon:active {
    transform: none;
    box-shadow: var(--lb-ring-well);
  }
}
@media (min-width: 1200px) {
  /* Sunken (Nov 12 2026, Adrian): the tool cards' well -- darker than the section, shadow inside the top edge,
     a faint light line under the bottom one -- so the picked row (the grey key) sits up out of it. */
  .th-pick .layouts-list {
    gap: 4px;
    padding: 6px;
    border: 2px solid var(--lb-edge);
    border-radius: var(--lb-r);
    background: #0d0e11;
    box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);
  }
  .th-pick .th-card + .th-card { border-top: 0; }
  .th-pick .th-card,
  .th-pick .th-card.th-card--wide,
  .th-pick .th-card:not(.th-card--wide) {
    flex: 1 0 44px;
    padding: 0 14px 0 10px;
    border: 2px solid transparent;
    border-radius: var(--lb-r);
    background: transparent;
    box-shadow: none;
    transition: background-color 0.15s ease, box-shadow 0.15s ease;
  }
  .th-pick .th-card:hover {
    border-color: transparent;
    background: rgba(255, 255, 255, 0.035);
    box-shadow: none;
  }
  .th-pick .th-card.is-on {
    border-color: var(--lb-edge);
    background: var(--lb-raise);
    box-shadow: var(--lb-btn);
  }
  .th-pick .th-card .th-name,
  .th-pick .th-card.th-card--wide .th-name,
  .th-pick .th-card:not(.th-card--wide) .th-name {
    font-family: 'Oxanium', sans-serif; font-style: normal; /* Oxanium on the desktop picker (Nov 1 2026, Adrian); phones keep Orbitron Title */
    font-size: calc(15px + 2px);
    font-weight: 800;
  }
  .th-pick .th-card:has(.th-tag) .th-name::after {
    padding: 3px 7px 2px;
    border: 2px solid var(--lb-red-edge);
    border-radius: 4px;
    box-shadow: var(--lb-btn-red);
    font-family: 'Sora', sans-serif;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 1.2px;
  }
  /* Sunken like the rail beside it (Dec 21 2026, Adrian): same well, the art raised out of it like the picked row. */
  .pk-view {
    padding: 6px;
    border: 2px solid var(--lb-edge);
    border-radius: var(--lb-r);
    background: #0d0e11;
    box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.4), inset 0 14px 22px -14px rgba(0, 0, 0, 0.7), 0 1px 0 rgba(255, 255, 255, 0.05);
  }
  .pk-shots {
    border: 2px solid var(--lb-edge);
    border-radius: var(--lb-r);
    box-shadow: 0 2px 6px -2px rgba(0, 0, 0, 0.6), 0 10px 22px -14px rgba(0, 0, 0, 0.85);
  }
  .pk-shots::after {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: var(--lb-btn);
    pointer-events: none;
  }
  .pk-info {
    padding: 12px 6px 6px 12px;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }
  .pk-title {
    font-family: 'Oxanium', sans-serif; font-style: normal;
    font-weight: 800;
    letter-spacing: 0;
  }
  .pk-actions {
    gap: 8px;
    padding: 0;
    border: 0;
    background: none;
    box-shadow: none;
  }
}

/* PARCHROME TOOLS BAND (Oct 2026: the art that was behind the tracker).
   Keep the photo as a subdued backdrop for the grouped tool directory.
   The scrim fades the band into the page. */
.pt-band {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 80px 0;
}
.pt-band-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  /* Keep the game art as atmosphere behind the content, not a second focal
     point competing with the tools. */
  filter: brightness(0.26) saturate(0.7);
}
.pt-band::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(to bottom, #0a0a0b 0%, rgba(10, 10, 11, 0) 22%),
    linear-gradient(to right, rgba(6, 8, 12, 0.9) 0%, rgba(6, 8, 12, 0.82) 40%, rgba(6, 8, 12, 0.72) 75%, rgba(6, 8, 12, 0.68) 100%);
  pointer-events: none;
}

/* The cards themselves live in /tool-cards.css; the band only places the grid. */
.pt-band .ptc-wrap { margin: 0 var(--coc-side); }
.pt-band .lob-sub { color: #b5b8c0; }

/* Keep the collection link visible without turning it into another red tile. */
.pt-band .lob-more {
  min-height: 42px;
  box-sizing: border-box;
  padding: 0 13px;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}
.pt-band .lob-more:focus-visible { outline: 2px solid #c23b3b; outline-offset: 3px; }
.pt-band .lob-more svg { width: 16px; height: 16px; }
@media (max-width: 970px) {
  .pt-band::after {
    background:
      linear-gradient(to bottom, #0a0a0b 0%, rgba(10, 10, 11, 0) 18%),
      linear-gradient(rgba(6, 8, 12, 0.72), rgba(6, 8, 12, 0.72));
  }
  .pt-band .ptc-wrap { margin: 0 5%; }
  .pt-band .lob-more {
    min-height: 40px;
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pt-band .lob-more { transition: none; }
}

/* TRACKER (v4, Oct 24 2026 -- Adrian: the search is the focal point, the
   phone a still card of Ascendere's war, nothing else moving; the "On every
   clan page" tiles, the plate over the phone, the legend and the radar went).
   Copy, console and phone are three grid items:
   - desktop >=1341px: copy over the console on the left, the phone beside them;
   - narrower: copy, console, phone -- search results open in the phone, so it
     sits right under the field.
   Nov 12 2026 (Adrian: "messy, you don't know which the focal point is"): the PHONE leads, the copy + search
   on the left are read second. The console lost its box, red tint, red pool of light and drop shadow, and
   Scout is the grey key (CoC search keys are grey); the phone keeps the section's only red glow. */
/* Same white Orbitron as the line: /coc/'s \`* { Oxanium }\` reset beats inheritance. */

/* SEARCH CONSOLE: plain controls on the section, no box of its own (the phone is the focal point). */
/* 16px+: iOS Safari zooms into any smaller input on tap. */

/* Help on the left, the example on the right; an error replaces both. */

/* PHONE: centred in its column, full column width, a red glow pooled under it
   as if the war on its screen lit the table (kept inside the section's
   padding, whose overflow:hidden would cut the blur in a hard line). One
   quiet caption under it says whose war it is. */
/* Desktop: the phone takes part of the right margin, so it reads bigger than the console. */

/* Stacks below 1340: next to the desktop sidebar two columns leave the
   phone too small to read (~300px at 1200). */
@media (max-width: 970px) {
  /* Phones (Oct 24 2026, Adrian): shorter -- title, the phone, then the search.
     No help line (an error still shows in its place). */
  /* One quiet box (Dec 25 2026, Adrian: simpler, more professional): what to search on
     top, the field under a hairline, one key. */
  .pt-band { padding: 56px 0; }
}
`,Ue=()=>!1,We=({loaderData:e})=>ue(e),Ge=t(function({loaderData:e}){return(0,S.jsx)(de,{page:e.page,Body:Fe},e.page.path)});export{Ge as default,We as meta,Ue as shouldRevalidate};