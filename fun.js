/* Animaciones de La Rodilla de Marcelo: escenas al final de cada sección y splash al iniciar sesión. */
(()=>{const st=document.createElement('style');st.textContent="/* animaciones al final de cada sección */\n.fun{padding:0!important;overflow:hidden;margin-top:22px}\n.fun>svg{display:block;width:100%;height:auto}\n.fun-cap{padding:12px 16px 14px}.fun-cap b{display:block;font-size:16px}.fun-cap small{color:var(--mute);font-size:13px}\n.fx-r3d .fun-cap,.fx-semana .fun-cap{background:#14212b;color:#fff}.fx-r3d .fun-cap small,.fx-semana .fun-cap small{color:#9fb0bb}\n.fun g,.fun circle,.fun rect,.fun path,.fun ellipse,.fun text{transform-box:fill-box}\n.fx-flash{opacity:0;animation:fxFlash 2.4s infinite;transform-origin:center}\n@keyframes fxFlash{0%,88%,100%{opacity:0;transform:scale(.3)}90%{opacity:.95;transform:scale(1)}}\n.fx-pose{animation:fxPose 2.4s ease-in-out infinite alternate;transform-origin:center bottom}\n@keyframes fxPose{to{transform:rotate(-5deg) translateY(-3px)}}\n.fx-seesaw{animation:fxSee 3s ease-in-out infinite alternate;transform-box:view-box;transform-origin:300px 157px}\n@keyframes fxSee{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}\n.fx-scan{animation:fxScan 4s ease-in-out infinite alternate;transform-box:view-box}\n@keyframes fxScan{from{transform:translateX(-150px)}to{transform:translateX(140px)}}\n.fx-tape{stroke-dasharray:6 4;animation:fxTape 1s linear infinite}\n@keyframes fxTape{to{stroke-dashoffset:-20}}\n.fx-merc{transform-origin:center bottom;animation:fxMerc 3s ease-in-out infinite alternate}\n@keyframes fxMerc{from{transform:scaleY(.45)}to{transform:scaleY(.8)}}\n.fx-knob{animation:fxKnob 2.2s ease-in-out infinite alternate;transform-box:view-box}\n@keyframes fxKnob{to{transform:translateX(70px)}}\n.fx-climb{transform-box:view-box;animation:fxClimb 6s steps(1) infinite}\n@keyframes fxClimb{0%{transform:translate(160px,112px)}20%{transform:translate(240px,82px)}40%{transform:translate(320px,52px)}60%{transform:translate(400px,22px)}80%{transform:translate(480px,-8px)}100%{transform:translate(160px,112px)}}\n.fx-flag{transform-origin:left center;animation:fxFlag 1s ease-in-out infinite alternate}\n@keyframes fxFlag{to{transform:skewY(-8deg) scaleX(.9)}}\n.fx-card{transform-origin:center bottom;animation:fxCard 3s ease-in-out infinite}\n@keyframes fxCard{0%,30%{transform:translateY(30px) scaleY(.2);opacity:0}45%,85%{transform:none;opacity:1}100%{transform:translateY(30px) scaleY(.2);opacity:0}}\n.fx-bow{animation:fxBow 3s ease-in-out infinite;transform-box:view-box;transform-origin:120px 190px}\n@keyframes fxBow{0%,40%,100%{transform:none}55%,75%{transform:rotate(-10deg)}}\n.fx-hop{animation:fxHop .8s ease-in-out infinite alternate}\n@keyframes fxHop{to{transform:translateY(-8px)}}\n.fx-needle{transform-box:view-box}\n.fx-hand{transform-origin:center bottom;animation:fxSpin 3s linear infinite}\n@keyframes fxSpin{to{transform:rotate(360deg)}}\n.fx-parade{animation:fxParade 7s linear infinite;transform-box:view-box}\n@keyframes fxParade{from{transform:translateX(320px)}to{transform:translateX(-620px)}}\n.fx-step{animation:fxStep .3s ease-in-out infinite alternate}\n@keyframes fxStep{to{transform:translateY(-5px) rotate(4deg)}}\n.fx-tear{transform-box:view-box;transform-origin:300px 81px;animation:fxTear 3.6s ease-in infinite;opacity:0}\n@keyframes fxTear{0%{opacity:1;transform:none}20%{opacity:1;transform:none}60%{opacity:0;transform:translate(180px,-160px) rotate(60deg)}100%{opacity:0}}\n.fx-wave{animation:fxPose 1.2s ease-in-out infinite alternate;transform-origin:center bottom}\n.fx-page{animation:fxPage 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:left center}\n@keyframes fxPage{0%,40%{transform:none}70%,100%{transform:scaleX(-1)}}\n.fx-glow{animation:fxGlow 2.5s ease-in-out infinite alternate;transform-origin:center}\n@keyframes fxGlow{to{opacity:.2;transform:scale(1.15)}}\n.fx-look{animation:fxLook 2.4s ease-in-out infinite alternate;transform-origin:center bottom}\n@keyframes fxLook{to{transform:rotate(6deg) translateX(6px)}}\n.fx-run{animation:fxRun 3.2s ease-in-out infinite;transform-box:view-box}\n@keyframes fxRun{0%,30%{transform:none}70%{transform:translateX(200px)}71%,100%{transform:translateX(200px);opacity:0}}\n.fx-pop{transform-origin:center;animation:fxPopc 1.8s ease-out infinite;opacity:0}\n@keyframes fxPopc{0%{transform:translateY(10px) scale(.4);opacity:0}30%{opacity:1}100%{transform:translateY(-60px) scale(1.1);opacity:0}}\n\n.fx-movie{background:#f4ede0;position:relative}\n.mv-stage svg{display:block;width:100%;height:auto}\n.mv-sc{transition:opacity .5s ease}\n.mv-top{position:absolute;left:18px;right:18px;top:14px;color:#14212b}\n.mv-date{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;background:#14212b;color:#f2cc8f;padding:5px 9px;border-radius:999px}\n.mv-t{display:block;font-size:clamp(22px,4vw,34px);line-height:1.05;margin-top:8px;letter-spacing:-.02em}\n.mv-bot{padding:4px 18px 16px}\n.mv-s{margin:0 0 12px;font-size:15px;line-height:1.4;color:#5b6b76;min-height:2.8em}\n.mv-bar{display:flex;gap:4px;margin-bottom:10px}.mv-bar i{flex:1;height:5px;border-radius:3px;background:#d8cfbf;cursor:pointer}.mv-bar i.done{background:#8a7f6c}.mv-bar i.now{background:#ff5a36}\n.mv-ctl{display:flex;align-items:center;gap:8px}.mv-ctl button{width:38px;height:38px;border-radius:50%;border:1px solid #d8cfbf;background:#fff;font-size:16px;font-weight:800;color:#14212b;padding:0}\n.mv-brand{margin-left:auto;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(20,33,43,.5)}\n.mv-sc:not(.on) *{animation-play-state:paused}\n.mv-wobble{animation:mvWob 1.2s ease-in-out infinite alternate;transform-box:view-box}@keyframes mvWob{to{transform:rotate(-6deg)}}\n.mv-crack{animation:mvCrack 1.4s ease-out infinite;transform-box:view-box;transform-origin:190px 230px}@keyframes mvCrack{0%,40%{opacity:0;transform:scale(.4)}55%{opacity:1;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}\n.mv-zzz{animation:mvZ 2s ease-in-out infinite}@keyframes mvZ{0%{opacity:0;transform:translateY(10px)}50%{opacity:1}100%{opacity:0;transform:translateY(-20px)}}\n.mv-tool{animation:mvTool .8s ease-in-out infinite alternate;transform-box:view-box}@keyframes mvTool{to{transform:translate(-10px,8px)}}\n.mv-drop{animation:mvDrop 1.2s ease-in infinite}@keyframes mvDrop{to{transform:translateY(26px);opacity:0}}\n.mv-q{animation:mvQ 1.2s ease-in-out infinite alternate}@keyframes mvQ{to{transform:translateY(-10px) rotate(10deg)}}\n.mv-bub{animation:mvBub 1.6s ease-in infinite}@keyframes mvBub{to{transform:translateY(-90px);opacity:0}}\n.mv-puff{animation:mvPuff 1.4s ease-in-out infinite alternate;transform-box:view-box}@keyframes mvPuff{to{transform:scale(1.06,.96)}}\n.mv-free{animation:mvFree 1s ease-in-out infinite alternate}@keyframes mvFree{to{transform:translateY(-10px) rotate(-4deg)}}\n.mv-chain{animation:mvChain 2.4s ease-out infinite}@keyframes mvChain{0%{opacity:1;transform:none}100%{opacity:0;transform:scale(1.4)}}\n.mv-villain{animation:mvVil 1.4s ease-in-out infinite alternate;transform-box:view-box}@keyframes mvVil{to{transform:rotate(6deg) scale(1.04)}}\n.mv-syr{animation:mvSyr 2.4s ease-in-out infinite alternate}@keyframes mvSyr{to{transform:translateX(16px)}}\n.mv-fill{transform-origin:left center;animation:mvFill 2.4s ease-in-out infinite alternate}@keyframes mvFill{from{transform:scaleX(.15)}}\n.mv-mag{animation:mvMag 1.6s ease-in-out infinite alternate}@keyframes mvMag{to{transform:translate(-14px,6px) rotate(-8deg)}}\n.mv-heart{transform-origin:center;animation:mvHeart 2.6s ease-out infinite;opacity:0}@keyframes mvHeart{0%,50%{opacity:0;transform:scale(.3)}65%{opacity:1;transform:scale(1.15)}100%{opacity:0;transform:translateY(-40px) scale(.9)}}\n.mv-spark{transform-origin:center;animation:mvSpark 1.5s ease-in-out infinite}@keyframes mvSpark{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.2) rotate(30deg)}}\n.mv-plane{animation:mvPlane 3.6s linear infinite;transform-box:view-box}@keyframes mvPlane{from{transform:translateX(-120px)}to{transform:translateX(720px)}}\n.mv-conf{animation:mvConf 2.2s linear infinite}@keyframes mvConf{to{transform:translateY(460px) rotate(400deg)}}\n@media(max-width:700px){\n  .fx-movie{margin:24px -14px 0!important;border:0!important;border-radius:0!important;height:100svh;display:flex;flex-direction:column}\n  .fx-movie .mv-stage{flex:1;position:relative}.fx-movie .mv-stage svg{position:absolute;inset:0;width:100%;height:100%}\n  .fx-movie .mv-top{top:22px;left:22px;right:22px}.fx-movie .mv-t{font-size:clamp(30px,9vw,40px)}\n  .fx-movie .mv-bot{padding:4px 22px 96px}.fx-movie .mv-s{font-size:17px}\n}\n@media(prefers-reduced-motion:reduce){.fx-movie *{animation:none!important}.mv-heart{opacity:1}}\n\n@media(prefers-reduced-motion:reduce){.fun *{animation:none!important}.fx-flash,.fx-tear,.fx-pop{opacity:0}}\n.fsplash{position:fixed;inset:0;z-index:2147483000;background:#14212b;display:flex;align-items:stretch;justify-content:center;cursor:pointer;animation:fsIn .35s ease-out}\n.fsplash.out{animation:fsOut .45s ease-in forwards}\n@keyframes fsIn{from{opacity:0}}@keyframes fsOut{to{opacity:0;transform:scale(1.04)}}\n.fsplash .fun{position:relative;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;width:min(100vw,62vh);height:100%;overflow:hidden;background:#14212b;font-family:system-ui,-apple-system,\"Segoe UI\",sans-serif}\n.fsplash .fun>svg{position:absolute;inset:0;width:100%;height:100%}\n.fsplash .fun-cap{position:absolute;left:24px;right:24px;top:calc(env(safe-area-inset-top) + 34px);padding:0;background:none!important;color:#14212b}\n.fsplash .fun-cap b{display:block;font-weight:800;font-size:clamp(30px,9vw,44px);line-height:1.02;letter-spacing:-.02em}\n.fsplash .fun-cap small{display:none}\n.fsplash .fun-sub{display:block;position:absolute;left:24px;right:24px;bottom:calc(env(safe-area-inset-bottom) + 92px);font-size:17px;line-height:1.35;color:#5b6b76}\n.fsplash .fun-brand{display:block;position:absolute;left:24px;right:24px;bottom:calc(env(safe-area-inset-bottom) + 66px);font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:rgba(20,33,43,.55)}\n.fsplash .fx-semana .fun-cap,.fsplash .fx-r3d .fun-cap{color:#fff}.fsplash .fx-semana .fun-sub,.fsplash .fx-r3d .fun-sub{color:#c9d2d8}.fsplash .fx-semana .fun-brand,.fsplash .fx-r3d .fun-brand{color:rgba(255,255,255,.55)}\n.fsplash .batalla .bt-svg,.fsplash .batalla .bt-legend,.fsplash .batalla .bt-score{display:none!important}\n.fsplash .batalla .bt-svg-p{display:block!important;position:absolute;inset:0;width:100%;height:100%}\n.fs-tap{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 18px);padding:9px 16px;border-radius:999px;background:rgba(20,33,43,.82);font:600 12px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#fff;white-space:nowrap;animation:fsBlink 1.6s ease-in-out infinite alternate;pointer-events:none}\n@keyframes fsBlink{to{opacity:.4}}\n@media(prefers-reduced-motion:reduce){.fsplash,.fsplash.out,.fs-tap{animation:none}}\n";document.head.appendChild(st)})();
/* ---------- animaciones graciosas al final de cada sección ---------- */
(()=>{
const BATTLE=`  <section class="batalla fun" aria-label="Ilustración: el sistema inmune contra la bacteria en la rodilla">
<svg class="bt-svg" viewBox="4 4 992 612" role="img" aria-labelledby="__P__T __P__D">
<title id="__P__T">Batalla campal en la rodilla</title><desc id="__P__D">Ilustración: el sistema inmune pelea contra la bacteria Enterobacter cloacae dentro de la rodilla mientras aviones sueltan ciprofloxacino, TMP-SMX y fosfomicina.</desc>
<defs>
<linearGradient id="__P__Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b4f"/><stop offset=".55" stop-color="#e07a5f"/><stop offset="1" stop-color="#f2cc8f"/></linearGradient>
<linearGradient id="__P__Knee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0b49a"/><stop offset="1" stop-color="#d98b6f"/></linearGradient>
<linearGradient id="__P__Joint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8443a"/><stop offset="1" stop-color="#7d2a2a"/></linearGradient>
<radialGradient id="__P__Boom"><stop offset="0" stop-color="#fff6c9"/><stop offset=".45" stop-color="#ffb347"/><stop offset="1" stop-color="#ff5a36" stop-opacity="0"/></radialGradient>
<filter id="__P__Wc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<g id="__P__Wbc"><circle r="15" fill="#f7f4ee" stroke="#c9c2b6" stroke-width="2"/><circle cx="-4" cy="-3" r="6" fill="#b9a9d6"/><circle cx="5" cy="3" r="4.5" fill="#b9a9d6"/><path d="M-15 -4 a15 15 0 0 1 30 0z" fill="#3d5a9e"/><rect x="-16" y="-5" width="32" height="3" rx="1.5" fill="#2c4278"/><circle cx="-5" cy="4" r="1.6" fill="#14212b"/><circle cx="4" cy="4" r="1.6" fill="#14212b"/><path d="M-4 9 q4 3 8 0" stroke="#14212b" stroke-width="1.4" fill="none"/></g>
<g id="__P__Mac"><path d="M-30 6 C-34 -18 -10 -30 8 -24 C30 -18 36 4 26 18 C14 32 -22 30 -30 6z" fill="#efe6f7" stroke="#b9a9d6" stroke-width="2.5"/><circle cx="-2" cy="-2" r="9" fill="#a58bd0"/><circle cx="-10" cy="-10" r="2.2" fill="#14212b"/><circle cx="4" cy="-12" r="2.2" fill="#14212b"/><path d="M8 4 q12 8 22 -2" stroke="#7a5aa6" stroke-width="3" fill="#fff" /></g>
<g id="__P__Bac"><rect x="-17" y="-7" width="34" height="14" rx="7" fill="#7fb33a" stroke="#4f7a1d" stroke-width="2"/><path d="M17 0 q8 -6 14 0 t14 0" stroke="#4f7a1d" stroke-width="1.6" fill="none"/><path d="M-17 -2 q-7 -6 -13 -1" stroke="#4f7a1d" stroke-width="1.4" fill="none"/><path d="M-6 -3 l4 2 M2 -1 l4 -2" stroke="#14212b" stroke-width="1.6"/><circle cx="-3" cy="1" r="1.5" fill="#14212b"/><circle cx="5" cy="1" r="1.5" fill="#14212b"/><path d="M-3 5 q4 -2 8 0" stroke="#14212b" stroke-width="1.3" fill="none"/></g>
<g id="__P__Ab"><path d="M0 10 V0 M0 0 L-7 -8 M0 0 L7 -8" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" fill="none"/></g>
<g id="__P__Pill"><rect x="-5" y="-11" width="10" height="22" rx="5" fill="#fff"/><path d="M-5 0 h10 v6 a5 5 0 0 1 -10 0z" fill="var(--pc)"/></g>
</defs>
<style>
.bt-svg{display:block;width:100%;height:auto}
.bt-cloud{animation:btDrift 40s linear infinite}
@keyframes btDrift{from{transform:translateX(-120px)}to{transform:translateX(1120px)}}
.bt-plane{animation:btFly var(--d) linear infinite;animation-delay:var(--dl)}
@keyframes btFly{from{transform:translateX(-260px)}to{transform:translateX(1260px)}}
.bt-drop{animation:btDrop var(--d) cubic-bezier(.4,0,.8,1) infinite;animation-delay:var(--dl);opacity:0}
@keyframes btDrop{0%{transform:translate(0,0);opacity:0}6%{opacity:1}80%{opacity:1}100%{transform:translate(var(--dx),var(--dy));opacity:0}}
.bt-boom{animation:__P__Boom var(--d) ease-out infinite;animation-delay:var(--dl);transform-box:fill-box;transform-origin:center;opacity:0}
@keyframes __P__Boom{0%,78%{transform:scale(.1);opacity:0}84%{opacity:1}100%{transform:scale(1.6);opacity:0}}
.bt-wob{animation:btWob 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes btWob{to{transform:translate(4px,-3px) rotate(6deg)}}
.bt-march{animation:btMarch 2.2s ease-in-out infinite alternate}
@keyframes btMarch{to{transform:translateX(14px)}}
.bt-die{animation:btDie 5s ease-in infinite;animation-delay:var(--dl);transform-box:fill-box;transform-origin:center}
@keyframes btDie{0%,60%{transform:scale(1) rotate(0);opacity:1}80%{transform:scale(1.25) rotate(40deg);opacity:.9}100%{transform:scale(0) rotate(120deg);opacity:0}}
.bt-ab{animation:__P__Ab var(--d) linear infinite;animation-delay:var(--dl)}
@keyframes __P__Ab{from{transform:translate(0,0) rotate(30deg);opacity:0}10%{opacity:1}90%{opacity:1}to{transform:translate(var(--dx),var(--dy)) rotate(70deg);opacity:0}}
.bt-chomp{animation:btChomp .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes btChomp{to{transform:scale(1.08,.94)}}
.bt-flag{animation:btFlag 1.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:left center}
@keyframes btFlag{to{transform:skewY(-6deg) scaleX(.92)}}
@media (prefers-reduced-motion:reduce){.bt-svg *{animation:none!important}.bt-drop,.bt-boom{opacity:1}}
</style>
<rect width="1000" height="620" fill="url(#__P__Sky)"/>
<circle cx="820" cy="150" r="46" fill="#ffe5a3" opacity=".85"/>
<g class="bt-cloud" style="animation-delay:0s"><g transform="translate(0 70) scale(1)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<g class="bt-cloud" style="animation-delay:-14s"><g transform="translate(0 120) scale(0.7)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<g class="bt-cloud" style="animation-delay:-27s"><g transform="translate(0 40) scale(0.55)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<rect x="0" y="380" width="1000" height="240" fill="#5c1f22"/>
<g filter="url(#__P__Wc)">
<path d="M0 360 C120 330 250 300 380 286 C430 220 570 210 620 286 C740 300 880 340 1000 372 L1000 620 L0 620z" fill="url(#__P__Knee)"/>
<ellipse cx="500" cy="262" rx="92" ry="58" fill="#f5c7b0" stroke="#c97c62" stroke-width="3"/>
<text x="500" y="268" text-anchor="middle" font-size="15" font-weight="700" fill="#8a4a36" letter-spacing="2">RÓTULA</text>
<path d="M0 420 C200 400 330 390 500 392 C670 390 800 402 1000 430 L1000 620 L0 620z" fill="url(#__P__Joint)" opacity=".95"/>
<path d="M0 520 C250 500 750 500 1000 525 L1000 620 L0 620z" fill="#5c1f22"/>
</g>
<g class="bt-flag"><path d="M500 206 V160" stroke="#14212b" stroke-width="3"/><path d="M500 160 h44 l-8 10 l8 10 h-44z" fill="#2f7a4a"/><text x="518" y="175" font-size="10" fill="#fff" font-weight="700">L</text></g>
<g class="bt-march" style="animation-delay:-1.85s"><use href="#__P__Wbc" transform="translate(39 431)"/></g>
<g class="bt-march" style="animation-delay:-1.17s"><use href="#__P__Wbc" transform="translate(91 430)"/></g>
<g class="bt-march" style="animation-delay:-1.26s"><use href="#__P__Wbc" transform="translate(139 430)"/></g>
<g class="bt-march" style="animation-delay:-0.61s"><use href="#__P__Wbc" transform="translate(201 425)"/></g>
<g class="bt-march" style="animation-delay:-1.39s"><use href="#__P__Wbc" transform="translate(241 434)"/></g>
<g class="bt-march" style="animation-delay:-1.93s"><use href="#__P__Wbc" transform="translate(293 436)"/></g>
<g class="bt-march" style="animation-delay:-0.31s"><use href="#__P__Wbc" transform="translate(354 431)"/></g>
<g class="bt-march" style="animation-delay:-0.12s"><use href="#__P__Wbc" transform="translate(32 478)"/></g>
<g class="bt-march" style="animation-delay:-0.06s"><use href="#__P__Wbc" transform="translate(87 475)"/></g>
<g class="bt-march" style="animation-delay:-1.68s"><use href="#__P__Wbc" transform="translate(143 477)"/></g>
<g class="bt-march" style="animation-delay:-1.00s"><use href="#__P__Wbc" transform="translate(196 480)"/></g>
<g class="bt-march" style="animation-delay:-0.56s"><use href="#__P__Wbc" transform="translate(251 477)"/></g>
<g class="bt-march" style="animation-delay:-1.68s"><use href="#__P__Wbc" transform="translate(308 484)"/></g>
<g class="bt-march" style="animation-delay:-0.46s"><use href="#__P__Wbc" transform="translate(355 476)"/></g>
<g class="bt-chomp"><use href="#__P__Mac" transform="translate(300 500) scale(1.1)"/></g>
<g class="bt-chomp"><use href="#__P__Mac" transform="translate(390 452) scale(1.1)"/></g>
<g class="bt-die" style="--dl:-2.00s;animation-delay:-4.23s"><use href="#__P__Bac" transform="translate(596 427) rotate(13)"/></g>
<g class="bt-wob" style="--dl:-0.00s;animation-delay:-1.05s"><use href="#__P__Bac" transform="translate(660 437) rotate(17)"/></g>
<g class="bt-wob" style="--dl:-1.99s;animation-delay:-0.37s"><use href="#__P__Bac" transform="translate(732 432) rotate(24)"/></g>
<g class="bt-wob" style="--dl:-0.44s;animation-delay:-1.66s"><use href="#__P__Bac" transform="translate(789 435) rotate(-12)"/></g>
<g class="bt-die" style="--dl:-1.23s;animation-delay:-0.51s"><use href="#__P__Bac" transform="translate(857 435) rotate(-19)"/></g>
<g class="bt-wob" style="--dl:-2.80s;animation-delay:-2.24s"><use href="#__P__Bac" transform="translate(901 436) rotate(-16)"/></g>
<g class="bt-wob" style="--dl:-3.22s;animation-delay:-0.58s"><use href="#__P__Bac" transform="translate(594 479) rotate(-18)"/></g>
<g class="bt-wob" style="--dl:-4.85s;animation-delay:-4.02s"><use href="#__P__Bac" transform="translate(660 473) rotate(-12)"/></g>
<g class="bt-die" style="--dl:-1.97s;animation-delay:-4.27s"><use href="#__P__Bac" transform="translate(720 481) rotate(-14)"/></g>
<g class="bt-wob" style="--dl:-1.07s;animation-delay:-1.29s"><use href="#__P__Bac" transform="translate(789 471) rotate(24)"/></g>
<g class="bt-wob" style="--dl:-0.37s;animation-delay:-0.45s"><use href="#__P__Bac" transform="translate(853 474) rotate(-10)"/></g>
<g class="bt-wob" style="--dl:-1.86s;animation-delay:-2.27s"><use href="#__P__Bac" transform="translate(912 473) rotate(5)"/></g>
<g class="bt-die" style="--dl:-4.33s;animation-delay:-0.91s"><use href="#__P__Bac" transform="translate(609 520) rotate(4)"/></g>
<g class="bt-wob" style="--dl:-1.25s;animation-delay:-0.95s"><use href="#__P__Bac" transform="translate(655 525) rotate(16)"/></g>
<g class="bt-wob" style="--dl:-4.75s;animation-delay:-4.41s"><use href="#__P__Bac" transform="translate(729 525) rotate(-15)"/></g>
<g class="bt-wob" style="--dl:-0.19s;animation-delay:-4.81s"><use href="#__P__Bac" transform="translate(788 519) rotate(-20)"/></g>
<g class="bt-die" style="--dl:-4.12s;animation-delay:-2.98s"><use href="#__P__Bac" transform="translate(843 522) rotate(-12)"/></g>
<g class="bt-wob" style="--dl:-0.34s;animation-delay:-1.14s"><use href="#__P__Bac" transform="translate(906 516) rotate(11)"/></g>
<g class="bt-ab" style="--d:4.2s;--dl:-1.2s;--dx:545px;--dy:-28px"><use href="#__P__Ab" transform="translate(232 498)"/></g>
<g class="bt-ab" style="--d:3.9s;--dl:-0.2s;--dx:412px;--dy:-18px"><use href="#__P__Ab" transform="translate(123 452)"/></g>
<g class="bt-ab" style="--d:3.7s;--dl:-3.3s;--dx:556px;--dy:-1px"><use href="#__P__Ab" transform="translate(234 441)"/></g>
<g class="bt-ab" style="--d:3.3s;--dl:-0.1s;--dx:383px;--dy:15px"><use href="#__P__Ab" transform="translate(258 477)"/></g>
<g class="bt-ab" style="--d:3.0s;--dl:-1.9s;--dx:467px;--dy:4px"><use href="#__P__Ab" transform="translate(260 507)"/></g>
<g class="bt-ab" style="--d:3.2s;--dl:-1.7s;--dx:513px;--dy:14px"><use href="#__P__Ab" transform="translate(184 510)"/></g>
<g class="bt-plane" style="--d:14s;--dl:0s"><g transform="translate(0 120)">
<path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/>
<path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="#3d5a9e" stroke="#14212b" stroke-width="1.5"/>
<path d="M-62 -2 L-76 -22 L-66 -22 L-54 -4z" fill="#3d5a9e" stroke="#14212b" stroke-width="1.5"/>
<circle cx="48" cy="-1" r="5" fill="#9fd3e6" stroke="#14212b" stroke-width="1.2"/>
<text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#3d5a9e" letter-spacing="1">CIPRO</text>
<g class="bt-prop"><rect x="66" y="-10" width="3" height="20" fill="#14212b" opacity=".6"/></g>
</g></g>
<g class="bt-drop" style="--d:4.0s;--dl:-3.2s;--dx:-9px;--dy:355px;--pc:#3d5a9e"><g transform="translate(763 136)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:4.0s;--dl:-3.2s" cx="763" cy="491" r="34" fill="url(#__P__Boom)"/>
<g class="bt-drop" style="--d:4.3s;--dl:-3.7s;--dx:17px;--dy:325px;--pc:#3d5a9e"><g transform="translate(736 136)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:4.3s;--dl:-3.7s" cx="736" cy="461" r="34" fill="url(#__P__Boom)"/>
<g class="bt-drop" style="--d:3.9s;--dl:-2.4s;--dx:5px;--dy:323px;--pc:#3d5a9e"><g transform="translate(829 136)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.9s;--dl:-2.4s" cx="829" cy="459" r="34" fill="url(#__P__Boom)"/>
<g class="bt-plane" style="--d:17s;--dl:-6s"><g transform="translate(0 190)">
<path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/>
<path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="#0f6b78" stroke="#14212b" stroke-width="1.5"/>
<path d="M-62 -2 L-76 -22 L-66 -22 L-54 -4z" fill="#0f6b78" stroke="#14212b" stroke-width="1.5"/>
<circle cx="48" cy="-1" r="5" fill="#9fd3e6" stroke="#14212b" stroke-width="1.2"/>
<text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#0f6b78" letter-spacing="1">TMP-SMX</text>
<g class="bt-prop"><rect x="66" y="-10" width="3" height="20" fill="#14212b" opacity=".6"/></g>
</g></g>
<g class="bt-drop" style="--d:3.3s;--dl:-2.1s;--dx:23px;--dy:360px;--pc:#0f6b78"><g transform="translate(697 206)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.3s;--dl:-2.1s" cx="697" cy="566" r="34" fill="url(#__P__Boom)"/>
<g class="bt-drop" style="--d:3.7s;--dl:-2.7s;--dx:-4px;--dy:335px;--pc:#0f6b78"><g transform="translate(759 206)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.7s;--dl:-2.7s" cx="759" cy="541" r="34" fill="url(#__P__Boom)"/>
<g class="bt-drop" style="--d:3.3s;--dl:-2.5s;--dx:6px;--dy:302px;--pc:#0f6b78"><g transform="translate(816 206)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.3s;--dl:-2.5s" cx="816" cy="508" r="34" fill="url(#__P__Boom)"/>
<g class="bt-plane" style="--d:20s;--dl:-12s"><g transform="translate(0 90)">
<path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/>
<path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="#c98a1a" stroke="#14212b" stroke-width="1.5"/>
<path d="M-62 -2 L-76 -22 L-66 -22 L-54 -4z" fill="#c98a1a" stroke="#14212b" stroke-width="1.5"/>
<circle cx="48" cy="-1" r="5" fill="#9fd3e6" stroke="#14212b" stroke-width="1.2"/>
<text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#c98a1a" letter-spacing="1">FOSFO</text>
<g class="bt-prop"><rect x="66" y="-10" width="3" height="20" fill="#14212b" opacity=".6"/></g>
</g></g>
<g class="bt-drop" style="--d:3.5s;--dl:-2.4s;--dx:7px;--dy:330px;--pc:#c98a1a"><g transform="translate(630 106)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.5s;--dl:-2.4s" cx="630" cy="436" r="34" fill="url(#__P__Boom)"/>
<g class="bt-drop" style="--d:3.5s;--dl:-0.0s;--dx:11px;--dy:318px;--pc:#c98a1a"><g transform="translate(859 106)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.5s;--dl:-0.0s" cx="859" cy="424" r="34" fill="url(#__P__Boom)"/>
<g class="bt-drop" style="--d:3.4s;--dl:-3.1s;--dx:-3px;--dy:340px;--pc:#c98a1a"><g transform="translate(485 106)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__Pill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.4s;--dl:-3.1s" cx="485" cy="446" r="34" fill="url(#__P__Boom)"/>
</svg>
<svg class="bt-svg-p" viewBox="0 0 600 1067" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<linearGradient id="__P__pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2b4f"/><stop offset=".55" stop-color="#e07a5f"/><stop offset="1" stop-color="#f2cc8f"/></linearGradient>
<linearGradient id="__P__pKnee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0b49a"/><stop offset="1" stop-color="#d98b6f"/></linearGradient>
<linearGradient id="__P__pJoint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8443a"/><stop offset="1" stop-color="#7d2a2a"/></linearGradient>
<radialGradient id="__P__pBoom"><stop offset="0" stop-color="#fff6c9"/><stop offset=".45" stop-color="#ffb347"/><stop offset="1" stop-color="#ff5a36" stop-opacity="0"/></radialGradient>
<filter id="__P__pWc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<g id="__P__pWbc"><circle r="15" fill="#f7f4ee" stroke="#c9c2b6" stroke-width="2"/><circle cx="-4" cy="-3" r="6" fill="#b9a9d6"/><circle cx="5" cy="3" r="4.5" fill="#b9a9d6"/><path d="M-15 -4 a15 15 0 0 1 30 0z" fill="#3d5a9e"/><rect x="-16" y="-5" width="32" height="3" rx="1.5" fill="#2c4278"/><circle cx="-5" cy="4" r="1.6" fill="#14212b"/><circle cx="4" cy="4" r="1.6" fill="#14212b"/><path d="M-4 9 q4 3 8 0" stroke="#14212b" stroke-width="1.4" fill="none"/></g>
<g id="__P__pMac"><path d="M-30 6 C-34 -18 -10 -30 8 -24 C30 -18 36 4 26 18 C14 32 -22 30 -30 6z" fill="#efe6f7" stroke="#b9a9d6" stroke-width="2.5"/><circle cx="-2" cy="-2" r="9" fill="#a58bd0"/><circle cx="-10" cy="-10" r="2.2" fill="#14212b"/><circle cx="4" cy="-12" r="2.2" fill="#14212b"/><path d="M8 4 q12 8 22 -2" stroke="#7a5aa6" stroke-width="3" fill="#fff" /></g>
<g id="__P__pBac"><rect x="-17" y="-7" width="34" height="14" rx="7" fill="#7fb33a" stroke="#4f7a1d" stroke-width="2"/><path d="M17 0 q8 -6 14 0 t14 0" stroke="#4f7a1d" stroke-width="1.6" fill="none"/><path d="M-17 -2 q-7 -6 -13 -1" stroke="#4f7a1d" stroke-width="1.4" fill="none"/><path d="M-6 -3 l4 2 M2 -1 l4 -2" stroke="#14212b" stroke-width="1.6"/><circle cx="-3" cy="1" r="1.5" fill="#14212b"/><circle cx="5" cy="1" r="1.5" fill="#14212b"/><path d="M-3 5 q4 -2 8 0" stroke="#14212b" stroke-width="1.3" fill="none"/></g>
<g id="__P__pAb"><path d="M0 10 V0 M0 0 L-7 -8 M0 0 L7 -8" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" fill="none"/></g>
<g id="__P__pPill"><rect x="-5" y="-11" width="10" height="22" rx="5" fill="#fff"/><path d="M-5 0 h10 v6 a5 5 0 0 1 -10 0z" fill="var(--pc)"/></g>
</defs>
<rect width="600" height="1067" fill="url(#__P__pSky)"/>
<circle cx="470" cy="300" r="52" fill="#ffe5a3" opacity=".85"/>
<g class="bt-cloud" style="animation-delay:0s"><g transform="translate(0 90) scale(1)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<g class="bt-cloud" style="animation-delay:-14s"><g transform="translate(0 150) scale(0.75)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<g class="bt-cloud" style="animation-delay:-27s"><g transform="translate(0 60) scale(0.6)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<g class="bt-cloud" style="animation-delay:-20s"><g transform="translate(0 380) scale(0.7)" fill="#fff" opacity=".55"><ellipse cx="0" cy="0" rx="60" ry="18"/><ellipse cx="30" cy="-12" rx="34" ry="20"/><ellipse cx="-26" cy="-8" rx="26" ry="14"/></g></g>
<rect x="0" y="470" width="600" height="507" fill="#5c1f22"/>
<g filter="url(#__P__pWc)">
<path d="M0 550 C90 510 170 470 220 450 C240 350 360 350 380 450 C430 470 510 510 600 550 L600 1067 L0 1067z" fill="url(#__P__pKnee)"/>
<ellipse cx="300" cy="415" rx="104" ry="66" fill="#f5c7b0" stroke="#c97c62" stroke-width="3"/>
<text x="300" y="422" text-anchor="middle" font-size="17" font-weight="700" fill="#8a4a36" letter-spacing="2">RÓTULA</text>
<path d="M0 585 C150 560 450 560 600 585 L600 1067 L0 1067z" fill="url(#__P__pJoint)" opacity=".95"/>
<path d="M0 860 C200 840 400 840 600 865 L600 1067 L0 1067z" fill="#5c1f22"/>
</g>
<g class="bt-flag"><path d="M300 350 V300" stroke="#14212b" stroke-width="3"/><path d="M300 300 h46 l-8 10 l8 10 h-46z" fill="#2f7a4a"/><text x="318" y="315" font-size="10" fill="#fff" font-weight="700">L</text></g>
<g class="bt-die" style="--dl:-2.40s;animation-delay:-1.08s"><use href="#__P__pBac" transform="translate(42 618) rotate(8) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-2.53s;animation-delay:-1.18s"><use href="#__P__pBac" transform="translate(140 620) rotate(1) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-0.35s;animation-delay:-3.97s"><use href="#__P__pBac" transform="translate(204 613) rotate(5) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-4.99s;animation-delay:-3.69s"><use href="#__P__pBac" transform="translate(293 611) rotate(-27) scale(1.15)"/></g>
<g class="bt-die" style="--dl:-1.64s;animation-delay:-2.49s"><use href="#__P__pBac" transform="translate(391 617) rotate(-28) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-0.77s;animation-delay:-4.09s"><use href="#__P__pBac" transform="translate(456 622) rotate(-8) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-2.76s;animation-delay:-1.71s"><use href="#__P__pBac" transform="translate(539 622) rotate(-3) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-4.33s;animation-delay:-1.17s"><use href="#__P__pBac" transform="translate(50 654) rotate(-28) scale(1.15)"/></g>
<g class="bt-die" style="--dl:-4.47s;animation-delay:-3.77s"><use href="#__P__pBac" transform="translate(140 654) rotate(28) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-0.61s;animation-delay:-2.38s"><use href="#__P__pBac" transform="translate(222 660) rotate(14) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-4.44s;animation-delay:-2.05s"><use href="#__P__pBac" transform="translate(307 654) rotate(25) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-4.97s;animation-delay:-1.93s"><use href="#__P__pBac" transform="translate(379 658) rotate(-7) scale(1.15)"/></g>
<g class="bt-die" style="--dl:-4.96s;animation-delay:-2.48s"><use href="#__P__pBac" transform="translate(454 652) rotate(13) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-1.11s;animation-delay:-3.04s"><use href="#__P__pBac" transform="translate(548 660) rotate(15) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-0.85s;animation-delay:-1.74s"><use href="#__P__pBac" transform="translate(51 705) rotate(-19) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-1.53s;animation-delay:-0.52s"><use href="#__P__pBac" transform="translate(143 701) rotate(6) scale(1.15)"/></g>
<g class="bt-die" style="--dl:-1.87s;animation-delay:-3.42s"><use href="#__P__pBac" transform="translate(206 708) rotate(17) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-2.04s;animation-delay:-4.95s"><use href="#__P__pBac" transform="translate(303 709) rotate(27) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-2.45s;animation-delay:-1.88s"><use href="#__P__pBac" transform="translate(393 704) rotate(23) scale(1.15)"/></g>
<g class="bt-wob" style="--dl:-0.35s;animation-delay:-4.03s"><use href="#__P__pBac" transform="translate(459 709) rotate(-20) scale(1.15)"/></g>
<g class="bt-die" style="--dl:-0.26s;animation-delay:-1.29s"><use href="#__P__pBac" transform="translate(555 703) rotate(20) scale(1.15)"/></g>
<g class="bt-march" style="animation-delay:-0.34s"><use href="#__P__pWbc" transform="translate(46 754) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-1.80s"><use href="#__P__pWbc" transform="translate(124 753) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.96s"><use href="#__P__pWbc" transform="translate(226 758) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-1.05s"><use href="#__P__pWbc" transform="translate(294 761) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.42s"><use href="#__P__pWbc" transform="translate(387 749) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-1.76s"><use href="#__P__pWbc" transform="translate(472 759) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-1.16s"><use href="#__P__pWbc" transform="translate(550 754) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-1.07s"><use href="#__P__pWbc" transform="translate(57 801) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.02s"><use href="#__P__pWbc" transform="translate(129 806) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.05s"><use href="#__P__pWbc" transform="translate(220 808) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-1.70s"><use href="#__P__pWbc" transform="translate(301 805) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.81s"><use href="#__P__pWbc" transform="translate(384 800) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.27s"><use href="#__P__pWbc" transform="translate(474 808) scale(1.2)"/></g>
<g class="bt-march" style="animation-delay:-0.05s"><use href="#__P__pWbc" transform="translate(540 798) scale(1.2)"/></g>
<g class="bt-chomp"><use href="#__P__pMac" transform="translate(150 740) scale(1.2)"/></g>
<g class="bt-chomp"><use href="#__P__pMac" transform="translate(460 748) scale(1.2)"/></g>
<g class="bt-ab" style="--d:3.8s;--dl:-2.5s;--dx:-30px;--dy:-143px"><use href="#__P__pAb" transform="translate(274 757)"/></g>
<g class="bt-ab" style="--d:2.8s;--dl:-0.5s;--dx:-25px;--dy:-151px"><use href="#__P__pAb" transform="translate(216 775)"/></g>
<g class="bt-ab" style="--d:2.6s;--dl:-1.8s;--dx:30px;--dy:-131px"><use href="#__P__pAb" transform="translate(401 778)"/></g>
<g class="bt-ab" style="--d:3.2s;--dl:-0.2s;--dx:21px;--dy:-161px"><use href="#__P__pAb" transform="translate(440 750)"/></g>
<g class="bt-ab" style="--d:3.5s;--dl:-1.1s;--dx:-37px;--dy:-151px"><use href="#__P__pAb" transform="translate(402 763)"/></g>
<g class="bt-ab" style="--d:2.9s;--dl:-1.5s;--dx:4px;--dy:-123px"><use href="#__P__pAb" transform="translate(209 795)"/></g>
<g class="bt-ab" style="--d:3.3s;--dl:-2.4s;--dx:37px;--dy:-154px"><use href="#__P__pAb" transform="translate(107 780)"/></g>
<g class="bt-plane" style="--d:9s;--dl:0s"><g transform="translate(0 150)">
<path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/>
<path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="#3d5a9e" stroke="#14212b" stroke-width="1.5"/>
<path d="M-62 -2 L-76 -22 L-66 -22 L-54 -4z" fill="#3d5a9e" stroke="#14212b" stroke-width="1.5"/>
<circle cx="48" cy="-1" r="5" fill="#9fd3e6" stroke="#14212b" stroke-width="1.2"/>
<text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#3d5a9e" letter-spacing="1">CIPRO</text></g></g>
<g class="bt-drop" style="--d:4.0s;--dl:-2.3s;--dx:19px;--dy:456px;--pc:#3d5a9e"><g transform="translate(396 166)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:4.0s;--dl:-2.3s" cx="396" cy="622" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-drop" style="--d:3.8s;--dl:-1.2s;--dx:-24px;--dy:539px;--pc:#3d5a9e"><g transform="translate(529 166)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.8s;--dl:-1.2s" cx="529" cy="705" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-drop" style="--d:3.5s;--dl:-2.8s;--dx:-3px;--dy:518px;--pc:#3d5a9e"><g transform="translate(97 166)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.5s;--dl:-2.8s" cx="97" cy="684" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-plane" style="--d:11s;--dl:-4s"><g transform="translate(0 230)">
<path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/>
<path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="#0f6b78" stroke="#14212b" stroke-width="1.5"/>
<path d="M-62 -2 L-76 -22 L-66 -22 L-54 -4z" fill="#0f6b78" stroke="#14212b" stroke-width="1.5"/>
<circle cx="48" cy="-1" r="5" fill="#9fd3e6" stroke="#14212b" stroke-width="1.2"/>
<text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#0f6b78" letter-spacing="1">TMP-SMX</text></g></g>
<g class="bt-drop" style="--d:3.4s;--dl:-2.2s;--dx:1px;--dy:410px;--pc:#0f6b78"><g transform="translate(358 246)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.4s;--dl:-2.2s" cx="358" cy="656" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-drop" style="--d:3.9s;--dl:-0.9s;--dx:-4px;--dy:374px;--pc:#0f6b78"><g transform="translate(247 246)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.9s;--dl:-0.9s" cx="247" cy="620" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-drop" style="--d:4.2s;--dl:-3.5s;--dx:-3px;--dy:435px;--pc:#0f6b78"><g transform="translate(179 246)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:4.2s;--dl:-3.5s" cx="179" cy="681" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-plane" style="--d:13s;--dl:-8s"><g transform="translate(0 300)">
<path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/>
<path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="#c98a1a" stroke="#14212b" stroke-width="1.5"/>
<path d="M-62 -2 L-76 -22 L-66 -22 L-54 -4z" fill="#c98a1a" stroke="#14212b" stroke-width="1.5"/>
<circle cx="48" cy="-1" r="5" fill="#9fd3e6" stroke="#14212b" stroke-width="1.2"/>
<text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#c98a1a" letter-spacing="1">FOSFO</text></g></g>
<g class="bt-drop" style="--d:3.9s;--dl:-1.9s;--dx:28px;--dy:357px;--pc:#c98a1a"><g transform="translate(173 316)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:3.9s;--dl:-1.9s" cx="173" cy="673" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-drop" style="--d:4.0s;--dl:-2.0s;--dx:23px;--dy:365px;--pc:#c98a1a"><g transform="translate(101 316)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:4.0s;--dl:-2.0s" cx="101" cy="681" r="38" fill="url(#__P__pBoom)"/>
<g class="bt-drop" style="--d:4.2s;--dl:-3.1s;--dx:22px;--dy:360px;--pc:#c98a1a"><g transform="translate(434 316)"><path d="M-16 -30 Q0 -52 16 -30" fill="#fff" opacity=".9" stroke="#14212b" stroke-width="1"/><path d="M-16 -30 L0 -8 M16 -30 L0 -8" stroke="#14212b" stroke-width=".8"/><use href="#__P__pPill" transform="rotate(20)"/></g></g>
<circle class="bt-boom" style="--d:4.2s;--dl:-3.1s" cx="434" cy="676" r="38" fill="url(#__P__pBoom)"/>
</svg>
    <div class="bt-legend">
      <span><i style="background:#f7f4ee;border:1px solid #c9c2b6"></i>Neutrófilos</span>
      <span><i style="background:#efe6f7;border:1px solid #b9a9d6"></i>Macrófagos</span>
      <span><i style="background:#ffd166"></i>Anticuerpos</span>
      <span><i style="background:#7fb33a"></i><em>Enterobacter cloacae</em></span>
      <span><i style="background:#3d5a9e"></i>Cipro</span><span><i style="background:#0f6b78"></i>TMP-SMX</span><span><i style="background:#c98a1a"></i>Fosfocil</span>
    </div>
    <div class="bt-score">
      <div><b>Sin desarrollo</b><small>Cultivo de la punción · 12 dic</small></div>
      <div><b>VSG ↓ 49%</b><small>de 41 a 21</small></div>
      <div><b>Leucocitos 7.50</b><small>tropas en rango normal</small></div>
    </div>
  </section>
`;
const battle=p=>BATTLE.replace(/__P__/g,p);
const knee=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-44 -58 L0 0" stroke="${o.th||'#e8a189'}" stroke-width="28" stroke-linecap="round"/>
<path d="M0 0 L18 62" stroke="${o.sh||'#f0b49a'}" stroke-width="22" stroke-linecap="round"/>
<path d="M18 62 L21 72" stroke="#fff" stroke-width="22" stroke-linecap="butt"/>
<ellipse cx="34" cy="82" rx="22" ry="10" fill="#14212b"/><path d="M16 78 h34" stroke="#fff" stroke-width="2"/>
<circle r="19" fill="#f5c7b0" stroke="#c97c62" stroke-width="2.5"/>
${o.eyes||'<circle cx="-6" cy="-4" r="2.4" fill="#14212b"/><circle cx="6" cy="-4" r="2.4" fill="#14212b"/>'}
${o.mouth||'<path d="M-6 6 q6 5 12 0" stroke="#14212b" stroke-width="2" fill="none" stroke-linecap="round"/>'}
<path d="M-13 9 l7 7 M-6 9 l-7 7" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
${o.extra||''}</g>`;
const card=(bg,body,t,s,k)=>`<section class="fun fx-${k}" aria-label="${t}"><svg viewBox="0 0 600 220" data-vb="1" role="img" aria-label="${t}. ${s}"><rect x="-600" y="-700" width="1800" height="1700" fill="${bg}"/>${body}</svg><div class="fun-cap"><b>${t}</b><small class="fun-s1">${s}</small></div><div class="fun-sub">${s}</div><div class="fun-brand">La Rodilla de Marcelo · ${new Date().toLocaleDateString("es-MX",{day:"numeric",month:"short"})}</div></section>`;
const FX={
inicio:()=>battle('bti'),
res:()=>battle('btr'),
semana:()=>card('#1d1b2c',`
<path d="M200 220 L250 120 L350 120 L400 220z" fill="#b3362b"/><path d="M200 220 L250 120" stroke="#e9c46a" stroke-width="3"/><path d="M400 220 L350 120" stroke="#e9c46a" stroke-width="3"/>
${[160,440].map(x=>`<rect x="${x-3}" y="130" width="6" height="70" fill="#e9c46a"/><circle cx="${x}" cy="128" r="6" fill="#e9c46a"/>`).join('')}
<path d="M160 145 Q300 175 440 145" stroke="#7d2a2a" stroke-width="6" fill="none"/>
<g class="fx-pose">${knee(300,105,1,{eyes:'<rect x="-13" y="-9" width="11" height="8" rx="3" fill="#14212b"/><rect x="2" y="-9" width="11" height="8" rx="3" fill="#14212b"/><path d="M-2 -6 h4" stroke="#14212b" stroke-width="2"/>'})}</g>
${[[70,70,0],[530,60,.6],[90,170,1.1],[520,165,1.7]].map(([x,y,d])=>`<g transform="translate(${x} ${y})"><rect x="-22" y="-14" width="44" height="30" rx="5" fill="#3a3f4b"/><rect x="-10" y="-20" width="20" height="8" rx="2" fill="#3a3f4b"/><circle r="10" fill="#14212b" stroke="#6b7280" stroke-width="3"/><circle class="fx-flash" style="animation-delay:${d}s" r="34" fill="#fff"/></g>`).join('')}`,
'Paparazzi de rodilla','8 AM, 2 PM y 8 PM: la estrella posa tres veces al día.','semana'),
comparar:()=>card('#eef2f4',`
<path d="M280 200 L300 160 L320 200z" fill="#5b6b76"/>
<g class="fx-seesaw"><rect x="110" y="152" width="380" height="10" rx="5" fill="#0f6b78"/>
<g transform="translate(170 88)">${knee(0,0,.72,{sh:'#e88f74',th:'#de8a70',mouth:'<path d="M-6 8 q6 -5 12 0" stroke="#14212b" stroke-width="2" fill="none"/>'})}<text x="-10" y="-62" font-size="16" font-weight="800" fill="#b3362b">ANTES</text></g>
<g transform="translate(430 96)">${knee(0,0,.6)}<text x="-14" y="-58" font-size="16" font-weight="800" fill="#2f7a4a">AHORA</text></g></g>
<g class="fx-scan"><circle cx="300" cy="70" r="22" fill="rgba(255,255,255,.5)" stroke="#14212b" stroke-width="5"/><path d="M316 86 l22 22" stroke="#14212b" stroke-width="8" stroke-linecap="round"/></g>`,
'¿Quién está más hinchada?','Antes contra ahora, mismo ángulo y misma luz.','comparar'),
registro:()=>card('#f3efe6',`
${knee(220,112,1.05)}
<ellipse cx="220" cy="112" rx="34" ry="12" fill="none" stroke="#e9c46a" stroke-width="7" class="fx-tape"/>
<rect x="250" y="122" width="44" height="16" rx="4" fill="#e9c46a" stroke="#b38a2a" stroke-width="2"/><text x="256" y="134" font-size="10" font-weight="800" fill="#7a5a12">41.5</text>
<g transform="translate(380 40)"><rect x="-9" y="0" width="18" height="110" rx="9" fill="#fff" stroke="#14212b" stroke-width="3"/><circle cx="0" cy="122" r="16" fill="#b3362b" stroke="#14212b" stroke-width="3"/><rect class="fx-merc" x="-4" y="30" width="8" height="90" rx="4" fill="#b3362b"/><circle cx="-5" cy="118" r="2" fill="#fff"/><circle cx="5" cy="118" r="2" fill="#fff"/><path d="M-5 126 q5 4 10 0" stroke="#fff" stroke-width="2" fill="none"/></g>
${[0,1,2].map(i=>`<g transform="translate(450 ${70+i*40})"><rect x="0" y="-3" width="110" height="6" rx="3" fill="#d5dde2"/><circle class="fx-knob" style="animation-delay:${-i*0.7}s" cx="20" cy="0" r="10" fill="#0f6b78"/></g>`).join('')}`,
'Tomándole las medidas','Dolor, grados y centímetros: la rodilla se deja medir sin quejarse (mucho).','registro'),
progreso:()=>card('#e8f1fb',`
${[0,1,2,3,4].map(i=>`<rect x="${120+i*80}" y="${190-(i+1)*30}" width="80" height="${(i+1)*30+30}" fill="${['#9cc9a8','#86bd96','#6fb184','#58a572','#2f7a4a'][i]}"/>`).join('')}
<g transform="translate(540 10)"><path d="M0 20 V60" stroke="#14212b" stroke-width="3"/><path class="fx-flag" d="M0 20 h34 l-8 9 l8 9 h-34z" fill="#ff5a36"/></g>
<g class="fx-climb">${knee(0,0,.55)}</g>`,
'Escalón por escalón','Cada punto de la gráfica es un escalón más arriba.','progreso'),
opinion:()=>card('#fff6e8',`
<rect x="250" y="150" width="330" height="50" rx="6" fill="#8a5a3c"/>
${[[310,'8',0],[410,'9',.4],[510,'10',.8]].map(([x,n,d])=>`<g transform="translate(${x} 112)"><circle r="26" fill="#f7f4ee" stroke="#c9c2b6" stroke-width="2"/><circle cx="-8" cy="-4" r="7" fill="none" stroke="#14212b" stroke-width="2"/><circle cx="8" cy="-4" r="7" fill="none" stroke="#14212b" stroke-width="2"/><path d="M-1 -4 h2" stroke="#14212b" stroke-width="2"/><path d="M-7 12 h14" stroke="#14212b" stroke-width="2"/><g class="fx-card" style="animation-delay:${d}s"><rect x="-22" y="-82" width="44" height="34" rx="4" fill="#fff" stroke="#14212b" stroke-width="2"/><text x="0" y="-58" text-anchor="middle" font-size="20" font-weight="900" fill="#14212b">${n}</text><path d="M0 -48 v20" stroke="#8a5a3c" stroke-width="4"/></g></g>`).join('')}
<g class="fx-bow">${knee(120,110,.95,{extra:'<path d="M-14 -22 l6 -12 l8 9 l8 -9 l6 12z" fill="#e9c46a" stroke="#b38a2a" stroke-width="1.5"/>'})}</g>`,
'El jurado delibera','Las opiniones califican la inflamación de cada foto.','opinion'),
rom:()=>card('#e9f5f1',`
<path d="M160 190 A140 140 0 0 1 440 190z" fill="#fff" stroke="#0f6b78" stroke-width="3"/>
${Array.from({length:15},(_,i)=>{const a=Math.PI-(i*10)*Math.PI/180;return `<path d="M${300+130*Math.cos(a)} ${190-130*Math.sin(a)} L${300+(i%3?122:114)*Math.cos(a)} ${190-(i%3?122:114)*Math.sin(a)}" stroke="#0f6b78" stroke-width="2"/>`}).join('')}
<g class="fx-needle" style="transform-origin:300px 190px"><path d="M300 190 L172 190" stroke="#ff5a36" stroke-width="5" stroke-linecap="round"/></g><circle cx="300" cy="190" r="9" fill="#14212b"/>
<text class="fx-deg" x="300" y="160" text-anchor="middle" font-size="28" font-weight="900" fill="#14212b">0°</text>
<g class="fx-hop">${knee(90,100,.7,{extra:'<path d="M-24 -26 q24 -16 48 0" stroke="#2a9d8f" stroke-width="5" fill="none"/>'})}</g>`,
'Cada grado cuenta','Extensión a 0°, flexión hacia 135°: el transportador no miente.','rom'),
meds:()=>card('#eef0ff',`
<g transform="translate(160 100)"><circle r="56" fill="#fff" stroke="#14212b" stroke-width="5"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M0 -46 v8" transform="rotate(${i*30})" stroke="#14212b" stroke-width="3"/>`).join('')}<path class="fx-hand" d="M0 0 V-38" stroke="#b3362b" stroke-width="5" stroke-linecap="round"/><path d="M0 0 h24" stroke="#14212b" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="#14212b"/></g>
<rect x="300" y="60" width="140" height="30" rx="6" fill="#3d5a9e"/><text x="370" y="81" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" letter-spacing="1">CADA 8 H</text>
<g class="fx-parade">${[0,1,2,3,4,5,6,7,8].map(i=>{const c=['#3d5a9e','#0f6b78','#c98a1a'][i%3];return `<g transform="translate(${200+i*62} 150)"><g class="fx-step" style="animation-delay:${-i*0.15}s"><rect x="-14" y="-30" width="28" height="50" rx="14" fill="#fff" stroke="#14212b" stroke-width="2"/><path d="M-14 -5 h28 v11 a14 14 0 0 1 -28 0z" fill="${c}"/><circle cx="-5" cy="-16" r="2" fill="#14212b"/><circle cx="5" cy="-16" r="2" fill="#14212b"/><path d="M-4 -9 q4 3 8 0" stroke="#14212b" stroke-width="1.5" fill="none"/><path d="M-6 20 v12 M6 20 v12" stroke="#14212b" stroke-width="3" stroke-linecap="round"/></g></g>`}).join('')}</g>`,
'El desfile de las 8 horas','Cipro, TMP-SMX y Fosfocil, puntuales como reloj suizo.','meds'),
cal:()=>card('#fdf1ec',`
<g transform="translate(300 115)"><rect x="-70" y="-70" width="140" height="140" rx="12" fill="#fff" stroke="#14212b" stroke-width="3"/><rect x="-70" y="-70" width="140" height="34" rx="12" fill="#b3362b"/><rect x="-70" y="-48" width="140" height="12" fill="#b3362b"/><text y="-46" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">DICIEMBRE</text><text y="40" text-anchor="middle" font-size="64" font-weight="900" fill="#14212b">15</text>
${[0,1,2].map(i=>`<g class="fx-tear" style="animation-delay:${i*1.2}s"><rect x="-66" y="-34" width="132" height="100" rx="6" fill="#fff" stroke="#c9c2b6"/><text y="40" text-anchor="middle" font-size="64" font-weight="900" fill="#c9c2b6">${14-i}</text></g>`).join('')}</g>
<g class="fx-wave">${knee(470,110,.85,{extra:'<path d="M-30 -40 l-12 -16" stroke="#e8a189" stroke-width="8" stroke-linecap="round"/>'})}</g>`,
'Los días vuelan','Citas, estudios y tomas: el calendario no se cansa.','cal'),
historia:()=>card('#f4ede0',`
<path d="M170 200 V110 q0 -30 30 -30 h120 q30 0 30 30 V200z" fill="#8a5a3c"/><rect x="150" y="130" width="40" height="70" rx="14" fill="#6e4630"/><rect x="330" y="130" width="40" height="70" rx="14" fill="#6e4630"/>
<path d="M470 200 V70" stroke="#14212b" stroke-width="4"/><path d="M440 70 h60 l-12 -34 h-36z" fill="#e9c46a"/><circle class="fx-glow" cx="470" cy="80" r="40" fill="#ffe5a3" opacity=".5"/>
${knee(260,112,.85)}
<g transform="translate(262 150)"><rect x="-56" y="-30" width="112" height="56" rx="4" fill="#3d5a9e"/><rect x="-52" y="-27" width="50" height="50" fill="#fbf8f1"/><rect x="2" y="-27" width="50" height="50" fill="#fbf8f1"/><g class="fx-page" style="transform-origin:262px 150px"><rect x="2" y="-27" width="50" height="50" fill="#fff" stroke="#d6ccb6"/></g><text x="-27" y="-6" text-anchor="middle" font-size="9" font-weight="800" fill="#3d5a9e">TOMO</text><text x="-27" y="8" text-anchor="middle" font-size="12" font-weight="900" fill="#3d5a9e">III</text></g>`,
'Había una vez una rodilla…','Tres cirugías, una punción y una historia que todavía no termina.','historia'),
guia:()=>card('#eaf2f7',`
<path d="M0 200 Q300 170 600 200 V220 H0z" fill="#cfe0d6"/>
<g class="fx-look">${knee(180,108,.95,{eyes:'<circle cx="-8" cy="-4" r="9" fill="#14212b"/><circle cx="8" cy="-4" r="9" fill="#14212b"/><circle cx="-8" cy="-4" r="4" fill="#6fa8d6"/><circle cx="8" cy="-4" r="4" fill="#6fa8d6"/>'})}</g>
<g class="fx-run"><g transform="translate(420 170)"><circle r="16" fill="#ff5a36"/><circle cx="-5" cy="-3" r="2.5" fill="#fff"/><circle cx="5" cy="-3" r="2.5" fill="#fff"/><path d="M-5 7 q5 -4 10 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M-8 16 l-6 10 M8 16 l6 10" stroke="#ff5a36" stroke-width="4" stroke-linecap="round"/><text x="0" y="-24" text-anchor="middle" font-size="12" font-weight="800" fill="#b3362b">¡me vio!</text></g></g>`,
'Vigilancia activa','Calor, rojo, pus: aquí se aprende qué mirar.','guia'),
r3d:()=>card('#10161c',`
${[...Array(14)].map((_,i)=>`<circle cx="${30+i*42}" cy="${20+(i*37)%60}" r="1.6" fill="#fff" opacity=".5"/>`).join('')}
${knee(260,105,1.05,{eyes:'<rect x="-16" y="-11" width="14" height="11" rx="2" fill="#e63946" stroke="#14212b" stroke-width="2"/><rect x="2" y="-11" width="14" height="11" rx="2" fill="#38bdf8" stroke="#14212b" stroke-width="2"/><path d="M-2 -6 h4" stroke="#14212b" stroke-width="2"/>'})}
<g transform="translate(370 150)"><path d="M-26 -30 L26 -30 L18 34 L-18 34z" fill="#fff"/>${[-18,-6,6,18].map(x=>`<rect x="${x-3}" y="-30" width="6" height="64" fill="#b3362b"/>`).join('')}${[0,1,2,3,4].map(i=>`<circle class="fx-pop" style="animation-delay:${i*0.35}s" cx="${-16+i*8}" cy="-34" r="7" fill="#fff4d6" stroke="#e9c46a" stroke-width="2"/>`).join('')}</g>`,
'Función en 3D','La rodilla en tercera dimensión. Palomitas incluidas.','r3d')
};
// ---------- la película: del 1 de septiembre a hoy ----------
const mvP=(x,y,s=1)=>`transform="translate(${x} ${y}) scale(${s})"`;
const MV=[
 ['2026-09-01','Eka Pada Bakasana','Una postura de yoga muy elegante. La rodilla opina distinto: menisco en asa de cubo.',`
<rect x="40" y="330" width="520" height="16" rx="8" fill="#9db4d8"/>
<g class="mv-wobble" style="transform-origin:300px 330px">
<circle cx="300" cy="210" r="22" fill="#3e5f8a"/><path d="M300 232 L300 300" stroke="#5b7fb5" stroke-width="28" stroke-linecap="round"/>
<path d="M282 300 L282 330 M318 300 L318 330" stroke="#e8957a" stroke-width="12" stroke-linecap="round"/>
<path d="M310 280 L400 210" stroke="#e07a5f" stroke-width="20" stroke-linecap="round"/><path d="M400 210 L470 180" stroke="#e8957a" stroke-width="16" stroke-linecap="round"/>
<path d="M290 280 L240 300" stroke="#e07a5f" stroke-width="20" stroke-linecap="round"/>
<g ${mvP(240,300,.55)}><circle r="19" fill="#f5c7b0" stroke="#c97c62" stroke-width="2.5"/><circle cx="-6" cy="-4" r="2.4" fill="#14212b"/><circle cx="6" cy="-4" r="2.4" fill="#14212b"/><ellipse cx="0" cy="8" rx="5" ry="6" fill="#14212b"/></g></g>
<g class="mv-crack"><path d="M200 250 l-30 -20 l20 0 l-26 -26 l36 18 l-4 -22 l20 30z" fill="#ffd166" stroke="#c98a1a" stroke-width="2"/><text x="150" y="190" font-size="34" font-weight="900" fill="#b3362b" transform="rotate(-12 150 190)">¡CRACK!</text></g>`],
 ['2026-09-12','Cirugía 1 · artroscopia','Le arreglan los meniscos en el Hospital MAC Santa Fe. Todo parece bien.',`
<path d="M230 60 h140 l-24 50 h-92z" fill="#cfd8dc"/><circle class="fx-glow" cx="300" cy="120" r="70" fill="#fff6c9" opacity=".6"/>
<rect x="110" y="290" width="380" height="20" rx="6" fill="#9db4d8"/><path d="M140 310 v50 M460 310 v50" stroke="#5b6b76" stroke-width="8"/>
${knee(300,240,1.1,{eyes:'<path d="M-9 -4 q3 -3 6 0 M3 -4 q3 -3 6 0" stroke="#14212b" stroke-width="2" fill="none"/>',mouth:'<path d="M-4 7 h8" stroke="#14212b" stroke-width="2"/>'})}
<text class="mv-zzz" x="350" y="170" font-size="26" font-weight="900" fill="#3d5a9e">z z z</text>
<g class="mv-tool"><path d="M420 120 l-60 70" stroke="#6b7280" stroke-width="6" stroke-linecap="round"/><circle cx="420" cy="120" r="9" fill="#6b7280"/></g>`],
 ['2026-09-29','Algo no anda bien','A las dos semanas: la herida supura, duele y la rodilla no estira. Primera sospecha de infección.',`
${knee(300,200,1.2,{mouth:'<path d="M-6 9 q6 -6 12 0" stroke="#14212b" stroke-width="2" fill="none"/>',extra:'<path class="mv-drop" d="M22 -18 q4 8 0 12 q-4 -4 0 -12z" fill="#6fa8d6"/>'})}
<g ${mvP(450,120)}><rect x="-8" y="0" width="16" height="100" rx="8" fill="#fff" stroke="#14212b" stroke-width="3"/><circle cx="0" cy="110" r="15" fill="#b3362b" stroke="#14212b" stroke-width="3"/><rect x="-4" y="20" width="8" height="85" rx="4" fill="#b3362b"/></g>
<text x="120" y="110" font-size="40" font-weight="900" fill="#c98a1a" class="mv-q">?</text><text x="170" y="80" font-size="30" font-weight="900" fill="#c98a1a" class="mv-q" style="animation-delay:.4s">?</text>`],
 ['2026-10-01','Cirugía 2 · el primer lavado','Lavado articular y 10 días de vancomicina. El cultivo corto sale negativo… y el dolor no se va.',`
<rect x="190" y="90" width="220" height="250" rx="22" fill="#e9eef2" stroke="#14212b" stroke-width="4"/><rect x="210" y="104" width="180" height="24" rx="6" fill="#cfd8dc"/>
<circle cx="300" cy="230" r="80" fill="#9fd3e6" stroke="#14212b" stroke-width="5"/>
<g class="fx-hand" style="transform-origin:300px 230px;animation-duration:1.2s">${knee(300,230,.8)}</g>
${[0,1,2,3,4].map(i=>`<circle class="mv-bub" style="animation-delay:${i*.4}s" cx="${250+i*25}" cy="220" r="${6+i%3*3}" fill="#fff" opacity=".8"/>`).join('')}`],
 ['2026-10-29','Rodilla bloqueada','Segunda opinión con el Dr. Axotla: derrame a tensión, sin función. Hay que volver a entrar.',`
<g class="mv-puff" style="transform-origin:300px 220px">${knee(300,220,1.5)}</g>
<g ${mvP(300,250)}><path d="M-22 0 v-14 a22 22 0 0 1 44 0 v14" stroke="#6b7280" stroke-width="8" fill="none"/><rect x="-30" y="0" width="60" height="44" rx="8" fill="#c98a1a" stroke="#14212b" stroke-width="3"/><circle cy="20" r="6" fill="#14212b"/></g>`],
 ['2026-11-01','Cirugía 3 · la liberación','Artrolisis y segundo lavado. Bajo anestesia: de 0° a 90°. Se toma un cultivo más largo.',`
<g class="mv-free">${knee(300,200,1.2,{mouth:'<path d="M-7 5 q7 7 14 0" stroke="#14212b" stroke-width="2.4" fill="none"/>'})}</g>
<g class="mv-chain"><path d="M210 170 q-40 -20 -70 10" stroke="#6b7280" stroke-width="7" fill="none" stroke-dasharray="10 6"/><path d="M390 240 q40 20 70 -10" stroke="#6b7280" stroke-width="7" fill="none" stroke-dasharray="10 6"/></g>
<text x="300" y="370" text-anchor="middle" font-size="30" font-weight="900" fill="#0f6b78">0° → 90°</text>`],
 ['2026-11-14','¡El culpable!','El cultivo encuentra a Enterobacter cloacae. Entran ciprofloxacino y TMP-SMX. Empieza la fisioterapia.',`
<circle cx="300" cy="220" r="130" fill="#fff6c9" opacity=".7" class="fx-glow"/>
<g class="mv-villain" style="transform-origin:300px 220px"><use href="#mvBac" transform="translate(300 220) scale(4)"/></g>
<text x="300" y="380" text-anchor="middle" font-size="22" font-weight="900" fill="#4f7a1d" font-style="italic">Enterobacter cloacae</text>`],
 ['2026-12-05','Punción','35 mL fuera, casi todo pus. Nuevo cultivo de siete días.',`
${knee(240,210,1.2,{mouth:'<path d="M-6 8 q6 -5 12 0" stroke="#14212b" stroke-width="2" fill="none"/>'})}
<g class="mv-syr"><g transform="translate(360 150) rotate(30)"><rect x="0" y="-16" width="150" height="32" rx="6" fill="#fff" stroke="#14212b" stroke-width="3"/><rect class="mv-fill" x="4" y="-12" width="100" height="24" rx="4" fill="#d9c46a"/><path d="M0 0 h-60" stroke="#6b7280" stroke-width="4"/><rect x="150" y="-24" width="10" height="48" fill="#14212b"/></g></g>
<text x="470" y="330" text-anchor="middle" font-size="30" font-weight="900" fill="#14212b">35 mL</text>`],
 ['2026-12-06','Llega Jenny','Fisio, imanes y bioenergética. Ese día la rodilla sonrió distinto.',`
${knee(260,210,1.15,{eyes:'<path d="M-9 -3 q3 -4 6 0 M3 -3 q3 -4 6 0" stroke="#14212b" stroke-width="2.2" fill="none"/>',mouth:'<path d="M-7 5 q7 8 14 0" stroke="#14212b" stroke-width="2.2" fill="none"/>'})}
<g class="mv-mag"><g transform="translate(420 170)"><path d="M-26 0 v-20 a26 26 0 0 1 52 0 v20" stroke="#b3362b" stroke-width="16" fill="none"/><rect x="-34" y="0" width="16" height="14" fill="#e9eef2"/><rect x="18" y="0" width="16" height="14" fill="#e9eef2"/></g></g>
<path class="mv-heart" d="M330 120 c-8 -14 -26 -6 -18 8 l18 16 l18 -16 c8 -14 -10 -22 -18 -8z" fill="#ff5a36"/>
${[0,1,2].map(i=>`<path class="mv-spark" style="animation-delay:${i*.5}s" d="M${360+i*30} ${230-i*40} l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill="#ffd166"/>`).join('')}`],
 ['2026-12-10','Todo cada 8 horas','El infectólogo manda los tres: ciprofloxacino, TMP-SMX y Fosfocil.',`
${[['CIPRO','#3d5a9e',130,0],['TMP-SMX','#0f6b78',220,-1.2],['FOSFO','#c98a1a',310,-2.4]].map(([n,c,y,d])=>`<g class="mv-plane" style="animation-delay:${d}s"><g transform="translate(0 ${y})"><path d="M-70 0 C-60 -12 40 -12 62 -2 C70 0 70 4 62 6 C40 12 -60 12 -70 0z" fill="#e9eef2" stroke="#14212b" stroke-width="2"/><path d="M-10 -4 L-30 -34 L-14 -34 L12 -4z M-10 6 L-26 30 L-12 30 L10 6z" fill="${c}" stroke="#14212b" stroke-width="1.5"/><text x="-6" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="${c}">${n}</text></g></g>`).join('')}`],
 ['2026-12-12','Sin desarrollo','El cultivo de la punción no creció nada. La VSG bajó de 41 a 21.',`
<g class="fx-hop">${knee(300,210,1.25,{mouth:'<path d="M-8 4 q8 10 16 0z" fill="#14212b"/>',extra:'<path d="M-30 -40 l-14 -20 M30 -40 l14 -20" stroke="#e8a189" stroke-width="9" stroke-linecap="round"/>'})}</g>
${Array.from({length:22},(_,i)=>`<rect class="mv-conf" style="animation-delay:${(i%7)*.25}s" x="${60+i*22}" y="-20" width="8" height="14" rx="2" fill="${['#ff5a36','#ffd166','#2f7a4a','#3d5a9e','#0f6b78'][i%5]}" transform="rotate(${i*23} ${64+i*22} -13)"/>`).join('')}`],
 ['hoy','Continuará…','Barras, fotos tres veces al día y paciencia. La rodilla sigue en la pelea.',`
<rect x="40" y="330" width="520" height="16" rx="8" fill="#9db4d8"/>
<g class="fx-hop">${knee(300,240,1.15)}</g>
<text x="300" y="120" text-anchor="middle" font-size="40" font-weight="900" fill="#14212b" class="mv-day"></text>`]
];
const mvDate=d=>d==='hoy'?new Date().toLocaleDateString('es-MX',{day:'numeric',month:'short'}):new Date(d+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'short'});
FX.pelicula=()=>`<section class="fun fx-movie" aria-label="La película de la rodilla, del 1 de septiembre a hoy">
<div class="mv-stage"><svg viewBox="0 0 600 420" data-vbm="1" role="img" aria-label="Animación con los momentos de la rodilla desde el 1 de septiembre"><defs><g id="mvBac"><rect x="-17" y="-7" width="34" height="14" rx="7" fill="#7fb33a" stroke="#4f7a1d" stroke-width="2"/><path d="M17 0 q8 -6 14 0 t14 0" stroke="#4f7a1d" stroke-width="1.6" fill="none"/><path d="M-6 -3 l4 2 M2 -1 l4 -2" stroke="#14212b" stroke-width="1.6"/><circle cx="-3" cy="1" r="1.5" fill="#14212b"/><circle cx="5" cy="1" r="1.5" fill="#14212b"/><path d="M-7 4 q3 -2 7 0 q4 -2 7 0" stroke="#14212b" stroke-width="1.6" fill="none"/></g></defs>
<rect x="-600" y="-700" width="1800" height="1800" fill="#f4ede0"/>
${MV.map(([d,t,s,b],i)=>`<g class="mv-sc" data-i="${i}"${i?' style="opacity:0"':''}>${b}</g>`).join('')}</svg></div>
<div class="mv-top"><span class="mv-date"></span><b class="mv-t"></b></div>
<div class="mv-bot"><p class="mv-s"></p><div class="mv-bar">${MV.map((m,i)=>`<i data-i="${i}" title="${mvDate(m[0])}"></i>`).join('')}</div><div class="mv-ctl"><button type="button" class="mv-prev" aria-label="Anterior">‹</button><button type="button" class="mv-pp" aria-label="Pausa">❚❚</button><button type="button" class="mv-next" aria-label="Siguiente">›</button><span class="mv-brand">La Rodilla de Marcelo · 1 sep → hoy</span></div></div>
</section>`;
function mvInit(root){if(root._mv)return;root._mv=1;const sc=[...root.querySelectorAll('.mv-sc')],dots=[...root.querySelectorAll('.mv-bar i')];let i=0,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,t=null;
  const day=root.querySelector('.mv-day');if(day){const n=Math.round((new Date().setHours(0,0,0,0)-new Date('2026-09-01T00:00:00'))/864e5);day.textContent='Día '+n}
  const show=k=>{i=(k+sc.length)%sc.length;sc.forEach((g,j)=>{g.style.opacity=j===i?1:0;g.classList.toggle('on',j===i)});dots.forEach((d,j)=>d.className=j<i?'done':j===i?'now':'');const m=MV[i];root.querySelector('.mv-date').textContent=mvDate(m[0]);root.querySelector('.mv-t').textContent=m[1];root.querySelector('.mv-s').textContent=m[2];clearTimeout(t);if(play)t=setTimeout(()=>show(i+1),i===sc.length-1?7000:5200)};
  root.querySelector('.mv-prev').onclick=()=>show(i-1);root.querySelector('.mv-next').onclick=()=>show(i+1);
  dots.forEach((d,j)=>d.onclick=()=>show(j));
  const pp=root.querySelector('.mv-pp');const setPP=()=>{pp.textContent=play?'❚❚':'▶';pp.setAttribute('aria-label',play?'Pausa':'Reproducir')};pp.onclick=()=>{play=!play;setPP();show(i)};setPP();
  show(0)}

const MQ=matchMedia('(max-width:700px)');
function fitVB(){document.querySelectorAll('.fun svg[data-vb]').forEach(v=>v.setAttribute('viewBox',MQ.matches?'90 -270 420 747':'0 0 600 220'));document.querySelectorAll('svg[data-vbm]').forEach(v=>{v.setAttribute('viewBox',MQ.matches?'60 -40 480 500':'0 0 600 420');v.setAttribute('preserveAspectRatio','xMidYMid meet')})}
function addFun(){if(!document.querySelector('[data-p]'))return;document.querySelectorAll('[data-p]').forEach(p=>{const k=p.dataset.p==='historia'?'pelicula':p.dataset.p;if(!FX[k]||p.querySelector(':scope > .fun'))return;p.insertAdjacentHTML('beforeend',FX[k]())})}

// ---------- splash al iniciar sesión ----------
function splash(){let seen=false;try{seen=sessionStorage.getItem('rodSplash')==='1';sessionStorage.setItem('rodSplash','1')}catch(e){}
  if(seen||new URLSearchParams(location.search).has('nosplash'))return;
  const keys=Object.keys(FX).filter(k=>k!=='res'&&k!=='pelicula');const k=keys[Math.floor(Math.random()*keys.length)];
  const w=document.createElement('div');w.className='fsplash';w.setAttribute('role','dialog');w.setAttribute('aria-label','Animación de bienvenida. Toca para entrar.');
  w.innerHTML=FX[k]().replace('<section class="','<section class="fs ');
  const v=w.querySelector('svg[data-vb]');if(v){v.removeAttribute('data-vb');v.setAttribute('viewBox','90 -270 420 747');v.setAttribute('preserveAspectRatio','xMidYMid slice')}
  const hint=document.createElement('div');hint.className='fs-tap';hint.textContent='Toca para entrar';w.appendChild(hint);
  document.body.appendChild(w);document.documentElement.style.overflow='hidden';
  const close=()=>{if(w._c)return;w._c=1;w.classList.add('out');document.documentElement.style.overflow='';setTimeout(()=>w.remove(),450)};
  w.addEventListener('click',close);document.addEventListener('keydown',function e(ev){if(ev.key==='Escape'||ev.key==='Enter'){close();document.removeEventListener('keydown',e)}});
  setTimeout(close,3600)}
addFun();fitVB();document.querySelectorAll('.fx-movie').forEach(mvInit);splash();MQ.addEventListener?MQ.addEventListener('change',fitVB):MQ.addListener(fitVB);
// lectura del transportador
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){const t0=performance.now();const tick=n=>{const ph=((n-t0)/6000)%1;const f=ph<.5?ph*2:2-ph*2;const e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;const a=Math.round(e*135);document.querySelectorAll('.fx-rom').forEach(r=>{const d=r.querySelector('.fx-deg'),nd=r.querySelector('.fx-needle');if(d&&nd&&r.getBoundingClientRect().width){nd.style.transform=`rotate(${a}deg)`;d.textContent=a+'°'}});requestAnimationFrame(tick)};requestAnimationFrame(tick)}
})();
