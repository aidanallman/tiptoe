// All the styling, injected once so a bundle needs no extra files.
const url = f => new URL('../../assets/ui/' + f, import.meta.url).href;
export const css = () => `
@font-face{font-family:"Tiptoe Hand";src:url("${url('mansalva.woff2')}") format("woff2");font-display:swap}
@font-face{font-family:"Tiptoe Hand";src:url("${url('shantell-cyrillic.woff2')}") format("woff2");font-display:swap;unicode-range:U+0400-04FF}
@font-face{font-family:"Tiptoe Note";src:url("${url('aurore.woff2')}") format("woff2");font-display:swap}
.tui,.tui *{box-sizing:border-box}
.tui{--cream:#f3e7cd;--ink:#1d2b3a;--red:#c93a32;--gold:#f0b04a;--must:#d9a22b;--deep:#061019;position:fixed;inset:0;pointer-events:none;overflow:hidden;color:var(--cream);font:400 20px/1.25 "Tiptoe Hand",ui-rounded,system-ui,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;z-index:5}
.tui svg{display:block;overflow:visible}
.tui button{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.tui button:focus-visible{outline:3px solid var(--must);outline-offset:2px;border-radius:10px}
.tui .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.tui [hidden]{display:none!important}

.tz{position:absolute;top:max(14px,env(safe-area-inset-top));left:max(16px,env(safe-area-inset-left));width:clamp(124px,17vmin,176px);transition:opacity .4s}
.tz .edge{fill:var(--deep);stroke:var(--deep);stroke-width:7;stroke-linejoin:round;fill-opacity:.8;stroke-opacity:.8}
.tz .ghost{fill:#4d6470}
.tz .z{transform-box:fill-box;transform-origin:45% 90%}
.tz .live{fill:#e8eef0;transition:fill .5s}
.tz .risk{fill:#ff9a3c}
.tculprit{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;opacity:0;transition:opacity .12s}.tculprit.on{opacity:1}.tculprit path{fill:none;stroke-linejoin:round;stroke-linecap:round}.tculprit .under{stroke:#1a1426;stroke-width:7;opacity:.75}.tculprit .line{stroke:#ffb14d;stroke-width:3.4}
.tglow{position:absolute;left:0;top:0;width:150px;height:92px;margin:-46px 0 0 -75px;opacity:0;transition:opacity .6s;pointer-events:none}.tglow.on{opacity:1}.tglow i{display:block;width:100%;height:100%;border-radius:50%;background:radial-gradient(closest-side,rgba(214,240,255,.55),rgba(190,228,255,.2) 55%,transparent);animation:tglow 1.5s ease-in-out infinite alternate}@keyframes tglow{from{transform:scale(.72);opacity:.55}to{transform:scale(1.04);opacity:1}}@media (prefers-reduced-motion:reduce){.tglow i{animation:none}}
.tz .crumb{fill:#e8eef0}
.tz .baby{fill:#e8eef0;stroke:var(--deep);stroke-width:5;paint-order:stroke fill;stroke-linejoin:round}
.tshh{position:absolute;left:0;top:0;font-size:clamp(34px,5.4vmin,50px);line-height:1;will-change:transform;transform-origin:0 0;opacity:0;transition:opacity .16s;white-space:nowrap}
.tshh span{display:inline-block;-webkit-text-stroke:.2em var(--deep);paint-order:stroke fill}
.tshh.on{opacity:1}.tshh.on span{animation:tshh var(--life,1.4s) both}
@keyframes tshh{0%{opacity:0;transform:translateY(10px) rotate(-7deg) scale(.6)}14%{opacity:1;transform:rotate(-3deg) scale(1.08)}24%{transform:rotate(-3deg)}72%{opacity:1;transform:translateY(-7px) rotate(-1deg)}100%{opacity:0;transform:translateY(-16px) rotate(1deg)}}
.tplace{position:absolute;left:max(20px,calc(env(safe-area-inset-left) + 6px));bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));font-size:clamp(23px,3.9vmin,32px);line-height:1;opacity:0;translate:-14px 0;rotate:-1.5deg;transition:opacity .45s,translate .45s;-webkit-text-stroke:.19em var(--deep);paint-order:stroke fill}
.tplace.on{opacity:1;translate:0 0}
.tcurf{position:absolute;--m:min(47vw,106vh);font-size:clamp(17px,calc(var(--m)*.043),27px);left:calc(100vw - max(4vw,env(safe-area-inset-right)) - var(--m)*.98);top:calc(50% + var(--m)*.165);visibility:hidden}
@media (max-aspect-ratio:1/1){.tcurf{--m:min(90vw,66vh);font-size:clamp(14px,calc(var(--m)*.048),30px);left:calc(50vw - var(--m)*.5);top:calc(59% + var(--m)*.37)}.ttitle.on~.tteach:not(.aside),.tui.film .tteach:not(.aside){left:auto;right:calc(50vw - min(46vw,33vh));margin:0}}
@media (min-aspect-ratio:1/1){.tui.film .tteach:not(.aside){right:max(5vw,env(safe-area-inset-right))}}
@media (max-width:360px){.tui.film .tteach:not(.aside){transform:scale(.72);transform-origin:100% 100%}}
.tcurf.on,.tcurf.out{visibility:visible}
.tcurf .scrap{position:relative;display:flex;align-items:center;gap:.4em;padding:.85em 1em .8em .8em;color:#22324a;font:400 1em/1.02 "Tiptoe Note","Bradley Hand",cursive;transform:rotate(-3.5deg);width:max-content}
.tcurf p{margin:0;position:relative;font-size:1.28em;white-space:nowrap}
.tcurf .pap{position:absolute;inset:0;width:100%;height:100%}
.tcurf .ten{position:relative;width:2.5em;flex:none}
.tcurf .watch{position:absolute;width:3.1em;right:-2.5em;top:-.55em;transform-origin:50% 50%;transform:rotate(17deg)}
.tcurf .sec{animation:tsec 60s steps(60) infinite}
.tcurf.on{animation:tflut 1.1s 1s cubic-bezier(.3,.7,.3,1) both}.tcurf.on .watch{animation:twatch .5s 1.9s cubic-bezier(.2,1.6,.4,1) both,tring 4.2s 3.4s infinite}
.tcurf.out{animation:tleave .3s both ease-in}
@keyframes tflut{0%{opacity:0;transform:translate(40px,-46vh) rotate(24deg)}30%{opacity:1;transform:translate(-34px,-26vh) rotate(-17deg)}65%{transform:translate(18px,-8vh) rotate(11deg)}100%{opacity:1;transform:none}}
@keyframes twatch{from{opacity:0;transform:rotate(60deg) scale(.4)}to{opacity:1;transform:rotate(17deg)}}
@keyframes tring{0%,16%,100%{transform:rotate(17deg)}2%,6%,10%{transform:rotate(8deg)}4%,8%,12%{transform:rotate(26deg)}}
@keyframes tsec{to{transform:rotate(360deg)}}
.tcount{position:absolute;top:calc(max(14px,env(safe-area-inset-top)) + clamp(68px,9vmin,96px));left:max(20px,calc(env(safe-area-inset-left) + 4px));font-size:clamp(25px,4.4vmin,36px);line-height:1;opacity:0;transform:translateY(-6px) rotate(-2deg);transition:opacity .7s,transform .7s;color:var(--gold);-webkit-text-stroke:5px var(--deep);paint-order:stroke fill}
.tcount.on{opacity:1;transform:rotate(-2deg);transition-duration:.15s}

.tbtns{z-index:4;position:absolute;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));display:flex;transition:opacity .6s}
.tbtns button{width:48px;height:48px;padding:12px;opacity:.62;transition:opacity .2s,transform .2s}
.tbtns button:hover{opacity:1}.tbtns button:active{transform:scale(.9)}
.tbtns path{fill:none;stroke:var(--cream);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.tui.film .tz,.tui.film .tcount,.tui.film .tbtns .tpause{opacity:0;pointer-events:none}

.tb{position:absolute;left:0;top:0;will-change:transform}
.tb .pop{position:relative;transform-origin:var(--tx,50%) 100%;animation:tpop .42s cubic-bezier(.2,1.7,.4,1) both}
.tb.off .pop{animation:tunpop .22s ease-in both}
.tb svg{position:absolute;left:0;top:0}
.tb svg path{fill:var(--cream)}
.tb span{position:relative;display:block;white-space:nowrap;padding:9px 16px 10px;color:var(--ink);font-size:clamp(17px,2.7vmin,23px);line-height:1.2}
@keyframes tpop{from{transform:scale(.1) rotate(-12deg)}to{transform:rotate(var(--r,0deg))}}
@keyframes tunpop{to{transform:scale(.2);opacity:0}}

.tb :lang(ja){font-family:"Hiragino Maru Gothic ProN","Yu Gothic",system-ui,sans-serif}
.tcap{position:absolute;left:16px;right:16px;bottom:max(13%,calc(env(safe-area-inset-bottom) + 40px));text-align:center;font-size:clamp(28px,6.2vmin,52px);line-height:1.1;text-wrap:balance;opacity:0;pointer-events:none}
.tcap b{font-weight:400;display:inline-block;padding:.12em .5em .2em;background:var(--deep);color:var(--cream);transform:rotate(-1.4deg);clip-path:polygon(1% 9%,34% 3%,68% 7%,99% 1%,100% 52%,98.6% 94%,61% 98%,30% 93%,.8% 99%,0 50%)}
.tcap.on{animation:tcap 1.8s 1.75s both}
.tmum{position:absolute;left:14px;right:14px;bottom:max(11%,calc(env(safe-area-inset-bottom) + 34px));text-align:center;font:400 clamp(33px,7vmin,60px)/1.02 "Tiptoe Note",cursive;text-wrap:balance;opacity:0;pointer-events:none;transition:opacity .2s}
.tmum b{font-weight:400;display:inline-block;max-width:min(100%,15em);padding:.3em .8em .36em;background:#f1e6cb;color:#22324a;transform:rotate(1.2deg);clip-path:polygon(.6% 6%,22% 2%,47% 5%,74% 1%,99.4% 5%,100% 48%,99% 96%,70% 99%,41% 95%,17% 100%,.4% 95%,0 52%)}
.tmum.on{opacity:1}.tmum.on b{animation:tmum .5s cubic-bezier(.2,1.4,.4,1) both}
@keyframes tmum{from{transform:translateY(130%) rotate(7deg)}to{transform:rotate(1.2deg)}}
@keyframes tcap{0%{opacity:0;transform:translateY(16px) rotate(-3deg)}12%{opacity:1;transform:none}86%{opacity:1}100%{opacity:0}}

.ttitle{position:absolute;right:max(4vw,env(safe-area-inset-right));top:50%;width:min(47vw,106vh);translate:0 -58%;visibility:hidden}
@media (max-aspect-ratio:1/1){.ttitle{right:auto;left:50%;top:59%;width:min(90vw,66vh);translate:-50% 0}}
.ttitle.on{visibility:visible}
.ttitle .tt-l{transform-box:fill-box;transform-origin:50% 100%}
.ttitle.on .tt-l{animation:tsneak 1.15s calc(var(--i)*.24s + .1s) both cubic-bezier(.35,0,.3,1),tidle 4.4s calc(var(--i)*.24s + 2s + var(--i)*.09s) infinite ease-in-out}
.ttitle.out{visibility:visible}.ttitle.out .tt-l{animation:tleave .26s calc(var(--i)*.025s) both ease-in}
.ttitle .tt-toe{transform-box:fill-box;transform-origin:10% 60%;animation:ttoe 5.2s 3s infinite}
@keyframes tsneak{0%{opacity:0;transform:translate(-120px,0) rotate(-6deg)}8%{opacity:1}22%{transform:translate(-92px,-34px) rotate(9deg)}38%{transform:translate(-64px,0) rotate(-5deg) scale(1.05,.94)}46%{transform:translate(-64px,0) rotate(-3deg)}66%{transform:translate(-26px,-40px) rotate(10deg)}86%{transform:translate(0,0) rotate(-3deg) scale(1.06,.92)}100%{opacity:1;transform:none}}
@keyframes tidle{0%,100%{transform:none}45%{transform:translateY(-4px) scale(.995,1.018)}}
@keyframes tleave{to{opacity:0;transform:translate(90px,-24px) rotate(12deg)}}
@keyframes ttoe{0%,68%,100%{transform:none}72%,80%{transform:rotate(-20deg)}76%,84%{transform:rotate(13deg)}88%{transform:none}}

.tthread{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .15s}.tthread.on{opacity:.9}.tthread path{fill:none;stroke-linecap:round}.tthread .under{stroke:var(--deep);stroke-width:6;stroke-opacity:.55}.tthread .over{stroke:var(--cream);stroke-width:3.4}
.tteach{position:absolute;left:50%;bottom:max(5%,calc(env(safe-area-inset-bottom) + 14px));width:132px;height:176px;margin-left:-66px;opacity:0;transition:opacity .35s}
@media (min-aspect-ratio:1/1){.tteach{left:auto;margin:0;right:max(15%,150px)}}
@media (max-height:480px){.tteach{transform:scale(.8);transform-origin:50% 100%}}
.tteach.on{opacity:1}
.tteach.aside{left:0;right:auto;top:0;bottom:auto;margin:0;transform-origin:0 0;transform:translate(var(--hx,0),var(--hy,0)) scale(.62)}
.tteach.aside.big{transform:translate(var(--hx,0),var(--hy,0)) translateY(-64px) scale(.95)}
.tteach .word{position:absolute;left:-40px;right:-40px;top:-46px;text-align:center;font-size:58px;line-height:1;white-space:nowrap;-webkit-text-stroke:.2em var(--deep);paint-order:stroke fill;transition:opacity .2s}
@media (pointer:coarse){.tteach .word{font-size:72px;top:-60px}.tteach.big .word,.tui.film .tteach .word{font-size:58px;top:-46px}}
.tteach .kit{position:absolute;inset:14px 0 0}
.tteach .ring{fill:none;stroke:var(--cream);stroke-width:3.5;stroke-linecap:round;stroke-dasharray:15 9}

.tveil{position:absolute;inset:0;background:var(--deep);opacity:0}
.tpanel{position:absolute;inset:0;z-index:3;display:grid;place-content:center;justify-items:center;gap:6px;background:rgba(6,16,25,.78);pointer-events:auto;text-align:center}
.tpanel .tt{width:min(62vw,340px,70vh);margin-bottom:18px}
.tpanel button{min-height:52px;padding:8px 22px;font-size:28px}
.tpanel button span,.tnote button span{background:linear-gradient(var(--u,var(--red)),var(--u,var(--red))) 0 100%/0 3px no-repeat;transition:background-size .25s;padding-bottom:3px}
.tpanel button:hover span,.tpanel button:focus-visible span{background-size:100% 3px}

.tnote:focus{outline:none}
.tnote{position:absolute;inset:0;overflow:auto;display:grid;place-items:center;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));pointer-events:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tnote .paper{position:relative;width:min(100%,452px);padding:34px 34px 22px 42px;color:#22324a;font:400 25px/1.32 "Tiptoe Note","Bradley Hand","Segoe Script",cursive;animation:tslide .8s cubic-bezier(.2,.9,.25,1) both;rotate:-1.6deg}
.tnote .paper>svg{position:absolute;inset:0;width:100%;height:100%}
.tnote .paper>*:not(svg){position:relative}
.tnote h2{font:inherit;font-size:46px;line-height:1.02;margin:0;text-wrap:balance}
.tnote .me{font-size:36px;line-height:1.1;margin:2px 0 14px;color:#a8322c}
.tnote p{margin:0}
.tnote .snap{float:right;position:relative;z-index:1;margin:-96px -52px 6px 12px;width:196px;padding:9px 9px 7px;background:#fbf5e6;filter:drop-shadow(3px 5px 0 rgba(3,8,13,.34));rotate:6deg}
.tnote .snap canvas{display:block;width:100%}.tnote .snap figcaption{font:400 20px/1.15 "Tiptoe Hand",ui-rounded,system-ui,sans-serif;text-align:center;padding-top:5px}
/* The small print is plain: big round letters anybody can read without their glasses. The joined-up hand is for the big lines. */
.tnote .list,.tnote .bye span,.tnote .last{font-family:"Tiptoe Hand",ui-rounded,system-ui,sans-serif;font-size:24px;line-height:1.24}
.tnote .told{font:400 20px/1.3 "Tiptoe Hand",ui-rounded,system-ui,sans-serif;color:#a8322c;padding:4px 0 16px;min-height:3.4em}.tnote .told input{display:block;width:100%;margin-top:6px;padding:9px 10px;border:2px solid #22324a;border-radius:4px;background:#fbf5e6;color:#22324a;font:400 14px/1.3 system-ui,sans-serif;user-select:text;-webkit-user-select:text}
.tnote .snap::before{content:"";position:absolute;left:34%;top:-11px;width:46px;height:20px;background:#d9b96a;opacity:.8;rotate:-5deg;clip-path:polygon(0 8%,4% 0,8% 9%,96% 0,100% 12%,97% 95%,92% 100%,3% 94%)}
.tnote .him{font-family:"Tiptoe Hand",ui-rounded,system-ui,sans-serif;color:#b8332b;font-size:27px;line-height:1.16;margin:10px 0 0;rotate:-1.6deg}
.tnote.secret .snap{display:none}
.tnote .last{margin-top:8px;display:flex;flex-direction:column}.tnote .best{color:#a8322c}
.tnote.secret h2{font-size:42px}
.tnote .nod{animation:tnod .4s}@keyframes tnod{30%{transform:translateY(-5px) rotate(-1.5deg)}65%{transform:translateY(2px)}}
.tnote .rank{margin:13px 0 0;font:400 30px/1.12 "Tiptoe Hand",ui-rounded,system-ui,sans-serif;text-wrap:balance}
.tnote .bye{margin-top:12px}.tnote .bye span{display:block}
.tnote .bye b{display:block;font-weight:400;font-size:38px;line-height:1;text-align:right;padding:5px 12% 0 0;white-space:nowrap}
.tnote .acts{display:flex;flex-wrap:wrap;gap:0 14px;margin:14px -10px 0;font-family:"Tiptoe Hand",ui-rounded,system-ui,sans-serif}
.tnote .acts button{position:relative;min-height:56px;padding:10px 12px;font-size:24px;line-height:36px}
.tnote .acts .go{color:#f8efdb;padding:10px 24px}
.tnote .acts .go svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.tnote .acts .go{z-index:0;transition:transform .15s}.tnote .acts .go:hover{transform:rotate(-1.5deg) scale(1.03)}.tnote .acts .go:active{transform:scale(.96)}
.tnote .acts .sh span{--u:#22324a;background-size:100% 2px}.tnote .acts .kp span{--u:#22324a;background-size:100% 2px}
@media (min-aspect-ratio:5/4) and (min-height:481px){.tnote{justify-items:end;padding-right:max(26px,2vw)}.tnote .paper{width:min(100%,520px)}.tnote .acts{gap:0 6px}.tnote .acts button{font-size:20px;padding:10px 9px}.tnote .acts .go{padding:10px 20px}}
/* The sound button keeps its own corner: the letter and its photograph never reach it, however far they scroll. */
@media (max-aspect-ratio:1/1){.tnote{align-items:end;top:max(58px,calc(env(safe-area-inset-top) + 50px));padding-top:14px}.tnote.pic{padding-top:104px}}
@media (min-aspect-ratio:1/1){.tnote{right:max(106px,calc(env(safe-area-inset-right) + 100px))}.tnote.pic{padding-top:84px}}
@media (max-width:480px),(max-height:480px){.tnote .more{display:none}}
@media (max-width:480px){.tnote h2{font-size:41px}.tnote .acts{gap:0 4px}.tnote .acts button{font-size:20px;padding:10px 7px}.tnote .acts .go{padding:10px 15px}.tnote .snap{width:154px;margin:-112px -28px 4px 6px;padding:7px 7px 6px}.tnote .snap figcaption{font-size:18px}.tnote .list,.tnote .bye span,.tnote .last{font-size:22.5px;line-height:1.2}}
@keyframes tslide{from{transform:translateY(70vh) rotate(9deg)}to{transform:none}}
@media (max-width:380px),(max-width:480px) and (max-height:680px){.tnote .paper{padding:22px 16px 8px 22px;font-size:20px;line-height:1.26}.tnote h2{font-size:33px}.tnote .me{font-size:28px;margin-bottom:8px}.tnote .rank{font-size:25px;margin-top:9px}.tnote .bye{margin-top:7px}.tnote .bye b{font-size:32px}.tnote .acts{margin-top:4px}.tnote .acts button{font-size:19px;padding:10px 6px;min-height:52px}.tnote .acts .go{padding:8px 13px}}
@media (max-height:480px) and (min-width:560px){.tnote .paper{width:min(100%,690px);padding:20px 30px 12px 38px;font-size:21px;line-height:1.24}.tnote .snap{width:132px;margin:-74px -4px 4px 8px;padding:6px 6px 5px}.tnote .snap figcaption{font-size:16px}.tnote .cols{display:grid;grid-template-columns:1.05fr 1fr;gap:22px;align-items:start}.tnote .list,.tnote .bye span,.tnote .last{font-size:21px;line-height:1.18}.tnote h2{font-size:38px}.tnote .me{font-size:29px;margin-bottom:6px}.tnote .rank{margin:8px 0 0;font-size:26px}.tnote .bye{margin-top:4px}.tnote .acts{margin-top:6px}}

@media (max-height:345px) and (min-width:480px){.tnote .paper{padding:14px 24px 6px 30px;font-size:18px;line-height:1.18}.tnote h2{font-size:31px}.tnote .me{font-size:25px}.tnote .rank{margin:4px 0 0;font-size:23px}.tnote .bye{display:flex;justify-content:space-between;align-items:baseline;margin:0}.tnote .bye b{font-size:28px}.tnote .acts{margin-top:0}.tnote .acts button{min-height:48px;padding:6px 10px}}
@media (max-height:480px) and (min-aspect-ratio:1/1){.ttitle{translate:0 -78%}.tteach{transform:scale(.66)}}

@media (prefers-reduced-motion:reduce){
.ttitle.on .tt-l{animation:tfade .8s calc(var(--i)*.12s) both}.ttitle.out .tt-l{animation:tfade .4s reverse both}.ttitle .tt-toe{animation:none}
.tb .pop,.tnote .paper{animation:tfade .3s both}.tcurf.on{animation:tfade .6s .8s both}.tcurf.on .watch{animation:none}.tshh.on span{animation:tcapf var(--life,1.4s) both}.tnote .nod{animation:none}.tcap.on{animation:tcapf 1.8s 1.75s both}.tmum.on b{animation:tfade .3s both}
@keyframes tfade{from{opacity:0}to{opacity:1}}@keyframes tcapf{0%{opacity:0}12%,86%{opacity:1}100%{opacity:0}}}
`;
