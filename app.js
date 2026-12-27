{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const F='#0A3927',L='#E4F222',MO='#114A35',DL='#D2E212',CR='#FFF8E1',WH='#FFFFFF',NS='xmlns="http://www.w3.org/2000/svg"';
// ---------- artwork ----------
const keys=Object.keys(P),path=(k,a='')=>`<path fill-rule="evenodd" ${a} d="${P[k]}"/>`,letters=keys.map(k=>path(k)).join('');
const word=(c='currentColor',a='class="w"',inner=letters,vb='0 -26 2246 514')=>`<svg ${NS} viewBox="${vb}" fill="${c}" ${a}>${inner}</svg>`;
const mark=(c='currentColor',a='class="w"')=>`<svg ${NS} viewBox="0 0 645 484" fill="${c}" ${a}><path d="${P.W}"/></svg>`;
const icon=(bg,fg,a='')=>`<svg ${NS} viewBox="0 0 512 512" ${a}><rect width="512" height="512" rx="120" fill="${bg}"/><path fill="${fg}" transform="translate(259 256) scale(.72) translate(-322.45 -241.7)" d="${P.W}"/></svg>`;
const pic=(n,a='')=>`<svg viewBox="0 0 320 320" aria-hidden="true" ${a}>${CATS[n]}</svg>`;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1600)};
const copy=(s,m)=>{const no=()=>toast('Copying is blocked in this browser');try{navigator.clipboard.writeText(s).then(()=>toast(m),no)}catch{no()}};
$('#home').innerHTML=word('currentColor','aria-hidden="true"');
// ---------- opening: letters land, then scrolling zooms into the W ----------
const st=$('#stage'),FX=535,FY=120; // a solid point inside the W's right-hand stroke
st.innerHTML=`<g id="cam">${keys.map(k=>`<g class="k" data-k="${k}">${path(k)}</g>`).join('')}</g><rect id="flood" width="100%" height="100%" opacity="0"/>`;
function cam(){const W=st.clientWidth,H=st.clientHeight;if(!W)return;const z=$('#zoom'),run=z.offsetHeight-H,p=calm||run<=0?0:cl((scrollY-z.offsetTop+$('#top').offsetHeight)/run);
 const q=cl(p/.92),s0=Math.min(W*.8,1300)/2246,s1=Math.hypot(W,H)/2/52,s=s0*(s1/s0)**(q*q*(3-2*q)),m=cl((s-s0)/(s0*3)),e=m*m*(3-2*m);
 const fx=W/2+(FX-1123)*s0,fy=H/2+(FY-231)*s0,x=fx+(W/2-fx)*e,y=fy+(H/2-fy)*e;
 $('#cam').setAttribute('transform',`translate(${x-FX*s} ${y-FY*s}) scale(${s})`);$('#flood').setAttribute('opacity',cl((p-.88)/.06));$('#hint').style.opacity=1-cl(p*8);$('#top').classList.toggle('start',!$('#guide').hidden&&p<.12)}
const hop=(g,big)=>{if(calm||g.getAnimations().length)return;const d=g.dataset.k=='dot',u=d?-190:-70;g.animate([{transform:'none',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:`translateY(${u}px)`,offset:.38,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:'none',offset:.68},{transform:`translateY(${u*.16}px)`,offset:.82},{transform:'none'}],{duration:d?720:560})};
$$('.k',st).forEach((g,i)=>{g.onpointerenter=()=>hop(g);g.onclick=()=>hop(g);if(!calm){const d=g.dataset.k=='dot';g.animate([{transform:`translateY(${d?-1500:1500}px)`},{transform:`translateY(${d?26:-34}px)`,offset:.72},{transform:'none'}],{duration:d?620:760,delay:d?780:120+i*60,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})}});
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;cam()})},{passive:true});const camRO=new ResizeObserver(cam);camRO.observe(st);
// ---------- anatomy ----------
const slants=[[0,644.900],[638,768],[826,956],[1978,2108]].slice(1).map(([a])=>`<path d="M${a+22} -60L${a-88} 540"/>`).join('');
const AN=[['The W’s stroke','It starts wide, narrows and leans into the word. This one shape becomes every pattern.',['W']],['The slant','Upright strokes lean about 10 degrees, always to the right, so the name looks as if it is moving.',['i','l','D','h']],['The drop','The dot is a drop with a tail, the only loose piece in the logo. It is what people notice first.',['dot']],['The cut','Where two strokes meet, a thin wedge stays open. It keeps the heavy letters clear at small sizes.',['W','a','h']]];
$('#anaart').innerHTML=word(F,'role="img" aria-label="WilDash logo with the selected detail highlighted"',keys.map(k=>path(k,`class="k" data-k="${k}"`)).join('')+`<g class="g" stroke="${F}" stroke-width="5" stroke-dasharray="16 14" fill="none">${slants}</g>`,'0 -70 2246 620');
$('#anapick').innerHTML=AN.map(([n,t])=>`<button><b>${n}</b><span>${t}</span></button>`).join('');
const ana=i=>{$$('#anapick button').forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$$('#anaart .k').forEach(e=>e.style.opacity=AN[i][2].includes(e.dataset.k)?1:.16);$('#anaart .g').style.opacity=i==1?1:0};
$$('#anapick button').forEach((b,i)=>{b.onclick=()=>ana(i)});ana(0);
// ---------- sizes and versions ----------
const sz=$('#size'),size=()=>{const v=+sz.value,w=v>=64;$('#tryart').innerHTML=(w?word:mark)(F,`width="${v}" role="img" aria-label="WilDash"`);$('#sizename').textContent=w?'Logotype':'W';$('#sizeout').textContent=v+' px wide'};sz.oninput=size;size();
const V=[['Logotype','64 px wide or more',F,word(L,'width="900"')],['W','From 16 to 64 px',L,mark(F,'width="400"')],['App icon','On phones and in stores','#EEF2EA',icon(F,L,'width="400" height="400"')],['Lime app icon','When the main one gets lost on dark',MO,icon(L,F,'width="400" height="400"')]];
$('#versions').innerHTML=V.map(([n,u,b,a],i)=>`<div><div class="art" style="background:${b}">${a}</div><b>${n}</b><small>${u}</small><button class="text" data-i="${i}" aria-label="Copy ${n} as SVG">Copy SVG</button></div>`).join('');
$('#versions').onclick=e=>{const b=e.target.closest('.text');if(b)copy(V[b.dataset.i][3],V[b.dataset.i][0]+' SVG copied')};
// ---------- patterns ----------
const [A,B]=WIDE.split('Z').map(d=>d+'Z'),sh=(d,t='')=>`<path d="${d}"${t&&` transform="${t}"`}/>`;
const PT=[['Sweep','Two curves, the original',()=>sh(A)+sh(B)],['Stroke','One curve, as large as it goes',()=>sh(A,'translate(-960 -620) scale(1.92)')],['Pass','One curve and its half turn',()=>sh(A,'translate(-560 0)')+sh(A,'translate(2960 1350) rotate(180)')],['Convoy','The curve repeated in a row',()=>sh(A,'translate(-1010 0)')+sh(A,'translate(-110 0)')+sh(A,'translate(790 0)')],['Echo','A smaller curve inside a large one',a=>sh(A,'translate(-1290 -750) scale(2.2)')+`<g fill="${a}">${sh(A,'translate(75 0)')}</g>`],['Split','A single edge divides the space',()=>sh(B,'translate(-2900 -1650) scale(2.2)')]];
const PC=[['Forest',F,MO,L],['Lime',L,DL,F],['Bold',F,L,null]];
const curve=(i,a,b,at='class="fill"')=>`<svg ${NS} viewBox="0 0 2400 1350" preserveAspectRatio="xMidYMid slice" ${at} aria-hidden="true"><rect width="2400" height="1350" fill="${a}"/><g fill="${b}">${PT[i][2](a)}</g></svg>`;
const FM=[['Wide',''],['Square','1/1'],['Story','9/16'],['Banner','4/1']];let pi=0,pc=0,fi=0;
const segs=(id,a)=>$(id).innerHTML=a.map(([n],i)=>`<button data-i="${i}">${n}</button>`).join('');segs('#pcol',PC);segs('#fmt',FM);
$('#pats').innerHTML=PT.map(([n,d],i)=>`<button data-i="${i}"><span class="t"></span><b>${n}</b><small>${d}</small></button>`).join('');
function pat(){const [,a,b,c]=PC[pc],p=$('#pat');p.style.setProperty('--bg',a);p.style.setProperty('--ar',FM[fi][1]);p.classList.toggle('framed',fi>0);p.classList.toggle('strip',fi==3);
 $('#patart').innerHTML=curve(pi,a,b)+(c&&$('#patlogo').checked?word(c,'class="word" role="img" aria-label="WilDash"'):'');$('#patlogo').disabled=!c;$('.check').style.opacity=c?1:.45;
 $$('#pats button').forEach((e,i)=>{e.setAttribute('aria-pressed',i==pi);$('.t',e).innerHTML=curve(i,a,b)});for(const [s,v] of [['#pcol',pc],['#fmt',fi]])$$(s+' button').forEach((e,i)=>e.setAttribute('aria-pressed',i==v))}
const pick=(id,f,up)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;f(+b.dataset.i);pat();if(up)$('#pattern').scrollIntoView({behavior:calm?'auto':'smooth'})};
pick('#pats',i=>pi=i,1);pick('#pcol',i=>pc=i);pick('#fmt',i=>fi=i,1);$('#patlogo').onchange=pat;pat();$('#copypat').onclick=()=>copy(curve(pi,PC[pc][1],PC[pc][2],'width="2400" height="1350"'),PT[pi][0]+' SVG copied');
// ---------- do's and don'ts ----------
const tick_='<svg viewBox="0 0 16 16"><path d="M3 8.500l3.500 3.500L13 4.500"/></svg>',cross='<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
const half=(c,l,s,[bg,art])=>`<div class="${c}" style="background:${bg}">${art}<span class="tag">${s}${l}</span></div>`;
const rules=(id,a)=>$(id).innerHTML=a.map(([t,why,d,n])=>`<article><div class="pair">${half('ok','Do',tick_,d)}${half('no','Don’t',cross,n)}</div><h4>${t}</h4><p>${why}</p></article>`).join('');
const w=(c,s='')=>word(c,`class="w" style="${s}"`),D=122;
const room=word(F,'class="w" style="width:90%"',letters+`<rect x="${-D}" y="${-26-D}" width="${2246+2*D}" height="${514+2*D}" fill="none" stroke="${F}" stroke-width="7" stroke-dasharray="26 22"/>`,`${-D-8} ${-34-D} ${2262+2*D} ${530+2*D}`);
const crop=d=>word(F,'class="w"',['W','i','l'].map(k=>path(k)).join('')+d,'0 -34 960 526');
const many=word('','class="w"',keys.map((k,i)=>path(k,`fill="${[F,DL,MO,DL,F,DL,MO,F][i]}"`)).join(''));
const crowd=`<div style="position:relative;width:100%;height:100%"><svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="31" fill="${DL}"/><rect y="59" width="100" height="41" fill="${DL}"/></svg><div style="position:absolute;left:0;right:0;top:31%">${word(F,'style="width:100%;height:auto;max-height:54px"')}</div></div>`;
rules('#r-logo',[
 ['Give it room','Keep a space the height of the drop on every side. Shapes that touch the logo read as extra letters.',[WH,room],[WH,crowd]],
 ['Keep its proportions','Scale it from a corner. Stretching makes some strokes thick and others thin, and the curves stop matching the patterns.',[L,w(F)],[L,w(F,'transform:scale(.92,2.1)')]],
 ['Keep it level','The slant is already in the letters. Tilting the logo as well makes it look like it is falling or climbing.',[MO,w(L)],[MO,w(L,'transform:rotate(-17deg)')]],
 ['Use one colour','A single colour makes seven letters read as one name. Several colours break it into pieces.',[CR,w(F)],[CR,many]],
 ['Choose strong contrast','Lime on white almost disappears, above all on a phone in sunlight. Lime needs dark green behind it.',[MO,w(L)],[WH,w(L)]],
 ['Leave the edges clean','Shadows and outlines fill the thin cuts between strokes, and those cuts keep the name readable when it is small.',[L,w(F)],[L,word(L,`class="w" style="filter:drop-shadow(0 7px 4px #0A392799)"`,`<g stroke="${F}" stroke-width="26">${letters}</g>`)]],
 ['Keep the drop','The drop is the most recognisable detail. With a plain round dot, the logo could belong to anyone.',[WH,crop(path('dot'))],[WH,crop('<circle cx="722" cy="38" r="62"/>')]],
 ['Use the artwork, never type it','No font contains these letters. Typing the name gives a different logo each time.',[MO,w(L)],[MO,`<b style="color:${L};font-size:clamp(28px,3vw,38px);font-style:italic">WilDash</b>`]],
 ['Switch to the W when it’s small','At the size of a browser tab, seven letters become a smudge. The W fills the same space and stays clear.',[CR,mark(F,'width="34"')],[CR,word(F,'width="34"')]]]);
rules('#r-pat',[
 ['Go large','The curves work because you see only a part of them. Small and repeated, they turn into wallpaper and compete with the content.',[F,curve(0,F,MO)],[F,`<div class="fill" style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:32px">${`<div style="position:relative">${curve(0,F,MO)}</div>`.repeat(24)}</div>`]],
 ['Keep it quiet behind the logo','Behind a logo or text, use Forest or Lime. The Bold pair cuts through the letters, so use it alone.',[F,curve(0,F,MO)+w(L,'position:relative')],[F,curve(0,F,L)+w(WH,'position:relative')]],
 ['Keep the direction','The curves rise to the right like the letters. Flipped, they lean against the logo.',[L,curve(1,L,DL)],[L,curve(1,L,DL,'class="fill" style="transform:scaleX(-1)"')]]]);
const il=(n,s='')=>pic(n,`style="height:78%;position:relative;${s}"`);
rules('#r-ill',[
 ['Use a plain background','The drawings already carry a lot of detail. On a pattern, their outlines get lost.',[CR,il('restaurants')],[F,curve(0,F,L)+il('restaurants')]],
 ['Add a white circle on dark green','Several objects are dark green too and fade into the background. The circle brings their shape back.',[MO,`<span class="bub" style="--s:128px">${pic('coursier')}</span>`],[MO,il('coursier')]],
 ['Keep their own colours','Red, brown and orange belong to the objects, so a burger looks like a burger. Turned all green, the five look alike at small sizes.',[L,il('pharmacies')],[L,il('pharmacies','filter:grayscale(1) sepia(1) hue-rotate(75deg) saturate(1.8)')]]]);
// ---------- colour ----------
const C=[['Forest',F,'Backgrounds, text and the logo',L],['Lime',L,'Logo, buttons and highlights',F],['White',WH,'App screens and reading space',F],['Moss',MO,'Pattern on forest',WH],['Deep lime',DL,'Pattern on lime',F],['Cream',CR,'Soft background',F]];
const nm=h=>C.find(c=>c[1]==h)[0],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hsl=h=>{const [r,g,b]=rgb(h).map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let a=0;if(d)a=M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4;return`${Math.round(a*60)}, ${Math.round(d?d/(1-Math.abs(2*l-1))*100:0)}%, ${Math.round(l*100)}%`};
const lum=h=>{const [r,g,b]=rgb(h).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
$('#palette').innerHTML=[0,1,3,4,2,5].map(i=>C[i]).map(([n,h,u,t])=>`<article style="background:${h};color:${t}"><div><b>${n}</b><small>${u}</small></div><div class="codes">${[['HEX',h],['RGB',rgb(h).join(', ')],['HSL',hsl(h)]].map(([k,v])=>`<button data-copy="${v}" aria-label="Copy ${n} ${k} ${v}">${k=='HEX'?'':k+' '}${v}</button>`).join('')}</div></article>`).join('');
$('#palette').onclick=e=>{const b=e.target.closest('[data-copy]');if(b)copy(b.dataset.copy,b.dataset.copy+' copied')};
const grid=C.flatMap(c=>[L,F,WH].map(f=>[c[1],f])).filter(([b,f])=>b!=f);
$('#matrix').innerHTML=grid.map(([b,f])=>`<button data-b="${b}" data-f="${f}" style="background:${b}" aria-label="${nm(f)} logo on ${nm(b)}">${mark(f)}${ratio(b,f)<3?`<i>${cross}</i>`:''}</button>`).join('');
$('#pairart div').innerHTML=word('currentColor','role="img" aria-label="WilDash"');
const duo=(b,f)=>{const r=ratio(b,f),x=$('#pairart');x.style.background=b;x.style.color=f;$('p',x).innerHTML=`<b>${nm(f)} on ${nm(b).toLowerCase()}. ${r>=3?'Use it.':'Don’t use it.'}</b> ${r>=4.5?`Contrast is ${r.toFixed(1)}, well above the 4.5 that small text needs.`:`Contrast is only ${r.toFixed(1)}, and a logo needs at least 3.`} ${f} on ${b}`;$$('#matrix button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.b==b&&e.dataset.f==f))};
$('#matrix').onclick=e=>{const b=e.target.closest('button');if(b)duo(b.dataset.b,b.dataset.f)};duo(F,L);
// ---------- illustrations ----------
const IL=[['Coursier',CR,'The moped drives off, comes back round, and its box bounces'],['Pharmacies',L,'The capsule flips, the tablet hops and the bottle wobbles'],['Restaurants',F,'The burger lifts apart layer by layer while the drink sways'],['Marchandises',DL,'The big parcel lands first, then the small one'],['Boutiques',CR,'The bag swings, the gift jumps and its bow pops']];
const names=IL.map(i=>i[0].toLowerCase());let rate=1;const live=new Map();
$('#ills').innerHTML=IL.map(([n,c,t],i)=>`<button data-i="${i}" aria-label="Play ${n}"><span class="t" style="background:${c}">${pic(names[i])}</span><b lang="fr">${n}</b><small>${t}</small></button>`).join('');
const cards=$$('#ills button');
function play(i){const box=$('.t',cards[i]),s=$('svg',box);(live.get(i)||[]).forEach(a=>a.cancel());const w=s.getBoundingClientRect().width||1;live.set(i,animCat(s,i,rate,Math.max(360,(box.clientWidth+w)/2/w*320+30)))}
cards.forEach((b,i)=>{b.onclick=()=>play(i);b.onpointerenter=e=>{if(e.pointerType=='mouse'&&!calm&&!(live.get(i)||[]).some(a=>a.playState=='running'))play(i)}});
let seq=[];const all=()=>{seq.forEach(clearTimeout);seq=cards.map((_,i)=>setTimeout(()=>play(i),i*260/rate))};$('#playall').onclick=all;
$('#speed').innerHTML=[['Normal',1],['Half',.5],['Slow',.25]].map(([n,v])=>`<button data-v="${v}" aria-pressed="${v==1}">${n}</button>`).join('');
$('#speed').onclick=e=>{const b=e.target.closest('button');if(!b)return;rate=+b.dataset.v;$$('#speed button').forEach(x=>x.setAttribute('aria-pressed',x==b));all()};
$('#bubbles').innerHTML=[96,64,44].map(s=>`<div style="--s:${s}px">${names.map(n=>`<span class="bub">${pic(n)}</span>`).join('')}</div>`).join('');
$('#n1').innerHTML=pic('restaurants');$('#n2').innerHTML=icon(L,F);
// ---------- prototype ----------
$('#proto').insertAdjacentHTML('afterbegin',curve(0,F,MO,''));$('#again').onclick=()=>$('#frame iframe')?.contentWindow.postMessage('wildash-replay','*');
// ---------- navigation: one guide to scroll, two separate pages ----------
const parts=['logo','rules','colour','pattern'],pages=['illustrations','prototype'];
const mark_=h=>$$('#top nav a').forEach(a=>{if(a.hash=='#'+h)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
function show(){const h=location.hash.slice(1),pg=pages.includes(h);$('#guide').hidden=pg;pages.forEach(x=>$('#v-'+x).hidden=x!=h);
 if(pg){mark_(h);scrollTo(0,0);$('#top').classList.remove('start')}else{const s=parts.includes(h)?h:'logo';mark_(s);if(s=='logo')scrollTo(0,0);else $('#'+s).scrollIntoView();cam()}
 if(h=='prototype'&&!$('#frame iframe')){const f=document.createElement('iframe');f.src='prototype.html#embed';f.title='WilDash prototype';$('#frame').append(f)}if(h=='illustrations'&&!calm)all()}
addEventListener('scroll',()=>{if($('#guide').hidden)return;let c='logo';for(const s of parts)if($('#'+s).getBoundingClientRect().top<innerHeight*.4)c=s;if(!$(`#top nav a[href="#${c}"]`).hasAttribute('aria-current'))mark_(c)},{passive:true});
$('#top').onclick=e=>{const a=e.target.closest('a');if(a&&a.hash==location.hash)show()};
addEventListener('hashchange',show);show();
}
