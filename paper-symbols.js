'use strict';
const PAPER_PATHS={
 leaf:'<path d="M8 45C22 7 63 13 78 12 73 53 40 72 13 60Z" fill="#789a62"/><path d="M12 64 61 27m-32 27 2-17m9 10 21 1m-12-9 6-14" fill="none" stroke="#416544" stroke-width="2.7"/>',
 rock:'<path d="M15 60Q11 53 20 38l14-14 31 3 14 16 4 17q-22 13-63 6Z" fill="#8d9287"/><path d="m19 45 19-21 27 3-6 19-28 7Z" fill="#bab9a4"/><path d="m59 46 21 0 3 14-26 7" fill="#6f766c"/>',
 ball:'<circle cx="48" cy="46" r="31" fill="#d88d63"/><path d="M25 24c26-8 52 20 49 39M18 45c15-2 35 10 44 29M44 16c12 1 28 16 34 32" fill="none" stroke="#f7cf97" stroke-width="5"/>',
 box:'<path d="m17 30 31-14 31 14-5 36-24 13-28-13Z" fill="#bb875b"/><path d="m17 30 31-14 31 14-29 14Z" fill="#ddaf78"/><path d="m50 44 29-14-5 36-24 13Z" fill="#936447"/><path d="m32 24 30 14v12" fill="none" stroke="#f2d59c" stroke-width="5"/>',
 light:'<path d="m16 48 28-15 7 17-23 22-10-3Z" fill="#709482"/><path d="m38 30 16-11 10 24-17 9Z" fill="#7c7259"/><path d="m56 20 31-8-3 34-20-3Z" fill="#ead482"/><circle cx="30" cy="48" r="4" fill="#f7dd8e"/>',
 moon:'<path d="M72 59C48 69 27 45 45 20 17 24 13 58 33 72c14 10 32 4 39-13Z" fill="#e1b75d"/><path d="M69 17l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#bd9145"/>',
 drop:'<path d="M48 14c-8 17-25 27-25 43a25 23 0 0 0 50 0c0-13-17-29-25-43Z" fill="#83b8c0"/><path d="M35 49q-8 11 0 18" fill="none" stroke="#e8f5ed" stroke-width="5" stroke-linecap="round"/>',
 ice:'<path d="m20 31 36-15 24 19-6 32-33 11-21-14Z" fill="#a5cbd1"/><path d="m20 31 36-15 24 19-32 10Z" fill="#e2efde"/><path d="M48 45 80 35l-6 32-33 11Z" fill="#87afb9"/><path d="m27 38 7 15m26-22 7-2" stroke="#faf9e5" stroke-width="5" stroke-linecap="round"/>',
 wave:'<path d="M10 42q15-15 29 0t28 0 20 0v27q-13-5-21 2t-33 0-23 0Z" fill="#7fb1b2"/><path d="M12 51q11-9 27 0t27 0 16-2" stroke="#e7f0d8" stroke-width="4" fill="none" stroke-linecap="round"/>',
 flower:'<path d="M48 45v29m0-10q13-19 26-17-5 19-26 22m0 0q-10-13-22-11 6 10 21 15" fill="#82946b" stroke="#597450" stroke-width="3"/><path d="M48 31q-32-20-19 8-17 18 8 16 11 23 20 0 24 1 10-17 11-22-15-12Z" fill="#e5b763"/><circle cx="48" cy="41" r="7" fill="#9f684c"/>',
 pear:'<path d="M51 21q17 2 16 23 4 7 7 12 13 28-29 25-38-1-25-27 5-9 7-15 1-19 24-18Z" fill="#9fa858"/><path d="M48 25q-1-10 8-15" fill="none" stroke="#75513c" stroke-width="4" stroke-linecap="round"/><path d="M52 16q12-11 19-4-2 10-19 9" fill="#749057"/><path d="M32 42q-5 6-6 19" stroke="#c7c77d" stroke-width="4" fill="none" stroke-linecap="round"/>',
 orange:'<circle cx="48" cy="51" r="26" fill="#e3a15a"/><path d="M48 26q0-11 18-11-1 11-18 12" fill="#779165"/><path d="M28 48q4-10 10-11" stroke="#f1cb8a" stroke-width="5" fill="none" stroke-linecap="round"/>',
 banana:'<path d="M22 27q-10 32 30 33 18 1 26-16l6 5q-10 30-41 25Q12 70 13 30Z" fill="#e6b851"/><path d="M17 37q-3 21 30 30 18 3 30-12" fill="none" stroke="#efcf78" stroke-width="3"/><path d="m14 31 4-10 8 1-4 7m56 16 8 2-3 6" fill="#8d6742"/>',
 strawberry:'<path d="M48 36Q72 17 76 46 74 65 49 81 22 66 20 47 17 21 48 36Z" fill="#c77561"/><path d="M49 24q4-10 11-9l-3 13 12 4-12 6-8-5-10 5-13-7 15-3-2-8Z" fill="#7e9861"/><path d="M33 47v2m15-4v2m15 0v2M39 59v2m13 5v2" stroke="#f2cb88" stroke-width="3" stroke-linecap="round"/>',
 acorn:'<path d="M28 38q-1 29 20 41 22-13 21-41Z" fill="#b98353"/><path d="M22 41q-1-24 25-27 28 4 28 28Z" fill="#78654a"/><path d="M47 16q1-8 8-9m-28 22 6 4 8-7 8 7 8-7 10 7" fill="none" stroke="#a68a60" stroke-width="3" stroke-linecap="round"/>',
 star:'<path d="m48 10 10 24 27 2-20 18 6 26-23-14-23 14 6-26-20-18 27-2Z" fill="#e1b960"/><path d="m48 20 8 18 17 3-14 11 5 14" fill="none" stroke="#fae4a3" stroke-width="4" stroke-linecap="round"/>',
 apple:'<path d="M48 31c18-17 35-3 30 17-8 24-20 32-30 27-13 7-28-7-32-26-4-23 17-31 32-18Z" fill="#c7725e"/><path d="M49 31q-2-14 5-22" fill="none" stroke="#78563b" stroke-width="4" stroke-linecap="round"/><path d="M52 22q13-15 23-10-4 14-23 13Z" fill="#84996a"/><path d="M30 43q-4 4-3 11" fill="none" stroke="#e9a480" stroke-width="5" stroke-linecap="round"/>',
 cup:'<path d="M24 30h45l-6 43H32Z" fill="#7ea4a2"/><path d="M69 39q22-3 15 15-3 10-18 10" stroke="#7ea4a2" stroke-width="5" fill="none"/><ellipse cx="46" cy="30" rx="23" ry="6" fill="#b8d6c8"/><path d="M34 42l4 21" stroke="#a3c4b7" stroke-width="4" stroke-linecap="round"/>',
 fork:'<path d="M31 19v23q0 14 15 16v20m-6-59v19m10-19v19m11-19v23q0 14-15 16" fill="none" stroke="#8f9690" stroke-width="5" stroke-linecap="round"/>',
 spoon:'<ellipse cx="48" cy="30" rx="15" ry="19" fill="#b1b8a8"/><path d="M48 43v34" fill="none" stroke="#878f83" stroke-width="8" stroke-linecap="round"/><path d="M42 19q-7 9-4 16" stroke="#dee0cf" stroke-width="3" fill="none" stroke-linecap="round"/>',
 book:'<path d="M15 24q20-7 33 5 12-11 33-5v45q-22-5-33 5-15-10-33-5Z" fill="#efe0b6" stroke="#a47556" stroke-width="3"/><path d="M48 29v43M23 34q10-4 18 1m-18 9q10-3 18 2m-18 8q10-3 18 2" stroke="#b2946a" fill="none" stroke-width="2.5" stroke-linecap="round"/><path d="M57 40q11-10 16 0-1 9-9 13-6-4-7-13Z" fill="#87a274"/>',
 bag:'<path d="M26 36q0-12 15-14h18q14 2 15 18l3 26q-1 11-11 12H28q-12-1-10-14Z" fill="#7a9c83"/><path d="M42 23v-8h14v8" stroke="#537360" stroke-width="4" fill="none"/><rect x="31" y="48" width="34" height="20" rx="5" fill="#e2bb7f"/><path d="M38 51h18" stroke="#98764e" stroke-width="2"/>',
 hat:'<path d="M29 52l7-24q10-14 22 0l9 24Z" fill="#d7aa61"/><ellipse cx="48" cy="57" rx="34" ry="12" fill="#e5c089"/><path d="M31 48q17 7 34 0" fill="none" stroke="#a87951" stroke-width="5"/>',
 umbrella:'<path d="M14 44q3-25 34-25t34 25q-10-7-18 0-16-8-31 0-10-7-19 0Z" fill="#d6a458"/><path d="M48 20v43q0 11 10 9 6-1 6-7" stroke="#765b4d" fill="none" stroke-width="4" stroke-linecap="round"/>',
 boot:'<path d="M31 20h29l-1 32 17 6q8 4 2 14H26l-2-8Z" fill="#9a9c67"/><path d="M27 25h35M28 69h51" stroke="#69775a" stroke-width="5" stroke-linecap="round"/>',
 sound:'<path d="M31 35h14l16-14v50L45 57H31Z" fill="#7e9a79"/><path d="M67 35q14 11 0 22m6-29q26 18 0 36" stroke="#ab916a" stroke-width="4" fill="none" stroke-linecap="round"/>',
 mark:'<path d="M15 70q19-39 29-24t35-24" fill="none" stroke="#83a186" stroke-width="9" stroke-linecap="round"/><circle cx="19" cy="36" r="4" fill="#dab77b"/><circle cx="64" cy="61" r="5" fill="#c88970"/>',
 hand:'<path d="M35 56 26 43q-4-8 3-8l11 12V20q1-6 6-5l3 23 3-27q4-4 7 1v26l6-20q5-3 7 2l-4 23 8-12q6-1 5 5l-9 24q-12 22-26 13Z" fill="#d7a380" stroke="#ad775e" stroke-width="2"/>',
 sock:'<path d="M39 18h22v28q0 6 8 10 9 11-4 17H35q-13-1-9-13l13-13Z" fill="#b78377"/><path d="M38 22h25" stroke="#e2b998" stroke-width="4"/>',
 broom:'<path d="m63 14-25 46" stroke="#956e4f" stroke-width="5" stroke-linecap="round"/><path d="m34 49 14 11-5 17-26-7Z" fill="#b1aa63"/><path d="m29 59 10 6" stroke="#e9c988" stroke-width="4"/>'
};
const PAPER_MAP={
 '🍃':'leaf','🪨':'rock','⚽':'ball','📦':'box','🔦':'light','🌑':'moon','⬛':'moon','☾':'moon','🌙':'moon','💧':'drop','💧💧':'drop','🧊':'ice','🧊💧':'ice','🧊🧊':'ice','🌊':'wave','🌼':'flower','🌻':'flower','🌷':'flower','🌹':'flower','🍐':'pear','🍊':'orange','🍋':'orange','🍌':'banana','🍓':'strawberry','🌰':'acorn','⭐':'star','🍎':'apple','🥛':'cup','🥤':'cup','🥄':'spoon','🍴':'fork','🥢':'fork','🍽️':'cup','📚':'book','📖':'book','📕':'book','📄':'book','🎒':'bag','🧢':'hat','👒':'hat','☂️':'umbrella','🥾':'boot','👟':'boot','🧦':'sock','👏':'hand','👋':'hand','🖐':'hand','👐':'hand','🙋':'hand','🎵':'sound','●':'sound','◆':'sound','▁':'sound','▅':'sound','█':'sound','⭕':'mark','〰️':'mark','↔️':'mark','🧽':'broom'
};
const PAPER_SCENE={
 '🦆':'nature-birdwatch','🌊🦆':'nature-birdwatch','🔍':'nature-magnify','🌱':'nature-seed','🌧️':'nature-weather','🌞':'art-sky-ink','☀️':'art-sky-ink','🦕':'nature-shadow','🧺':'leaf-clothes-basket','🧱':'leaf-friend-ask','🙋':'leaf-my-boundary','🐸':'art-picture-stage','🖼️':'art-drawing-detail','🛏️':'tidy','⛰️':'nature-ramp','🦵':'leaf-body-beat','🥁':'leaf-body-beat','🪴':'nature-seed','🧼':'wash','🚰':'wash','🫧':'wash','🧸':'tidy','🏠':'leaf-friend-ask','🎨':'art-patchwork'
};
function paperSvg(key){return '<svg class="paper-token" viewBox="0 0 96 92" aria-hidden="true"><ellipse cx="48" cy="79" rx="29" ry="5" fill="#7d6b5426"/><g stroke-linejoin="round">'+PAPER_PATHS[key]+'</g></svg>'}
function paperChoice(s,label){
 const key=PAPER_LABEL_OVERRIDES[label]||PAPER_MAP[s];if(key)return objectPicture(key)||paperSvg(key);
 const scene=PAPER_SCENE[s];if(scene)return bookCover(scene)||picture(scene);
 return '';
}
function paperFace(type){
 const eyes=type==='sleep'?'<path d="M33 45q5 6 10 0m10 0q5 6 10 0" stroke="#594b41" stroke-width="3" fill="none" stroke-linecap="round"/>':'<path d="M37 43h1m20 0h1" stroke="#594b41" stroke-width="5" stroke-linecap="round"/>';
 return '<circle cx="48" cy="48" r="29" fill="#dfb687"/><circle cx="28" cy="52" r="5" fill="#d5947b"/><circle cx="68" cy="52" r="5" fill="#d5947b"/>'+eyes+(type==='sleep'?'<circle cx="48" cy="57" r="5" fill="#8c5748"/>':'<path d="M39 54q9 12 18 0" stroke="#864a3e" stroke-width="3" fill="none" stroke-linecap="round"/>');
}
function paperAnimal(type){
 const art={
 rabbit:'<ellipse cx="40" cy="28" rx="7" ry="20" transform="rotate(-10 40 28)" fill="#eee4cd"/><ellipse cx="56" cy="28" rx="7" ry="20" transform="rotate(13 56 28)" fill="#eee4cd"/><ellipse cx="41" cy="28" rx="3" ry="13" fill="#dfa393"/><ellipse cx="56" cy="28" rx="3" ry="13" fill="#dfa393"/><ellipse cx="48" cy="54" rx="24" ry="20" fill="#f6e9d3"/>',
 bear:'<circle cx="29" cy="31" r="12" fill="#a67858"/><circle cx="66" cy="31" r="12" fill="#a67858"/><circle cx="29" cy="31" r="6" fill="#c49870"/><circle cx="66" cy="31" r="6" fill="#c49870"/><circle cx="48" cy="51" r="25" fill="#ae805b"/><ellipse cx="48" cy="59" rx="15" ry="10" fill="#dfb489"/>',
 squirrel:'<path d="M60 70q32-31 14-52-24-14-19 11 15-2 13 16-4 12-15 12Z" fill="#b88054"/><ellipse cx="43" cy="63" rx="16" ry="16" fill="#c28c5d"/><circle cx="40" cy="46" r="15" fill="#c28c5d"/><path d="m33 36 2-17 11 12" fill="#aa724e"/>',
 turtle:'<path d="M21 62q10-31 34-29 16 3 17 29Z" fill="#7a9367"/><path d="m36 60 8-18 12 17m-22-9h28" stroke="#566e51" stroke-width="3" fill="none"/><ellipse cx="72" cy="59" rx="13" ry="11" fill="#9bad74"/><path d="M30 63l-4 10m20-9-4 10m23-10 2 9" stroke="#859867" stroke-width="7" stroke-linecap="round"/>',
 giraffe:'<path d="M28 58q11-13 27-4l7-29 12 3-9 44H30Z" fill="#dabb76"/><ellipse cx="72" cy="23" rx="15" ry="8" fill="#dabb76"/><path d="M68 19v-9m7 10V9M35 66v13m20-13v13" stroke="#a3784e" stroke-width="4" stroke-linecap="round"/><path d="m62 44 6 1m-9 11 6 1m-20 5 8 1m12-29 6 1" stroke="#a3764f" stroke-width="5" stroke-linecap="round"/>',
 sheep:'<path d="M32 69v9m23-9v9" stroke="#6e6251" stroke-width="5" stroke-linecap="round"/><g fill="#eee6cc"><circle cx="31" cy="54" r="16"/><circle cx="48" cy="47" r="18"/><circle cx="57" cy="59" r="16"/><circle cx="38" cy="62" r="15"/></g><ellipse cx="67" cy="52" rx="14" ry="15" fill="#887568"/><path d="M62 51h1m10 0h1" stroke="#f2dbc2" stroke-width="3" stroke-linecap="round"/>',
 cat:'<path d="m25 44 3-23 16 14h10l14-14 4 24q8 27-24 29-31-1-23-30Z" fill="#a68272"/><path d="m36 58-16-2m16 8-14 2m39-8 14-2m-14 8 14 2" stroke="#726359" stroke-width="2"/>',
 zebra:'<path d="M23 67q13-12 36-10l2-25 14-7 9 16-13 13-3 15H23Z" fill="#e8decb"/><path d="M62 35l-2-14 6 6 4-10 5 13M62 43l10 1M60 52l10 1M33 60l5 9m7-10 5 10m5-12 4 11M36 69v10m21-10v10" stroke="#777466" stroke-width="4" fill="none" stroke-linecap="round"/>',
 elephant:'<path d="M19 56q1-24 30-24 17 1 20 16 18-3 16 12-1 16-14 16-9-3-7-15l-6 12H25Z" fill="#8fa6a6"/><ellipse cx="59" cy="51" rx="13" ry="17" fill="#a5b6ad"/><path d="M29 66v12m15-11v11" stroke="#789197" stroke-width="7" stroke-linecap="round"/>',
 butterfly:'<path d="M47 45Q18 3 14 38 10 59 34 54 13 77 37 73l11-14 10 14q27 3 5-19 24 6 21-16-6-34-35 7Z" fill="#ba8fa6"/><path d="M48 40v25m0-24-8-10m9 10 8-11" stroke="#81674e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="30" cy="41" r="5" fill="#efd1a0"/><circle cx="68" cy="41" r="5" fill="#efd1a0"/>',
 duck:'<path d="M12 65q14-14 37-11-4-21 17-24 12 2 12 13l10 6-13 5q0 19-20 23H28Z" fill="#dfb873"/><path d="M17 74q14 6 27 2t35 1" stroke="#85acb0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="71" cy="41" r="2.3" fill="#665347"/>'
 }[type];
 const face=['rabbit','bear','cat'].includes(type)?'<path d="M39 48h1m16 0h1m-10 8h3m-2 0v4l-4 3m4-3 4 3" stroke="#655149" stroke-width="3" fill="none" stroke-linecap="round"/>':'';
 return art+face;
}
Object.assign(PAPER_PATHS,{
 lemon:'<path d="M26 38q16-21 45-9l8-3-3 9q13 18-8 32-20 14-40 4l-11 2 5-10q-10-13 4-25Z" fill="#dfc163"/><path d="M30 46q5-10 18-12" stroke="#f0dd92" fill="none" stroke-width="4" stroke-linecap="round"/>',
 cucumber:'<path d="M20 56q14-32 55-38 12 1 6 15L32 73q-19 3-12-17Z" fill="#7b9c62"/><path d="M27 56q17-23 43-30m-33 35 33-25" stroke="#9eba72" stroke-width="3" fill="none" stroke-linecap="round"/>',
 clock:'<circle cx="48" cy="47" r="26" fill="#e8d3a3" stroke="#ae875f" stroke-width="5"/><path d="M48 29v18l12 7" stroke="#866c54" stroke-width="4" stroke-linecap="round" fill="none"/>',
 timer:'<path d="M29 18h38v10L54 46l13 19v10H29V65l13-19-13-18Z" fill="#cdb487"/><path d="m34 34 14 13 13-13M34 65l14-13 13 13" fill="#f6e0a3"/><path d="M22 19h52m-52 56h52" stroke="#986f52" stroke-width="6" stroke-linecap="round"/>',
 eye:'<path d="M14 47q16-21 34-21 19 0 34 21-15 21-34 21-18 0-34-21Z" fill="#f5e8c8" stroke="#876e53" stroke-width="3"/><circle cx="48" cy="47" r="12" fill="#7e8f71"/><circle cx="48" cy="47" r="5" fill="#554e41"/>',
 scarf:'<path d="M27 27q6-15 21-11 22-4 24 12v13H58l7 35-18 3-7-38H27Z" fill="#b27770"/><path d="M31 25h36M48 60l13-2m-12 8 13-2" fill="none" stroke="#d2a58e" stroke-width="4"/>',
 flake:'<path d="M48 13v65M20 28l56 35m0-35L20 63m20-43 8 8 8-8m-16 49 8-8 8 8" stroke="#7ca6aa" stroke-width="4" fill="none" stroke-linecap="round"/>',
 plastic:'<path d="M27 35h42l6 38H22Z" fill="#8ca8ab"/><path d="M37 39V24h20v15m-27 6-4 23m30-21 8 20" stroke="#d2ded0" stroke-width="4" fill="none" stroke-linecap="round"/>',
 door:'<path d="M29 16h38v62H29Z" fill="#a97c5d"/><path d="M37 23h22v45H37Z" fill="#c49a73"/><circle cx="58" cy="49" r="4" fill="#e4c379"/>',
 bubbles:'<path d="M17 22h54v37H47l-14 12V59H17Z" fill="#91a68c"/><path d="M30 36h29m-29 10h19" stroke="#f2e6c9" stroke-width="4" stroke-linecap="round"/>',
 cloth:'<path d="M22 26q12-4 19 4t30-3l7 40q-12 5-23-1-8-7-31 3Z" fill="#c6a68e"/><path d="m27 39 44-5M27 48l45-5m-43 14 45-4" fill="none" stroke="#eed4ad" stroke-width="3"/>',
 bowl:'<path d="M16 45h64q-5 27-32 28-28-1-32-28Z" fill="#88a596"/><ellipse cx="48" cy="45" rx="32" ry="9" fill="#d5af74"/><path d="M39 29q-7-5 0-14m13 14q-7-5 0-14" stroke="#a2aa8b" stroke-width="2.5" stroke-linecap="round" fill="none"/>',
 drawer:'<rect x="20" y="23" width="56" height="49" rx="5" fill="#ba9270"/><path d="M22 47h52m-33-12h13m-13 24h13" stroke="#825f4a" stroke-width="4" stroke-linecap="round"/>',
 pencil:'<path d="m20 65 7-17 42-29 9 13-43 30Z" fill="#d8af6c"/><path d="m20 65 4-10 6 7Z" fill="#76635c"/><path d="m66 21 9-6 8 13-9 6Z" fill="#b98987"/>',
 brush:'<path d="m26 70 37-36" stroke="#70958c" stroke-width="9" stroke-linecap="round"/><path d="m58 36 15-16 9 9-14 16Z" fill="#b5baa2"/><path d="m64 28 9 9m-5-14 9 9" stroke="#f3e6c6" stroke-width="2"/>',
 key:'<circle cx="36" cy="36" r="14" stroke="#b38e57" stroke-width="8" fill="none"/><path d="m46 47 25 22m-4-6-8 8m2-14-8 8" stroke="#b38e57" stroke-width="7" stroke-linecap="round"/>',
 bottle:'<rect x="33" y="28" width="30" height="46" rx="8" fill="#92b2aa"/><rect x="38" y="17" width="20" height="13" rx="3" fill="#779789"/><path d="M38 48h21m-21 8h21" stroke="#d9e5cc" stroke-width="3"/>',
 coaster:'<path d="M23 27h50v45H23Z" fill="#b58d69"/><path d="M31 35h34v29H31Z" fill="none" stroke="#e3bd90" stroke-width="3"/>',
 teapot:'<path d="M24 43Q24 29 48 29t26 23Q75 71 49 73 22 72 24 43Z" fill="#b68e83"/><path d="M75 44q18-5 11 14-3 10-15 9M25 43l-12-9 5 20 9 8M42 26h13m-8-5h4" fill="none" stroke="#946759" stroke-width="5" stroke-linecap="round"/>',
 watering:'<path d="M29 36h38l-5 35H34Z" fill="#9ba86f"/><path d="M65 41q25-6 13 17l-14 3m-32-11L16 34l-6 4" fill="none" stroke="#718958" stroke-width="6" stroke-linecap="round"/>',
 smile:paperFace('smile'), sleepy:paperFace('sleep'),
 ...Object.fromEntries(['rabbit','bear','squirrel','turtle','giraffe','sheep','cat','zebra','elephant','butterfly','duck'].map(n=>[n,paperAnimal(n)]))
});
Object.assign(PAPER_MAP,{'🍋':'lemon','✧':'star','⏳':'timer','👀':'eye','🚿':'watering','🧣':'scarf','❄️':'flake','🛍️':'plastic','🚪':'door','🐇':'rabbit','🐻':'bear','🤝':'hand','🫶':'hand','🕰️':'clock','💬':'bubbles','🙂':'smile','🧻':'cloth','🍲':'bowl','🗃️':'drawer','🥒':'cucumber','🐿️':'squirrel','🐢':'turtle','🦒':'giraffe','🐑':'sheep','🐈':'cat','🦓':'zebra','🐘':'elephant','✏️':'pencil','🪥':'brush','🔑':'key','🦋':'butterfly','😋':'smile','🧩':'box','🥱':'sleepy','🍚':'bowl','🔓':'key','🧤':'hand','🧴':'bottle','🟫':'coaster','🫖':'teapot','🦆':'duck','🏃':'hand','🍽️':'bowl'});
/* Unambiguous object shapes for picture choices, including pre-reading presets. */
Object.assign(PAPER_PATHS,{
 tree:'<path d="M45 72V54h10v18" fill="#936b4d"/><path d="M25 45q-7-17 9-22 2-14 16-14 12 0 17 13 17 5 10 22 9 13-5 20H29q-13-7-4-19Z" fill="#769762"/><path d="M30 46q10 3 19-1 11 5 23 0" fill="none" stroke="#acc28c" stroke-width="3" stroke-linecap="round"/>',
 sky:'<circle cx="65" cy="30" r="17" fill="#e4bc6b"/><path d="M11 64q-4-11 11-14-2-14 15-16 12 0 17 11 21-4 24 11 3 9-8 15H18Z" fill="#d2e3dd"/><path d="M22 57q9 0 13-7m28 5 14 2" fill="none" stroke="#98b7b9" stroke-width="3" stroke-linecap="round"/>',
 plate:'<ellipse cx="48" cy="53" rx="37" ry="19" fill="#ddc89f" stroke="#a88b61" stroke-width="2.6"/><ellipse cx="48" cy="49" rx="34" ry="15" fill="#f5ebd2"/><ellipse cx="48" cy="49" rx="24" ry="9" fill="#ebd9b0" stroke="#c9ac83" stroke-width="2"/>',
 shoe:'<path d="M21 55l14-7 8-19 19 4 4 20 14 4q9 4 6 15H19q-7-9 2-17Z" fill="#b38372"/><path d="m43 38 20 3m-23 4 24 3m-45 19h67" fill="none" stroke="#f5ddb5" stroke-width="4" stroke-linecap="round"/>',
 glove:'<path d="M37 76q0-12-14-30-4-7 3-10 3-1 11 8l-1-20q0-13 11-14 15-1 20 9 5 12 3 39l-5 18Z" fill="#8ea486"/><path d="M35 71h30" stroke="#c0c79d" stroke-width="7"/>',
 jar:'<path d="M22 32h52l-4 41H27Z" fill="#9eae86"/><path d="M34 33q-1-20 14-20 15 0 14 20m-30 17h33m-33 8h32m-31 8h30" fill="none" stroke="#cdd1a5" stroke-width="4" stroke-linecap="round"/>',
 bookstack:'<rect x="16" y="51" width="61" height="17" rx="4" fill="#bc8874"/><rect x="26" y="33" width="54" height="18" rx="4" fill="#789f8a"/><path d="M34 39h39m-39 5h39M23 57h47m-47 5h47" stroke="#eee0be" stroke-width="2.5" stroke-linecap="round"/>',
 bookclosed:'<path d="M27 25h43q7 0 7 6v36H29q-10-4-8-11V32q0-6 6-7Z" fill="#b78376"/><path d="M30 55h47v12H30q-7-1-6-6t6-6Z" fill="#eee1bd"/><rect x="37" y="34" width="21" height="10" rx="3" fill="#dab586"/>',
 bagopen:'<path d="M24 43q6-22 24-22t24 22l6 29H18Z" fill="#83a18a"/><path d="M25 48q7-24 23-25 16 1 24 25Z" fill="#596e58"/><path d="M26 49h45" stroke="#eed9a9" stroke-width="5" stroke-linecap="round"/><path d="M35 59h26" stroke="#d6b680" stroke-width="6" stroke-linecap="round"/>',
 bookinbag:'<path d="M33 21h32v33H33Z" fill="#c98d72"/><path d="M40 25v24" stroke="#f0cc99" stroke-width="3"/><path d="M24 43h48l6 29H18Z" fill="#83a18a"/><path d="M24 47h47m-35 13h22" stroke="#d4b683" stroke-width="5" stroke-linecap="round"/>',
 pour:'<path d="M25 55h30l-4 20H29Z" fill="#9ec2bb"/><path d="m60 22 20 7-6 26-24-8 9-23Z" fill="#86aeba"/><path d="M54 44q-9 4-14 15" stroke="#73b0b2" stroke-width="4" stroke-linecap="round" fill="none"/>',
 tracks:'<path d="M35 30q12-2 13 10 1 15-14 13-10-2-8-12 2-8 9-11Zm22 19q13-1 13 13-1 13-14 14-13-4-11-13 2-11 12-14Z" fill="#b38a6a"/><path d="m32 25 5 2m18 18 5 1m-39-1-9 6m31 18-8 6" stroke="#d9b493" stroke-width="4" fill="none" stroke-linecap="round"/>',
 binocular:'<path d="m23 34 9-12h12v13h8V22h12l10 12 7 25q1 14-15 16-14 1-19-13-5 14-20 13-15-2-15-15Z" fill="#7d9586"/><circle cx="29" cy="60" r="10" fill="#55777d"/><circle cx="66" cy="60" r="10" fill="#55777d"/><path d="M24 58q3-6 8-4m30 4q3-6 8-4" stroke="#b4c4b2" stroke-width="3" stroke-linecap="round" fill="none"/>'
});
Object.assign(PAPER_MAP,{'🍽️':'plate','👟':'shoe','🧤':'glove','🏃':'tracks'});
const PAPER_LABEL_OVERRIDES={'쌍안경':'binocular','책 고르기':'bookstack','덮은 책':'bookclosed','가방 열기':'bagopen','책 넣기':'bookinbag','물 따르기':'pour','한 모금 마시기':'cup','양말 서랍':'drawer'};
const OBJECT_ATLASES=[
 ['rabbit','duck','cat','bear','turtle','butterfly','elephant','giraffe','bird'],
 ['apple','banana','pear','orange','strawberry','lemon','cup','book','bag']
];
const OBJECT_SPOTS=Object.fromEntries(OBJECT_ATLASES.flatMap((set,s)=>set.map((key,i)=>[key,[s,i%3,Math.floor(i/3)]])));
function objectPicture(key){
 const spot=OBJECT_SPOTS[key];if(!spot)return '';
 const [s,x,y]=spot;
 return '<span class="paper-object" style="--paper-x:'+x+';--paper-y:'+y+'" aria-hidden="true"><img src="./atlas-objects-'+s+'.webp" alt="" draggable="false" decoding="async"></span>';
}
Object.assign(PAPER_MAP,{'🐦':'bird'});
