{const BASE='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#yr').textContent=new Date().getFullYear();
$('#menu').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)};
// remember which service was picked, for the contact form
const pick=v=>$$('[name=kind]').forEach(r=>r.checked=r.value===v);
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('pick',a.dataset.pick)}catch(e){}pick(a.dataset.pick)}));
if($('#scene')){
// hospital scene: original drawing, walk cycle solved with two-bone legs
const cv=$('#scene'),cx=cv.getContext('2d');let W=0,H=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,seen=true,last=0,T=0;
const S1='#5b3524',S2='#8d5a3b',S3='#c98f68',S4='#efc3a0',S5='#3e2419';
const near=[
 {k:'walk',v:34,skin:S2,top:'#fff',coat:1,pants:'#0b2a6b',hair:'short',hc:'#17120f',item:'board',steth:1},
 {k:'chair',v:27,skin:S4,top:'#12a0c4',pants:'#12a0c4',hair:'bun',hc:'#6b3a1e',pskin:S1,ptop:'#ffb52e',phair:'#d9dde6'},
 {k:'walk',v:-31,skin:S1,top:'#1557e6',pants:'#1557e6',hair:'afro',hc:'#120d0b',item:'cup',cap:0},
 {k:'pair',v:24,skin:S3,top:'#ff8f6b',pants:'#28406f',hair:'long',hc:'#2a1a12',cskin:S3,ctop:'#ffd05c'},
 {k:'cart',v:-26,skin:S4,top:'#0b2a6b',pants:'#24407c',hair:'short',hc:'#a8683a'},
 {k:'walk',v:38,skin:S5,top:'#e9f2ff',pants:'#3a4f7d',hair:'hijab',hc:'#7a3f8f',item:'bag'}];
const far=[
 {k:'walk',v:-19,skin:S4,top:'#7fb6f5',pants:'#7fb6f5',hair:'short',hc:'#5a4632',item:'board'},
 {k:'walk',v:21,skin:S2,top:'#dcebff',coat:1,pants:'#476ab0',hair:'bun',hc:'#2a1d18'},
 {k:'drip',v:13,skin:S3,top:'#cfe3fb',pants:'#cfe3fb',hair:'short',hc:'#9aa3b5'},
 {k:'walk',v:-23,skin:S1,top:'#f3c56b',pants:'#4a639b',hair:'short',hc:'#1a1412',item:'phone'}];
const seg=(x1,y1,x2,y2,w,c)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap='round';cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()};
const poly=(p,c)=>{cx.fillStyle=c;cx.beginPath();p.forEach((q,i)=>i?(q.length>2?cx.quadraticCurveTo(...q):cx.lineTo(...q)):cx.moveTo(...q));cx.closePath();cx.fill()};
const rr=(x,y,w,h,r,c)=>{cx.fillStyle=c;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()};
const dot=(x,y,r,c)=>{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
const dim=(c,a)=>{const n=parseInt(c.length<5?c.slice(1).replace(/./g,'$&$&'):c.slice(1),16);return `rgb(${[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(v*(1-a)+[11,42,107][i]*a))})`};
const STR=26;
const knee=(hx,hy,ax,ay,l1,l2,s)=>{const dx=ax-hx,dy=ay-hy,d=Math.min(Math.hypot(dx,dy),l1+l2-.05),a=Math.atan2(dy,dx),b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));return[hx+l1*Math.cos(a-s*b),hy+l1*Math.sin(a-s*b)]};
const leg=(p,c,shoe,hx,hy)=>{p=((p%1)+1)%1;let x,y,r;if(p<.5){x=STR/2-p*2*STR;y=0;r=p>.4?(p-.4)*5:0}else{const q=(p-.5)*2;x=-STR/2+STR*(.5-.5*Math.cos(Math.PI*q));y=-Math.sin(Math.PI*q)*7;r=.5*(1-q)-.35*Math.sin(Math.PI*q*.5)*q}
 const ax=x,ay=y-4.5,[kx,ky]=knee(hx,hy,ax,ay,23,22,1);seg(hx,hy,kx,ky,9.5,c);seg(kx,ky,ax,ay,7.4,c);cx.save();cx.translate(ax,ay);cx.rotate(r);poly([[-4,-2],[4,-2],[11,1,11,4.4],[-4.400,4.4]],shoe);cx.restore()};
const arm=(sx,sy,a,b,c,skin,l1=15,l2=14)=>{const ex=sx+l1*Math.sin(a),ey=sy+l1*Math.cos(a),hx=ex+l2*Math.sin(a+b),hy=ey+l2*Math.cos(a+b);seg(sx,sy,ex,ey,6.6,c);seg(ex,ey,hx,hy,5.6,c);dot(hx+1.5*Math.sin(a+b),hy+1.5*Math.cos(a+b),3.1,skin);return[hx,hy]};
const head=(x,y,o)=>{const h=o.hc;if(o.hair==='long')poly([[x-8,y-6],[x-11,y+8,x-8,y+16],[x+1,y+14],[x+2,y-4]],h);if(o.hair==='bun')dot(x-8.500,y-5,4,h);if(o.hair==='afro')dot(x-1.500,y-3.500,10.6,h);
 seg(x-1,y+6,x-1.500,y+12,6,dim(o.skin,.14));cx.fillStyle=o.skin;cx.beginPath();cx.ellipse(x,y,7,8.2,0,0,7);cx.fill();poly([[x+6,y-1],[x+8.6,y+2],[x+6,y+3]],o.skin);
 if(o.hair==='hijab'){poly([[x+3,y-9],[x-10,y-12,x-9.500,y+3],[x-11,y+14,x-8,y+18],[x+5,y+18],[x+3,y+9],[x-2,y+6,x+0,y-1],[x+1,y-6,x+5,y-7.500]],h)}
 else if(o.hair==='afro')poly([[x+5.500,y-6],[x-1,y-4,x-2,y+2],[x-8,y+3],[x-9,y-8],[x-1,y-12]],h);
 else{poly([[x+6.600,y-4.500],[x+2,y-6,x-1,y-3],[x-3,y+1],[x-6.500,y+3],[x-9,y-6,x-4,y-9.500],[x+3,y-12,x+6.600,y-4.500]],h)}
 dot(x-1.400,y+1,1.500,dim(o.skin,.1))};
const body=(o,ph,armMode)=>{const bob=-Math.abs(Math.cos(ph*2*Math.PI))*1.6,hy=-46.6+bob,sy=-76+bob,sw=Math.sin(ph*2*Math.PI),dk=dim(o.top,.16),pd=dim(o.pants,.22);let hand;
 // back limbs
 if(armMode!=='push')arm(1,sy+3,-sw*.5+.05,.3,dim(o.top,.24),dim(o.skin,.2));else arm(2,sy+3,.75,.75,dim(o.top,.24),dim(o.skin,.2));
 leg(ph+.5,pd,'#0a1c45',0,hy);
 if(o.coat)poly([[-8,sy+1],[-10,hy],[-13-sw*2,hy+21],[9+sw*2,hy+21],[9,hy],[8,sy+1],[0,sy-4,-8,sy+1]],dk);
 leg(ph,o.pants,'#0f2a63',0,hy);
 poly([[-7.500,sy+2],[-9.500,sy+14,-7.500,hy+3],[7.500,hy+3],[9.800,sy+14,7.500,sy+2],[0,sy-4.500,-7.500,sy+2]],o.top);
 if(o.coat){poly([[-7.500,sy+2],[-10,hy],[-12-sw*2.500,hy+20],[2+sw*2,hy+20],[4,hy-4],[5,sy+1]],o.top);seg(4.500,sy+5,2.800+sw*1.500,hy+18,.9,dk);rr(-5,hy-1,6,7,1.200,dk)}
 if(o.steth){cx.strokeStyle='#0b2a6b';cx.lineWidth=1.500;cx.beginPath();cx.moveTo(-2,sy);cx.quadraticCurveTo(5,sy+4,5,sy+15);cx.stroke();dot(5,sy+16,2.100,'#ffb52e')}
 head(1.500,sy-14,o);
 if(armMode==='push')hand=arm(0,sy+4,.7,.8,o.top,o.skin);
 else if(o.item==='board'){hand=arm(0,sy+4,.15,1.500,o.top,o.skin);cx.save();cx.translate(hand[0]+1,hand[1]-6);cx.rotate(.18);rr(-3,-9,11,16,1.500,'#ffb52e');rr(-1.500,-6.500,8,12,1,'#fff');cx.restore()}
 else if(o.item==='phone'){hand=arm(0,sy+4,.25,2,o.top,o.skin);rr(hand[0]-1,hand[1]-7,4,8,1,'#0b2a6b')}
 else if(o.item==='cup'){hand=arm(0,sy+4,.1,1.700,o.top,o.skin);poly([[hand[0]-1,hand[1]-6],[hand[0]+6,hand[1]-6],[hand[0]+5,hand[1]+3],[hand[0],hand[1]+3]],'#fff');rr(hand[0]-1.500,hand[1]-7.500,8,2.200,1,'#ffb52e')}
 else hand=arm(0,sy+4,sw*.5+.05,.32,o.top,o.skin);
 if(o.item==='bag'){seg(4,sy+1,-9,hy-2,1.600,'#0b2a6b');rr(-16,hy-4,14,13,3,'#0b2a6b');rr(-16,hy-4,14,5,2,'#1557e6')}
 return hand};
const wheel=(x,y,r,rot,c)=>{cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke();cx.lineWidth=.8;for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));cx.stroke()}dot(x,y,2,c)};
const draw1=(o,x,y,s,t)=>{const d=o.v>0?1:-1,dist=Math.abs(o.v)*t,ph=dist/(2*STR)+(o.o||0);cx.save();cx.translate(x,y);cx.scale(s*d,s);
 cx.fillStyle='rgba(11,42,107,.2)';cx.beginPath();cx.ellipse(o.k==='walk'?2:20,1,o.k==='walk'?19:42,3.600,0,0,7);cx.fill();
 if(o.k==='walk')body(o,ph);
 if(o.k==='drip'){body(o,ph,'push');const px=27;seg(px,-2,px,-100,1.800,'#e9f2ff');seg(px-6,-100,px+6,-100,1.800,'#e9f2ff');rr(px+2,-98,8,14,2.500,'#fff');rr(px+2,-91,8,7,2,'#ffd98a');seg(px-9,-2,px+9,-2,2,'#e9f2ff');dot(px-9,-1.500,2,'#0b2a6b');dot(px+9,-1.500,2,'#0b2a6b')}
 if(o.k==='pair'){body(o,ph);cx.save();cx.translate(23,0);cx.scale(.62,.62);body({skin:o.cskin,top:o.ctop,pants:'#1557e6',hair:'afro',hc:'#241610'},ph*1.6);cx.restore();seg(9,-49,17,-46,4.500,o.top)}
 if(o.k==='chair'){body(o,ph,'push');const r=dist/15;wheel(43,-15,15,r,'#0a1f52');seg(24,-52,33,-50,2.400,'#0a1f52');seg(33,-52,37,-24,2.400,'#0a1f52');
  poly([[34,-58],[39,-25],[62,-25],[62,-21],[36,-20],[31,-57]],'#0b2a6b');seg(44,-27,60,-28,9.500,'#5a78b8');seg(60,-28,63,-10,7.600,'#5a78b8');poly([[59,-8],[70,-8],[72,-4],[59,-4]],'#fff');
  poly([[37,-56],[36,-30],[50,-28],[52,-54],[44,-60,37,-56]],o.ptop);head(46,-69,{skin:o.pskin,hair:'short',hc:o.phair});arm(44,-52,.35,1.050,dim(o.ptop,.1),o.pskin,12,12);seg(44,-34,60,-34,2.600,'#0a1f52');seg(60,-34,64,-7,1.800,'#0a1f52');wheel(62,-5,4.500,r*3,'#0a1f52')}
 if(o.k==='cart'){body(o,ph,'push');const r=dist/5;seg(24,-52,28,-52,2.600,'#e9f2ff');seg(28,-54,28,-8,2.600,'#e9f2ff');seg(72,-46,72,-8,2.600,'#e9f2ff');rr(27,-12,47,4,1.500,'#e9f2ff');rr(27,-34,47,4,1.500,'#e9f2ff');rr(31,-26,18,14,2,'#6db4ff');rr(51,-22,16,10,2,'#ffb52e');rr(32,-50,15,16,2,'#fff');rr(37.500,-46,4,8,.8,'#e2492f');rr(35.500,-44,8,4,.8,'#e2492f');rr(50,-46,18,12,2,'#1557e6');wheel(33,-4,4,r,'#0a1f52');wheel(68,-4,4,r,'#0a1f52')}
 cx.restore()};
const tree=(x,y,r,c)=>{seg(x,y,x,y-r*1.200,r*.16,'#7aa8dc');dot(x,y-r*1.700,r*.8,c);dot(x-r*.5,y-r*1.250,r*.6,c);dot(x+r*.55,y-r*1.250,r*.62,c)};
const room=()=>{const fy=H*.8,u=H/360;cx.clearRect(0,0,W,H);
 const f=cx.createLinearGradient(0,fy,0,H);f.addColorStop(0,'#b7d8fd');f.addColorStop(1,'#e8f3ff');
 // windows, doors and desk repeat across the wall
 const bay=430*u,n=2*Math.ceil(W/bay/2)+1,mid=(n-1)/2,x0=(W-n*bay)/2;
 for(let i=0;i<n;i++){const x=x0+i*bay,kind=Math.abs(i-mid)%2===0;
  if(!kind){const ww=300*u,wh=190*u,wy=fy-wh-34*u,wx=x+(bay-ww)/2;rr(wx-7*u,wy-7*u,ww+14*u,wh+14*u,14*u,'#ffffff40');cx.save();cx.beginPath();cx.roundRect(wx,wy,ww,wh,9*u);cx.clip();const g=cx.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'#cfe6ff');g.addColorStop(1,'#f6fbff');cx.fillStyle=g;cx.fillRect(wx,wy,ww,wh);
   dot(wx+236*u,wy+48*u,20*u,'#ffd98a');[[8,70,40],[52,104,34],[92,56,50],[150,88,38],[196,120,30],[232,64,56]].forEach(b=>rr(wx+b[0]*u,wy+wh-b[1]*u,b[2]*u,b[1]*u,3*u,'#a9cdf5'));
   tree(wx+40*u,wy+wh+4*u,30*u,'#6fa6e8');tree(wx+128*u,wy+wh+6*u,24*u,'#83b5ee');tree(wx+262*u,wy+wh+4*u,32*u,'#6fa6e8');cx.restore();
   cx.fillStyle='#ffffffd9';[1,2].forEach(m=>cx.fillRect(wx+ww*m/3-2.500*u,wy,5*u,wh));cx.fillRect(wx-10*u,wy+wh,ww+20*u,8*u)}
  else{const dw=132*u,dh=214*u,dx=x+(bay-dw)/2;rr(dx-9*u,fy-dh-9*u,dw+18*u,dh+9*u,8*u,'#0b2a6b55');[0,1].forEach(m=>{const px=dx+m*(dw/2+1.500*u);rr(px,fy-dh,dw/2-1.500*u,dh,4*u,'#e4f0ff');rr(px+16*u,fy-dh+30*u,dw/2-34*u,70*u,8*u,'#8fc2fb');rr(px+(m?6:dw/2/u-14)*u,fy-92*u,5*u,34*u,3*u,'#1557e6');rr(px,fy-26*u,dw/2-1.500*u,26*u,0,'#b9d5f7')});
   rr(dx-22*u,fy-dh-52*u,dw+44*u,32*u,9*u,'#0b2a6b');cx.fillStyle='#fff';cx.font=`600 ${17*u}px Figtree,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('Pharmacy',dx+dw/2+12*u,fy-dh-35*u);rr(dx+2*u,fy-dh-38*u,16*u,5*u,1,'#ffb52e');rr(dx+7.500*u,fy-dh-43.500*u,5*u,16*u,1,'#ffb52e');
   const px=dx+dw+56*u;poly([[px-15*u,fy-34*u],[px+15*u,fy-34*u],[px+11*u,fy+6*u],[px-11*u,fy+6*u]],'#fff');[-.9,-.45,0,.45,.9].forEach((a,j)=>{cx.save();cx.translate(px,fy-34*u);cx.rotate(a);cx.fillStyle=j%2?'#0f45bb':'#0b2a6b';cx.beginPath();cx.ellipse(0,-34*u,8*u,34*u,0,0,7);cx.fill();cx.restore()});
   const bx=dx-70*u;rr(bx-42*u,fy-30*u,84*u,9*u,4*u,'#ffb52e');rr(bx-42*u,fy-62*u,84*u,22*u,6*u,'#ffc65c');rr(bx-34*u,fy-22*u,5*u,26*u,2*u,'#0b2a6b');rr(bx+29*u,fy-22*u,5*u,26*u,2*u,'#0b2a6b')}}
 cx.globalCompositeOperation='destination-over';cx.fillStyle=f;cx.fillRect(0,fy,W,H-fy);cx.globalCompositeOperation='source-over';
 cx.fillStyle='#ffffff8c';cx.fillRect(0,fy-1.500*u,W,3*u)};
let back;
const size=()=>{const b=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;if(!W)return;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);room();back=document.createElement('canvas');back.width=cv.width;back.height=cv.height;back.getContext('2d').drawImage(cv,0,0);frame()};
const row=(list,y,s,t)=>{const span=W+300*s,gap=Math.max(span,list.length*170*s);list.forEach((o,i)=>{const p=((i+.35+(i%2)*.18)*gap/list.length+o.v*s*t)%gap,x=(p+gap)%gap-150*s;if(x<W+150*s)draw1(o,x,y,s,t+i*3.7)})};
const frame=()=>{if(!back)return;cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(back,0,0);cx.restore();row(far,H*.865,H*.0052,T);row(near,H*.965,H*.0066,T)};
const tick=n=>{if(playing&&seen&&!document.hidden){T+=Math.min((n-last)/1000,.05);frame()}last=n;requestAnimationFrame(tick)};
T=6;const ro=new ResizeObserver(size);ro.observe(cv);const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting});io.observe(cv);document.fonts&&document.fonts.ready.then(size);requestAnimationFrame(tick);
// brands
const brands=['PillPoint','HealthScope Media','HerWellness Collective','VitalMan Health','MindHarbour','ClinixFlow','Foroveta'],slots=$$('.roll b');let bi=slots.length,si=0;
slots.forEach((b,i)=>b.textContent=brands[i]);
setInterval(()=>{if(!playing||document.hidden)return;const vis=slots.filter(b=>b.offsetParent);if(!vis.length)return;const b=vis[si++%vis.length];b.classList.add('out');setTimeout(()=>{while(vis.some(v=>v!==b&&v.textContent===brands[bi%brands.length]))bi++;b.textContent=brands[bi++%brands.length];b.classList.remove('out')},520)},1700);
const mb=$('#motion'),ml=()=>{mb.textContent=playing?'Pause motion':'Play motion'};ml();mb.onclick=()=>{playing=!playing;ml()};
}
if($('#segs')){
// draft fixer
const segs=[
 {was:"Coffee can affect your blood pressure reading.",now:"Caffeine can raise your blood pressure reading by up to 10 mmHg within an hour. Coffee drinkers should wait at least 30 minutes before checking their BP to avoid a false high.",t:'Too vague',n:'Readers need to know how much, for how long and what to do about it. Source: Cleveland Clinic.'},
 {was:"Some experts say a full bladder can affect your numbers.",now:"The American Heart Association says a full bladder can raise a reading by up to 33 mmHg. So next time you check your blood pressure, use the bathroom first.",t:'No source',n:'“Some experts” tells a reader nothing. I name the source and give the figure.'},
 {was:"Optimal positioning necessitates appropriate dorsal support and uncrossed lower extremities.",now:"Sit with your back supported, your feet flat on the floor and your legs uncrossed.",t:'Too much jargon',n:'The advice is the same, but now anyone can follow it.'},
 {was:"At the end of the day, it goes without saying that you should always take a proper reading.",now:"Take a second reading after one minute, then use the average of the two.",t:'Filler',n:'The original line said nothing useful. The new one gives readers a step to follow.'}];
const state=[true,false,false,false];
$('#segs').innerHTML=segs.map((s,i)=>`<button class="seg" data-i="${i}"><span class="was">${s.was}</span><s>${s.was}</s><em>${s.now}</em></button>`).join('');
$('#notes').innerHTML=segs.map(s=>`<li><b>${s.t}</b>${s.n}</li>`).join('');
const show=()=>{$$('.seg').forEach((b,i)=>{b.classList.toggle('raw',!state[i]);b.setAttribute('aria-pressed',state[i])});$$('#notes li').forEach((l,i)=>l.classList.toggle('off',!state[i]));
 const n=state.filter(Boolean).length;$('#count').textContent=n===4?'All four fixed. Ready to publish.':`${n} of 4 fixed`;$('#fixall').textContent=n===4?'Show the rough draft':'Fix the whole draft'};
$('#segs').onclick=e=>{const b=e.target.closest('.seg');if(b){state[b.dataset.i]=!state[b.dataset.i];show()}};
$('#fixall').onclick=()=>{state.fill(!state.every(Boolean));show()};show();
}
if($('#lib')){
// library
const covers={
bp:`<rect width="600" height="290" fill="#1557e6"/><circle cx="300" cy="300" r="250" fill="#2c74f5"/><path d="M430 210c70 40 110 20 180-30" fill="none" stroke="#0b2a6b" stroke-width="16" stroke-linecap="round"/><circle cx="300" cy="172" r="132" fill="#0b2a6b"/><circle cx="300" cy="160" r="132" fill="#fff"/><circle cx="300" cy="160" r="112" fill="#e9f2ff"/><path d="M222 238A110 110 0 0 1 210 97" fill="none" stroke="#6db4ff" stroke-width="16"/><path d="M224 82A110 110 0 0 1 376 82" fill="none" stroke="#1557e6" stroke-width="16"/><path d="M390 97A110 110 0 0 1 378 238" fill="none" stroke="#ffb52e" stroke-width="16"/><path d="M300 160L366 104" stroke="#0b2a6b" stroke-width="9" stroke-linecap="round"/><circle cx="300" cy="160" r="15" fill="#0b2a6b"/><text x="300" y="226" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="600" font-size="22" fill="#0b2a6b">mmHg</text>`,
urine:`<rect width="600" height="290" fill="#cfe4ff"/><path d="M0 230h600v60H0z" fill="#9ccaff"/><ellipse cx="300" cy="258" rx="130" ry="14" fill="#5c9ff0"/><path d="M212 40h176l-16 196a24 24 0 0 1-24 22h-96a24 24 0 0 1-24-22z" fill="#fff"/><path d="M219 118h162l-10 114a18 18 0 0 1-18 16H247a18 18 0 0 1-18-16z" fill="#ffc85c"/><path d="M340 118h41l-10 114a18 18 0 0 1-18 16h-22z" fill="#f0a92a"/><g fill="#fff"><circle cx="240" cy="116" r="17"/><circle cx="270" cy="108" r="21"/><circle cx="304" cy="112" r="18"/><circle cx="334" cy="107" r="20"/><circle cx="361" cy="117" r="15"/><circle cx="286" cy="86" r="12"/><circle cx="319" cy="82" r="9"/></g><g fill="#ffe2a3"><circle cx="262" cy="178" r="8"/><circle cx="296" cy="208" r="6"/><circle cx="312" cy="160" r="5"/></g><path d="M200 34h200" stroke="#1557e6" stroke-width="16" stroke-linecap="round"/><path d="M240 150v64" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
medicare:`<rect width="600" height="290" fill="#0b2a6b"/><circle cx="470" cy="40" r="180" fill="#123a8c"/><g transform="translate(16 18) scale(.88)"><g transform="rotate(-24 270 160)"><rect x="120" y="112" width="300" height="104" rx="52" fill="#fff"/><path d="M270 112h98a52 52 0 0 1 0 104h-98z" fill="#1557e6"/><path d="M130 186c10 18 24 30 42 30h98v-18H172c-18 0-32-4-42-12z" fill="#cfe0f8"/><path d="M270 198h98c22 0 38-6 48-20-6 24-26 38-48 38h-98z" fill="#0f45bb"/><rect x="150" y="128" width="96" height="13" rx="6.500" fill="#e9f2ff"/><rect x="290" y="128" width="84" height="13" rx="6.500" fill="#6db4ff"/></g><g transform="rotate(10 455 170)"><path d="M385 170l38-46h110a12 12 0 0 1 12 12v70a12 12 0 0 1-12 12H423z" fill="#ffb52e"/><circle cx="421" cy="171" r="9" fill="#0b2a6b"/><path d="M490 146v44M472 174l18 18 18-18" fill="none" stroke="#0b2a6b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></g>`,
dental:`<rect width="600" height="290" fill="#6db4ff"/><circle cx="410" cy="150" r="118" fill="#e8921c"/><circle cx="404" cy="144" r="118" fill="#ffb52e"/><circle cx="404" cy="144" r="100" fill="#fff3d6"/><g fill="#ffc85c" stroke="#fff3d6" stroke-width="9" stroke-linejoin="round">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M404 138L372 58A92 92 0 0 1 436 58Z" transform="rotate(${a} 404 144)"/>`).join('')}</g><path d="M130 62c26-22 54-4 78-4s52-18 78 4c30 26 24 72 10 104-12 28-14 92-38 92-26 0-20-66-50-66s-24 66-50 66c-24 0-26-64-38-92-14-32-20-78 10-104z" fill="#0b2a6b" opacity=".28" transform="translate(10 10)"/><path d="M130 62c26-22 54-4 78-4s52-18 78 4c30 26 24 72 10 104-12 28-14 92-38 92-26 0-20-66-50-66s-24 66-50 66c-24 0-26-64-38-92-14-32-20-78 10-104z" fill="#fff"/><path d="M286 62c30 26 24 72 10 104-12 28-14 92-38 92-8 0-13-7-16-17 18-20 18-60 28-88 12-32 20-68 16-91z" fill="#d5e6fb"/><path d="M140 88c10-10 22-10 34-6" fill="none" stroke="#cfe4ff" stroke-width="10" stroke-linecap="round"/>`};
const lib=[
 ['bp','Never Take Your Blood Pressure Right After Doing These 5 Things','Heart health','blood-pressure-readings.pdf'],
 ['urine','If Your Urine Looks Like This, Your Kidneys May Be Sending a Warning Signal','Kidney health, written for Foroveta','foamy-urine-kidneys.pdf'],
 ['medicare','Medicare Drug Prices Change January 1, See Which Medications Are Included','Medicines and policy','medicare-drug-prices.pdf'],
 ['dental',"Dentists Say Don't Brush Your Teeth Right After Eating This",'Dental health','brushing-after-acidic-food.pdf']];
$('#lib').innerHTML=lib.map(([id,t,c])=>`<button class="card" data-id="${id}"><svg class="cover" viewBox="0 0 600 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${covers[id]}</svg><div class="meta"><h3>${t}</h3><span>${c}</span><i>Read it here</i></div></button>`).join('');
const dlg=$('#reader');
const open=id=>{const a=lib.find(x=>x[0]===id);if(!a)return;$('#art').replaceChildren($('#a-'+id).content.cloneNode(true));$('#pdf').href='samples/'+a[3];if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.style.overflow='hidden'};
const setHash=h=>{try{history.replaceState(null,'',h||location.pathname+location.search)}catch(e){}};
$('#lib').onclick=e=>{const b=e.target.closest('.card');if(b){open(b.dataset.id);setHash('#read-'+b.dataset.id)}};
$('#close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
dlg.onclose=()=>{document.body.style.overflow='';setHash(BASE)};
const fromHash=()=>{const m=location.hash.match(/^#read-(\w+)$/);if(m)open(m[1])};addEventListener('hashchange',fromHash);fromHash();
}
if($('#brief')){
// brief
const kinds=['One article','Regular content','Fact-check and edit'];
$('#kinds').innerHTML=kinds.map((k,i)=>`<label><input type="radio" name="kind" id="kind${i}" value="${k}"${i?'':' checked'}><span>${k}</span></label>`).join('');
$('#brief').onsubmit=e=>{e.preventDefault();const k=$('[name=kind]:checked').value,t=$('#topic').value.trim(),w=$('#when').value;
 location.href='mailto:pauloyeladewrites@gmail.com?subject='+encodeURIComponent('Health writing project: '+(t||k))+'&body='+encodeURIComponent(`Hi Paul,\n\nI'm looking for: ${k}\nTopic: ${t||'(to discuss)'}\nTiming: ${w}\n\nA bit more about the project:\n\n`)};
try{const p=sessionStorage.getItem('pick');if(p)pick(p)}catch(e){}
}
}
