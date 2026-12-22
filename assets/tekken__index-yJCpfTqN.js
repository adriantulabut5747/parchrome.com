import{a as e}from"./components-CVjgfEwk.js";import{t}from"./rebase-Db2_PDkp.js";import{t as n}from"./jsx-runtime-DsDUoChv.js";import{n as r,t as i}from"./TabPage-xtG0o1Nb.js";var a=n();function o(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`div`,{className:`codm-hero`,children:[(0,a.jsx)(`div`,{className:`codm-hero-bg`,role:`img`,"aria-label":`Call of Duty Mobile — Ghost`}),(0,a.jsx)(`div`,{className:`codm-hero-overlay`,children:(0,a.jsx)(`div`,{className:`codm-hero-content`,children:(0,a.jsxs)(`h1`,{className:`codm-hero-title`,children:[(0,a.jsx)(`em`,{children:`Tekken`}),(0,a.jsx)(`br`,{}),`Page`]})})})]}),(0,a.jsx)(`style`,{dangerouslySetInnerHTML:{__html:t(s)}})]})}var s=`
.codm-hero{
  position:relative;
  min-width:100%;
  min-height:455px;
  max-height:420px;
  overflow:hidden;
  flex:0 0 auto;
  background:#0c0c0d;
  margin-top: 45px;
}
.codm-hero-bg{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  background-image:url('https://i.pinimg.com/736x/00/00/18/0000187347ec242fc8148f4af06fd12e.jpg');
  background-repeat:no-repeat;
  background-size:cover;
  background-position:center 15%;
  filter:saturate(1.1) contrast(1.05);
  z-index:1;
}
/* On mobile this gets overridden with an explicit oversized background-size below,
   which guarantees both left-right AND up-down panning always work — with plain
   "cover", the crop math only leaves room to pan in ONE direction depending on
   how the image's shape compares to the box's shape (that's why the vertical
   number seemed to do nothing before: there was zero vertical room to pan through). */
/* fallback look when no image is supplied yet */
.codm-hero::before{
  content:"";
  position:absolute;
  inset:0;
  background:
    radial-gradient(circle at 80% 20%, rgba(194,45,45,0.16), transparent 55%),
    linear-gradient(135deg, #150404 0%, #0c0c0d 55%, #050505 100%);
  z-index:0;
}
.codm-hero-overlay{
  position:absolute;
  inset:0;
  z-index:2;
  display:flex;
  align-items:center;
  padding-left:6%;
  background:
    linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.25) 100%),
    linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 45%);
}
/* Fade the very bottom of the hero into the same dark tone the battle pass
   widget uses, so the two sections blend into one continuous surface
   instead of meeting at a hard edge. */
.codm-hero::after{
  content:"";
  position:absolute;
  left:0; right:0; bottom:0;
  height:180px;
  z-index:3;
  pointer-events:none;
  background:linear-gradient(to bottom, rgba(18,18,19,0) 0%, rgba(18,18,19,0.75) 60%, #121213 100%);
}

.codm-hero-content{
  position:relative;
  z-index:3;
  max-width:640px;
  color:#fff;
  animation:codmFadeInUp .8s ease forwards;
  margin-top: 50px;
}
.codm-hero-eyebrow{
  display:inline-flex;
  align-items:center;
  gap:8px;
  font-size:11px;
  font-weight:800;
  letter-spacing:3px;
  text-transform:uppercase;
  color:#ff5555;
  margin-bottom:14px;
}
.codm-hero-eyebrow::before{
  content:"";
  width:22px;
  height:2px;
  background:#c22d2d;
  display:inline-block;
}
.codm-hero-title{
  font-size:clamp(40px,6vw,72px);
  font-weight:900;
  line-height:1.02;
  text-transform:uppercase;
  margin-bottom:18px;
  background:linear-gradient(90deg,#ffffff,#e6dede,#c9c4c4);
  background-clip:text;
  -webkit-background-clip:text;
  color:transparent;
  text-shadow:2px 4px 10px rgba(0,0,0,0.5);
}
.codm-hero-title em{
  font-style:normal;
  background:linear-gradient(90deg,#ff4d4d,#9f0000);
  background-clip:text;
  -webkit-background-clip:text;
  color:transparent;
}
.codm-hero-tagline{
  font-size:clamp(14px,1.2vw,17px);
  line-height:1.6;
  color:#c8c8c8;
  max-width:520px;
  text-shadow:0 1px 3px rgba(0,0,0,0.6);
}

@keyframes codmFadeInUp{
  0%{opacity:0; transform:translateY(18px);}
  100%{opacity:1; transform:translateY(0);}
}

@media (max-width:970px){
  .codm-hero{min-height:350px; max-height:350px; margin-top: 44px;}
  .codm-hero-overlay{
    padding-left:6%;
    padding-right:6%;
    justify-content:center;
    text-align:center;
    background:
      linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)),
      linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.92) 100%);
  }
  .codm-hero-content{max-width:100%; margin:60px auto 0 auto;}
  .codm-hero-eyebrow{justify-content:center;}
  .codm-hero-tagline{max-width:100%; margin:0 auto;}
.codm-hero-bg{
  background-position:20% 0%;
}
}
`,c=()=>!1,l=({loaderData:e})=>r(e),u=e(function({loaderData:e}){return(0,a.jsx)(i,{page:e.page,Body:o},e.page.path)});export{u as default,l as meta,c as shouldRevalidate};