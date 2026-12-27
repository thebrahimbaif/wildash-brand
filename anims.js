// Category illustration motions, shared by the prototype and the brand site.
// Every distance is in the drawing's own units (320 x 320), so the motion scales with the picture.
const ANIM_ORIGIN={bottle:'50% 100%',drink:'50% 100%','large-kraft-parcel':'50% 100%','small-red-parcel':'50% 100%','gift-box':'50% 100%','shopping-bag':'50% 10%'};
function animCat(svg,i,rate=1,away=360){
 const all=[],EO='ease-in-out',turn=(...d)=>d.map(x=>({transform:`rotate(${x}deg)`})),rest={transform:'none'};
 const go=(part,frames,duration,o={})=>{const e=svg.querySelector('.p-'+part);if(!e)return;e.style.transformBox='fill-box';e.style.transformOrigin=ANIM_ORIGIN[part]||'50% 50%';const a=e.animate(frames,{duration,easing:EO,...o});a.playbackRate=rate;all.push(a);return a};
 if(i==0){
  go('delivery-moped',[rest,{transform:'translateX(28px) rotate(3deg)',offset:.18},{transform:`translateX(${-away}px) rotate(8deg)`,offset:.5,easing:'steps(1)'},{transform:`translateX(${away}px)`,offset:.501,easing:'cubic-bezier(.2,.8,.2,1)'},rest],900,{easing:'ease-in'});
  go('delivery-box',[rest,{transform:'translateY(-26px) rotate(5deg)'},{transform:'translateY(5px)'},rest],380,{delay:720});
  for(let k=0;k<4;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',262);c.setAttribute('cy',252);c.setAttribute('r',25);c.setAttribute('fill','#C9D6CD');c.style.cssText='transform-box:fill-box;transform-origin:50% 50%';svg.prepend(c);
   const a=c.animate([{transform:'scale(0)'},{transform:`translate(${-k*34}px,-22px) scale(1)`,offset:.35},{transform:`translate(${34-k*22}px,-52px) scale(0)`}],{duration:480,delay:130+k*60,fill:'both'});a.playbackRate=rate;a.finished.then(()=>c.remove(),()=>c.remove());all.push(a)}}
 if(i==1){go('bottle',turn(0,-7,6,-4,2,0),620);
  go('capsule',[rest,{transform:'translateY(-70px) rotate(-190deg)',offset:.45},{transform:'translateY(6px) rotate(-360deg)',offset:.82},{transform:'rotate(-360deg)'}],760,{delay:60});
  go('tablet',[rest,{transform:'translateY(-44px)',offset:.45},{transform:'translateY(5px) scaleY(.9)',offset:.82},rest],620,{delay:180})}
 if(i==2){[['top-bun',-46,-9],['lettuce',-30,4],['cheese',-20,-3],['patty',-12,2]].forEach(([s,y,r],k)=>go(s,[rest,{transform:`translateY(${y}px) rotate(${r}deg)`,offset:.34},{transform:'translateY(7px)',offset:.62},rest],640+k*20));go('drink',turn(0,7,-5,3,0),700)}
 if(i==3)[['large-kraft-parcel',0],['small-red-parcel',190]].forEach(([s,delay])=>go(s,[{transform:'translateY(-330px) rotate(-10deg)'},{transform:'none',offset:.45,easing:'ease-out'},{transform:'translateY(10px) scale(1.06,.9)',offset:.56},{transform:'translateY(-14px)',offset:.74},rest],640,{delay,fill:'backwards',easing:'cubic-bezier(.5,0,1,.6)'}));
 if(i==4){go('shopping-bag',turn(0,9,-7,5,-3,0),820);go('gift-box',[rest,{transform:'translateY(-58px) rotate(10deg)',offset:.4},{transform:'translateY(7px) scale(1.06,.92)',offset:.72},rest],680,{delay:90});go('gift-bow',[rest,{transform:'scale(1.35)',offset:.5},rest],420,{delay:520})}
 return all}
