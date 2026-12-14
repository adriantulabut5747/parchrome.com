// /tekken/: the page body (and anything it puts after the page, like dialogs), as React markup.
// It's drawn once; the page's own code (its modules in ../wires) fills it in after it shows.
import { rebase } from '~/legacy/rebase';

export function Body() {
  return (
    <>
      <div className="codm-hero">
        <div className="codm-hero-bg" role="img" aria-label="Call of Duty Mobile — Ghost" />
        <div className="codm-hero-overlay">
          <div className="codm-hero-content">
            <h1 className="codm-hero-title">
              <em>Tekken</em>
              <br />
              Page
            </h1>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: rebase(CSS0) }} />
    </>
  );
}

const CSS0 = "\n.codm-hero{\n  position:relative;\n  min-width:100%;\n  min-height:455px;\n  max-height:420px;\n  overflow:hidden;\n  flex:0 0 auto;\n  background:#0c0c0d;\n  margin-top: 45px;\n}\n.codm-hero-bg{\n  position:absolute;\n  inset:0;\n  width:100%;\n  height:100%;\n  background-image:url('https://i.pinimg.com/736x/00/00/18/0000187347ec242fc8148f4af06fd12e.jpg');\n  background-repeat:no-repeat;\n  background-size:cover;\n  background-position:center 15%;\n  filter:saturate(1.1) contrast(1.05);\n  z-index:1;\n}\n/* On mobile this gets overridden with an explicit oversized background-size below,\n   which guarantees both left-right AND up-down panning always work — with plain\n   \"cover\", the crop math only leaves room to pan in ONE direction depending on\n   how the image's shape compares to the box's shape (that's why the vertical\n   number seemed to do nothing before: there was zero vertical room to pan through). */\n/* fallback look when no image is supplied yet */\n.codm-hero::before{\n  content:\"\";\n  position:absolute;\n  inset:0;\n  background:\n    radial-gradient(circle at 80% 20%, rgba(194,45,45,0.16), transparent 55%),\n    linear-gradient(135deg, #150404 0%, #0c0c0d 55%, #050505 100%);\n  z-index:0;\n}\n.codm-hero-overlay{\n  position:absolute;\n  inset:0;\n  z-index:2;\n  display:flex;\n  align-items:center;\n  padding-left:6%;\n  background:\n    linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.25) 100%),\n    linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 45%);\n}\n/* Fade the very bottom of the hero into the same dark tone the battle pass\n   widget uses, so the two sections blend into one continuous surface\n   instead of meeting at a hard edge. */\n.codm-hero::after{\n  content:\"\";\n  position:absolute;\n  left:0; right:0; bottom:0;\n  height:180px;\n  z-index:3;\n  pointer-events:none;\n  background:linear-gradient(to bottom, rgba(18,18,19,0) 0%, rgba(18,18,19,0.75) 60%, #121213 100%);\n}\n\n.codm-hero-content{\n  position:relative;\n  z-index:3;\n  max-width:640px;\n  color:#fff;\n  animation:codmFadeInUp .8s ease forwards;\n  margin-top: 50px;\n}\n.codm-hero-eyebrow{\n  display:inline-flex;\n  align-items:center;\n  gap:8px;\n  font-size:11px;\n  font-weight:800;\n  letter-spacing:3px;\n  text-transform:uppercase;\n  color:#ff5555;\n  margin-bottom:14px;\n}\n.codm-hero-eyebrow::before{\n  content:\"\";\n  width:22px;\n  height:2px;\n  background:#c22d2d;\n  display:inline-block;\n}\n.codm-hero-title{\n  font-size:clamp(40px,6vw,72px);\n  font-weight:900;\n  line-height:1.02;\n  text-transform:uppercase;\n  margin-bottom:18px;\n  background:linear-gradient(90deg,#ffffff,#e6dede,#c9c4c4);\n  background-clip:text;\n  -webkit-background-clip:text;\n  color:transparent;\n  text-shadow:2px 4px 10px rgba(0,0,0,0.5);\n}\n.codm-hero-title em{\n  font-style:normal;\n  background:linear-gradient(90deg,#ff4d4d,#9f0000);\n  background-clip:text;\n  -webkit-background-clip:text;\n  color:transparent;\n}\n.codm-hero-tagline{\n  font-size:clamp(14px,1.2vw,17px);\n  line-height:1.6;\n  color:#c8c8c8;\n  max-width:520px;\n  text-shadow:0 1px 3px rgba(0,0,0,0.6);\n}\n\n@keyframes codmFadeInUp{\n  0%{opacity:0; transform:translateY(18px);}\n  100%{opacity:1; transform:translateY(0);}\n}\n\n@media (max-width:970px){\n  .codm-hero{min-height:350px; max-height:350px; margin-top: 44px;}\n  .codm-hero-overlay{\n    padding-left:6%;\n    padding-right:6%;\n    justify-content:center;\n    text-align:center;\n    background:\n      linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)),\n      linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.92) 100%);\n  }\n  .codm-hero-content{max-width:100%; margin:60px auto 0 auto;}\n  .codm-hero-eyebrow{justify-content:center;}\n  .codm-hero-tagline{max-width:100%; margin:0 auto;}\n.codm-hero-bg{\n  background-position:20% 0%;\n}\n}\n";
