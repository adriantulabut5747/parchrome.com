import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t}from"./components-VCWsMfgv.js";import{t as n}from"./rebase-Db2_PDkp.js";import{K as r}from"./utils-qATIkrIa.js";import{r as i}from"./lib-Df39HVut.js";import{t as a}from"./jsx-runtime-DsDUoChv.js";import{t as o}from"./page-BaIc5HfR.js";import{t as s}from"./TabPage-BBhve9Jl.js";var c=e(r(),1),l=a(),u=[{slug:`player-tracker`,name:`Player Tracker`,short:`Tracker`,line:`Search any player or clan, live from the game.`,tip:`Type any #tag to see that player’s profile, live from the game. Yes, you can check your rival. I won’t tell.`,icon:`/clashofclans/leagues/legend.webp`,shot:`/icons/home/tracker-ranks.webp`},{slug:`army-maker`,name:`Army Maker`,short:`Army Maker`,line:`Build an army for TH8 to TH18, open it in game.`,tip:`Tap units into your camps, then open the army straight in Clash. Fewer misclicks than training by hand.`,icon:`/clashofclans/coctools/army-camp.webp`,shot:`/icons/home/army-maker.webp`},{slug:`equipment`,name:`Equipment Library`,short:`Equipment`,line:`Compare stats and ore costs for all 44 hero items.`,tip:`All 44 hero items, with their stats at every level and the ore each one costs. My Eternal Tome is in there, naturally.`,icon:`/clashofclans/coctools/units/fireball.webp`,shot:`/clashofclans/home/tools/equipment.webp`},{slug:`damage-calculator`,name:`Damage Calculator`,short:`Damage`,line:`See what spells and equipment do to any building.`,tip:`Pick your spells and see what’s left of every building. Check it before you spend four Lightnings on one Cannon.`,icon:`/clashofclans/buildings/monolith/1.webp`,shot:`/clashofclans/home/tools/damage-calculator.webp`},{slug:`legend-tracker`,name:`Legend Tracker`,short:`Legends`,line:`Follow every Legend attack and defense of the day.`,tip:`Type a Legend player’s tag to see every attack and defense of their day. It refreshes itself every few minutes.`,icon:`/icons/legend-trophy.webp`,shot:`/clashofclans/home/tools/legend-tracker.webp`},{slug:`war-planner`,name:`War Planner`,short:`War Plan`,line:`Assign every attacker a target, then share the plan.`,tip:`Give every attacker a target, then send the plan to your clan. No more three people hitting number one.`,icon:`/icons/war-planner.webp`,shot:`/icons/home/tracker.webp`},{slug:`leaderboards`,name:`Leaderboards`,short:`Top 200`,line:`Check this week’s top 200 in PH and the world.`,tip:`This week’s top 200 in the world and in the Philippines, with how far each one moved since yesterday.`,icon:`/icons/leaderboards.webp`,shot:`/clashofclans/home/tools/leaderboards.webp`},{slug:`walls`,name:`Wall Calculator`,short:`Walls`,line:`Count wall costs with Hammer Jam savings.`,tip:`Pick your walls’ level, the level you want and how many. It counts the gold, Hammer Jam discount included.`,icon:`/clashofclans/coctools/walls/wall-18.webp`,shot:`/clashofclans/home/tools/walls.webp`},{slug:`tier-list`,name:`Clash Tier List`,short:`Tier List`,line:`Rank anything in Clash from S to F, then share it.`,tip:`Drag troops or equipment into S to F, then share the link or save the picture. Put me in S, please.`,icon:`/clashofclans/coctools/units/dragon.webp`,shot:`/clashofclans/home/tools/tier-list.webp`},{slug:`slang`,name:`Glossary`,short:`Glossary`,line:`Look up Clash slang and terms in plain English.`,tip:`Every word you’ll hear in clan chat and war, in plain English. Even “kiting”, which I do daily.`,icon:`/icons/Book_of_Everything.webp`,shot:`/clashofclans/home/tools/slang.webp`}],d=e=>`/coc/tools/${e.slug}`,f=()=>(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})}),p=({className:e})=>(0,l.jsxs)(`div`,{className:e,"aria-hidden":`true`,children:[(0,l.jsx)(`img`,{src:`/clashofclans/coctools/wardendragon-tight.webp`,alt:``,width:`339`,height:`414`,loading:`lazy`,decoding:`async`}),(0,l.jsx)(`span`,{className:`t18-band-fx`,children:Array.from({length:8},(e,t)=>(0,l.jsx)(`span`,{className:`t18-ember`},t))})]}),m=()=>(0,l.jsxs)(`h2`,{className:`lob-title`,id:`ptTitle`,children:[`Parchrome`,` `,(0,l.jsx)(`em`,{children:`tools.`})]}),h=()=>(0,l.jsxs)(`a`,{className:`art-all`,href:`/coc/tools/`,children:[`All tools`,(0,l.jsx)(f,{})]});function g(){let[e,t]=(0,c.useState)(0),n=(0,c.useRef)(!1);(0,c.useEffect)(()=>{n.current=matchMedia(`(hover: none)`).matches},[]);let r=r=>i=>{n.current&&r!==e&&(i.preventDefault(),t(r))},i=u[e];return(0,l.jsx)(`section`,{className:`ptA`,id:`clash-tools`,"aria-labelledby":`ptTitle`,children:(0,l.jsxs)(`div`,{className:`ptA-in`,children:[(0,l.jsxs)(`header`,{className:`ptA-head`,children:[(0,l.jsx)(m,{}),(0,l.jsx)(`p`,{className:`ptA-sub`,children:`Built on the game’s own numbers, free and nothing to install. Pick a slot to see the tool.`})]}),(0,l.jsxs)(`div`,{className:`ptA-guide`,children:[(0,l.jsxs)(`p`,{className:`ptA-say`,"aria-live":`polite`,children:[(0,l.jsx)(`b`,{children:`Grand Warden`}),(0,l.jsx)(`span`,{children:i.tip},e)]}),(0,l.jsx)(p,{className:`ptA-fig`})]}),(0,l.jsx)(`div`,{className:`ptA-stage`,children:u.map((t,n)=>(0,l.jsxs)(`div`,{className:`ptA-view`+(n===e?` is-on`:``),"aria-hidden":n!==e,children:[(0,l.jsx)(`img`,{className:`ptA-shot`,src:t.shot,alt:``,width:`1280`,height:`720`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`div`,{className:`ptA-foot`,children:[(0,l.jsx)(`span`,{className:`ptA-key`,children:(0,l.jsx)(`img`,{src:t.icon,alt:``,width:`32`,height:`32`,loading:`lazy`,decoding:`async`})}),(0,l.jsxs)(`span`,{className:`ptA-copy`,children:[(0,l.jsx)(`b`,{children:t.name}),(0,l.jsx)(`span`,{children:t.line})]}),(0,l.jsxs)(`a`,{className:`ptA-open`,href:d(t),tabIndex:n===e?0:-1,children:[`Open`,(0,l.jsx)(f,{})]})]})]},t.slug))}),(0,l.jsxs)(`ol`,{className:`ptA-bar`,"aria-label":`Clash tools`,children:[u.map((n,i)=>(0,l.jsx)(`li`,{children:(0,l.jsxs)(`a`,{className:`ptA-slot`+(i===e?` is-on`:``),href:d(n),"aria-label":n.name,onMouseEnter:()=>t(i),onFocus:()=>t(i),onClick:r(i),children:[(0,l.jsx)(`img`,{src:n.icon,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,l.jsx)(`span`,{children:n.short})]})},n.slug)),(0,l.jsx)(`li`,{children:(0,l.jsxs)(`a`,{className:`ptA-slot ptA-slot--all`,href:`/coc/tools/`,children:[(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z`})}),(0,l.jsx)(`span`,{children:`All tools`})]})})]})]})})}var[_,v,y,b,...x]=u;function S(){return(0,l.jsxs)(`section`,{className:`ptB`,id:`clash-tools`,"aria-labelledby":`ptTitle`,children:[(0,l.jsxs)(`header`,{className:`ptB-head`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(m,{}),(0,l.jsx)(`p`,{className:`ptB-sub`,children:`Built on the game’s own numbers. Free, no sign-up, nothing to install.`})]}),(0,l.jsx)(h,{})]}),(0,l.jsxs)(`div`,{className:`ptB-grid`,children:[(0,l.jsxs)(`a`,{className:`ptB-t ptB-pt`,href:d(_),children:[(0,l.jsx)(`img`,{className:`ptB-pic`,src:`/icons/home/tracker-ranks.webp`,alt:``,width:`960`,height:`540`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`span`,{className:`ptB-copy`,children:[(0,l.jsx)(`b`,{children:_.name}),(0,l.jsx)(`span`,{children:_.line})]}),(0,l.jsxs)(`span`,{className:`ptB-go`,children:[`Look up a tag`,(0,l.jsx)(f,{})]})]}),(0,l.jsxs)(`a`,{className:`ptB-t ptB-am`,href:d(v),children:[(0,l.jsxs)(`span`,{className:`ptB-copy`,children:[(0,l.jsx)(`b`,{children:v.name}),(0,l.jsx)(`span`,{children:v.line})]}),(0,l.jsx)(`img`,{className:`ptB-tilt`,src:v.shot,alt:``,width:`720`,height:`405`,loading:`lazy`,decoding:`async`})]}),[y,b].map(e=>(0,l.jsxs)(`a`,{className:`ptB-t ptB-mid ptB-`+e.slug,href:d(e),children:[(0,l.jsx)(`img`,{className:`ptB-art`,src:e.icon,alt:``,width:`96`,height:`96`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`span`,{className:`ptB-copy`,children:[(0,l.jsx)(`b`,{children:e.name}),(0,l.jsx)(`span`,{children:e.line})]})]},e.slug)),(0,l.jsxs)(`div`,{className:`ptB-t ptB-wd`,children:[(0,l.jsxs)(`p`,{className:`ptB-say`,children:[(0,l.jsx)(`b`,{children:`Grand Warden`}),`New here, Chief? Build your army first, then check what your spells do to their base.`]}),(0,l.jsx)(p,{className:`ptB-fig`})]}),x.map(e=>(0,l.jsxs)(`a`,{className:`ptB-t ptB-sm ptB-`+e.slug,href:d(e),children:[(0,l.jsx)(`img`,{className:`ptB-ico`,src:e.icon,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`span`,{className:`ptB-copy`,children:[(0,l.jsx)(`b`,{children:e.name}),(0,l.jsx)(`span`,{children:e.line})]}),(0,l.jsx)(f,{})]},e.slug))]})]})}function C(){return(0,l.jsx)(`section`,{className:`ptC`,id:`clash-tools`,"aria-labelledby":`ptTitle`,children:(0,l.jsxs)(`div`,{className:`ptC-in`,children:[(0,l.jsxs)(`header`,{className:`ptC-head`,children:[(0,l.jsx)(m,{}),(0,l.jsxs)(`div`,{className:`cv-say`,children:[(0,l.jsx)(`img`,{className:`cv-face`,src:`/images/coc/villager/face-flat.webp`,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`b`,{children:`Villager`}),`Free tools, Chief! No sign-up, nothing to install.`]})]})]}),(0,l.jsx)(`ol`,{className:`ptC-list`,children:u.map(e=>(0,l.jsx)(`li`,{children:(0,l.jsxs)(`a`,{className:`ptC-row`,href:d(e),children:[(0,l.jsx)(`img`,{src:e.icon,alt:``,width:`40`,height:`40`,loading:`lazy`,decoding:`async`}),(0,l.jsx)(`b`,{children:e.name}),(0,l.jsx)(`span`,{children:e.line}),(0,l.jsx)(f,{})]})},e.slug))}),(0,l.jsxs)(`a`,{className:`ptC-all`,href:`/coc/tools/`,children:[`See every tool on one page`,(0,l.jsx)(f,{})]})]})})}var w={a:g,b:S,c:C};function T(){let[e]=i(),[t,n]=(0,c.useState)(`c`);(0,c.useEffect)(()=>{let t=(e.get(`tools`)||`c`).toLowerCase();n(t in w?t:`c`)},[e]);let r=w[t];return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:E+(t===`b`?O:t===`c`?k:D)}}),(0,l.jsx)(r,{})]})}var E=`
/* Each section answers to its own width, not the window's: next to the
   desktop nav it gets as little as ~530px at a 971px window. Sizes below are
   the section's: >=1050 full, 740-1049 narrow desktop, under 740 stacked. */
.ptA, .ptB, .ptC {
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(50% 60% at 15% 70%, rgba(194, 59, 59, 0.09), rgba(194, 59, 59, 0) 70%),
    linear-gradient(180deg, #0a0a0b 0%, #0d0e11 40%, #0b0c0e 100%);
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
`,D=`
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
`,O=`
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
`,k=`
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
`;function A(){return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`div`,{className:`ch-ticker`,"aria-hidden":`true`,children:(0,l.jsx)(`div`,{className:`ch-ticker-viewport`,children:(0,l.jsxs)(`div`,{className:`ch-ticker-track`,children:[(0,l.jsxs)(`div`,{className:`ch-ticker-set`,children:[(0,l.jsxs)(`span`,{"data-event":`raid`,children:[(0,l.jsx)(`b`,{children:`Raid Weekend`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`cwl`,children:[(0,l.jsx)(`b`,{children:`Clan War League`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`trader`,children:[(0,l.jsx)(`b`,{children:`Trader`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`season`,children:[(0,l.jsx)(`b`,{"data-name":``,children:`Battle Pass`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`legend`,children:[(0,l.jsx)(`b`,{children:`Legend League`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`clangames`,children:[(0,l.jsx)(`b`,{children:`Clan Games`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]})]}),(0,l.jsxs)(`div`,{className:`ch-ticker-set`,children:[(0,l.jsxs)(`span`,{"data-event":`raid`,children:[(0,l.jsx)(`b`,{children:`Raid Weekend`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`cwl`,children:[(0,l.jsx)(`b`,{children:`Clan War League`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`trader`,children:[(0,l.jsx)(`b`,{children:`Trader`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`season`,children:[(0,l.jsx)(`b`,{"data-name":``,children:`Battle Pass`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`legend`,children:[(0,l.jsx)(`b`,{children:`Legend League`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]}),` `,(0,l.jsxs)(`span`,{"data-event":`clangames`,children:[(0,l.jsx)(`b`,{children:`Clan Games`}),` `,(0,l.jsx)(`em`,{"data-label":`phrase`}),` `,(0,l.jsx)(`em`,{"data-timer":`long`})]})]})]})})}),(0,l.jsxs)(`div`,{className:`hero-section`,children:[` `,(0,l.jsx)(`img`,{className:`hero-video`,src:`/clashofclans/home/coc-hero.webp`,alt:``}),` `,(0,l.jsx)(`div`,{className:`hero-overlay`,children:(0,l.jsxs)(`div`,{className:`ch-hero`,children:[(0,l.jsxs)(`div`,{className:`ch-hero-left`,children:[(0,l.jsxs)(`div`,{className:`ch-kicker`,children:[(0,l.jsx)(`span`,{children:`Tested bases`}),` `,(0,l.jsxs)(`span`,{children:[`TH `,(0,l.jsx)(`b`,{children:`8 – 18`})]})]}),(0,l.jsxs)(`h1`,{className:`ch-title`,children:[(0,l.jsxs)(`span`,{className:`ch-title-line`,children:[`Stop copying`,(0,l.jsx)(`br`,{}),`bases that`]}),(0,l.jsx)(`br`,{}),(0,l.jsx)(`em`,{children:`don't work.`})]}),(0,l.jsx)(`p`,{className:`ch-desc`,children:`Every base here has held up in real attacks. Pick your Town Hall and copy it straight into the game.`})]}),(0,l.jsxs)(`div`,{className:`ch-hero-cards`,children:[(0,l.jsxs)(`section`,{className:`ch-raid`,id:`chRaid`,"aria-labelledby":`chRaidT`,children:[(0,l.jsx)(`img`,{className:`ch-raid-hall`,src:`/clashofclans/coctools/capital-hall-10.webp`,alt:``,width:`461`,height:`428`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`ch-raid-head`,children:[(0,l.jsx)(`span`,{className:`ch-raid-medal`,children:(0,l.jsx)(`img`,{src:`/clashofclans/coctools/raid-medal.webp`,alt:``,width:`130`,height:`127`})}),` `,(0,l.jsxs)(`span`,{className:`ch-raid-name`,children:[(0,l.jsx)(`h2`,{className:`ch-raid-t`,id:`chRaidT`,children:`Raid Weekend`}),` `,(0,l.jsx)(`span`,{className:`ch-raid-state`,id:`chRaidState`,children:`Next raid in`})]}),` `,(0,l.jsx)(`span`,{className:`ch-raid-chip`,children:`Live`})]}),(0,l.jsxs)(`div`,{className:`ch-raid-clock`,role:`timer`,"aria-describedby":`chRaidState`,children:[(0,l.jsxs)(`span`,{className:`ch-raid-u`,children:[(0,l.jsx)(`b`,{"data-u":`d`,children:`-`}),(0,l.jsx)(`small`,{children:`Days`})]}),` `,(0,l.jsxs)(`span`,{className:`ch-raid-u`,children:[(0,l.jsx)(`b`,{"data-u":`h`,children:`--`}),(0,l.jsx)(`small`,{children:`Hours`})]}),` `,(0,l.jsxs)(`span`,{className:`ch-raid-u`,children:[(0,l.jsx)(`b`,{"data-u":`m`,children:`--`}),(0,l.jsx)(`small`,{children:`Mins`})]}),` `,(0,l.jsxs)(`span`,{className:`ch-raid-u`,children:[(0,l.jsx)(`b`,{"data-u":`s`,children:`--`}),(0,l.jsx)(`small`,{children:`Secs`})]})]}),(0,l.jsxs)(`div`,{className:`ch-raid-foot`,children:[(0,l.jsxs)(`ol`,{className:`ch-raid-days`,"aria-hidden":`true`,children:[(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`span`,{children:(0,l.jsx)(`i`,{})}),`Fri`]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`span`,{children:(0,l.jsx)(`i`,{})}),`Sat`]}),(0,l.jsxs)(`li`,{children:[(0,l.jsx)(`span`,{children:(0,l.jsx)(`i`,{})}),`Sun`]})]}),` `,(0,l.jsx)(`span`,{className:`ch-raid-when`,id:`chRaidWhen`})]})]}),(0,l.jsxs)(`ol`,{className:`ch-clocks`,id:`chClocks`,"aria-label":`Live in Clash`,children:[(0,l.jsxs)(`li`,{className:`ch-clock`,"data-clock":`raid`,"data-days":`3`,children:[(0,l.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,l.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,l.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,l.jsx)(`span`,{className:`ch-clock-pic`,children:(0,l.jsx)(`img`,{src:`/clashofclans/coctools/capital-hall-10.webp`,alt:``,width:`461`,height:`428`,decoding:`async`})})]}),(0,l.jsx)(`b`,{className:`ch-clock-name`,children:`Raid Weekend`}),(0,l.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,l.jsx)(`span`,{className:`ch-clock-step`}),(0,l.jsx)(`span`,{className:`ch-clock-when`})]}),(0,l.jsxs)(`li`,{className:`ch-clock`,"data-clock":`clangames`,"data-days":`6`,children:[(0,l.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,l.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,l.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,l.jsx)(`span`,{className:`ch-clock-pic`,children:(0,l.jsx)(`img`,{src:`/clashofclans/home/clock-clan-games.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,l.jsx)(`b`,{className:`ch-clock-name`,children:`Clan Games`}),(0,l.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,l.jsx)(`span`,{className:`ch-clock-step`}),(0,l.jsx)(`span`,{className:`ch-clock-when`})]}),(0,l.jsxs)(`li`,{className:`ch-clock`,"data-clock":`cwl`,"data-days":`8`,children:[(0,l.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,l.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,l.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,l.jsx)(`span`,{className:`ch-clock-pic`,children:(0,l.jsx)(`img`,{src:`/clashofclans/home/clock-war-league.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,l.jsx)(`b`,{className:`ch-clock-name`,children:`War League`}),(0,l.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,l.jsx)(`span`,{className:`ch-clock-step`}),(0,l.jsx)(`span`,{className:`ch-clock-when`})]}),(0,l.jsxs)(`li`,{className:`ch-clock`,"data-clock":`trader`,children:[(0,l.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,l.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,l.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,l.jsx)(`span`,{className:`ch-clock-pic`,children:(0,l.jsx)(`img`,{src:`/clashofclans/home/clock-trader.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,l.jsx)(`b`,{className:`ch-clock-name`,children:`Trader`}),(0,l.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,l.jsx)(`span`,{className:`ch-clock-step`}),(0,l.jsx)(`span`,{className:`ch-clock-when`})]}),(0,l.jsxs)(`li`,{className:`ch-clock`,"data-clock":`legend`,children:[(0,l.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,l.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,l.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,l.jsx)(`span`,{className:`ch-clock-pic`,children:(0,l.jsx)(`img`,{src:`/clashofclans/leagues/legend.webp`,alt:``,width:`96`,height:`96`,decoding:`async`})})]}),(0,l.jsx)(`b`,{className:`ch-clock-name`,children:`Legend League`}),(0,l.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,l.jsx)(`span`,{className:`ch-clock-step`}),(0,l.jsx)(`span`,{className:`ch-clock-when`})]}),(0,l.jsxs)(`li`,{className:`ch-clock`,"data-clock":`season`,children:[(0,l.jsxs)(`span`,{className:`ch-clock-ring`,children:[(0,l.jsxs)(`svg`,{viewBox:`0 0 70 70`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`35`,cy:`35`,r:`32`}),(0,l.jsx)(`circle`,{className:`ch-clock-arc`,cx:`35`,cy:`35`,r:`32`,pathLength:100})]}),(0,l.jsx)(`span`,{className:`ch-clock-pic`,children:(0,l.jsx)(`img`,{src:`/clashofclans/home/clock-pass.webp`,alt:``,width:`128`,height:`128`,decoding:`async`})})]}),(0,l.jsx)(`b`,{className:`ch-clock-name`,children:`Battle Pass`}),(0,l.jsx)(`b`,{className:`ch-clock-time`,role:`timer`,children:`--:--:--`}),(0,l.jsx)(`span`,{className:`ch-clock-step`}),(0,l.jsx)(`span`,{className:`ch-clock-when`})]})]})]})]})})]}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(j)}}),(0,l.jsx)(`div`,{className:`coc-content`,children:(0,l.jsxs)(`div`,{className:`grid-container`,children:[(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(M)}}),(0,l.jsx)(`link`,{rel:`stylesheet`,href:`/coc-cards.css?v=20261211cl`}),(0,l.jsx)(`link`,{rel:`stylesheet`,href:`/article-cards.css?v=20261211cl`}),(0,l.jsx)(`link`,{rel:`stylesheet`,href:`/coc-lobby.css?v=20261211cl`}),(0,l.jsx)(`link`,{rel:`stylesheet`,href:`/coc-villager.css?v=20261101ed`}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(N)}}),(0,l.jsx)(`div`,{className:`layouts-army-container`,children:(0,l.jsxs)(`div`,{className:`layouts-box`,children:[(0,l.jsx)(`div`,{className:`lob-head lob-head--first`,id:`featured-townhalls`,children:(0,l.jsxs)(`div`,{className:`lob-head-text`,children:[(0,l.jsxs)(`h2`,{className:`lob-title`,children:[`Featured Meta`,` `,(0,l.jsx)(`em`,{children:`Layouts`})]}),(0,l.jsxs)(`div`,{className:`cv-say`,children:[(0,l.jsx)(`img`,{className:`cv-face`,src:`/images/coc/villager/face-flat.webp`,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`b`,{children:`Villager`}),`Hey Chief! Every base here is curated by Parcore, once the #1 Legend League player in PH rankings.`]})]})]})}),(0,l.jsxs)(`div`,{className:`th-pick`,children:[(0,l.jsxs)(`div`,{className:`layouts-list`,children:[` `,(0,l.jsxs)(`a`,{className:`th-card th-card--wide th-card--feat`,href:`/coc/town-hall-18/layouts`,children:[(0,l.jsxs)(`picture`,{children:[(0,l.jsx)(`source`,{media:`(min-width: 971px)`,srcSet:`/clashofclans/th18layouts/th18-25.webp`}),(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th18-face.webp`,alt:``,loading:`lazy`,decoding:`async`})]}),` `,(0,l.jsx)(`span`,{className:`th-tag`,children:`Latest`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th18icon.png`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`18`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th18-layouts.json`,children:`21 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card th-card--wide`,href:`/coc/town-hall-17/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/th17layouts/th17-4-compresso.jpg`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th17icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`17`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th17-layouts.json`,children:`30 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-16/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th16-3.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th16icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`16`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th16-layouts.json`,children:`24 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-15/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th15-5_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th15icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`15`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th15-layouts.json`,children:`34 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-14/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th14-6_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th14icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`14`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th14-layouts.json`,children:`12 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-13/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th13-3_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th13icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`13`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th13-layouts.json`,children:`39 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-12/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th12-3_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th12icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`12`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th12-layouts.json`,children:`16 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-11/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th11-2_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th11icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`11`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th11-layouts.json`,children:`22 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-10/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th10-4_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th10icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`10`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th10-layouts.json`,children:`23 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,(0,l.jsxs)(`a`,{className:`th-card`,href:`/coc/town-hall-9/layouts`,children:[(0,l.jsx)(`img`,{className:`th-bg`,src:`/clashofclans/home/th9-4_watermarked.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th9icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`9`}),` `,(0,l.jsxs)(`span`,{className:`th-count`,children:[(0,l.jsx)(`span`,{"data-count-from":`/th9-layouts.json`,children:`30 layouts`}),` `,(0,l.jsx)(`svg`,{className:`th-arrow`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]})]})]}),` `,` `,(0,l.jsx)(`a`,{className:`th-card th-card--soon`,href:`/coc/town-hall-8/layouts`,children:(0,l.jsxs)(`div`,{className:`th-foot`,children:[(0,l.jsx)(`img`,{className:`th-icon`,src:`/icons/th8icon.webp`,alt:``}),` `,(0,l.jsxs)(`div`,{className:`th-meta`,children:[(0,l.jsx)(`span`,{className:`th-label`,children:`Town Hall`}),` `,(0,l.jsx)(`span`,{className:`th-name`,children:`8`}),` `,(0,l.jsx)(`span`,{className:`th-count`,children:`Coming soon`})]})]})})]}),(0,l.jsxs)(`div`,{className:`pk-view`,children:[(0,l.jsx)(`div`,{className:`pk-shots`}),` `,(0,l.jsx)(`svg`,{width:`0`,height:`0`,style:{position:`absolute`},"aria-hidden":`true`,focusable:`false`,children:(0,l.jsx)(`defs`,{children:(0,l.jsxs)(`linearGradient`,{id:`heartActiveFill`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,l.jsx)(`stop`,{offset:`0`,stopColor:`#ffd36b`}),(0,l.jsx)(`stop`,{offset:`.55`,stopColor:`#ff8a3d`}),(0,l.jsx)(`stop`,{offset:`1`,stopColor:`#e2531f`})]})})}),` `,(0,l.jsxs)(`div`,{className:`pk-info`,children:[(0,l.jsxs)(`div`,{className:`pk-id`,children:[(0,l.jsx)(`img`,{id:`pkIcon`,src:`/icons/th18icon.png`,alt:``,width:`56`,height:`56`}),` `,(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`span`,{className:`pk-title`,id:`pkTitle`,children:`Town Hall 18 · Base 1`}),` `,(0,l.jsx)(`span`,{className:`pk-cc`,id:`pkCc`})]})]}),(0,l.jsxs)(`div`,{className:`pk-actions`,children:[` `,(0,l.jsxs)(`button`,{type:`button`,className:`pk-like`,id:`pkLike`,"aria-pressed":`false`,"aria-label":`Like this base`,title:`Like this base`,children:[(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,className:`pk-flame`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z`})}),(0,l.jsx)(`span`,{id:`pkLikeN`,hidden:!0,children:`0`})]}),` `,(0,l.jsx)(`a`,{className:`ch-btn ch-btn-primary pk-btn`,id:`pkCopy`,href:`/coc/town-hall-18/layouts`,target:`_blank`,rel:`noopener`,children:`Copy layout`}),` `,(0,l.jsx)(`a`,{className:`pk-all`,id:`pkAll`,href:`/coc/town-hall-18/layouts`,children:`All TH18 bases`})]})]})]})]}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(P)}}),(0,l.jsxs)(`div`,{className:`lob-swap`,children:[(0,l.jsx)(`div`,{className:`clashguide-container`,children:(0,l.jsxs)(`div`,{className:`cl-feature-inner`,children:[(0,l.jsxs)(`div`,{className:`cl-feature-copy`,children:[(0,l.jsxs)(`h2`,{className:`cl-feature-title`,children:[`Track any`,` `,(0,l.jsx)(`em`,{children:`clan`})]}),(0,l.jsx)(`p`,{className:`cl-feature-sub`,children:`Scout any clan or player, live from Supercell.`})]}),(0,l.jsxs)(`form`,{className:`cl-track is-clan`,id:`clTrack`,role:`search`,noValidate:!0,children:[(0,l.jsx)(`div`,{className:`cl-track-head`,children:(0,l.jsxs)(`div`,{className:`cl-track-modes`,role:`radiogroup`,"aria-label":`Search for`,children:[(0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":`true`,"data-mode":`clan`,children:`Clan`}),` `,(0,l.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":`false`,"data-mode":`player`,tabIndex:-1,children:`Player`})]})}),(0,l.jsxs)(`div`,{className:`cl-track-bar`,children:[(0,l.jsxs)(`svg`,{className:`cl-track-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,l.jsx)(`circle`,{cx:`11`,cy:`11`,r:`7`}),(0,l.jsx)(`path`,{d:`M20 20l-3.5-3.5`})]}),` `,(0,l.jsx)(`span`,{className:`cl-track-hash`,"aria-hidden":`true`,children:`#`}),` `,(0,l.jsx)(`input`,{type:`text`,id:`clTrackInput`,"aria-label":`Clan name or #tag`,placeholder:`Clan name or #tag`,autoComplete:`off`,autoCapitalize:`none`,spellCheck:`false`,maxLength:50,enterKeyHint:`search`}),` `,(0,l.jsxs)(`button`,{type:`submit`,className:`cl-track-go`,children:[(0,l.jsx)(`span`,{children:`Scout`}),` `,(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]}),(0,l.jsxs)(`p`,{className:`cl-track-hint`,id:`clTrackHint`,children:[(0,l.jsx)(`span`,{children:`The tag sits under the clan’s name in game.`}),` `,(0,l.jsx)(`button`,{type:`button`,className:`cl-track-try`,"data-mode":`clan`,"data-try":`#2GYPGPJP9`,children:`Try Ascendere`})]})]}),(0,l.jsx)(`div`,{className:`cl-feature-device`,children:(0,l.jsxs)(`div`,{className:`cl-phone`,children:[(0,l.jsxs)(`div`,{className:`cl-phone-screen`,id:`clPhoneScreen`,children:[(0,l.jsx)(`a`,{className:`cl-phone-shot cl-phone-war`,href:`/coc/clan/2GYPGPJP9`,"data-clan-tag":`2GYPGPJP9`,"aria-label":`Ascendere’s war, live. Open the clan in the tracker`,children:(0,l.jsx)(`span`,{className:`wc is-idle`,id:`chWar`,"aria-hidden":`true`})}),` `,(0,l.jsxs)(`div`,{className:`cl-phone-results`,id:`clPhoneResults`,hidden:!0,children:[(0,l.jsxs)(`div`,{className:`cl-phone-bar`,children:[(0,l.jsx)(`span`,{id:`clPhoneTitle`,children:`Results`}),` `,(0,l.jsx)(`button`,{type:`button`,id:`clPhoneBack`,children:`Close`})]}),(0,l.jsx)(`ul`,{className:`cl-phone-list`,id:`clPhoneList`,"aria-live":`polite`})]})]}),(0,l.jsx)(`div`,{className:`cl-phone-portrait`,"aria-hidden":`true`,children:(0,l.jsx)(`img`,{className:`cl-phone-frame`,src:`/clashofclans/coctools/phone-frame.png`,alt:``})})]})})]})}),(0,l.jsx)(T,{})]}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(F)}}),(0,l.jsxs)(`section`,{className:`as-band`,id:`coc-articles`,"aria-labelledby":`asTitle`,children:[(0,l.jsxs)(`div`,{className:`lob-head lob-head--row`,children:[(0,l.jsxs)(`h2`,{className:`lob-title`,id:`asTitle`,children:[`Clash`,` `,(0,l.jsx)(`em`,{children:`guides.`})]}),` `,(0,l.jsxs)(`a`,{className:`art-all`,href:`/articles/coc/`,children:[`All articles`,(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]}),(0,l.jsx)(`div`,{className:`art-track`,id:`cocArticles`,"data-game":`coc`,"data-live":``,"data-variant":`slide`,"data-order":`random`}),(0,l.jsxs)(`div`,{className:`art-pager`,children:[(0,l.jsx)(`div`,{className:`art-progress`,"data-for":`cocArticles`,"aria-hidden":`true`,children:(0,l.jsx)(`span`,{})}),(0,l.jsxs)(`div`,{className:`art-nav`,"data-for":`cocArticles`,children:[(0,l.jsx)(`button`,{type:`button`,"aria-label":`Previous article`,children:(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M19 12H5M11 6l-6 6 6 6`})})}),` `,(0,l.jsx)(`button`,{type:`button`,"aria-label":`Next article`,children:(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})})]})]})]})]})}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(I)}}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(L)}}),(0,l.jsx)(`style`,{dangerouslySetInnerHTML:{__html:n(R)}}),(0,l.jsxs)(`section`,{className:`gt`,id:`worldTop`,"aria-labelledby":`gtTitle`,hidden:!0,children:[` `,(0,l.jsx)(`img`,{className:`gt-bg`,src:`/clashofclans/coctools/world-top-bg.webp`,alt:``,loading:`lazy`,decoding:`async`}),` `,(0,l.jsxs)(`div`,{className:`gt-inner`,children:[(0,l.jsxs)(`div`,{className:`gt-top`,children:[(0,l.jsxs)(`div`,{className:`lb-head`,children:[(0,l.jsx)(`p`,{className:`lb-kicker lb-kicker--ivory`,id:`gtKicker`,children:(0,l.jsxs)(`span`,{children:[`Global top `,(0,l.jsx)(`b`,{children:`10`})]})}),(0,l.jsxs)(`h2`,{className:`lb-title`,id:`gtTitle`,children:[`Top players`,` `,(0,l.jsx)(`em`,{children:`of the week`})]}),(0,l.jsxs)(`div`,{className:`cv-say`,children:[(0,l.jsx)(`img`,{className:`cv-face`,src:`/images/coc/villager/face-flat.webp`,alt:``,width:`44`,height:`44`,loading:`lazy`,decoding:`async`}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`b`,{children:`Villager`}),`Whoa… the world’s 10 best when this week’s leaderboard closed. Tap a player to see their profile.`]})]})]}),` `,(0,l.jsxs)(`a`,{className:`art-all`,href:`/coc/tools/leaderboards?region=global`,children:[`Full leaderboard`,(0,l.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,l.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})})]})]}),(0,l.jsx)(`ol`,{className:`gt-board`,id:`gtBoard`})]})]})]})})]})}var j=`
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

@keyframes ch-dot-pulse {
  /* no box-shadow here: it would repaint every frame (see cc-dot in coc-clan-clock.css) */
  0%, 100% { opacity: 0.55; transform: scale(0.9); }
  50%      { opacity: 1;    transform: scale(1.15); }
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


/* RAID WEEKEND CLOCK (Oct 24 2026) --------------------------------------
   A raised box on the hero art, glass so the art reads through it (the Genshin
   lobby's Today panel), with the Capital Hall standing up out of its top-right
   corner. Inside: the Raid Medal on a key, the name + state, then four sunken
   wells (days / hours / mins / secs) in the title face with a flip-clock split,
   then the three raid days as bars that fill as the weekend runs. Live (Fri-Mon):
   the red "Live" chip shows, the digits go bright and the bars fill red. Between
   raids everything sits a step quieter. */
.ch-raid {
  position: relative;
  max-width: 520px;
  box-sizing: border-box;
  padding: 14px 16px;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background:
    radial-gradient(90% 120% at 100% 0%, rgba(214, 170, 74, 0.1), transparent 60%),
    rgba(17, 18, 21, 0.8);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  box-shadow: var(--lb-shadow), 0 24px 60px -24px rgba(0, 0, 0, 0.8);
}
.ch-raid-hall {
  position: absolute;
  right: -24px;
  top: -26px;
  width: 96px;
  height: auto;
  pointer-events: none;
  filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.6));
  animation: ch-raid-float 6s ease-in-out infinite alternate;
}
@keyframes ch-raid-float { to { transform: translateY(-5px); } }
.ch-raid-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 66px 12px 0;
}
.ch-raid-medal {
  flex: none;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  box-sizing: border-box;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
}
.ch-raid-medal img { width: 28px; height: auto; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.5)); }
.ch-raid-name { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.ch-raid-t {
  margin: 0;
  font: 900 17px/1 'Oxanium', sans-serif;
  letter-spacing: 0.2px;
  text-transform: uppercase;
  color: #fff;
}
.ch-raid-state { font: 700 9.5px/1 'Sora', sans-serif; letter-spacing: 1.8px; text-transform: uppercase; color: #8b9099; }
.ch-raid-chip {
  display: none;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  padding: 5px 8px 5px 7px;
  border: 2px solid var(--lb-red-edge);
  border-radius: 4px;
  background: var(--lb-red);
  box-shadow: var(--lb-btn-red);
  font: 800 9.5px/1 'Sora', sans-serif;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: #fff;
}
.ch-raid-chip::before {
  content: '';
  width: 6px;
  height: 6px;
  background: #fff;
  animation: ch-dot-pulse 1.6s ease-in-out infinite;
}
.ch-raid.is-live .ch-raid-chip { display: inline-flex; }
.ch-raid-clock {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
.ch-raid-u {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  padding: 10px 4px 8px;
  overflow: hidden;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-well);
  box-shadow: var(--lb-ring-well);
}
/* The split of a flip clock: a hairline across each well, behind the digits. */
.ch-raid-u::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 37%;
  height: 1px;
  background: rgba(0, 0, 0, 0.6);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04);
}
.ch-raid-u b {
  font: 900 28px/1 'Oxanium', sans-serif;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;
  color: #d9dce1;
}
.ch-raid-u small { font: 700 8.5px/1 'Sora', sans-serif; letter-spacing: 1.8px; text-transform: uppercase; color: #6f747c; }
.ch-raid.is-live .ch-raid-u b { color: #fff; text-shadow: 0 0 18px rgba(232, 106, 106, 0.35); }
.ch-raid-foot {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}
.ch-raid-days {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ch-raid-days li {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font: 700 9px/1 'Sora', sans-serif;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #6f747c;
}
.ch-raid-days span {
  height: 6px;
  overflow: hidden;
  border: 1px solid var(--lb-edge);
  border-radius: 2px;
  background: var(--lb-well);
  box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.4);
}
.ch-raid-days i {
  display: block;
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, #8f2a2a, var(--lb-red-text));
  transition: width 0.6s ease;
}
.ch-raid.is-live .ch-raid-days li { color: #c9ccd2; }
.ch-raid-when { flex: none; font: 600 11.5px/1 'Sora', sans-serif; color: #9aa0a8; }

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
  .ch-btn-primary svg,
  .ch-raid-hall,
  .ch-raid-chip::before {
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
.ch-hero-cards .ch-raid {
  grid-column: 1 / -1;
  max-width: none;
}

/* LIVE CLOCKS (Dec 21 2026): six glass tiles, three across, time-limited
   events first. Sizes follow the column (cqi), which runs ~357px at a 1280
   window to 470px. Grey throughout (Adrian: the red live tile was "too
   colorful"): the ring fills dark grey for the always-on clocks and a
   lighter grey for an event that is live; one that hasn't started has an
   empty ring. */
.ch-hero-cards .ch-raid { display: none; }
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
    display: block;
    max-width: 520px;
    justify-self: start;
  }
  .ch-hero-cards .ch-raid { display: block; }
  .ch-clocks { display: none; }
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
    max-width: 80%; /* 3 lines max down to 320px */
    font-size: 12px;
    line-height: 1.5;
    margin: 0;
    color: #c3c7cd;
    text-wrap: pretty;
  }


  /* RAID CLOCK STRIP: medal + name on the left, the four wells on the right,
     one row. The "Live" chip gives way to the state line turning red. */
  .ch-hero-cards { max-width: none; }
  .ch-raid {
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: none;
    padding: 10px 10px 10px 12px;
    /* It sits on the banner's solid dark foot here: the glass blurred nothing
       and cost the phone a blur pass every scroll frame. */
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  .ch-raid-hall,
  .ch-raid-chip,
  .ch-raid.is-live .ch-raid-chip,
  .ch-raid-foot { display: none; }
  .ch-raid-head { flex: 1; min-width: 0; margin: 0; gap: 10px; }
  .ch-raid-medal { width: 34px; height: 34px; }
  .ch-raid-medal img { width: 22px; }
  .ch-raid-t { font-size: 14px; white-space: nowrap; }
  .ch-raid-state { font-size: 8.5px; letter-spacing: 1.4px; white-space: nowrap; }
  .ch-raid.is-live .ch-raid-state { color: var(--lb-red-text); }
  .ch-raid-clock { flex: none; grid-template-columns: repeat(4, 42px); gap: 4px; }
  .ch-raid-u { padding: 7px 0 6px; gap: 4px; }
  .ch-raid-u::after { top: 40%; }
  .ch-raid-u b { font-size: 17px; letter-spacing: 0; }
  .ch-raid-u small { font-size: 7px; letter-spacing: 1px; }
}
/* Small phones: the wells drop under the name instead of squeezing it. */
@media (max-width: 400px) {
  .ch-raid { flex-wrap: wrap; }
  .ch-raid-clock { flex: 1 1 100%; grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
`,M=`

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
  background-color: #0a0a0b;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='0.5' intercept='-0.215'/%3E%3CfeFuncG type='linear' slope='0.5' intercept='-0.215'/%3E%3CfeFuncB type='linear' slope='0.5' intercept='-0.215'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E"),                /* film grain, see .coc-content */
    radial-gradient(120% 520px at 50% 0%, rgba(194, 59, 59, 0.07), transparent 60%),
    radial-gradient(90% 700px at 50% 0%, rgba(255, 255, 255, 0.035), transparent 70%),
    linear-gradient(180deg, #0d0d0f 0%, #0a0a0b 40%, #08080a 100%);
  background-repeat: repeat, no-repeat, no-repeat, no-repeat;   /* the grain tiles; the glows don't */
  background-size: 220px 220px, auto, auto, auto;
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


`,N=`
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
  .hero-section { margin-top: 32px; }
  .ch-ticker-viewport { flex: 1; min-width: 0; }
  .ch-ticker-set { padding: 0; }
  .ch-ticker-set span { font-size: 9px; letter-spacing: 1px; margin-right: 28px; }
}
/* Hero -> Town Halls seam (the ticker used to sit here). */
.layouts-box { border-top: 1px solid rgba(255, 255, 255, 0.07); }

@media (prefers-reduced-motion: reduce) {
  .ch-ticker-track { animation: none; }
}
`,P=`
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
    `,F=`
.lob-swap { display: flex; flex-direction: column; }
@media (min-width: 971px) {
  .lob-swap > .clashguide-container { order: 2; }
  /* the tracker's bottom edge already draws the line the guides band would */
  .lob-swap + .as-band { border-top: 0; }
}
`,I=`
/* FEATURE BANNER (.clashguide-container) ---------------------------------
   Modelled on Supercell's "See the latest" block: a full-bleed photo with
   a left-side copy column and a tilted landscape phone on the right that
   runs off the edge. Everything visible is a placeholder for now -- the
   background photo, the screenshot inside the phone, and both lines of
   copy -- so the layout can be judged before real content goes in.

   The phone is two layers in a landscape-shaped box: the screenshot sits
   BEHIND a transparent-screen device frame PNG, so the frame's bezel and
   rounded screen corners mask it naturally and the screenshot is a plain
   <img> you can swap. The frame file is portrait, so it lives in an inner
   wrapper rotated -90deg; the screenshot is placed directly in the
   landscape box at the frame's screen coordinates (measured from the PNG:
   left 5% / top 2.5% / 89.21% x 95% of the portrait frame, which after the
   rotation becomes left 2.5% / top 5.79% / 95% x 89.21% of the box).

   Frame: webmobilefirst.com "Generic Android device", free for personal
   and commercial use, no attribution required. The free file is 380x800;
   an HD version (1103x2322) is sold on the same page if the edges look
   soft on a large display. */
.clashguide-container {
  position: relative;
  overflow: hidden;
  padding: 0;
  /* Sunken band (Oct 21 2026), the "Clash guides." band's recipe
     (coc-hub-menus.css .as-band): one step lighter than the page, dark
     edges top and bottom, a dark lip inside the top. The tools band above
     no longer fades into it. z-index keeps the light line under the bottom
     edge from being painted over by the next section. */
  /* The war on the phone's screen, dimmed behind the band: near-solid under
     the copy, showing through on the phone's side. Layers sit under the
     inset lip, so the well's edge stays crisp. */
  /* Oct 24 2026: the art is recoloured to our red (luminosity over a dark
     red), so its yellow fire and green grass never show (Adrian). */
  background:
    linear-gradient(90deg, #0f1014 0%, rgba(15, 16, 20, 0.95) 38%, rgba(15, 16, 20, 0.78) 100%),
    url('/clashofclans/tracker-battlefield.webp') 70% 65% / cover no-repeat,
    #3d1210;
  background-blend-mode: normal, luminosity, normal;
  border-top: 2px solid var(--lb-edge);
  border-bottom: 2px solid var(--lb-edge);
  /* Raised top (Nov 2 2026, Adrian): the box's light line under the top edge, not the well's dark lip. */
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 -10px 24px -12px rgba(0, 0, 0, 0.85);
  z-index: 1;
}

/* Landscape box. Wider than its column on purpose -- the reference runs
   the phone off the right edge, and .clashguide-container's overflow:hidden
   is what crops it there. The tilt is a light 3D turn plus a few degrees
   of roll; transform-origin toward the left keeps the near edge anchored
   beside the copy. */
/* left pushes the box further into the section's right edge -- with
   overflow:hidden on .clashguide-container, that's what crops the phone
   down to ~60-70% visible instead of the ~95% it was showing before. */
/* Flat, not tilted. The 3D turn made the frame edge hard to read against
   a busy background; straight-on it is a clean rectangle sitting in front
   of the art, and the shadow does the lifting. */
.cl-phone {
  position: relative;
  /* Fully on screen (Oct 2026): it used to run off the right edge, but now
     the screen shows live search results that can't be cropped. */
  left: 0;
  width: 112%;
  aspect-ratio: 800 / 380;
  filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.55));
}

/* Placement measured from phone-frame.png's alpha channel: its screen
   opening (portrait) runs x 17-360 of 380, y 17-782 of 800, which after
   the -90deg turn is left 2.13% / top 5.0% / 95.75% x 90.53% of this
   box. The old numbers (2.5% / 5.79% / 95% x 89.21%) sat ~1.5px inside
   that opening on every side, so the section background showed through
   as a thin gap all round. Each edge here runs ~0.4% past the opening,
   under the opaque bezel, so there's no hairline even with anti-aliasing. */
.cl-phone-screen {
  position: absolute;
  z-index: 1;
  left: 1.7%;
  top: 4.5%;
  width: 96.6%;
  height: 91.4%;
  overflow: hidden;
  background: #141519;
  /* The section centres its copy on phones; the phone UI never is. */
  text-align: left;
}
.cl-phone-shot {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.cl-phone-screen.is-results .cl-phone-shot { opacity: 0; transform: scale(0.98); }

/* WAR CARD (v2, Oct 24 2026 -- Adrian: a still picture instead of the panning
   war map; no green or yellow, our red/black/iron). The phone shows Ascendere's
   war as one card: a top bar (war kind, state chip, "Open clan"), the face
   (both badges and names, the score with a red star, the clock in raid-clock
   wells), then each side's #1 player on a raised plate. Ground = the tracker's
   battlefield art recoloured red by a luminosity blend, our half lit warm,
   theirs left cold. Nothing animates. Script: "WAR CARD" below.
   Sizes are in cqw (1cqw = 1% of the screen's width: ~5.7px desktop, ~4.2px
   phones), so the card scales with the phone. The screen is 44.9cqw tall. */
.cl-phone-screen { container-type: inline-size; }
.cl-phone-war {
  position: relative;
  overflow: hidden;
  background: #0d0b0b;
  color: #fff;
  text-decoration: none;
}
.cl-phone-war:focus-visible { outline: 2px solid #f2f3f5; outline-offset: -4px; }
.wc {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  flex-direction: column;
}
/* /coc/'s \`* { Oxanium }\` reset beats inheritance: every text element is set. */
.wc,
.wc * { font-family: 'Oxanium', sans-serif; }
.wc::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(55% 80% at 17% 52%, rgba(194, 59, 59, 0.42), transparent 72%),
    radial-gradient(55% 80% at 83% 52%, rgba(150, 156, 166, 0.1), transparent 72%),
    linear-gradient(180deg, rgba(7, 7, 8, 0.5), rgba(7, 7, 8, 0.15) 45%, rgba(7, 7, 8, 0.9)),
    linear-gradient(90deg, rgba(7, 7, 8, 0.2), rgba(7, 7, 8, 0.55) 100%),
    url('/clashofclans/tracker-battlefield.webp') 50% 62% / cover no-repeat,
    #3d1210;
  background-blend-mode: normal, normal, normal, normal, luminosity, normal;
}
/* The front line: the ground itself splits on a slant, our half red, theirs
   cold. No drawn line, so nothing runs through the clock or the plates.
   (The old site's copy of this sheet loads first: its line is reset here.) */
.wc.is-war::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  width: auto;
  background: linear-gradient(104deg, rgba(194, 59, 59, 0.1) 50%, rgba(7, 7, 8, 0.34) calc(50% + 1px));
  box-shadow: none;
  transform: none;
}
.wc-load,
.wc-note {
  margin: auto;
  font: 800 2.4cqw/1.3 'Oxanium', sans-serif;
  color: #c9ccd2;
  text-align: center;
}

/* TOP BAR */
.wc-top {
  flex: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 2cqw;
  height: 7.4cqw;
  padding: 0 3.6cqw;
  border-bottom: 0.35cqw solid #060708;
  background: rgba(6, 7, 8, 0.74);
  box-shadow: 0 0.25cqw 0 rgba(255, 255, 255, 0.05);
}
.wc .wc-k,
.wc .wc-open,
.wc .wc-chip,
.wc .wc-when,
.wc .wc-u small,
.wc .wc-clan small,
.wc .wc-mvp small,
.wc .wc-result {
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  letter-spacing: 0.28cqw;
  text-transform: uppercase;
}
.wc-k { overflow: hidden; font-size: 2cqw; line-height: 1; color: #b4b9c1; white-space: nowrap; text-overflow: ellipsis; }
.wc-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.8cqw;
  padding: 0.85cqw 1.4cqw 0.8cqw;
  border: 0.3cqw solid var(--lb-edge);
  border-radius: 0.7cqw;
  background: var(--lb-well);
  box-shadow: inset 0 0.4cqw 0 rgba(0, 0, 0, 0.35);
  font-size: 2cqw;
  line-height: 1;
  color: #c9ccd2;
  white-space: nowrap;
}
.wc-chip.is-red {
  border-color: var(--lb-red-edge);
  background: var(--lb-red);
  box-shadow: inset 0 0.2cqw 0 rgba(255, 255, 255, 0.28), inset 0 -0.45cqw 0 rgba(0, 0, 0, 0.28);
  color: #fff;
}
.wc-chip.is-red::before { content: ''; width: 0.9cqw; height: 0.9cqw; background: #fff; }
.wc-open {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 0.6cqw;
  font-size: 2cqw;
  line-height: 1;
  color: #c9ccd2;
  white-space: nowrap;
  transition: color 0.15s ease;
}
.wc-open svg { width: 2.2cqw; height: 2.2cqw; transition: transform 0.2s var(--lb-ease); }
.cl-phone-war:hover .wc-open { color: #fff; }
.cl-phone-war:hover .wc-open svg { transform: translateX(0.4cqw); }

/* FACE: our clan | score + clock | theirs */
.wc-face {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 2cqw;
  padding: 1.4cqw 3.6cqw 0;
}
.wc-clan {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9cqw;
  min-width: 0;
  text-align: center;
}
.wc-clan img {
  width: 11.5cqw;
  height: 11.5cqw;
  object-fit: contain;
  filter: drop-shadow(0 1cqw 1.2cqw rgba(0, 0, 0, 0.65));
}
.wc-clan.is-us img { filter: drop-shadow(0 0 2.6cqw rgba(232, 106, 106, 0.5)) drop-shadow(0 1cqw 1.2cqw rgba(0, 0, 0, 0.65)); }
.wc-clan b {
  max-width: 100%;
  overflow: hidden;
  font-size: 2.6cqw;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: 0.1cqw;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
  color: #fff;
  text-shadow: 0 0.4cqw 1cqw rgba(0, 0, 0, 0.7);
}
.wc-clan small { font-size: 2cqw; line-height: 1; color: #b4b9c1; }
.wc-clan.is-us small { color: #ffd0cc; }

.wc-mid { display: flex; flex-direction: column; align-items: center; gap: 1.2cqw; }
.wc-score,
.wc-vs {
  display: flex;
  align-items: center;
  gap: 1.3cqw;
  font-size: 8cqw;
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.2cqw;
  font-variant-numeric: tabular-nums;
  color: #fff;
  text-shadow: 0 0.6cqw 1.8cqw rgba(0, 0, 0, 0.7);
}
/* Equal halves, so the star stays on the middle line at 15-0 too. */
.wc-score { display: grid; grid-template-columns: 1fr auto 1fr; }
.wc-score b:first-child { text-align: right; }
.wc-score .is-them { color: #b9bdc4; }
.wc-score svg {
  width: 4.2cqw;
  height: 4.2cqw;
  fill: var(--lb-red-text);
  filter: drop-shadow(0 0 1.4cqw rgba(232, 106, 106, 0.65));
}
.wc-vs { font-size: 6.4cqw; letter-spacing: 0.4cqw; }
.wc-when { margin-bottom: -0.2cqw; font-size: 2cqw; line-height: 1; color: #dfe1e5; }
/* The raid clock's wells (hero .ch-raid-u), minutes only: it's a still card. */
.wc-clock { display: flex; gap: 0.8cqw; }
.wc-u {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6cqw;
  min-width: 8.4cqw;
  padding: 0.9cqw 0.8cqw 0.8cqw;
  overflow: hidden;
  border: 0.3cqw solid var(--lb-edge);
  border-radius: 0.8cqw;
  background: rgba(18, 19, 23, 0.9);
  box-shadow: inset 0 0.5cqw 0 rgba(0, 0, 0, 0.35);
}
.wc-u b { font-size: 3.2cqw; font-weight: 900; line-height: 1; font-variant-numeric: tabular-nums; color: #fff; }
.wc-u small { font-size: 1.8cqw; line-height: 1; letter-spacing: 0.12cqw; color: #a3a9b1; }
.wc-result {
  padding: 1cqw 1.8cqw 0.9cqw;
  border: 0.3cqw solid var(--lb-edge);
  border-radius: 0.8cqw;
  background: var(--lb-well);
  box-shadow: inset 0 0.4cqw 0 rgba(0, 0, 0, 0.35);
  font-size: 1.9cqw;
  line-height: 1;
  color: #c9ccd2;
}
.wc-result.is-win {
  border-color: var(--lb-red-edge);
  background: var(--lb-red);
  box-shadow: inset 0 0.2cqw 0 rgba(255, 255, 255, 0.28), inset 0 -0.45cqw 0 rgba(0, 0, 0, 0.28);
  color: #fff;
}

/* EACH SIDE'S #1: a raised plate under its clan. */
.wc-mvps {
  flex: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.4cqw;
  padding: 1.4cqw 3.6cqw 2.8cqw;
}
.wc-mvp {
  display: flex;
  align-items: center;
  gap: 1.4cqw;
  min-width: 0;
  height: 8.8cqw;
  box-sizing: border-box;
  padding: 0 1.8cqw 0 1cqw;
  border: 0.3cqw solid var(--lb-edge);
  border-radius: 0.9cqw;
  background: rgba(20, 21, 24, 0.9);
  box-shadow: inset 0 0 0 0.15cqw rgba(255, 255, 255, 0.06), inset 0 0.2cqw 0 rgba(255, 255, 255, 0.09), 0 1cqw 2cqw -1cqw rgba(0, 0, 0, 0.85);
}
/* Both plates read the same way (the old site's sheet mirrors theirs and
   stripes ours). */
.wc-mvp.is-them { flex-direction: row; padding: 0 1.8cqw 0 1cqw; text-align: left; }
.wc-mvp.is-us { box-shadow: inset 0 0 0 0.15cqw rgba(255, 255, 255, 0.06), inset 0 0.2cqw 0 rgba(255, 255, 255, 0.09), 0 1cqw 2cqw -1cqw rgba(0, 0, 0, 0.85); }
.wc-mvp img { flex: none; width: 6.6cqw; height: 6.6cqw; object-fit: contain; filter: drop-shadow(0 0.4cqw 0.4cqw rgba(0, 0, 0, 0.5)); }
.wc-mvp > span { flex: 1; display: flex; flex-direction: column; gap: 0.8cqw; min-width: 0; }
.wc-mvp small { font-size: 1.9cqw; line-height: 1; color: #b4b9c1; }
.wc-mvp.is-us small { color: var(--lb-red-text); }
.wc-mvp b { overflow: hidden; font-size: 2.6cqw; font-weight: 800; line-height: 1.1; text-overflow: ellipsis; white-space: nowrap; color: #fff; }
.wc-mvp em { flex: none; display: inline-flex; align-items: center; gap: 0.4cqw; font-size: 3.2cqw; font-style: normal; font-weight: 900; color: #fff; }
.wc-mvp em svg { width: 2.6cqw; height: 2.6cqw; fill: var(--lb-red-text); }
.wc-th { flex: none; width: 6cqw; font-size: 1.6cqw; font-style: normal; font-weight: 900; text-align: center; color: #c9ccd2; }

/* NO WAR: the clan alone -- badge, name, its record in wells, top member. */
.wc-face--solo {
  grid-template-columns: auto minmax(0, auto);
  justify-content: center;
  gap: 3cqw;
}
.wc-face--solo .wc-clan img { width: 14cqw; height: 14cqw; }
.wc-solo { display: flex; flex-direction: column; align-items: flex-start; gap: 1.2cqw; min-width: 0; }
.wc-solo > b { font-size: 3.6cqw; font-weight: 900; line-height: 1; text-transform: uppercase; color: #fff; }
.wc-solo > small { font: 800 2cqw/1 'Sora', sans-serif; letter-spacing: 0.28cqw; text-transform: uppercase; color: #b4b9c1; }
.wc-solo .wc-clock { margin-top: 0.6cqw; }
.wc-solo .wc-u { min-width: 11cqw; }
.wc-mvps--solo { grid-template-columns: minmax(0, 46cqw); justify-content: center; }
.wc-note small { display: block; margin-top: 1cqw; font: 800 1.8cqw/1 'Sora', sans-serif; letter-spacing: 0.28cqw; text-transform: uppercase; color: #8b9099; }

/* Results panel: fills the screen and scrolls on its own. The frame PNG
   above it has pointer-events:none, so wheel and touch reach this. */
.cl-phone-results {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: #141519;
  animation: cl-results-in 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.cl-phone-results[hidden] { display: none; }
@keyframes cl-results-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: none; }
}
.cl-phone-bar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 16px 8px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-family: 'Sora', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.3px;
  text-transform: uppercase;
  color: #8b9098;
}
.cl-phone-bar span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cl-phone-bar button {
  flex-shrink: 0;
  padding: 4px 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 0;
  background: transparent;
  color: #e6e8ec;
  font: inherit;
  cursor: pointer;
}
.cl-phone-bar button:hover { border-color: rgba(255, 255, 255, 0.3); }
.cl-phone-list {
  flex: 1;
  min-height: 0;
  margin: 0;
  padding: 4px 0;
  list-style: none;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #3a3d44 transparent;
}
.cl-result {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px 8px 18px;
  color: #e6e8ec;
  text-decoration: none;
  transition: background 0.15s ease;
}
.cl-result:hover,
.cl-result:focus-visible { background: rgba(255, 255, 255, 0.05); outline: none; }
.cl-result img {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  object-fit: contain;
}
.cl-result-th {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 0;
  background: #1f2126;
  font-family: 'Sora', sans-serif;
  font-size: 11px;
  font-weight: 800;
  color: #8b9098;
}
.cl-result-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.cl-result-main b {
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cl-result-main span,
.cl-result-meta span {
  font-family: 'Sora', sans-serif;
  font-size: 11.5px;
  color: #8b9098;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cl-result-meta {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  text-align: right;
}
.cl-result-meta b {
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 800;
}
.cl-result-arrow { flex-shrink: 0; width: 12px; height: 12px; color: #6d7178; }
/* Clan rows (Oct 24 2026): no link of their own, two grey keys on the right --
   Tracker (the clan's page) and Show (its war on this phone; "Showing" =
   sunk in, it's already on). Hairlines between rows. */
.cl-phone-list > li + li { border-top: 1px solid rgba(255, 255, 255, 0.05); }
.cl-result--clan { padding-top: 10px; padding-bottom: 10px; }
.cl-result--clan img { width: 36px; height: 36px; }
.cl-result-keys { flex-shrink: 0; display: flex; gap: 6px; }
.cl-rkey {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  box-sizing: border-box;
  padding: 0 11px 1px;
  border: 2px solid var(--lb-edge);
  border-radius: 5px;
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  font: 600 12px/1 'Sora', sans-serif;
  color: #e6e8ec;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.cl-rkey:hover { background: var(--lb-raise-hover); }
.cl-rkey:active { transform: translateY(1px); box-shadow: var(--lb-btn-down); }
.cl-rkey:focus-visible { outline: 2px solid #f2f3f5; outline-offset: 2px; }
.cl-rkey svg { flex-shrink: 0; width: 13px; height: 13px; }
.cl-rkey--show { justify-content: center; min-width: 96px; } /* Show / Showing keep one width */
.cl-rkey--show[aria-pressed='true'] {
  background: var(--lb-well);
  box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.35);
  color: #9aa0a8;
}
@media (max-width: 520px) {
  .cl-result--clan { gap: 10px; padding-left: 12px; padding-right: 10px; }
  .cl-result--clan img { width: 30px; height: 30px; }
  /* Tracker shrinks to its arrow (its aria-label still names it). */
  .cl-result-keys .cl-rkey:first-child { gap: 0; padding: 0 8px 1px; font-size: 0; }
  .cl-rkey { padding: 0 9px 1px; }
  .cl-rkey--show { min-width: 88px; }
}
.cl-phone-note {
  padding: 18px;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  line-height: 1.5;
  color: #a3a7ae;
}

/* Portrait-shaped wrapper for the portrait frame PNG, rotated to lie
   across the landscape box. Its width is the box's height (380/800 of the
   box width) and aspect-ratio gives it the box's width as its height, so
   after the quarter turn it covers the box exactly. */
.cl-phone-portrait {
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  width: calc(100% * 380 / 800);
  aspect-ratio: 380 / 800;
  transform: translate(-50%, -50%) rotate(-90deg);
  pointer-events: none;
}

.cl-phone-frame {
  display: block;
  width: 100%;
  height: 100%;
}

`,L=`
/* SPACING. Clash tools -> tracker promo: the grid's 56 margin + the box's 64 padding
   made a 120 gap. Now 88 on desktop, 64 on phones. (The FAQ and the Live
   band below it were removed from /coc/, Dec 21 2026.) */
.coc-content .tc-grid{ margin-bottom:24px; }
@media (max-width:970px){
  .coc-content .tc-grid{ margin-bottom:0; }
}
`,R=`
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
.cl-feature-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 440px) minmax(0, 1fr);
  grid-template-rows: 1fr auto auto 1fr;
  grid-template-areas:
    '. device'
    'copy device'
    'track device'
    '. device';
  column-gap: clamp(40px, 5vw, 72px);
  margin: 0 var(--coc-side);
  padding: 104px 0;
  /* .lb-kicker's colours (coc-lobby.css only sets them on .hm / .gt). */
  --lb-red-hi: #e05252;
  --lb-muted: #9aa0a8;
}
.cl-feature-copy { grid-area: copy; min-width: 0; }
.cl-feature-title {
  margin: 0 0 12px;
  font-family: 'Orbitron Title', sans-serif;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.5px;
  text-transform: uppercase;
  color: #f2f3f5;
}
/* Same white Orbitron as the line: /coc/'s \`* { Oxanium }\` reset beats inheritance. */
.cl-feature-title em {
  font-family: 'Orbitron Title', sans-serif; font-weight: 900;
  color: inherit;
}
.cl-feature-text {
  max-width: 440px;
  margin: 0;
  font-family: 'Sora', sans-serif;
  line-height: 1.6;
  color: #a3a7ae;
}

/* SEARCH CONSOLE: plain controls on the section, no box of its own (the phone is the focal point). */
.cl-track {
  grid-area: track;
  position: relative;
  min-width: 0;
  margin-top: 28px;
}
.cl-track-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 12px;
}
.cl-track-modes {
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-well);
  box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.35);
}
.cl-track-modes button {
  min-width: 84px;
  padding: 7px 16px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: #8b9099;
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.cl-track-modes button:hover { background: #17181d; color: #c9ccd2; }
.cl-track-modes button[aria-checked='true'] {
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  color: #fff;
}
.cl-track-modes button[aria-checked='true']:hover { background: var(--lb-raise-hover); }

.cl-track-bar {
  display: flex;
  align-items: center;
  height: 56px;
  box-sizing: border-box;
  padding: 6px 6px 6px 16px;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-well);
  box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.35);
  transition: box-shadow 0.2s var(--lb-ease);
}
.cl-track-bar:focus-within { box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.35), 0 0 0 2px var(--lb-red-text); }
.cl-track-icon { flex: none; width: 19px; height: 19px; color: #6d7178; }
.cl-track.is-clan .cl-track-hash { display: none; }
.cl-track-hash {
  margin-left: 10px;
  color: #6d7178;
  font-family: 'Sora', sans-serif;
  font-size: 17px;
  font-weight: 500;
}
/* 16px+: iOS Safari zooms into any smaller input on tap. */
.cl-track-bar input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 10px;
  border: 0;
  outline: 0;
  background: transparent;
  color: #f2f3f5;
  caret-color: #d64545;
  font-family: 'Sora', sans-serif;
  font-size: 17px;
  font-weight: 500;
}
.cl-track:not(.is-clan) .cl-track-bar input { padding-left: 2px; letter-spacing: 0.5px; text-transform: uppercase; }
.cl-track-bar input::placeholder { color: #6d7178; font-weight: 400; letter-spacing: 0; text-transform: none; }
.cl-track-go {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 2px solid var(--lb-edge);
  border-radius: var(--lb-r);
  background: var(--lb-raise);
  box-shadow: var(--lb-btn);
  color: #e6e8ec;
  font-family: 'Sora', sans-serif;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.cl-track-go svg { width: 16px; height: 16px; transition: transform 0.2s var(--lb-ease); }
.cl-track-go:hover { background: #343642; color: #fff; }
.cl-track-go:hover svg { transform: translateX(2px); }
.cl-track-go:active { transform: translateY(1px); box-shadow: var(--lb-btn-down); }
.cl-track-go[aria-busy='true'] { opacity: 0.7; pointer-events: none; }

/* Help on the left, the example on the right; an error replaces both. */
.cl-track-hint {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
  margin: 12px 2px 0;
  font-family: 'Sora', sans-serif;
  font-size: 12.5px;
  line-height: 1.5;
  color: #8b9098;
}
.cl-track-hint.is-error { color: #f0a3a3; }
.cl-track-try {
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  color: #e6e8ec;
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.3);
  text-underline-offset: 3px;
  cursor: pointer;
}
.cl-track-try:hover { text-decoration-color: #c23b3b; }

.cl-track-modes button:focus-visible,
.cl-track-go:focus-visible,
.cl-track-try:focus-visible,
.cl-phone-bar button:focus-visible {
  outline: 2px solid #f2f3f5;
  outline-offset: 2px;
}

/* PHONE: centred in its column, full column width, a red glow pooled under it
   as if the war on its screen lit the table (kept inside the section's
   padding, whose overflow:hidden would cut the blur in a hard line). One
   quiet caption under it says whose war it is. */
.cl-feature-device {
  grid-area: device;
  position: relative;
  isolation: isolate;
  align-self: center;
  min-width: 0;
}
.cl-phone { left: 0; width: 100%; margin: 0; }
/* Desktop: the phone takes part of the right margin, so it reads bigger than the console. */
@media (min-width: 1341px) and (max-width: 1439px) {
  .cl-feature-inner { grid-template-columns: minmax(0, 400px) minmax(0, 1fr); }
}
@media (min-width: 1341px) {
  .cl-feature-device { width: calc(100% + var(--coc-side) * 0.6); max-width: 700px; justify-self: center; }
}
.cl-feature-device::before {
  content: '';
  position: absolute;
  left: 4%;
  right: 4%;
  top: 25%;
  bottom: 2%;
  z-index: -1;
  background: radial-gradient(closest-side, rgba(194, 59, 59, 0.32), rgba(194, 59, 59, 0.12) 55%, rgba(194, 59, 59, 0));
  filter: blur(26px);
  pointer-events: none;
}
.cl-feature-sub {
  margin: 0;
  font: 400 15.5px/1.6 'Sora', sans-serif;
  color: #a3a7ae;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 970px) { .cl-feature-sub { font-size: 14px; } }

/* Stacks below 1340: next to the desktop sidebar two columns leave the
   phone too small to read (~300px at 1200). */
@media (max-width: 1340px) {
  .cl-feature-inner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
    grid-template-areas: 'copy' 'track' 'device';
  }
  .clashguide-container {
    background:
      linear-gradient(rgba(15, 16, 20, 0.86), rgba(15, 16, 20, 0.86)),
      url('/clashofclans/tracker-battlefield.webp') 60% 65% / cover no-repeat,
      #3d1210;
    background-blend-mode: normal, luminosity, normal;
  }
  .cl-track { max-width: 560px; }
  .cl-feature-device { max-width: 560px; margin-top: 36px; }
  .cl-phone { max-width: 560px; }
}
@media (max-width: 970px) {
  .cl-feature-inner { margin: 0 5%; padding: 72px 0; }
  /* Phones (Oct 24 2026, Adrian): shorter -- title, the phone, then the search.
     No help line (an error still shows in its place). */
  .cl-feature-inner { grid-template-areas: 'copy' 'device' 'track'; }
  .cl-feature-device { margin: 8px 0 24px; }
  .cl-track-hint:not(.is-error) { display: none; }
  .cl-track { margin-top: 0; }
  .cl-track-modes { flex: 1; display: flex; }
  .cl-track-modes button { flex: 1; min-width: 0; }
  .pt-band { padding: 56px 0; }
}
@media (max-width: 520px) {
  .cl-track-bar { height: 56px; padding-left: 12px; }
  .cl-track-go { height: 40px; padding: 0 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .cl-phone-results { animation: none; }
  .cl-phone-shot, .cl-track-go svg, .wc-open svg { transition: none; }
}
`,z=()=>!1,B=({loaderData:e})=>o(e),V=t(function({loaderData:e}){return(0,l.jsx)(s,{page:e.page,Body:A},e.page.path)});export{V as default,B as meta,z as shouldRevalidate};