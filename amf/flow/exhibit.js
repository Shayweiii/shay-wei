(() => {
const exhibitStyles=":host{display:block;position:relative;pointer-events:auto;--cream:#ffedd7;--flame:#ff8944;--rule:#ffedd72b;--mono:FlowMono,Consolas,monospace;--sans:Arial,Helvetica,sans-serif;color:var(--cream);font:400 16px/1.18 var(--sans);text-align:left;letter-spacing:normal;color-scheme:dark;cursor:auto}\n:host{--paper:#16110e}\n*{box-sizing:border-box}\n.frame{width:100%;height:100%;position:relative;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:clamp(10px,2vh,32px);padding:var(--flow-head) var(--flow-edge) clamp(14px,2.6vh,46px);background:#16110e}\n.stage{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size}\n.pulse-mix,.pulse-now{position:absolute;pointer-events:none}\n.pulse-mix{left:0;top:52.9%;width:100%;height:30.5%;text-align:center}\n.pulse-mix img{position:absolute;border-radius:5%}\n.pulse-mix .front-cover{top:0;width:57.3%;left:21.35%}\n.pulse-mix .next-cover{top:9%;left:46%;width:50.65%;filter:brightness(.88)}\n.pulse-mix span{position:absolute;inset:86% 15% -.5%;display:grid;place-items:center;color:#fff;font:600 5.9cqw/1.1 Arial,sans-serif;background:#a34d2b;box-shadow:0 0 2cqw 1cqw #a34d2b}\n.pulse-now{left:3%;top:39%;width:94%;height:13.2%;color:#fff;background:#211b1a;border-radius:3cqw;display:flex;flex-direction:column;justify-content:center;gap:1.4cqw;font:600 6cqw/1 Arial,sans-serif;padding-left:4cqw}\n.pulse-now:before{content:\"Heart rate matching\";font:500 4cqw/1 Arial,sans-serif;color:#ffad76}\n.pulse canvas{mask-image:radial-gradient(ellipse 27% 23% at 11% 71%,#0002 0%,#0005 34%,#000 82%)}\nbutton{appearance:none;color:inherit;background:none;border:0;font:inherit;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton:not(:disabled):active{opacity:.79}\nbutton:focus-visible,input:focus-visible{outline:2px solid var(--flame);outline-offset:-3px}\nbutton svg{display:block;width:21px;height:21px;stroke:currentColor;stroke-width:1.65;fill:none;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}\n.mono{font:400 clamp(11px,.82vw,15px)/1.3 var(--mono);letter-spacing:.045em}\n.strip,.scenes,.strip button{display:flex;align-items:center}\n.strip{min-height:44px;position:relative;justify-content:space-between;gap:1em;font:600 clamp(13px,1.13vw,28px)/1.1 var(--sans);letter-spacing:-.025em}\n.strip button{gap:.55em;min-height:44px;letter-spacing:inherit}\n.strip button:hover,.strip [aria-pressed=true]{color:var(--flame)}\n.listen svg,.seek svg{width:1.27em;height:1.27em;color:var(--flame)}\n.seek svg{transform:rotate(90deg);transition:translate .26s}\n.seek:hover svg{translate:0 3px}\n.inside-strip .seek svg{transform:rotate(-90deg)}\n.inside-strip .seek:hover svg{translate:0 -3px}\n.scenes{position:absolute;left:50%;transform:translateX(-50%);gap:2vw}\n.scenes button{color:#c9b8a7}\n.scenes small{font:400 .79em var(--mono);align-self:center}\n.hint{font:400 clamp(11px,.9vw,20px) var(--mono);color:#cbb8a8;letter-spacing:.015em}\n.frame:has(.lx-speaking) .hint{display:none}\n.feedback{position:absolute;bottom:10%;left:50%;transform:translateX(-50%);background:#21140f;color:var(--cream);font-size:14px;pointer-events:none}\n.feedback:not(:empty){padding:12px}\n.away *{animation-play-state:paused!important}\n@media(max-width:960px){\n  .scenes button span{display:none}\n  .scenes{gap:0}\n  .scenes button{justify-content:center;width:43px}\n  .scenes small{font-size:13px}\n}\n@media(max-width:580px){\n  .frame{padding-bottom:max(11px,env(safe-area-inset-bottom));gap:9px}\n  .strip{font-size:14px;gap:5px}\n  .inside-strip .hint{display:none}\n  .gallery-strip .seek{font-size:0;justify-content:center;width:38px}\n  .gallery-strip .seek svg{width:22px;height:22px}\n  .scenes{position:static;transform:none}\n  .scenes button{width:clamp(34px,10vw,55px)}\n  .hint{font-size:11px;max-width:15em;line-height:1.18}\n  .pulse-strip .seek{white-space:nowrap}\n}\n@media (prefers-reduced-motion:reduce){\n  *,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition:none!important;scroll-behavior:auto!important}\n}\n@media(max-width:580px) and (max-height:614px){\n  .frame{gap:5px;padding-bottom:6px}\n  .frame .lx-study .lx-info{top:70%}\n  .frame .lx-study .lx-info p{font-size:12px}\n  .frame .lx-study .lx-control{bottom:0}\n  .frame .liveScene h1{margin-top:.46em;font-size:min(14cqw,12.5cqh)}\n  .frame .liveScene p{margin-top:.7em;font-size:14px}\n  .frame .liveScene .cues button{min-height:36px;padding:.64em .4em}\n}\n\n.rail{display:flex;gap:var(--gap);position:absolute;inset:0;user-select:none;touch-action:pan-y pinch-zoom}\n.poster{isolation:isolate;overflow:hidden;position:relative;flex:0 0 auto;width:var(--panel);height:100%;background:#26160e;--kick:0;--mx:0;--my:0}\n.rail.ready{transition:transform .65s cubic-bezier(.72,0,.18,1)}\n.rail.ready .poster{transition:width .65s cubic-bezier(.72,0,.18,1)}\n.poster.active{width:var(--main)}\n.scenePhoto,.sceneOverlay,.liveScene,.openScene{position:absolute;inset:0;width:100%;height:100%}\n.scenePhoto{object-fit:cover;object-position:50% 51%;transform:scale(1.01);transition:transform .75s cubic-bezier(.21,.55,.25,1),filter .4s;z-index:-2;pointer-events:none}\n.poster.active .scenePhoto{transform:scale(1.06) translate(calc(var(--mx)*-4%),calc(var(--my)*-4%));transition:transform .45s ease-out}\n.poster:hover:not(.active) .scenePhoto{transform:scale(1.07)}\n.sceneOverlay{z-index:-1;background:linear-gradient(0deg,#160b04dc,transparent 48%,#11080440),linear-gradient(99deg,#0c04024a,transparent 65%);pointer-events:none}\n.poster.active .sceneOverlay{background:linear-gradient(0deg,#140c08eb,transparent 50%),linear-gradient(90deg,#11050485,transparent 68%)}\n.poster0.active .scenePhoto{object-position:55% 46%}\n.poster1.active .scenePhoto{object-position:55% 41%}\n.poster2{background:radial-gradient(circle at top right,#ff8c28,#c44312 43%,#8d1f08)}\n.poster2 .scenePhoto{mix-blend-mode:luminosity;opacity:.56;object-position:60% 44%;filter:saturate(0) contrast(1.25)}\n.poster2 .sceneOverlay{background:linear-gradient(0deg,#8e2509,transparent 46%,#b3391099)}\n.poster2.active .sceneOverlay{background:linear-gradient(0deg,#631400,transparent 63%),linear-gradient(90deg,#701303e8 3%,#89220dbf 32%,transparent 85%)}\n.poster3.active .scenePhoto{object-position:50% 38%}\n.poster4 .scenePhoto{object-position:50% 52%}\n.poster4.active .scenePhoto{object-position:4% center}\n.openScene{padding:clamp(17px,2vw,44px);display:flex;align-items:start;flex-direction:column;gap:16px;text-shadow:0 1px 5px #120b0459;transition:opacity .2s}\n.openScene>:nth-child(2){margin-top:auto;letter-spacing:-.065em;font-size:clamp(19px,2.85cqw,62px);font-weight:600}\n.openMark{display:grid;place-items:center;border:1px solid #ffedd781;width:clamp(42px,3.3cqw,74px);aspect-ratio:1;border-radius:50%;transition:color .3s,background .3s}\n.openScene:hover .openMark,.openScene:focus-visible .openMark{background:var(--cream);color:var(--paper)}\n.openScene:focus-visible{outline-offset:-4px}\n.poster.active .openScene{opacity:0;pointer-events:none}\n.liveScene{padding:min(6cqh,3.35cqw) 3.3cqw;width:var(--main);display:flex;flex-direction:column;align-items:start;opacity:0;transform:translateY(20px);transition:opacity .12s,transform .2s;pointer-events:none}\n.poster.active .liveScene{opacity:1;transform:none;pointer-events:auto;transition:opacity .41s .3s,transform .55s .3s}\n.scene-meta{display:flex;align-items:center;gap:14px;text-transform:uppercase}\n.beacon{width:8px;height:8px;background:#ff994e;border-radius:50%;box-shadow:0 0 0 calc(2px + var(--kick)*5px) #ff8a472e}\n.liveScene h1{font-size:min(9.6cqw,19cqh);line-height:.875;margin:.42em 0 0;font-weight:700;letter-spacing:-.086em;text-indent:-.055em}\n.liveScene p{font-size:clamp(16px,min(1.55cqw,4cqh),40px);letter-spacing:-.035em;margin:1.25em 0 0;text-wrap:balance;text-shadow:0 1px 9px #1609099e}\n.sceneControl{margin-top:auto;width:100%}\n.wavepad,.waver{display:block;position:relative;width:100%}\n.wave-info,.cuebar{display:flex;justify-content:space-between;align-items:baseline;text-transform:uppercase}\n.wave-info{align-items:center;border-bottom:1px solid #ffedd763;padding-bottom:1.3cqh}\n.wave-info strong{font:600 min(4.1cqw,7cqh)/1 var(--sans);letter-spacing:-.07em;margin-right:.1em;font-variant-numeric:tabular-nums}\n.waver{height:15cqh;margin-top:1.3cqh}\n.waver canvas,.waver input{position:absolute;inset:0;width:100%;height:100%;margin:0}\n.waver input{appearance:none;background:transparent;touch-action:pan-y pinch-zoom;cursor:ew-resize}\n.waver input::-webkit-slider-thumb{appearance:none;width:8px;height:13cqh;background:transparent}\n.waver input::-moz-range-thumb{opacity:0}\n.flick,.cues,.signal{display:flex;align-items:center}\n.flick{width:fit-content;gap:clamp(50px,6cqw,170px)}\n.sleeves{position:relative;width:min(12cqw,22cqh);aspect-ratio:1;isolation:isolate;touch-action:pan-y pinch-zoom}\n.sleeves img{position:absolute;inset:0;width:100%;height:100%;border-radius:9%;object-fit:cover;box-shadow:0 12px 20px #1209056e;transition:transform .52s cubic-bezier(.2,.8,.22,1);pointer-events:none}\n.sleeves [data-z=\"0\"]{z-index:2}\n.sleeves [data-z=\"1\"]{transform:translate(37%,3%) rotate(11deg) scale(.88)}\n.sleeves [data-z=\"2\"]{transform:translate(-37%,3%) rotate(-11deg) scale(.88)}\n.mixread{margin-top:3cqh;text-transform:uppercase}\n.nudge,.cues button{font-size:clamp(14px,1.15cqw,24px);padding:1em 1.5em;border-radius:100px;border:1px solid #ffedd777;background:#120a064d;color:var(--cream);transition:background .2s}\n.nudge:hover,.cues button:hover,.cues button[aria-pressed=true]{background:var(--cream);color:var(--paper)}\n.nudge{width:clamp(44px,4cqw,80px);aspect-ratio:1;padding:0;font-size:23px}\n.cues{gap:8px;margin-top:2cqh;flex-wrap:wrap}\n.cuebar{align-items:center;border-bottom:1px solid #ffedd757;padding-block:1cqh 3cqh}\n.cuebar output{text-transform:uppercase}\n.signal{height:9cqh;gap:clamp(3px,.4vw,10px)}\n.signal i{height:100%;border-radius:8px;width:clamp(3px,.36vw,9px);background:var(--cream)}\n.signal i:nth-child(3n){height:56%}.signal i:nth-child(3n+2){height:75%}\n.round{width:min(19cqw,34cqh);aspect-ratio:1;border-radius:50%;background:#190e08a1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5%;isolation:isolate;position:relative;box-shadow:0 0 0 calc(var(--kick)*15px) #fdbe8c1a}\n.round svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);stroke:#ffedd76b}\n.round strong{font-size:min(5cqw,8cqh);font-weight:600;line-height:1;letter-spacing:-.08em}\n.round span{text-transform:uppercase}\n.round .progress{stroke-dasharray:100;stroke:var(--flame);stroke-dashoffset:20;stroke-width:4px}\n.tap .progress{stroke-dashoffset:calc(100 * var(--kick))}\n.breathe{--f:.5;box-shadow:0 0 0 calc(3px + var(--f) * 3cqh) #ffedd733,0 0 0 calc(var(--f) * 6cqh) #ffedd713}\n.breathe .progress{stroke:#d0dd8d}\n.breathe strong{font-size:min(3.4cqw,5.5cqh)}\n@container (max-width:799px){\n .openScene{align-items:center;padding:24px 0;gap:18px}\n .openScene>:nth-child(2){writing-mode:vertical-rl;transform:rotate(180deg);font-size:clamp(16px,4.3cqw,22px);letter-spacing:-.035em}\n .openMark{display:none}\n .liveScene{padding:29px min(5cqw,35px)}\n .liveScene h1{font-size:min(15.5cqw,15cqh);margin-top:.7em}\n .liveScene p{line-height:1.2;max-width:min(76%,18em)}\n .wave-info strong{font-size:10vw}\n .poster0.active .scenePhoto{object-position:57% center}\n .poster.active .sceneOverlay{background:linear-gradient(0deg,#0e0704e6,transparent 43%,#10070170 70%)}\n .poster2.active .sceneOverlay{background:linear-gradient(0deg,#451506fa,transparent 44%,#521407d6 68%,#5d190679)}\n .poster4.active .scenePhoto{object-position:center}\n .flick{gap:4cqw;width:100%;justify-content:space-between}\n .sleeves{width:min(26cqw,21cqh)}\n .nudge{width:44px}\n .mixread{text-align:center}\n .cues{gap:5px}\n .cues button{font-size:clamp(12px,3.3vw,17px);padding:.9em .55em;min-height:44px;flex:auto}\n .signal{gap:2px}.signal i{width:2px}\n .round{width:min(45cqw,34cqh);margin:0 auto 12px}\n .round strong{font-size:min(12cqw,9cqh)}\n .breathe strong{font-size:min(8cqw,6cqh)}\n}\n@container(min-aspect-ratio:23/10){\n .liveScene h1{font-size:17cqh;margin-top:.34em}\n .liveScene p{margin-top:.85em}\n}\n@container(max-width:360px){\n .cues button{font-size:11px;padding-inline:3px}\n .mixread,.cuebar output{font-size:10px}\n .signal i:nth-child(n+19){display:none}\n}\n\n/* Shared product stage */\n.mode{position:absolute;inset:0;isolation:isolate;overflow:hidden;user-select:none}\n.mode h1,.mode h2,.mode p{margin:0}\n.mode h1,.mode h2{font-weight:700;line-height:.89;letter-spacing:-.085em;text-indent:-.05em}\n.mode h1{font-size:min(9.4cqw,17.5cqh)}\n.mode p{font-size:clamp(16px,min(1.7cqw,3.4cqh),36px);line-height:1.22;letter-spacing:-.035em;text-wrap:pretty}\n.eyebrow,.guide-step,.read .mono,.tempo .mono,.discLabel,.source>.mono{text-transform:uppercase}\n.eyebrow{display:flex;align-items:center;gap:1em;margin-bottom:4.3cqh}\n.eyebrow:before{content:\"\";width:24px;height:2px;background:var(--flame)}\n.phone{position:absolute;width:min(26cqw,39.5cqh);aspect-ratio:.469;isolation:isolate;border-radius:16% / 7.5%;padding:.44em;background:linear-gradient(108deg,#472212 0%,#ffd3a3 8%,#dfa273 14%,#80441b 34%,#da884d 62%,#ffe1b6 79%,#ba6125 96%);box-shadow:0 2px 1px #f8c693,0 5px 0 #7b3814,1px 9px 9px #0004,0 40px 60px -18px #030100a6;display:grid;transform:translate(-50%,-50%);font-size:min(1.45cqw,2.25cqh)}\n.phone::before{content:\"\";position:absolute;inset:.12em;border-radius:15.5% / 7.25%;background:#080808;box-shadow:inset 0 0 0 1px #757471;z-index:-1}\n.phone .glass{position:relative;width:100%;height:100%;border-radius:14.5% / 6.7%;overflow:hidden;background:#151412;box-shadow:0 0 0 1px #050505}\n.phone .screen{width:100%;height:100%;object-fit:fill;position:absolute;inset:0;pointer-events:none}\n.phone .island{position:absolute;top:1.4%;left:34.5%;width:31%;height:3.6%;border-radius:50px;background:linear-gradient(10deg,#080608,#121111);box-shadow:0 0 0 .8px #24212266;pointer-events:none}\n.phone .island:after{content:\"\";position:absolute;top:27%;right:8%;height:46%;aspect-ratio:1;border-radius:50%;background:radial-gradient(ellipse at 30% 28%,#222333,#050507 62%)}\n.phone .side{position:absolute;top:28%;left:100%;height:13%;width:.14em;background:linear-gradient(#ffdaae,#6f3319 16%,#dc8c4d 83%,#fff6e8);border-radius:2px}\n.phone .side:before,.phone .side:after{content:\"\";position:absolute;right:101%;width:100%;height:67%;background:inherit;border-radius:2px}\n.play{background:var(--cream);color:#17100c;width:clamp(48px,5.3vw,87px);aspect-ratio:1;display:grid;place-items:center;border-radius:50%}\n.play:hover{background:var(--flame)}\n.play svg{width:49%;height:49%}\n.playTriangle{fill:currentColor;stroke:none}\n.playPause{stroke-width:4;stroke-linecap:butt}\n.frame.sounding .playTriangle,.frame:not(.sounding) .playPause{display:none}\n/* B */\n.pulse{background:radial-gradient(ellipse at 77% 56%,#9e360d 0,#54180a 24%,transparent 53%),#160e0a}\n.pulse canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.pulseHeading,.read{position:absolute;left:5%;top:8%}\n.pulseHeading h1{font-size:min(8.55cqw,15cqh)}\n.read{top:auto;bottom:24%;display:flex;flex-direction:column-reverse;gap:1.5cqh;text-shadow:0 1px 9px #240b03}\n.read b{font-size:min(9.4cqw,17.5cqh);line-height:.85;letter-spacing:-.087em;font-variant-numeric:tabular-nums;color:var(--flame)}\n.read div span{margin-left:.6em;font-size:clamp(14px,2.1cqw,38px);font-weight:600}\n.match{position:absolute;left:71%;top:42%;width:min(21cqw,32cqh);aspect-ratio:.469;transform:translate(-50%,-50%) rotate(11deg) perspective(1300px) rotateY(-14deg);transform-style:preserve-3d}\n.match .phone{inset:0;transform:none;width:100%}\n.match .glass{container-type:inline-size}\n.hrMatch{background:#090707;position:absolute;left:7.1%;top:24.05%;width:26%;height:4.45%;display:flex;align-items:baseline;padding-left:.4%;font-size:6.2cqw;line-height:1.2;letter-spacing:-.07em;font-weight:bold;color:#fff}\n.hrMatch:after{content:\"BPM\";color:#ff713b;letter-spacing:0;font-size:.49em;margin-left:.4em}\n.readout{position:absolute;top:21%;left:-53%;background:linear-gradient(115deg,#2a130d,#090403);font-weight:600;color:#ff8f4c;width:115%;border:.7px solid #ffa067b8;border-radius:12% / 31%;transform:translateZ(68px);padding:6% 8%;box-shadow:0 15px 39px -5px #000a;font-size:min(1.3cqw,1.8cqh);white-space:nowrap}\n.readout .mono{font:600 1em var(--sans);color:#ff975d;letter-spacing:-.04em}\n.readout strong{font-size:3.1em;line-height:1;letter-spacing:-.066em;color:#fff}\n.readout svg{position:absolute;right:6%;top:30%;width:41%;height:42%;fill:none;stroke:#ff642a;stroke-width:2;stroke-dasharray:200;animation:trace var(--freq,.5s) linear infinite}\n@keyframes trace{0%{stroke-dashoffset:200}90%,100%{stroke-dashoffset:0}}\n.mixer{position:absolute;bottom:6%;height:13%;width:90%;left:5%;display:flex;align-items:center;gap:3.6cqw;border-top:1px solid #ffedd754;padding-top:3cqh}\n.mixer label{flex:1;display:flex;flex-direction:column;gap:0;transform:translateY(5px)}\n.mixer label>span{display:flex;justify-content:space-between;text-transform:uppercase}\n.mixer input{margin:0;width:100%;appearance:none;touch-action:pan-y pinch-zoom;background:none;cursor:ew-resize;height:39px}\n.mixer input::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--flame) var(--e),#ffedd740 var(--e));height:3px}\n.mixer input::-webkit-slider-thumb{background:var(--cream);appearance:none;border:none;border-radius:50%;height:19px;width:19px;margin-top:-8px;box-shadow:0 0 0 6px #ff944534}\n.mixer input::-moz-range-track{background:#ffedd755;height:3px}.mixer input::-moz-range-progress{background:var(--flame)}\n.tempo{font-weight:bold;white-space:nowrap}\n.tempo b{font-size:clamp(25px,3.3cqw,60px);letter-spacing:-.055em}\n.tempo div{line-height:1.04;font-size:clamp(11px,1.2cqw,22px);min-width:6.3em}\n@container(max-width:780px){\n .phone{font-size:min(2.55cqw,1.65cqh)}\n .mode .eyebrow{font-size:clamp(9px,2.4cqw,12px);margin-bottom:2.2cqh}\n .pulseHeading{top:5%}\n .pulseHeading h1{font-size:min(11.6cqw,10.6cqh)}\n .match{left:74%;top:45%;width:min(34cqw,26cqh)}\n .match .phone,.voice .phone,.recordRight .phone{font-size:min(1.9cqw,1.5cqh)}\n .readout{font-size:min(2.35cqw,1.75cqh);transform:translateZ(24px);top:32%;left:-43%}\n .read{bottom:26%;gap:1cqh}\n .read b{font-size:min(15cqw,11.6cqh)}\n .read .mono{font-size:clamp(9px,2.6cqw,13px)}\n .mixer{bottom:5%;gap:3cqw}\n .mixer .play{width:44px}\n .mixer label{min-width:0}\n .mixer .mono{font-size:clamp(8.5px,2.35cqw,12px);letter-spacing:0}\n .tempo div{font-size:11px}\n}\n\n.lx-study{--ink:#211913;--accent:#c94710;--paper:#f9ecd6;position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 65% 44%,#fff9ec 0%,transparent 67%),var(--paper);color:var(--ink);font-family:Arial,Helvetica,sans-serif;text-align:left;user-select:none;line-height:1}\n.lx-study:before{position:absolute;inset:0;content:\"\";background-image:radial-gradient(#7153314d .78px,transparent 1px);background-size:19px 19px;mask-image:linear-gradient(90deg,transparent 18%,#000 55%)}\n.lx-study button{cursor:pointer;color:inherit;-webkit-tap-highlight-color:transparent}\n.lx-study button:focus-visible,.lx-study input:focus-visible{outline:2px solid var(--accent);outline-offset:4px}\n.lx-study .lx-intro,.lx-study .lx-info,.lx-study .lx-control{position:absolute;left:6%;width:34%;z-index:2}\n.lx-study .lx-intro{top:9%}\n.lx-study :is(.lx-marker,.lx-counter,.lx-tabs,.lx-control button){font:600 clamp(10px,1.65cqh,14px)/1.2 \"Courier New\",monospace;letter-spacing:.07em;text-transform:uppercase}\n.lx-study .lx-marker{display:flex;align-items:center;gap:9px}\n.lx-study .lx-marker:before{content:\"\";width:20px;height:2px;background:var(--accent)}\n.lx-study h2,.lx-study h3,.lx-study p{padding:0;margin:0;color:inherit;font-family:Arial,Helvetica,sans-serif;text-transform:none;max-width:none}\n.lx-study h2{font-size:min(8.55cqw,16.3cqh);line-height:.865;letter-spacing:-.079em;margin:.21em 0 0 -.04em;font-weight:750}\n.lx-study .lx-info{top:53%;width:min(31%,58cqh)}\n.lx-study .lx-counter{color:var(--accent)}\n.lx-study h3{font-size:min(3.52cqw,5.6cqh);letter-spacing:-.06em;line-height:1.1;margin:.25em 0 .3em;font-weight:700}\n.lx-study p{font-size:clamp(15px,min(1.48cqw,3cqh),25px);font-weight:400;line-height:1.35;letter-spacing:-.027em;text-wrap:pretty}\n.lx-study .lx-engine{position:absolute;inset:2% 5% 2% 40%;cursor:grab;touch-action:pan-y pinch-zoom;perspective:none}\n.lx-study .lx-engine:active{cursor:grabbing}\n.lx-study .lx-figure{position:absolute;left:46%;top:50%;width:0;height:0;perspective:2900px;perspective-origin:0 0}\n.lx-study .lx-phone{position:absolute;left:-196.5px;top:-426px;width:393px;height:852px;transform-style:preserve-3d}\n.lx-study .lx-case,.lx-study .lx-face{position:absolute;inset:-16px;border-radius:73px;background:#0e0e0e}\n.lx-study .lx-case{transform:translateZ(-27px);background:linear-gradient(140deg,#412414,#c37e4a);box-shadow:-15px 38px 45px #5c331d40,-4px 10px 12px #37150535}\n.lx-study .lx-side{position:absolute;top:48px;bottom:48px;left:-30px;width:28px;transform:translateZ(-13.5px) rotateY(-90deg);background:linear-gradient(180deg,#f7cc98,#a15728 15%,#cf8149 16%,#703d1a 80%,#e7a468)}\n.lx-study .lx-face{border:13px solid #0c0b0b;inset:-14px;box-shadow:0 0 0 1px #46423c,0 0 0 4px #b8632b,-5px 2px 0 2px #e9975c,-9px 3px 0 2px #bc753f,-12px 4px 0 2px #a26030,-15px 5px 0 2px #cf8d50,-17px 6px 0 3px #804720;background:#190e10 url(./phone-screen-art/wallpaper.webp) center/cover no-repeat;overflow:hidden}\n.lx-study .lx-face b,.lx-study .lx-face u{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:119px;height:33px;background:#080609;border-radius:29px}\n.lx-study .lx-face u{top:auto;bottom:10px;width:135px;height:5px;background:#fffc}\n.lx-study .lx-stencil{opacity:var(--op)}\n.lx-study .lx-stencil i{position:absolute;border:2px dashed #fff7;border-radius:24px;background:#fff1}\n.lx-study .lx-stencil i:last-child{border-radius:50%}\n.lx-study .lx-part{position:absolute;border-radius:23px;cursor:grab;outline:2px solid transparent;background:rgba(59,36,24,calc(.31 * var(--op)));box-shadow:0 0 0 1px #fff4 inset,0 2px 0 rgba(54,37,19,calc(.48 * var(--op))),-6px 14px 17px rgba(70,34,5,calc(.17 * var(--op)));transition:outline-color .18s}\n.lx-study .lx-part:is(:hover,[aria-pressed=true]){outline:3px solid rgba(238,87,21,calc(.9 * var(--op)));outline-offset:4px}\n.lx-study .lx-part:last-child{border-radius:64px}\n.lx-study .lx-crop{position:absolute;background:url(./phone-screen-art/widgets.webp) 0 0/512px 856px no-repeat;pointer-events:none}\n.lx-study .lx-part b{position:absolute;left:calc(100% + 9px);top:50%;height:0;width:0}\n.lx-study .lx-guides{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}\n.lx-study .lx-guides path{stroke:#a28a70;fill:none;stroke-width:.9;stroke-dasharray:3 4}\n.lx-study .lx-guides .lx-chosen,.lx-study .lx-guides .lx-arrow{stroke:var(--accent);stroke-dasharray:none;stroke-width:1.25}\n.lx-study .lx-guides .lx-arrow{stroke-linecap:round;stroke-width:6}\n.lx-study .lx-tabs button{width:42px;height:42px;position:absolute;left:-21px;top:-21px;border-radius:50%;font-size:13px;letter-spacing:0;line-height:1;isolation:isolate}\n.lx-study .lx-tabs button:before{position:absolute;inset:5px;content:\"\";border-radius:50%;border:1px solid #85644880;z-index:-1}\n.lx-study .lx-tabs button:is(:hover,[aria-pressed=true]){color:#fff6e4}\n.lx-study .lx-tabs button:is(:hover,[aria-pressed=true]):before{background:var(--accent);border-color:var(--accent)}\n.lx-study .lx-control{bottom:6%;display:flex;justify-content:space-between;flex-wrap:wrap;align-items:center;width:min(31%,58cqh)}\n.lx-study .lx-control button{min-height:32px;position:relative;cursor:pointer}\n.lx-study .lx-control span{font:600 clamp(10px,1.65cqh,14px)/1.2 \"Courier New\",monospace;text-transform:uppercase;letter-spacing:.06em;color:var(--accent)}\n.lx-study .lx-control input:focus-visible{outline-offset:-6px}\n.lx-study .lx-control button:hover{color:var(--accent)}\n.lx-study .lx-track{width:100%;height:32px;position:relative;display:flex;align-items:center;background:repeating-linear-gradient(90deg,#47342169 0 1px,transparent 1px 3.125%) left center/100% 8px no-repeat}\n.lx-study .lx-track:before{content:\"\";position:absolute;width:100%;height:1px;background:linear-gradient(90deg,var(--accent) var(--value),#2d211b91 var(--value))}\n.lx-study input{appearance:none;position:relative;width:100%;height:38px;background:transparent;border:0;margin:0;accent-color:var(--accent);cursor:ew-resize;padding:0}\n.lx-study input::-webkit-slider-thumb{appearance:none;width:16px;height:26px;border-radius:2px;background:linear-gradient(90deg,#c94710 47%,#ffedd7 47% 53%,#c94710 53%);box-shadow:0 2px 4px #74351a36}\n@container (max-aspect-ratio: 6/5){\n .lx-study .lx-intro,.lx-study .lx-info,.lx-study .lx-control{left:6%;width:88%}\n .lx-study .lx-intro{top:3.5%;display:flex;flex-direction:column;gap:7px}\n .lx-study h2{font-size:min(10.8cqw,7.4cqh);margin:0 0 0 -.04em;line-height:.94}\n .lx-study h2 br{display:none}\n .lx-study .lx-engine{inset:14.5% 4% 28%}\n .lx-study .lx-info{top:72%}\n .lx-study h3{display:inline;font-size:min(6cqw,3.65cqh);margin:0}\n .lx-study .lx-counter{float:right;font-size:11px;margin-top:.43em}\n .lx-study p{font-size:clamp(13px,min(3.9cqw,2.45cqh),18px);margin-top:5px;line-height:1.27}\n .lx-study .lx-control{bottom:1.3%}\n .lx-study .lx-tabs button:before{inset:8px}\n .lx-study .lx-tabs button{font-size:11px}\n .lx-study .lx-track{height:24px}\n}\n.lx-study .lx-top{display:flex;align-items:center;justify-content:space-between;max-width:57cqh}\n.lx-study :is(.lx-open,.lx-back,.lx-label,.lx-commands small){font:600 clamp(10px,1.65cqh,14px)/1.2 var(--mono,monospace);letter-spacing:.05em;text-transform:uppercase}\n.lx-study .lx-open,.lx-study .lx-back{position:relative;color:var(--accent);min-height:30px}\n.lx-study .lx-open::before,.lx-study .lx-back::before{position:absolute;content:\"\";inset:-7px -2px}\n.lx-study :is(.lx-open,.lx-back):hover{text-decoration:underline;text-underline-offset:4px}\n.lx-study .lx-open{margin:-8px 0}\n.lx-study .lx-engine{z-index:1;transition:transform .66s cubic-bezier(.22,.77,.26,1)}\n.lx-study:after{position:absolute;content:\"\";inset:0;opacity:0;background:radial-gradient(ellipse at 71% 65%,#492447,transparent 55%),#15121b;transition:opacity .42s;pointer-events:none}\n.lx-study.lx-speaking:after{opacity:1}\n.lx-study :is(.lx-intro,.lx-info,.lx-control,.lx-tabs,.lx-guides){transition:opacity .26s .12s}\n.lx-study.lx-speaking :is(.lx-intro,.lx-info,.lx-control,.lx-tabs,.lx-guides){opacity:0;transition-delay:0s;pointer-events:none}\n.lx-study.lx-speaking .lx-engine{transform:translateX(29%) scale(.92);pointer-events:none}\n.lx-study.lx-speaking .lx-part:last-child{outline-color:#ff9562}\n.lx-study .lx-now{position:absolute;inset:4px;border-radius:22px;display:flex;align-items:center;gap:19px;padding:12px 17px;background:#19161eea;color:#fff;box-shadow:inset 0 0 0 1px #fff4;text-align:left;pointer-events:none}\n.lx-study .lx-now img{width:76px;height:76px;border-radius:9px}\n.lx-study .lx-album,.lx-study .lx-next,.lx-study .lx-mix{position:absolute;pointer-events:none}\n.lx-study .lx-next{left:165px;top:27px;width:199px;opacity:.67;border-radius:10px;filter:brightness(.78)}\n.lx-study .lx-album{left:70px;top:3px;width:223px;border-radius:10px;box-shadow:0 7px 18px #160e082e}\n.lx-study .lx-mix{left:0;top:228px;width:100%;text-align:center;font:600 23px/1.25 Arial,sans-serif;color:#fff;text-shadow:0 1px 4px #1909097a}\n.lx-study .lx-ball output{transition:opacity .18s}\n.lx-study:not(.lx-speaking) .lx-ball output{opacity:0}\n.lx-study.lx-speaking .lx-ball output{transition-delay:.4s}\n.lx-study .lx-now small{display:block;font:500 17px/1.5 var(--mono,monospace);text-transform:uppercase;letter-spacing:.03em;color:#ffba90}\n.lx-study .lx-now strong{font:600 23px/1.35 Arial,sans-serif;letter-spacing:-.04em}\n.lx-study .lx-pulse{position:absolute;display:flex;align-items:baseline;gap:4px;left:14px;top:33px;width:84px;background:#000;color:white;font:400 27px/1.22 Arial,sans-serif;pointer-events:none}\n.lx-study .lx-pulse:after{content:\"BPM\";font:bold 13px Arial,sans-serif;color:#cf5231}\n.lx-study .lx-info strong:not(:empty){display:block;color:var(--accent);font-weight:600;line-height:1.25}\n.lx-study .lx-voice{position:absolute;inset:0;z-index:3;color:var(--cream,#ffedd7);opacity:0;transition:opacity .23s;pointer-events:none}\n.lx-study.lx-speaking .lx-voice{opacity:1;pointer-events:auto;transition:opacity .42s .16s}\n.lx-study .lx-voice button:focus-visible{outline-color:#ffac77}\n.lx-study .lx-back,.lx-study .lx-label,.lx-study .lx-voice h2,.lx-study .lx-commands{position:absolute;left:6%}\n.lx-study .lx-back{top:5%;color:#ffac77}\n.lx-study .lx-label{top:20%;opacity:.85}\n.lx-study .lx-voice h2{top:25%;margin:0 0 0 -.04em;font-size:min(6.15cqw,13cqh);letter-spacing:-.075em;line-height:1}\n.lx-study .lx-commands{width:31%;top:46%}\n.lx-study .lx-commands button{display:flex;width:100%;align-items:center;gap:1.25cqw;min-height:10cqh;text-align:left;border-top:1px solid #fbe2ca47;font:500 clamp(14px,1.55cqw,32px)/1.17 Arial,sans-serif;letter-spacing:-.035em;transition:color .18s}\n.lx-study .lx-commands i{margin-left:auto;font-style:normal}\n.lx-study .lx-commands small{opacity:.7}\n.lx-study .lx-commands button:is(:hover,[aria-pressed=true]){color:#ffac77}\n.lx-study .lx-ball{position:absolute;top:45%;left:53%;width:min(31cqw,63cqh);aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none}\n.lx-study .lx-ball canvas{position:absolute;inset:0;width:100%;height:100%}\n.lx-study .lx-core{position:absolute;inset:26%;border-radius:50%;background:url(./phone-screen-art/widgets.webp) 91.5% 83.85%/520% auto;filter:drop-shadow(0 0 30px #0078e579)}\n.lx-study .lx-ball output{position:absolute;left:0;text-align:center;top:101%;width:100%;font:600 clamp(14px,1.33cqw,24px)/1.3 Arial,sans-serif;letter-spacing:-.03em;text-wrap:balance}\n.lx-study .lx-ball output span{display:block;font:500 clamp(11px,1cqw,19px)/1.6 var(--mono,monospace);color:#ffba90}\n@container (min-aspect-ratio:6/5) and (max-aspect-ratio:2/1){\n .lx-study.lx-speaking .lx-engine{transform:translateX(29%) scale(.80)}\n .lx-study .lx-ball{left:52%;width:28cqw}\n}\n@container (max-aspect-ratio: 6/5){\n .lx-study .lx-top{max-width:none}\n .lx-study.lx-speaking .lx-engine{transform:translate(25%,1%) scale(.82)}\n .lx-study .lx-back{top:2%}\n .lx-study .lx-label{top:10.5%}\n .lx-study .lx-voice h2{top:15%;font-size:min(11cqw,7.8cqh)}\n .lx-study .lx-commands{top:auto;bottom:3%;width:88%;display:grid;grid-template-columns:1fr 1fr;column-gap:5cqw}\n .lx-study .lx-commands button{min-height:11cqh;font-size:clamp(13px,min(3.8cqw,2.75cqh),19px)}\n .lx-study .lx-commands small,.lx-study .lx-commands i{display:none}\n .lx-study .lx-ball{left:26%;top:43%;width:min(46cqw,38cqh)}\n .lx-study .lx-ball output{font-size:clamp(12px,3.38cqw,16px);top:104%}\n .lx-study .lx-ball output span{font-size:clamp(10px,2.9cqw,14px)}\n}\n@container (aspect-ratio > 6/5) and (max-height:480px){\n .lx-study .lx-intro{top:6%}\n .lx-study .lx-intro h2{font-size:min(8cqw,14cqh)}\n .lx-study .lx-top{max-width:72cqh}\n .lx-study .lx-info{top:46%;width:min(34%,72cqh)}\n .lx-study p{font-size:clamp(13px,3.3cqh,15px)}\n .lx-study .lx-control{bottom:2.5%;width:min(34%,72cqh)}\n .lx-study .lx-track{height:23px}\n}\n@container (aspect-ratio > 6/5) and (max-width:670px){\n .lx-study .lx-marker:before,.lx-study .lx-control span{display:none}\n .lx-study .lx-intro{width:37%}\n}\n@media (prefers-reduced-motion:reduce){.lx-study:after,.lx-study *{transition:none!important}}\n\n/* The gallery rail moves independently of the existing mouse zoom. */\n.stage.travelling .rail.ready{transition:none;transform:translate3d(calc(var(--pan) * (var(--panel) + var(--gap))),0,0)!important}\n.stage.travelling .scenePhoto{translate:var(--drift) 0;scale:var(--crop)}\n.stage.arriving .poster{clip-path:inset(0 var(--shut) 0 0);translate:var(--slide) 0}\n.stage.arriving .scenePhoto{translate:var(--counter) 0}\n.frame.departing,.frame.receiving{translate:0 var(--hold)}\n.frame.departing .stage{scale:var(--depth);opacity:var(--fade)}\n.frame.departing .gallery-strip{opacity:var(--fade)}\n.frame.receiving{mask-image:linear-gradient(to bottom,transparent calc(var(--edge) - 22%),black var(--edge))}\n.frame.receiving .stage{translate:0 var(--lift)}\n.frame.covered{pointer-events:none}\n/* Match the first device to the assembled artboard before the layers open. */\n.frame.handoff .match{transform:translate(-50%,-50%) translate(var(--dx),var(--dy)) rotate(var(--roll)) perspective(1300px) rotateY(var(--yaw)) scale(var(--zoom))}\n.frame.handoff :is(.pulseHeading,.read,.mixer,.pulse-strip){opacity:var(--out);translate:0 var(--rise)}\n.frame.handoff .pulse canvas{opacity:var(--wave)}\n.frame.handoff .readout{translate:var(--fold-x) var(--fold-y);scale:var(--fold-size);opacity:var(--badge)}\n.frame.handoff .pulse-now{opacity:var(--old-track)}\n.frame.handoff .lx-now{opacity:var(--new-track)}\n.frame.handoff .lx-study:not(.lx-speaking) :is(.lx-intro,.lx-info,.lx-control,.lx-guides,.lx-tabs){transition:none;opacity:var(--in)}\n.frame.handoff .lx-study:not(.lx-speaking) :is(.lx-intro,.lx-info,.lx-control){translate:0 var(--settle)}\n.frame.handoff .inside-strip{opacity:var(--in)}\n:host([inert]){pointer-events:none}\n";
(() => {
  // Bass note followed by the four upper voices, in MIDI semitones.
  const D = [38, 54, 57, 61, 64], E = [40, 52, 56, 59, 66], A = [33, 52, 56, 61, 69];
  const Fm = [30, 52, 57, 61, 68], Cm = [37, 52, 56, 59, 64], Bm = [35, 54, 57, 62, 64];
  const songs = [
    {chords:[D, Cm, Fm, E], kicks:[0, 3, 5], bass:[0, 3, 6], melody:[4,0,2,3,0,1,0,3]},
    {chords:[Fm, D, A, E], kicks:[0, 2, 4, 6], bass:[1, 3, 5, 7], melody:[0,1,0,4,0,3,4,2]},
    {chords:[A, Bm, Cm, D], kicks:[0, 4, 7], bass:[0, 4], melody:[2,3,4,0,3,0,2,0]}
  ];
  let ctx, noise, keys, session, sleep, bpm = 112, track = 0;
  const hz = midi => 440 * 2 ** ((midi - 69) / 12);

  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .35), ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    keys = ctx.createPeriodicWave(new Float32Array(6), Float32Array.of(0, 1, .32, .13, .025, .01));
  }

  function voice(bus, at, type, freq, gain, attack, duration) {
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(gain, at + attack);
    env.gain.exponentialRampToValueAtTime(.0001, at + duration);
    env.connect(bus);
    let src;
    if (type === 'hat' || type === 'snare') {
      src = ctx.createBufferSource();
      src.buffer = noise;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = freq;
      src.connect(band).connect(env);
    } else {
      src = ctx.createOscillator();
      if (type === 'keys') src.setPeriodicWave(keys);
      else src.type = type === 'kick' ? 'sine' : type;
      src.frequency.setValueAtTime(freq, at);
      if (type === 'kick') src.frequency.exponentialRampToValueAtTime(45, at + .09);
      src.connect(env);
    }
    src.start(at);
    src.stop(at + duration + .004);
  }

  function schedule(s, at, step) {
    const j = step % 8, bar = Math.floor(step / 8), song = songs[track];
    const chord = song.chords[bar % 4], beat = s.beat;
    const drive = (bpm - 76) / 92;
    if (song.kicks.includes(j) && (drive > .29 || j === 0 || j >= 4)) {
      voice(s.out, at, 'kick', 144, .35, .004, .42);
    }
    if (j === 2 || j === 6) {
      voice(s.out, at, 'snare', 1420, .088, .006, .23);
      voice(s.out, at, 'sine', 180, .068, .003, .15);
    }
    if (j % 2 || drive > .5) {
      voice(s.out, at, 'hat', 6100, j % 2 ? .045 : .021, .002, .11);
      if (drive > .76 && j % 2) voice(s.out, at + .25*beat, 'hat', 5220, .027, .002, .075);
    }
    if (song.bass.includes(j)) {
      voice(s.out, at + .01, 'keys', hz(chord[0] + (j === 7 ? 12 : 0)), .22, .019, beat * 2.45);
    }
    if (!j || (j === 3 && track === 1)) {
      chord.slice(1).forEach((n,i) => voice(s.room, at + .012*i, track === 2 ? 'sine' : 'keys',
        hz(n), .075, track === 2 ? .18 : .035, beat * (track === 1 ? 3.6 : 7)));
    }
    const note = song.melody[(j + (bar % 2 ? 2 : 0)) % 8];
    if (note && (drive > .35 || !(j % 2) || j === 3)) {
      const n = chord[note] + (note < 3 || track === 2 ? 12 : 0);
      voice(s.room, at + .009, track === 1 ? 'triangle' : 'keys', hz(n), .082, .014, beat * 1.9);
    }
  }

  function pump(s) {
    const now = ctx.currentTime;
    // Skip missed notes after a stalled frame instead of firing a burst.
    if (s.next < now - .03) s.next = now + .01;
    while (s.next < now + .105) {
      if (s.step % 2 === 0) {
        s.anchor = s.next;
        s.beat = 60 / bpm;
      }
      schedule(s, s.next, s.step++);
      s.next += s.beat / 2;
    }
  }

  async function play() {
    if (!ctx) init();
    clearTimeout(sleep);
    if (session) return ctx.resume();
    const s = session = {step:0, out:ctx.createGain(), room:ctx.createGain()};
    try { await ctx.resume(); }
    catch (err) { if (session === s) session = null; throw err; }
    if (session !== s) return;
    const echo = ctx.createDelay(), wet = ctx.createGain();
    wet.gain.value = .22;
    echo.delayTime.value = .75 * 60 / bpm;
    s.room.connect(echo).connect(wet).connect(s.out);
    s.room.connect(s.out);
    s.out.gain.value = 0;
    s.out.gain.setTargetAtTime(.85, ctx.currentTime, .021);
    s.out.connect(ctx.destination);
    s.next = ctx.currentTime + .012;
    pump(s);
    s.timer = setInterval(() => pump(s), 30);
  }

  function stop() {
    if (!session) return;
    const s = session;
    session = null;
    clearInterval(s.timer);
    s.out.gain.setTargetAtTime(0, ctx.currentTime, .019);
    setTimeout(() => s.out.disconnect(), 160);
    sleep = setTimeout(() => { if (!session) ctx.suspend(); }, 175);
  }

  window.FlowMusic = {
    play, stop,
    setTempo(b) { if (Number.isFinite(+b)) bpm = Math.max(76, Math.min(168, +b)); },
    setTrack(i) { if (Number.isInteger(+i) && songs[+i]) track = +i; },
    phase() {
      if (!session?.beat) return 0;
      const t = (ctx.currentTime - session.anchor) / session.beat;
      return t - Math.floor(t);
    }
  };
})();

window.mountGallery=(stage,start,ctx,carry)=>{
 const data=[
  ['Running','Set the<br>pace.','wrist','Make the beat follow your stride.',120,0],
  ['Strength','Next<br>track.','upper-arm','Skip a song between reps.',142,1],
  ['Voice','Hands<br>free.','training-tablet','Choose a cue to change the music.',110,0],
  ['Intervals','Tap it<br>out.','wrist-run','Tap along to set a new tempo.',128,1],
  ['Recovery','Breathe<br>out.','meadow-seated','Ease into a slower rhythm.',78,2]
 ];
 const ring=`<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" pathLength="100"/><circle class="progress" cx="100" cy="100" r="96" pathLength="100"/></svg>`;
 const controls=[
  `<label class="wavepad"><span class="wave-info"><span class="mono">Track tempo</span><span class="mono"><strong>120</strong> BPM</span></span><span class="waver"><canvas></canvas><input type="range" min="76" max="168" value="120" aria-label="Track tempo in beats per minute"></span></label>`,
  `<div class="flick"><button class="nudge" aria-label="Previous mix">←</button><button class="sleeves" aria-label="Next mix">${[0,1,2].map(i=>`<img alt="" draggable="false" src="${ctx.asset('sleeve'+i)}">`).join('')}</button><button class="nudge" aria-label="Next mix">→</button></div><div class="mixread mono" aria-live="polite"></div>`,
  `<div class="cuebar"><span class="signal" aria-hidden="true">${'<i></i>'.repeat(23)}</span><output class="mono">Steady · 110 BPM</output></div><div class="cues">${['Faster','Slow down','Skip track'].map(c=>`<button>“${c}”</button>`).join('')}</div>`,
  `<button class="round tap" aria-label="Tap to set tempo">${ring}<span class="mono">Tap</span><strong>128</strong><span class="mono">BPM</span></button>`,
  `<button class="round breathe" aria-label="Pause breathing guide">${ring}<span class="mono">04</span><strong>Inhale</strong><span class="mono">Pause</span></button>`
 ];
 stage.innerHTML=`<div class="rail">${data.map(([label,title,bg,subtitle],i)=>`<article class="poster poster${i}">
 <img class="scenePhoto" src="${ctx.asset(bg)}" alt="" draggable="false">
 <div class="sceneOverlay"></div>
 <button class="openScene" aria-label="Open ${label}"><span class="mono">0${i+1}</span><span>${label}</span><span class="openMark"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg></span></button>
 <div class="liveScene"><div class="scene-meta mono"><span class="beacon"></span>0${i+1} &nbsp; / &nbsp; ${label}</div>
 <h1>${title}</h1><p>${subtitle}</p><div class="sceneControl">${controls[i]}</div></div>
 </article>`).join('')}</div>`;
 const rail=stage.firstElementChild,items=[...rail.children];
 let active=-1,frame,last=0,initial=true,draw=false,lastTap=0,taps=[],chosen=1,breathing=true,age=0;
 const $=(s)=>stage.querySelector(s),wave=$('.waver canvas'),range=$('.waver input'),g=wave.getContext('2d');
 const mixNames=['Workout','Cardio','Recovery'],rates=[116,148,84];
 if(carry&&start===1)chosen=carry.track;
 if(carry&&start===0){
   range.value=carry.tempo;
   data[0][4]=carry.tempo;data[0][5]=carry.track;
   $('.wave-info strong').textContent=carry.tempo;
 }
 const tap=$('.tap'),breath=$('.breathe');
 const loop=(t)=>{
   frame=requestAnimationFrame(loop);
   const dt=Math.min(.06,(t-last)/1000);
   if(!ctx.running()||dt<1/46){if(!ctx.running())last=t;return}
   last=t;
   const phase=ctx.phase();
   if(!ctx.reduced)items[active].style.setProperty('--kick',Math.pow(1-phase,4).toFixed(3));
   if(active===0&&(!ctx.reduced||draw)){drawWave(t);draw=false}
   if(active===2&&!ctx.reduced)bars.forEach((el,k)=>el.style.transform=`scaleY(${.1+(.86-.03*Math.abs(k-11))*Math.abs(Math.sin(t*.005+k*33)*Math.cos(k*.43+t*.003))*(1.4-.85*phase)})`);
   if(active===4&&breathing){
     age=(age+dt)%10;
     const inside=age<4,f=inside?age/4:(10-age)/6;
     const a=Math.ceil((inside?4:10)-age);
     if(!ctx.reduced){breath.style.setProperty('--f',(.5-.5*Math.cos(f*Math.PI)).toFixed(3));breath.querySelector('.progress').style.strokeDashoffset=100-age*10}
     const state=inside?'Inhale':'Exhale';
     if(breath.querySelector('strong').textContent!==state)breath.querySelector('strong').textContent=state;
     if(breath.querySelector('span').textContent!=='0'+a)breath.querySelector('span').textContent='0'+a;
   }
 };
 function drawWave(t){
   const {width:w,height:h}=wave;if(!w||!h)return;
   const r=(range.value-76)/92,c=ctx.reduced?0:t*.0027,p=w*r,step=w/109;
   g.clearRect(0,0,w,h);g.lineCap='round';g.lineWidth=step*.51;
   for(let i=0;i<109;i++){
    const x=(i+.5)*step,q=x/w;
    const tone=Math.abs(.5*Math.sin(c+q*28)+.24*Math.cos(q*60-c)+.24*Math.sin(q*18-c*.7));
    const peak=.07+(.26+tone*.62)*(.28+.7*Math.abs(Math.sin((i+4)*8.47)))+Math.exp(-Math.abs(x-p)/w*20)*.14;
    g.strokeStyle=x<=p?'#ff944a':'#ffefdc9e';
    g.beginPath();g.moveTo(x,h*.5-h*.39*peak);g.lineTo(x,h*.5+h*.39*peak);g.stroke();
   }
   const head=Math.min(w-6,Math.max(6,p));
   g.fillStyle='#fff3e2';g.fillRect(head-1.6,5,3.2,h-11);g.beginPath();g.arc(head,7,5.8,0,Math.PI*2);g.fill();
 }
 const bars=[...stage.querySelectorAll('.signal i')];
 function resize(){
   const w=stage.clientWidth,h=stage.clientHeight;
   const mobile=w<800,gap=mobile?8:Math.min(22,w*.009),pw=mobile?w*.095:(w-gap*2)*.201,main=w-gap*2-pw*2;
   const shift=Math.max(0,Math.min(2,active-1))*(pw+gap);
   rail.style.cssText=`--gap:${gap}px;--panel:${pw}px;--main:${main}px;transform:translate3d(${-shift}px,0,0);`;
   const dpr=Math.min(devicePixelRatio,2);wave.width=Math.round(wave.clientWidth*dpr);wave.height=Math.round(wave.clientHeight*dpr);draw=true;
 }
 function select(next){
   active=next;
   for(const [i,it] of items.entries()){
     it.classList.toggle('active',i===next);
     it.querySelector('.openScene').inert=i===next;
     it.querySelector('.liveScene').inert=i!==next;
     const visible=i>=Math.max(0,Math.min(2,next-1))&&i<Math.max(0,Math.min(2,next-1))+3;
     it.inert=!visible;
     it.style.setProperty('--mx',0);it.style.setProperty('--my',0);
   }
   ctx.set(data[next][4],data[next][5]);resize();
   if(next===1)changeSong(0);
   if(next===3){lastTap=0;taps=[];tap.querySelector('span').textContent='Tap'}
   if(initial){rail.classList.add('ready');initial=false}
 }
 items.forEach((item,i)=>{const btn=item.querySelector('.openScene');btn.onclick=()=>{if(!swiped)ctx.choose(i)}});
 range.oninput=()=>{ctx.set(+range.value,data[0][5]);data[0][4]=+range.value;$('.wave-info strong').textContent=range.value;draw=true};
 function changeSong(d){
  chosen=(chosen+d+3)%3;
  [...$('.sleeves').children].forEach((el,i)=>el.dataset.z=(i-chosen+3)%3);
  $('.mixread').textContent=`0${chosen+1} / ${mixNames[chosen]} · ${rates[chosen]} BPM`;
  ctx.set(rates[chosen],chosen);
 }
 const sleeve=$('.sleeves');
 const flick=[...stage.querySelectorAll('.nudge')];flick[0].onclick=()=>changeSong(-1);flick[1].onclick=()=>changeSong(1);
 let sx=0,dragged=false;
 sleeve.onpointerdown=e=>{dragged=false;sx=e.clientX;sleeve.setPointerCapture(e.pointerId)};
 sleeve.onpointerup=e=>{if(Math.abs(e.clientX-sx)>14){dragged=true;changeSong(e.clientX>sx?-1:1)}};
 sleeve.onclick=e=>{if(!dragged||e.detail===0)changeSong(1);dragged=false};
 $('.cues').onclick=e=>{
   if(!e.target.matches('button'))return;
   const k=[...e.currentTarget.children].indexOf(e.target);
   ctx.set(k===2?ctx.tempo:k===1?86:148,k===2?(ctx.track+1)%3:k===1?2:1);
   data[2][4]=ctx.tempo;data[2][5]=ctx.track;
   $('.cuebar output').textContent=`${k===2?'Track 0'+(ctx.track+1):k===1?'Recovery':'Strong beat'} · ${ctx.tempo} BPM`;
   for(const b of e.currentTarget.children)b.setAttribute('aria-pressed',b===e.target);
 };
 tap.onclick=()=>{
   const t=performance.now(),delta=t-lastTap;
   if(delta<180)return;
   if(lastTap&&delta<1750){
    taps.push(delta);if(taps.length>5)taps.shift();
    const guess=Math.round(60000*taps.length/taps.reduce((a,b)=>a+b));
    ctx.set(guess,1);data[3][4]=ctx.tempo;tap.querySelector('strong').textContent=ctx.tempo;
    tap.querySelector('span').textContent=guess===ctx.tempo?'Synced':guess<76?'Min':'Max';
   }else{taps=[];tap.querySelector('span').textContent='Again'}
   lastTap=t;
   if(!ctx.reduced)tap.animate([{scale:'.9'},{scale:'1'}],{duration:220});
 };
 breath.onclick=()=>{breathing=!breathing;breath.lastElementChild.textContent=breathing?'Pause':'Resume';breath.setAttribute('aria-label',breathing?'Pause breathing guide':'Resume breathing guide')};
 let swiped=false,startPt;
 rail.onpointerdown=e=>{
  swiped=false;startPt=null;
  if(e.target.closest('.sceneControl'))return;
  startPt={x:e.clientX,y:e.clientY};
 };
 rail.onpointerup=e=>{
  if(!startPt)return;
  const dx=e.clientX-startPt.x,dy=e.clientY-startPt.y;
  startPt=null;
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;ctx.choose(active+(dx<0?1:-1))}
 };
 rail.onpointercancel=()=>{startPt=null};
 rail.onpointermove=e=>{
  if(ctx.reduced||e.pointerType!=='mouse')return;
  const el=items[active],r=el.getBoundingClientRect();
  el.style.setProperty('--mx',Math.min(.5,Math.max(-.5,(e.clientX-r.left)/r.width-.5)));
  el.style.setProperty('--my',Math.min(.5,Math.max(-.5,(e.clientY-r.top)/r.height-.5)));
 };
 rail.onpointerleave=()=>{items[active].style.setProperty('--mx',0);items[active].style.setProperty('--my',0)};
 let wheel=0;rail.addEventListener('wheel',e=>{
   if(e.ctrlKey)return;
   if(Math.abs(e.deltaX)>22&&Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.4&&performance.now()-wheel>550){wheel=performance.now();ctx.choose(active+Math.sign(e.deltaX))}
 },{passive:true});
 select(start);
 const ro=new ResizeObserver(resize);ro.observe(stage);ro.observe(wave);
 frame=requestAnimationFrame(loop);
 return {select,get active(){return active},unmount(){cancelAnimationFrame(frame);ro.disconnect()}};
};

window.mountPulse=(stage,ctx)=>{
 const $=s=>stage.querySelector(s),all=s=>[...stage.querySelectorAll(s)];
 const device=(id,cls='')=>`<div class="phone ${cls}"><i class="side"></i><div class="glass"><img class="screen" draggable="false" src="${ctx.asset(id)}" alt="F.L.O.W. prototype"><span class="island"></span></div></div>`;
 const play=`<button class="play" aria-label="Toggle preview music"><svg viewBox="0 0 24 24"><path class="playTriangle" d="M7 4 20 12 7 20Z"/><path class="playPause" d="M7 5V19M17 5V19"/></svg></button>`;

 let frame,observer,dead=false;
 const begin=fn=>{
   let t0=performance.now(),last=-1;
   const run=t=>{if(dead)return;
    if(ctx.running()&&t-last>22){last=t;fn(ctx.reduced?0:(t-t0)/1000)}
    if(!ctx.reduced)frame=requestAnimationFrame(run)
   };run(t0);
 };
 function resizeCanvas(canvas,paint){
    const g=canvas.getContext('2d');
    const update=()=>{
     const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(1.65,devicePixelRatio);
     if(!w||!h)return;
     canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);g.setTransform(dpr,0,0,dpr,0,0);paint(g,w,h,0);
    };
    observer=new ResizeObserver(update);observer.observe(canvas);update();
    begin(t=>paint(g,canvas.clientWidth,canvas.clientHeight,t));
    return update;
 }
function performanceView(){
   
   stage.innerHTML=`<div class="pulse mode">
      <canvas aria-hidden="true"></canvas>
      <div class="pulseHeading"><div class="eyebrow mono">Heart rate matching</div><h1>Follow<br>the beat.</h1></div>
      <div class="read"><span class="mono">Simulated heart rate</span><div><b>138</b><span>BPM</span></div></div>
      <div class="match">${device(34)}<div class="readout"><div class="mono">Heart rate</div><strong>138</strong> BPM<svg viewBox="0 0 125 40"><path d="M1 28H26L31 25 34 28H44L49 30 53 16 58 36 63 2 68 33 74 27 81 28 85 23 89 28 124 28"/></svg></div></div>
      <div class="mixer">${play}<label><span class="mono"><span>Recovery</span><span>Steady</span><span>Sprint</span></span><input aria-label="Simulated heart rate" min="90" max="180" type="range" value="138"></label><div class="tempo"><span class="mono">Track tempo</span><div><b>124</b> BPM</div></div></div>
    </div>`;
   // Keep the value printed in the artboard in sync with the floating widget.
   $('.glass').insertAdjacentHTML('beforeend','<span class="hrMatch"></span><div class="pulse-now"></div><div class="pulse-mix"><img class="next-cover" alt=""><img class="front-cover" alt=""><span></span></div>');
   let power=.53;
   // All 37 lines share the same three waves. Rotate one sample per column
   // by each line's fixed phase instead of repeating the trig at every point.
   const lines=Array.from({length:37},(_,j)=>{
     const a=j/36;
     return {
       offset:(a-.5)*.54,
       s1:.77*Math.cos(a*3.8),c1:-.77*Math.sin(a*3.8),
       s2:-.49*Math.sin(a*2.8),c2:.49*Math.cos(a*2.8),
       s3:.12*Math.cos(a*1.7),c3:-.12*Math.sin(a*1.7),
       color:`rgba(255,${Math.round(72+a*120)},${Math.round(20+a*90)},${.18+.55*a*a})`
     };
   });
   let lastWidth=0,columns=[];
   const draw=resizeCanvas($('canvas'),(g,w,h,t)=>{
     if(!w||!h)return;
     g.clearRect(0,0,w,h);
     const amp=h*(.06+.18*power),phase=ctx.reduced?0:ctx.phase();
     const cy=h*(w<770?.56:.545),beat=1+.15*Math.pow(1-phase,6);
     if(w!==lastWidth){
       lastWidth=w;
       const step=Math.max(3,Math.floor(w/380));
       columns=[];
       for(let i=0;i<=w+step;i+=step){
         const x=i/w,envelope=.12+Math.exp(-Math.pow((x-.59)*4.4,2))+.32*Math.exp(-Math.pow((x-.09)*7,2));
         columns.push({i,x,envelope,s1:0,c1:0,s2:0,c2:0,s3:0,c3:0});
       }
     }
     for(const col of columns){
       const b=t*.78+(power+1)*col.x*7,k=amp*col.envelope*beat;
       col.s1=k*Math.sin(b);col.c1=k*Math.cos(b);
       col.s2=k*Math.sin(b*1.7);col.c2=k*Math.cos(b*1.7);
       col.s3=k*Math.sin(b*3);col.c3=k*Math.cos(b*3);
     }
     for(let j=0;j<lines.length;j++){
       const line=lines[j],y0=cy+line.offset*amp;
       g.beginPath();
       for(const col of columns){
         const y=y0+col.s1*line.s1+col.c1*line.c1+col.s2*line.s2+col.c2*line.c2+col.s3*line.s3+col.c3*line.c3;
         if(!col.i)g.moveTo(0,y);else g.lineTo(col.i,y);
       }
       g.strokeStyle=line.color;g.lineWidth=j===35?2:1;g.stroke();
     }
   });
   const r=$('input');
   r.value=ctx.hr;
   r.oninput=()=>{
    const hr=Number(r.value);power=(hr-90)/90;
    const beat=Math.round(76+power*92);
    ctx.setHeart(hr);
    $('.read b').textContent=$('.readout strong').textContent=$('.hrMatch').textContent=hr;
    $('.tempo b').textContent=beat;
    r.style.setProperty('--e',power*100+'%');
    $('.readout').style.setProperty('--freq',60/hr+'s');
    if(ctx.reduced)draw();
   };r.oninput();
 }
 
 performanceView();
 return {unmount(){dead=true;cancelAnimationFrame(frame);observer.disconnect()}};
};
// Layer positions use the original 393 x 852 artboard. Atlas crops use its 2x pixel grid.
window.mountInside = function(stage,ctx) {
  const groups=[
    {name:'Training time',hint:'Start your session and check elapsed time between sets.',x:13,y:68,w:367,h:105,z:262,lift:-86,parts:[[204,94,498,184,16,74],[788,0,84,86,37,99],[0,94,202,96,156,92],[704,94,98,96,300,96],[804,94,38,38,359,70]]},
    {name:'Heart rate',hint:'Try “Match my heart rate” in Voice control.',x:11,y:179,w:371,h:150,z:490,lift:2,parts:[[230,280,438,142,16,184],[0,280,228,98,110,195],[670,280,128,128,245,188],[800,280,128,128,317,188],[0,424,128,128,16,261],[130,424,138,116,88,266],[432,424,436,116,163,266],[270,424,160,70,288,278]]},
    {name:'Now playing',hint:'Ask to skip a song or change the beat.',x:8,y:329,w:377,h:119,z:350,lift:30,parts:[]},
    {name:'Playlists',hint:'Try a voice command to switch between Workout, Cardio and Recovery.',x:15,y:448,w:370,h:262,z:512,lift:98,parts:[[0,818,398,398,21,475]]},
    {name:'Voice control',hint:'Keep your hands on the weights. Ask for a stronger beat or a slower song.',x:130,y:714,w:133,h:121,z:330,lift:142,parts:[[689,1238,328,262,115,710]]}
  ];
  const part=([sx,sy,sw,sh,x,y],box={x:0,y:0})=>`<i class="lx-crop" style="left:${x-box.x}px;top:${y-box.y}px;width:${sw/2}px;height:${sh/2}px;background-position:${-sx/2}px ${-sy/2}px"></i>`;
  const num=i=>'0'+(i+1);
  const layer=(g,i)=>`<button type="button" class="lx-part" aria-label="${g.name}" style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px" data-index="${i}" tabindex="-1">${g.parts.map(p=>part(p,g)).join('')}<b></b></button>`;
  const commands=[
    ['Play music with a strong beat.','Strong beat',148,1,130],
    ['Play something more relaxing.','Relaxing',84,2,-15],
    ['Match my heart rate.','Heart rate',null,null,70],
    ['Skip the current song.','Track skipped',126,null,-8]
  ];
  stage.innerHTML=`<div class="lx-study">
    <section class="lx-intro"><div class="lx-top"><div class="lx-marker">Workout mode</div><button type="button" class="lx-open" aria-expanded="false">Voice control ↗</button></div><h2>Inside<br> F.L.O.W.</h2></section>
    <div class="lx-engine">
      <div class="lx-figure">
        <div class="lx-phone">
          <div class="lx-case"></div><div class="lx-side"></div>
          <div class="lx-face">${part([0,0,786,92,0,5])}<b></b><u></u><div class="lx-stencil">${groups.map(g=>`<i style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px"></i>`).join('')}</div></div>
          ${groups.map(layer).join('')}
        </div>
      </div>
      <svg aria-hidden="true" class="lx-guides">${groups.map(()=>'<path/>').join('')}<path class="lx-arrow"/></svg>
      <div class="lx-tabs" role="group" aria-label="Inspect a component">${groups.map((g,i)=>`<button type="button" data-index="${i}" aria-label="${g.name}">${num(i)}</button>`).join('')}</div>
    </div>
    <section class="lx-info" aria-live="polite" aria-atomic="true">
        <div class="lx-counter"></div><h3></h3><p><strong></strong><span></span></p>
    </section>
    <div class="lx-control"><div class="lx-track"><input type="range" min="0" max="100" step="1" value="88" aria-label="Layer separation"></div>
    <button type="button" data-level="0">Assembled</button><span aria-hidden="true">&#8596; Drag</span><button type="button" data-level="100">Exploded</button></div>
    <section class="lx-voice" aria-label="Voice control" inert>
      <button type="button" class="lx-back">← All components</button>
      <div class="lx-label">Voice control &nbsp;/&nbsp; Tap to simulate</div>
      <h2>Just say it.</h2>
      <div class="lx-commands">${commands.map(([text],i)=>`<button type="button" data-cmd="${i}" aria-pressed="false"><small>${num(i)}</small><span>“${text}”</span><i aria-hidden="true">↗</i></button>`).join('')}</div>
      <div class="lx-ball"><canvas aria-hidden="true"></canvas><div class="lx-core"></div>
        <output aria-live="polite" aria-atomic="true"><strong>Choose a command</strong><span></span></output>
      </div>
    </section>
  </div>`;
  const root=stage.firstElementChild, q=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
  const engine=q('.lx-engine'),figure=q('.lx-figure'),phone=q('.lx-phone'),slider=q('input'),parts=all('.lx-part'),tabs=all('.lx-tabs button'),paths=all('path'),marks=all('.lx-part b');
  const voice=q('.lx-voice'),open=q('.lx-open'),back=q('.lx-back'),canvas=q('canvas'),g=canvas.getContext('2d');
  const panels=[q('.lx-intro'),q('.lx-info'),q('.lx-control'),engine];
  const mixes=['Workout','Cardio','Recovery'];
  parts[1].insertAdjacentHTML('beforeend','<span class="lx-pulse"></span>');
  parts[2].insertAdjacentHTML('beforeend','<span class="lx-now"><img alt=""><span><small>Selected mix</small><strong></strong></span></span>');
  parts[3].insertAdjacentHTML('beforeend','<img class="lx-next" draggable="false" alt=""><img class="lx-album" draggable="false" alt=""><span class="lx-mix"></span>');
  let lastTrack=-1;
  const stop=new AbortController(),on=(node,event,fn)=>node.addEventListener(event,fn,{signal:stop.signal});
  let entry=1,picked=1,spread=.88,goal=.88,tx=0,ty=0,x=0,y=0,raf,drag,w,h,unit;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function sync(){
    const mix=mixes[ctx.track]+' · '+ctx.tempo+' BPM';
    const status=picked===1?ctx.hr+' BPM · Simulated':picked===2?mix:'';
    const info=q('.lx-info strong');
    if(info.textContent!==status)info.textContent=status;
    if(q('.lx-pulse').textContent!==String(ctx.hr))q('.lx-pulse').textContent=ctx.hr;
    if(q('.lx-now strong').textContent!==mix)q('.lx-now strong').textContent=mix;
    if(lastTrack!==ctx.track){
      const src=ctx.asset('sleeve'+ctx.track);
      q('.lx-now img').src=src;
      q('.lx-album').src=src;
      q('.lx-next').src=ctx.asset('sleeve'+(ctx.track+1)%3);
      q('.lx-mix').textContent=mixes[ctx.track];
      if(lastTrack!==-1&&ctx.running()&&!ctx.reduced)q('.lx-album').animate(
        [{opacity:.3,transform:'translateX(42px) rotate(7deg)'},{opacity:1,transform:'none'}],
        {duration:360,easing:'cubic-bezier(.18,.75,.27,1)'});
      lastTrack=ctx.track;
    }
    if(q('output span').textContent && q('output span').textContent!==mix){
      q('output strong').textContent='Choose a command';
      q('output span').textContent='';
      all('[data-cmd]').forEach(b=>b.setAttribute('aria-pressed','false'));
    }
  }
  function select(i){
    picked=i;
    q('.lx-counter').textContent='PART '+num(i)+' / 05';
    q('h3').textContent=groups[i].name;
    q('.lx-info p span').textContent=groups[i].hint;
    sync();
    tabs.forEach((el,j)=>{for(const b of [el,parts[j]]) b.setAttribute('aria-pressed',String(j===i));});
    kick();
  }
  function set(v){
    goal=clamp(v);slider.value=Math.round(goal*100);
    slider.setAttribute('aria-valuetext',slider.value+'% separated');
    q('.lx-track').style.setProperty('--value',slider.value+'%');
    kick();
  }
  function update(){
    raf=0;
    if(!unit)return;
    const speed=ctx.reduced?1:.21;
    spread+=(goal-spread)*speed;x+=(tx-x)*speed;y+=(ty-y)*speed;
    const a=spread*entry;
    phone.style.transform=`translate3d(${-160*a}px,${-28*a}px,0) rotateZ(${-6*a}deg) rotateX(${8*a+y*3}deg) rotateY(${39*a+x*4}deg)`;
    root.style.setProperty('--op',a);
    parts.forEach((el,i)=>{
      const g=groups[i];
      el.style.transform=`translate3d(0,${g.lift*a}px,${1+g.z*a}px)`;
    });
    const r=engine.getBoundingClientRect();
    // Read every anchor before moving labels and updating their SVG connectors.
    const boxes=marks.map(mark=>mark.getBoundingClientRect());
    boxes.forEach((b,i)=>{
      const ax=(b.left-r.left)*w/r.width,ay=(b.top-r.top)*h/r.height;
      const cy=clamp(ay,18,h-18),cx=Math.min(w-22,ax+Math.max(72,w*.225));
      const path=paths[i];
      tabs[i].style.transform='translate('+cx+'px,'+cy+'px)';
      path.setAttribute('d',`M ${ax} ${ay} L ${cx-18} ${cy}`);
      path.classList.toggle('lx-chosen',i===picked);
      if(i===picked)paths.at(-1).setAttribute('d',`M${ax} ${ay}h.1`);
    });
    if(Math.abs(goal-spread)+Math.abs(x-tx)+Math.abs(y-ty)>.0008)kick();
  }
  function kick(){if(!raf)raf=requestAnimationFrame(update)}
  function resize(){
    w=engine.clientWidth;h=engine.clientHeight;
    unit=Math.min((h-38)/1060,(w-58)/825);
    figure.style.transform='scale('+unit+')';
    kick();
  }
  on(slider,'input',()=>set(+slider.value/100));
  all('[data-level]').forEach(b=>on(b,'click',()=>set(+b.dataset.level/100)));
  let speaking=false,previous=1,returnFocus,frame,tone=0,born=-5000,last=0,size=0;
  function draw(time){
    if(!size)return;
    const t=ctx.reduced?0:time/1000,pop=ctx.reduced?0:Math.max(0,1-(time-born)/950);
    g.clearRect(0,0,size,size);
    g.globalCompositeOperation='lighter';
    for(let j=0;j<49;j++){
      const f=j/48;
      g.beginPath();
      for(let k=0;k<=165;k++){
        const angle=2*Math.PI*k/165;
        const r=size*(.276+.068*Math.sin(4*angle-t*1.32+f*3)*Math.cos(t*.77+angle*2+f)+.11*(f-.42)+.05*Math.sin(3*angle-t*.75+3*f)+.075*pop);
        g.lineTo(size*.5+Math.cos(angle)*r,size*.5+Math.sin(angle)*r);
      }
      g.closePath();g.strokeStyle=`hsla(${180+f*180+Math.cos(t*.8)*25+tone},95%,63%,${.31+.15*pop})`;g.lineWidth=1;g.stroke();
    }
  }
  function animate(t){
    if(!speaking||stop.signal.aborted||ctx.reduced)return;
    if(ctx.running()&&t-last>22){draw(t);last=t}
    frame=requestAnimationFrame(animate);
  }
  const orbObserver=new ResizeObserver(()=>{
    size=canvas.clientWidth;
    if(!size)return;
    const dpr=Math.min(1.65,devicePixelRatio);
    canvas.width=canvas.height=Math.round(size*dpr);g.setTransform(dpr,0,0,dpr,0,0);
    draw(performance.now());
  });
  function toggleVoice(active,trigger){
    if(active===speaking)return;
    const origin=active&&!ctx.reduced?parts[4].getBoundingClientRect():null;
    speaking=active;
    if(active){previous=picked;returnFocus=trigger;tx=ty=0;drag=null}
    select(active?4:previous);
    root.classList.toggle('lx-speaking',active);
    open.setAttribute('aria-expanded',String(active));
    panels.forEach(panel=>panel.inert=active);
    voice.inert=!active;
    if(active){
      orbObserver.observe(canvas);
      if(origin){
        const ball=q('.lx-ball'),end=ball.getBoundingClientRect();
        const dx=(origin.left+origin.width/2)-(end.left+end.width/2);
        const dy=(origin.top+origin.height/2)-(end.top+end.height/2);
        ball.animate([{transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+Math.min(.5,origin.width/end.width)+')'},
          {transform:'translate(-50%,-50%) scale(1)'}],{duration:700,easing:'cubic-bezier(.3,.05,.14,1)'});
      }
      frame=requestAnimationFrame(animate);
      back.focus({preventScroll:true});
    }else{
      orbObserver.disconnect();cancelAnimationFrame(frame);
      returnFocus.focus({preventScroll:true});
    }
  }
  on(open,'click',()=>toggleVoice(true,open));
  on(back,'click',()=>toggleVoice(false));
  on(root,'keydown',ev=>{if(speaking&&ev.key==='Escape'){ev.stopPropagation();toggleVoice(false)}});
  on(q('.lx-commands'),'click',ev=>{
    const btn=ev.target.closest('button');
    if(!btn)return;
    const i=+btn.dataset.cmd,[,label,bpm,track,hue]=commands[i];
    const data=i===2?ctx.match():{bpm,track:track??(ctx.track+1)%3};
    ctx.set(data.bpm,data.track);
    tone=hue;born=performance.now();
    all('[data-cmd]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    q('output strong').textContent=i===2?'Matched to '+data.hr+' bpm':label;
    const playing=mixes[data.track]+' · '+data.bpm+' BPM';
    q('output span').textContent=playing;
    sync();
    if(!ctx.reduced)q('.lx-core').animate([{scale:1},{scale:1.25},{scale:1}],{duration:650});
    else draw(born);
  });
  const inspect=i=>i===4?toggleVoice(true,tabs[4]):select(i);
  tabs.forEach((b,i)=>on(b,'click',()=>inspect(i)));
  on(engine,'pointerdown',ev=>{
    if(ev.button!==0||ev.target.closest('.lx-tabs'))return;
    drag={x:ev.clientX,y:ev.clientY,from:goal,n:ev.target.closest('.lx-part')?.dataset.index,id:ev.pointerId};
    engine.setPointerCapture(ev.pointerId);
  });
  on(engine,'pointermove',ev=>{
    if(drag&&ev.pointerId===drag.id){
      const d=ev.clientX-drag.x;
      if(drag.moved||Math.abs(d)>4){drag.moved=true;set(drag.from+d/(unit*490))}
    }else if(ev.pointerType==='mouse'&&!ctx.reduced){
      const r=engine.getBoundingClientRect();tx=clamp((ev.clientX-r.left)/w*2-1,-1,1);ty=clamp(1-(ev.clientY-r.top)/h*2,-1,1);kick();
    }
  });
  on(engine,'pointerup',ev=>{
    if(!drag||drag.id!==ev.pointerId)return;
    if(!drag.moved&&drag.n!=null)inspect(+drag.n);
    drag=null;
  });
  on(engine,'lostpointercapture',()=>{drag=null});
  on(engine,'pointerleave',()=>{tx=ty=0;kick()});
  on(engine,'click',ev=>{if(ev.detail===0&&ev.target.matches('.lx-part'))inspect(+ev.target.dataset.index)});
  const observer=new ResizeObserver(resize);
  observer.observe(engine);resize();select(1);set(.88);
  return {sync,get unit(){return unit},reveal(t){if(entry!==t){entry=t;kick()}},unmount(){observer.disconnect();orbObserver.disconnect();stop.abort();cancelAnimationFrame(raf);cancelAnimationFrame(frame)}};
};

(() => {
  const base = new URL('../',document.currentScript.src);
  const galleryPath = 'images/wearable-gallery/';
  const media = {wrist:galleryPath, 'wrist-run':galleryPath, 'upper-arm':galleryPath, 'training-tablet':galleryPath,
    'meadow-seated':'textures/outdoor/', 34:'phone-screen-art/prototype/'};
  const music = window.FlowMusic;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const chapters = new Map();
  const labels = ['Running', 'Strength', 'Voice', 'Intervals', 'Recovery'];
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  const audio = `<button class="listen" aria-pressed="false" aria-label="Play sample music"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4m4-7v10m5-14v18m5-15v12m4-8v4"/></svg><span>Listen</span></button>`;
  const seek = (to,title) => `<button class="seek" data-to="${to}">${title}${arrow}</button>`;
  const scenes = `<div class="scenes" role="group" aria-label="Workout scenes">
    ${labels.map((label,i)=>`<button data-scene="${i}" aria-label="${label}"><small>0${i+1}</small><span>${label}</span></button>`).join('')}
    </div>`;
  const bars = {
    gallery: audio + scenes + seek('product','Heart rate'),
    pulse: '<span class="hint">Drag to simulate a pulse</span>' + seek('flow-inside','Inside F.L.O.W.'),
    inside: audio + '<span class="hint">Drag the layers or choose a number</span>' + seek('product','Heart rate')
  };
  let owner, tempo=120, track=0, hr=138, playing=false, playId=0;
  function match(){
    const power = (hr-90)/90;
    return {hr, bpm:Math.round(76+power*92), track:power>.73?1:power<.29?2:0};
  }
  function apply(bpm,id){
    tempo=Math.round(Math.max(76,Math.min(168,bpm)));
    track=id;
    music.setTempo(tempo);
    music.setTrack(id);
    chapters.get('inside')?.widget?.sync();
  }
  function paintSound(){
    for (const {root} of chapters.values()) {
      root.querySelector('.frame').classList.toggle('sounding',playing);
      const btn=root.querySelector('.listen,.play');
      if(!btn)continue;
      btn.setAttribute('aria-pressed',playing);
      btn.setAttribute('aria-label',playing?'Mute sample music':'Play sample music');
      if(btn.matches('.listen'))btn.querySelector('span').textContent=playing?'Mute':'Listen';
    }
  }
  async function sound(on){
    const key=++playId;
    playing=on;
    paintSound();
    if(!on){music.stop();return}
    try{await music.play();if(!playing)music.stop()}
    catch{
      if(key!==playId)return;
      sound(false);
      const msg=owner.root.querySelector('.feedback');
      msg.textContent='Tap again to play the sample.';
      setTimeout(()=>msg.textContent='',3000);
    }
  }
  // Each panel remembers its own controls. Only the foreground one conducts the music.
  function activate(panel){
    if(owner===panel)return;
    owner=panel;
    if(panel.kind==='inside'){
      panel.widget?.sync();
    }else if(panel.value){
      apply(panel.value.bpm,panel.value.track);
    }
  }
  function inputs(panel){
    const {root}=panel;
    root.addEventListener('click',e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      if(btn.dataset.to){
        const dest=document.getElementById(btn.dataset.to);
        navigate(dest);
      }
      if(btn.dataset.scene)panel.ctx.choose(+btn.dataset.scene);
      if(btn.matches('.listen,.play'))panel.ctx.soundToggle();
    });
    root.addEventListener('keydown',e=>{
      if(e.target.matches('input,button')&&/^(Arrow|Home|End|Page| )/.test(e.key))e.stopPropagation();
    });
    root.addEventListener('pointerdown',()=>activate(panel),{capture:true});
    root.addEventListener('focusin',()=>activate(panel));
    // Let the site's scroll controller keep vertical gestures, including over the phone.
    let gesture, lastSwipe=-Infinity;
    root.addEventListener('touchstart',e=>{
      const t=e.touches[0];
      gesture=e.touches.length!==1?null:{x:t.clientX,y:t.clientY,button:e.target.closest('button'),
        range:!!e.target.closest('input[type="range"]'),quick:e.timeStamp-lastSwipe<130};
      if(gesture?.range)e.stopPropagation();
    },{passive:true});
    root.addEventListener('touchmove',e=>{
      if(!gesture)return;
      const dx=Math.abs(e.touches[0].clientX-gesture.x),dy=Math.abs(e.touches[0].clientY-gesture.y);
      if(!gesture.axis&&Math.max(dx,dy)>5)gesture.axis=dx>dy*1.25?'x':'y';
      if(gesture.range||gesture.axis==='x')e.stopPropagation();
    },{passive:true});
    root.addEventListener('touchend',e=>{
      const g=gesture;gesture=null;
      if(!g)return;
      const t=e.changedTouches[0], dx=Math.abs(t.clientX-g.x),dy=Math.abs(t.clientY-g.y);
      if(g.range)e.stopPropagation();
      if(g.axis==='x'&&dx>16)lastSwipe=e.timeStamp;
      if(g.quick&&g.button&&e.cancelable&&!e.touches.length&&Math.hypot(dx,dy)<9){
        e.preventDefault();g.button.click();
      }
    },{passive:false});
    root.addEventListener('touchcancel',()=>gesture=null);
    root.addEventListener('mousedown',e=>{if(e.target.closest('input[type="range"]'))e.stopPropagation()});
  }
  function mount(panel){
    const {root,stage,kind}=panel;
    const mark=i=>root.querySelectorAll('[data-scene]').forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i));
    const ctx=panel.ctx={
      asset:name=>new URL((media[name]||'flow/assets/')+name+'.webp',base).href,
      get reduced(){return reduced.matches},get sound(){return playing},
      get hr(){return hr},get tempo(){return tempo},get track(){return track},
      phase(){return playing?music.phase():(performance.now()/60000*tempo)%1},
      set(bpm,n=track){
        panel.value={bpm,track:n};
        if(owner===panel)apply(bpm,n);
      },
      match,
      setHeart(value){
        hr=value;
        const m=match();
        this.set(m.bpm,m.track);
        const tile=stage.querySelector('.pulse-mix');
        if(tile.dataset.track!==String(m.track)){
          tile.dataset.track=m.track;
          tile.querySelector('span').textContent=['Workout','Cardio','Recovery'][m.track];
          tile.querySelector('.next-cover').src=this.asset('sleeve'+(m.track+1)%3);
          tile.querySelector('.front-cover').src=this.asset('sleeve'+m.track);
        }
        stage.querySelector('.pulse-now').textContent=m.bpm+' BPM';
      },
      soundToggle(){activate(panel);sound(!playing)},
      choose(i){
        activate(panel);
        const next=(i+labels.length)%labels.length;
        pickScene(next);panel.widget.select(next);mark(next);
      },
      running(){return panel.visible&&!document.hidden&&!(kind==='pulse'&&prior>=.64)}
    };
    inputs(panel);
    if(kind==='gallery'){
      panel.widget=window.mountGallery(stage,0,ctx);
      panel.mark=mark;mark(0);
    }else if(kind==='pulse'){
      panel.widget=window.mountPulse(stage,ctx);
    }else{
      panel.widget=window.mountInside(stage,ctx);
    }
    paintSound();
  }
  const near=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      near.unobserve(entry.target);
      mount(chapters.get(entry.target.dataset.flow));queueMotion();
    }
  },{rootMargin:'90% 0px'});
  const inView=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const panel=chapters.get(entry.target.dataset.flow);
      panel.visible=entry.isIntersecting;
      panel.ratio=entry.intersectionRatio;
      panel.root.querySelector('.frame').classList.toggle('away',!panel.visible);
    }
    const foreground=[...chapters.values()].filter(p=>!p.root.host.inert).sort((a,b)=>b.ratio-a.ratio)[0];
    if(foreground.ratio>.5||!owner?.visible&&foreground.visible)activate(foreground);
    if(playing&&![...chapters.values()].some(panel=>panel.visible))sound(false);
  },{threshold:[0,.1,.49,.51,.7,1]});
  for(const host of document.querySelectorAll('[data-flow]')){
    const kind=host.dataset.flow;
    const root=host.attachShadow({mode:'open'});
    root.innerHTML=`<style>${exhibitStyles}</style><div class="frame">
      <div class="stage"></div>
      <div class="strip ${kind}-strip">${bars[kind]}</div>
      <span class="feedback" role="status"></span></div>`;
    chapters.set(kind,{kind,root,stage:root.querySelector('.stage'),ratio:0,visible:false});
    near.observe(host);inView.observe(host);
  }
  // Both sticky panels share one viewport. The anchor between them stays in normal flow.
  const gallery=chapters.get('gallery'),pulse=chapters.get('pulse'),inside=chapters.get('inside');
  const runway=gallery.root.host.parentElement, product=pulse.root.host.parentElement;
  const clamp01=t=>Math.max(0,Math.min(1,t));
  function ease(a,b,value){
    const t=clamp01((value-a)/(b-a));
    return t*t*(3-2*t);
  }
  let frameId,step=0,manual=false,prior,geometry,flight;
  function goTo(y){
    if(window.flowToPixel)window.flowToPixel(y);
    else window.scrollTo({top:y,behavior:'instant'});
  }
  // Park the pinned rail at the selected stop, so the next gesture continues from there.
  function pickScene(i){
    manual=true;
    gallery.stage.classList.remove('travelling');
    const h=gallery.root.host.offsetHeight,r=runway.getBoundingClientRect();
    if(r.height<=h+1||r.top>1||r.bottom<h-1||reduced.matches)return;
    step=i;
    goTo(scrollY+r.top+(r.height-h)*i/(labels.length-1));
  }
  // The in-panel arrows have a gentle takeoff. A new gesture takes over immediately.
  function navigate(dest){
    const from=scrollY,dist=dest.getBoundingClientRect().top;
    const start=performance.now(),duration=Math.abs(dist)>innerHeight*1.2?1120:940;
    const controller=new AbortController();
    flight?.abort();
    flight=controller;
    const cancel=()=>controller.abort();
    for(const name of ['wheel','pointerdown','touchstart','keydown','resize']){
      window.addEventListener(name,cancel,{capture:true,passive:true,signal:controller.signal});
    }
    function tick(now){
      if(controller.signal.aborted)return;
      const t=reduced.matches?1:clamp01((now-start)/duration);
      const y=from+dist*(1-Math.cos(Math.PI*t))*.5;
      goTo(y);
      if(t<1)requestAnimationFrame(tick);
      else cancel();
    }
    requestAnimationFrame(tick);
  }
  function galleryMotion(top,travel,height){
    const {stage,widget}=gallery;
    const enter=clamp01(1-top/height);
    const arriving=enter<1;
    stage.classList.toggle('arriving',arriving);
    if(arriving){
      stage.querySelectorAll('.poster').forEach((card,i)=>{
        const t=1-ease(.16+.07*i,.81+.045*i,enter);
        card.style.setProperty('--shut',100*t+'%');
        card.style.setProperty('--slide',12*t+'%');
        card.style.setProperty('--counter',-9*t+'%');
      });
    }
    if(flight&&!flight.signal.aborted&&top+travel>-.92*height)return;
    const pos=4*clamp01(-top/travel);
    const next=Math.round(pos);
    if(next!==step){
      step=next;
      manual=false;
      if(next!==widget.active){
        widget.select(next);
        gallery.mark(next);
      }
    }
    stage.classList.toggle('travelling',!manual);
    if(!manual){
      const pan=2*clamp01((pos-1)/2);
      stage.style.setProperty('--pan',-pan);
      const drift=-3.2*Math.sin(pos*Math.PI);
      stage.style.setProperty('--drift',drift+'%');
      stage.style.setProperty('--crop',1+Math.abs(drift)*.022);
    }
  }
  function revealPulse(t){
    const a=gallery.stage.parentElement,b=pulse.stage.parentElement;
    const crossing=t>0&&t<1;
    a.classList.toggle('departing',crossing);
    b.classList.toggle('receiving',crossing);
    a.classList.toggle('covered',crossing&&t>=.5);
    b.classList.toggle('covered',crossing&&t<.5);
    if(!crossing)return;
    a.style.setProperty('--hold',t*100+'%');
    a.style.setProperty('--depth',1-.08*ease(0,.8,t));
    a.style.setProperty('--fade',1-.6*ease(.05,.74,t));
    b.style.setProperty('--hold',(t-1)*100+'%');
    b.style.setProperty('--edge',122*(1-ease(.03,.95,t))+'%');
    b.style.setProperty('--lift',12*(1-ease(.12,1,t))+'%');
  }
  function handoff(progress){
    if(progress===prior)return;
    prior=progress;
    const src=pulse.stage.parentElement,dst=inside.stage.parentElement;
    const crossing=progress>0&&progress<1;
    const mix=ease(.29,.64,progress);
    src.classList.toggle('handoff',crossing);
    dst.classList.toggle('handoff',crossing);
    inside.root.host.toggleAttribute('data-blending',mix>0);
    dst.style.opacity=mix;
    src.style.visibility=mix===1?'hidden':'';
    const showInside=progress>=.5;
    if(pulse.root.host.inert!==showInside||inside.root.host.inert===showInside){
      pulse.root.host.inert=showInside;
      inside.root.host.inert=!showInside;
      if(owner===pulse||owner===inside)activate(showInside?inside:pulse);
    }
    inside.widget.reveal(ease(.53,.97,progress));
    if(!crossing)return;
    if(!geometry){
      const match=pulse.stage.querySelector('.match');
      const figure=inside.stage.querySelector('.lx-figure'),engine=figure.offsetParent;
      const badge=match.querySelector('.readout');
      geometry={
        foldX:.32*match.offsetWidth-badge.offsetLeft-badge.offsetWidth*.5,
        foldY:.26*match.offsetHeight-badge.offsetTop-badge.offsetHeight*.5,
        x:engine.offsetLeft+figure.offsetLeft-match.offsetLeft,
        y:engine.offsetTop+figure.offsetTop-match.offsetTop,
        zoom:414*inside.widget.unit/match.offsetWidth
      };
    }
    const align=ease(.01,.395,progress),out=ease(.02,.41,progress);
    src.style.setProperty('--dx',geometry.x*align+'px');
    src.style.setProperty('--dy',geometry.y*align+'px');
    src.style.setProperty('--roll',11*(1-align)+'deg');
    src.style.setProperty('--yaw',-14*(1-align)+'deg');
    src.style.setProperty('--zoom',1+(geometry.zoom-1)*align);
    const fold=ease(.04,.42,progress);
    src.style.setProperty('--fold-x',geometry.foldX*fold+'px');
    src.style.setProperty('--fold-y',geometry.foldY*fold+'px');
    src.style.setProperty('--fold-size',1-.56*fold);
    src.style.setProperty('--badge',1-ease(.23,.41,progress));
    src.style.setProperty('--old-track',1-ease(.31,.425,progress));
    dst.style.setProperty('--new-track',ease(.425,.53,progress));
    src.style.setProperty('--wave',1-ease(.18,.61,progress));
    src.style.setProperty('--out',1-out);
    src.style.setProperty('--rise',-out*30+'px');
    const appear=ease(.49,.82,progress);
    dst.style.setProperty('--in',appear);
    dst.style.setProperty('--settle',(1-appear)*34+'px');
  }
  const background=document.getElementById('canvas');
  function renderMotion(){
    frameId=0;
    const h=gallery.root.host.offsetHeight;
    const track=runway.getBoundingClientRect(),pair=product.getBoundingClientRect();
    // The gallery has an opaque runway. During the masked crossing keep rendering
    // until Pulse fills the viewport. Pulse stays opaque until Inside takes over.
    const pinned=!reduced.matches && h>=innerHeight-.5 && track.height>h+1;
    const covers=r=>r.left<=0 && r.right>=innerWidth && r.top<=0 && r.bottom>=innerHeight-.5;
    const covered=pinned && (covers(track) || (pulse.widget && inside.widget && covers(pair)));
    background?.toggleAttribute('data-flow-covered',Boolean(covered));
    if(!h||track.height<=h+1||reduced.matches){
      if(prior!==undefined){
        for(const p of [pulse,inside]){
          p.root.host.inert=false;
          p.root.host.removeAttribute('data-blending');
          p.stage.parentElement.classList.remove('handoff');
          p.stage.parentElement.style.cssText='';
        }
        inside.widget.reveal(1);
        prior=undefined;
      }
      gallery.stage.classList.remove('travelling','arriving');
      revealPulse(0);
      return;
    }
    if(gallery.widget&&track.bottom>=-h&&track.top<=h)galleryMotion(track.top,track.height-h,h);
    revealPulse(clamp01(1-pair.top/h));
    if(pulse.widget&&inside.widget)handoff(clamp01(-pair.top/h));
  }
  function queueMotion(){
    if(!frameId)frameId=requestAnimationFrame(renderMotion);
  }
  const sizeObserver=new ResizeObserver(()=>{geometry=undefined;if(prior!==undefined)prior=NaN;queueMotion()});
  for(const panel of chapters.values())sizeObserver.observe(panel.stage);
  window.addEventListener('scroll',queueMotion,{passive:true});
  reduced.addEventListener('change',queueMotion);
  queueMotion();

  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)sound(false)});
  window.addEventListener('pagehide',()=>{if(playing)sound(false)});
})();

})();