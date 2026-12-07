/* Estúdio de Acabamentos — Renato Obras. Rooms built as CSS 3D boxes with procedural textures. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WA='5511900000000',wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);

/* ---------- procedural textures ---------- */
let seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647;
const cv=(n=512)=>{const c=document.createElement('canvas');c.width=c.height=n;return [c,c.getContext('2d')]};
const hex2=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const shade=(h,k)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return `rgb(${f(r)},${f(g)},${f(b)})`};
const noise=(x,n,a)=>{const d=x.getImageData(0,0,n,n),p=d.data;for(let i=0;i<p.length;i+=4){const v=(R()-.5)*a;p[i]+=v;p[i+1]+=v;p[i+2]+=v}x.putImageData(d,0,0)};
const out=c=>c.toDataURL('image/jpeg',.86);
const TX={
 marble(base,vein,soft){const [c,x]=cv();x.fillStyle=base;x.fillRect(0,0,512,512);
   for(let k=0;k<40;k++){x.fillStyle=hex2(soft,.10);x.beginPath();x.ellipse(R()*512,R()*512,40+R()*120,20+R()*60,R()*3,0,7);x.fill()}
   for(let v=0;v<7;v++){let px=R()*512,py=-20,w=.6+R()*2.4;x.strokeStyle=hex2(vein,.35+R()*.45);x.lineWidth=w;x.beginPath();x.moveTo(px,py);
     for(let s=0;s<40;s++){px+=(R()-.42)*34;py+=14+R()*10;x.lineTo(px,py)}x.stroke();
     x.lineWidth=w*4;x.strokeStyle=hex2(vein,.06);x.stroke()}
   noise(x,512,10);return out(c)},
 planks(col,h=64,gap=2){const [c,x]=cv();for(let y=0;y<512;y+=h){let xo=-R()*300;while(xo<512){const L=180+R()*260,t=(R()-.5)*.22;x.fillStyle=shade(col,t);x.fillRect(xo,y,L,h);
     for(let g=0;g<9;g++){x.strokeStyle=hex2('#000000',.05+R()*.07);x.lineWidth=.6+R()*1.2;x.beginPath();const yy=y+R()*h;x.moveTo(xo,yy);for(let s=0;s<=L;s+=20)x.lineTo(xo+s,yy+Math.sin(s/30+g)*2.4);x.stroke()}
     if(R()<.35){x.fillStyle=hex2('#3a2414',.25);x.beginPath();x.ellipse(xo+R()*L,y+h/2,8,4,0,0,7);x.fill()}
     x.fillStyle=hex2('#1a0e06',.55);x.fillRect(xo+L-gap,y,gap,h);xo+=L}
     x.fillStyle=hex2('#1a0e06',.6);x.fillRect(0,y+h-gap,512,gap)}noise(x,512,12);return out(c)},
 parquet(col){const [c,x]=cv();const u=128;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const hz=(i+j)%2;for(let k=0;k<4;k++){x.fillStyle=shade(col,(R()-.5)*.25);
     if(hz)x.fillRect(i*u,j*u+k*32,u,32);else x.fillRect(i*u+k*32,j*u,32,u);x.strokeStyle=hex2('#1a0e06',.45);x.lineWidth=1.5;
     if(hz)x.strokeRect(i*u,j*u+k*32,u,32);else x.strokeRect(i*u+k*32,j*u,32,u)}}noise(x,512,16);return out(c)},
 tiles(col,n=2,gr='#9a9893'){const [c,x]=cv();const s=512/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=shade(col,(R()-.5)*.06);x.fillRect(i*s,j*s,s,s)}
   noise(x,512,9);x.strokeStyle=gr;x.lineWidth=2.5;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*s,0);x.lineTo(i*s,512);x.moveTo(0,i*s);x.lineTo(512,i*s);x.stroke()}return out(c)},
 cement(col){const [c,x]=cv();x.fillStyle=col;x.fillRect(0,0,512,512);for(let k=0;k<70;k++){const g=x.createRadialGradient(0,0,0,0,0,1);const r=30+R()*110,px=R()*512,py=R()*512;
     x.fillStyle=hex2(R()<.5?'#ffffff':'#000000',.05+R()*.05);x.beginPath();x.arc(px,py,r,0,7);x.fill()}noise(x,512,22);return out(c)},
 terrazzo(col){const [c,x]=cv();x.fillStyle=col;x.fillRect(0,0,512,512);const cs=['#3b3b3b','#8d8d8d','#b36a4b','#ffffff','#c9b28a','#5f7a68'];
   for(let k=0;k<900;k++){x.fillStyle=cs[Math.floor(R()*cs.length)];x.beginPath();const px=R()*512,py=R()*512,r=1.5+R()*5;x.moveTo(px+r,py);for(let a=1;a<6;a++)x.lineTo(px+Math.cos(a*1.2+R())*r,py+Math.sin(a*1.2+R())*r);x.fill()}noise(x,512,10);return out(c)},
 travertine(col){const [c,x]=cv();x.fillStyle=col;x.fillRect(0,0,512,512);for(let k=0;k<120;k++){x.fillStyle=hex2(R()<.5?'#ffffff':'#7a5f3c',.06+R()*.08);x.fillRect(0,R()*512,512,1+R()*6)}
   for(let k=0;k<160;k++){x.fillStyle=hex2('#6b5233',.25);x.beginPath();x.ellipse(R()*512,R()*512,1+R()*5,.6+R()*1.4,0,0,7);x.fill()}noise(x,512,10);
   x.strokeStyle=hex2('#8a7458',.6);x.lineWidth=2;x.strokeRect(1,1,510,255);x.strokeRect(1,256,510,255);return out(c)},
 hydraulic(bg,c1,c2){const [c,x]=cv();const u=128;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const ox=i*u,oy=j*u;x.fillStyle=bg;x.fillRect(ox,oy,u,u);x.fillStyle=c1;
     [[0,0],[u,0],[0,u],[u,u]].forEach(([a,b])=>{x.beginPath();x.arc(ox+a,oy+b,40,0,7);x.fill()});
     x.fillStyle=c2;x.beginPath();x.moveTo(ox+u/2,oy+22);x.lineTo(ox+u-22,oy+u/2);x.lineTo(ox+u/2,oy+u-22);x.lineTo(ox+22,oy+u/2);x.fill();
     x.fillStyle=bg;x.beginPath();x.arc(ox+u/2,oy+u/2,14,0,7);x.fill();x.fillStyle=c1;x.beginPath();x.arc(ox+u/2,oy+u/2,6,0,7);x.fill();
     x.strokeStyle=hex2('#000000',.18);x.lineWidth=1.5;x.strokeRect(ox,oy,u,u)}noise(x,512,14);return out(c)},
 subway(col,gr,w=128,h=42,gloss=.18,vary=.07){const [c,x]=cv();x.fillStyle=gr;x.fillRect(0,0,512,512);for(let r=0,y=0;y<512;r++,y+=h){for(let xo=(r%2)*-w/2;xo<512;xo+=w){
     x.fillStyle=shade(col,(R()-.5)*vary*2);x.fillRect(xo+2,y+2,w-4,h-4);const g=x.createLinearGradient(0,y,0,y+h);g.addColorStop(0,hex2('#ffffff',gloss));g.addColorStop(.5,hex2('#ffffff',0));g.addColorStop(1,hex2('#000000',.06));x.fillStyle=g;x.fillRect(xo+2,y+2,w-4,h-4)}}
   noise(x,512,6);return out(c)},
 hexes(col,gr){const [c,x]=cv();x.fillStyle=gr;x.fillRect(0,0,512,512);const r=32,hh=Math.sqrt(3)*r;for(let i=-1;i<12;i++)for(let j=-1;j<11;j++){const cx=i*r*1.5,cy=j*hh+(i%2?hh/2:0);
     x.fillStyle=shade(col,(R()-.5)*.1);x.beginPath();for(let a=0;a<6;a++)x.lineTo(cx+Math.cos(a*Math.PI/3)*(r-2),cy+Math.sin(a*Math.PI/3)*(r-2));x.fill()}noise(x,512,8);return out(c)},
 mosaic(col,gr){const [c,x]=cv();x.fillStyle=gr;x.fillRect(0,0,512,512);for(let i=0;i<16;i++)for(let j=0;j<16;j++){x.fillStyle=shade(col,(R()-.5)*.3);x.fillRect(i*32+2,j*32+2,28,28)}noise(x,512,8);return out(c)},
 bricks(col){const [c,x]=cv();x.fillStyle='#d8cfc2';x.fillRect(0,0,512,512);for(let r=0,y=0;y<512;r++,y+=43){for(let xo=(r%2)*-64;xo<512;xo+=128){x.fillStyle=shade(col,(R()-.5)*.35);x.fillRect(xo+3,y+3,122,37)}}noise(x,512,26);return out(c)},
 stones(col){const [c,x]=cv();x.fillStyle=shade(col,-.55);x.fillRect(0,0,512,512);let y=0;while(y<512){const h=10+R()*16;let xo=-R()*60;while(xo<512){const L=40+R()*110;x.fillStyle=shade(col,(R()-.5)*.45);x.fillRect(xo+2,y+2,L-3,h-3);
     x.fillStyle=hex2('#ffffff',.12);x.fillRect(xo+2,y+2,L-3,2);xo+=L}y+=h}noise(x,512,18);return out(c)},
 flag(col){const [c,x]=cv();x.fillStyle=shade(col,-.4);x.fillRect(0,0,512,512);let y=0;while(y<512){const h=50+R()*60;let xo=0;while(xo<512){const L=60+R()*110;x.fillStyle=shade(col,(R()-.5)*.3);x.fillRect(xo+3,y+3,L-5,h-5);xo+=L}y+=h}noise(x,512,20);return out(c)},
 slats(col,bg='#141414'){const [c,x]=cv();x.fillStyle=bg;x.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){x.fillStyle=shade(col,(R()-.5)*.14);x.fillRect(i,0,24,512);for(let g=0;g<4;g++){x.fillStyle=hex2('#000000',.08);x.fillRect(i+R()*22,0,1,512)}
     const gg=x.createLinearGradient(i,0,i+24,0);gg.addColorStop(0,hex2('#ffffff',.12));gg.addColorStop(1,hex2('#000000',.15));x.fillStyle=gg;x.fillRect(i,0,24,512)}noise(x,512,10);return out(c)},
 plaster(col){const [c,x]=cv();x.fillStyle=col;x.fillRect(0,0,512,512);for(let k=0;k<2200;k++){x.fillStyle=hex2(R()<.5?'#ffffff':'#000000',.05);x.fillRect(R()*512,R()*512,1+R()*2,4+R()*12)}noise(x,512,20);return out(c)},
 linen(col){const [c,x]=cv(256);x.fillStyle=col;x.fillRect(0,0,256,256);for(let i=0;i<256;i+=2){x.fillStyle=hex2(R()<.5?'#ffffff':'#000000',.04+R()*.04);x.fillRect(i,0,1,256);x.fillRect(0,i,256,1)}noise(x,256,14);return out(c)},
 boucle(col){const [c,x]=cv(256);x.fillStyle=col;x.fillRect(0,0,256,256);for(let k=0;k<1800;k++){x.fillStyle=hex2(R()<.5?'#ffffff':'#000000',.08);x.beginPath();x.arc(R()*256,R()*256,1+R()*2,0,7);x.fill()}return out(c)},
};
/* materials: l=label, tex=[fn,args], size=px tile, c=flat colour, tags=style hints */
const M={
 porcelanato:{l:'Porcelanato acetinado',tex:['tiles','#d6d3cd',2],size:300,tags:['claro']},
 porcelanatoG:{l:'Porcelanato grafite',tex:['tiles','#55575b',2,'#3d3e41'],size:300,tags:['escuro']},
 calacatta:{l:'Mármore Calacatta',tex:['marble','#f3f0ea','#a8916a','#d9d1c4'],size:380,tags:['classico','claro']},
 nero:{l:'Nero Marquina',tex:['marble','#1c1d20','#e0e0e0','#38393c'],size:380,tags:['escuro']},
 verdeG:{l:'Verde Guatemala',tex:['marble','#1f3d31','#d6e2d8','#2e5545'],size:380,tags:['escuro','natural']},
 travertino:{l:'Travertino',tex:['travertine','#d8c4a2'],size:320,tags:['natural','classico']},
 cimento:{l:'Cimento queimado',tex:['cement','#a7a59f'],size:420,tags:['industrial']},
 granilite:{l:'Granilite',tex:['terrazzo','#e8e3da'],size:260,tags:['retro']},
 freijo:{l:'Freijó',tex:['planks','#a8774a'],size:300,tags:['madeira']},
 carvalho:{l:'Carvalho claro',tex:['planks','#d2b088'],size:300,tags:['madeira','claro']},
 nogueira:{l:'Nogueira',tex:['planks','#5b3b26'],size:300,tags:['madeira','escuro']},
 parquet:{l:'Taco parquet',tex:['parquet','#b3814f'],size:240,tags:['madeira','retro']},
 ladrilho:{l:'Ladrilho azul e ouro',tex:['hydraulic','#f2eee6','#22344f','#b8955a'],size:180,tags:['retro']},
 ladrilhoT:{l:'Ladrilho terracota',tex:['hydraulic','#efe6d8','#b8714f','#5f7a68'],size:180,tags:['retro','natural']},
 metroB:{l:'Metrô branco',tex:['subway','#f6f5f1','#d4d3ce'],size:220,tags:['claro','classico']},
 metroV:{l:'Metrô verde esmeralda',tex:['subway','#2f6b57','#1d4337',128,42,.25,.12],size:220,tags:['natural']},
 metroA:{l:'Metrô azul petróleo',tex:['subway','#2c4a5e','#1b2e3b',128,42,.25,.1],size:220,tags:['escuro']},
 zellige:{l:'Zellige off-white',tex:['subway','#e9e3d5','#cfc7b7',64,64,.3,.22],size:180,tags:['natural','mediterraneo']},
 zelligeR:{l:'Zellige rosa',tex:['subway','#d9a99b','#b9897b',64,64,.3,.2],size:180,tags:['mediterraneo']},
 hex:{l:'Hexágono branco',tex:['hexes','#f1efea','#bdb9b1'],size:200,tags:['claro','retro']},
 pastilha:{l:'Pastilha grafite',tex:['mosaic','#2b2e34','#8d929a'],size:200,tags:['escuro']},
 tijolo:{l:'Tijolinho aparente',tex:['bricks','#b2614a'],size:280,tags:['industrial','natural']},
 pedra:{l:'Pedra canjiquinha',tex:['stones','#cbb999'],size:300,tags:['natural']},
 pedraF:{l:'Pedra ferro',tex:['stones','#5c534b'],size:300,tags:['escuro','natural']},
 ripadoF:{l:'Ripado freijó',tex:['slats','#a8774a'],size:260,tags:['madeira']},
 ripadoP:{l:'Ripado preto',tex:['slats','#2b2b2b','#0b0b0b'],size:260,tags:['escuro']},
 grafiato:{l:'Textura grafiato',tex:['plaster','#d8cfc0'],size:360,tags:['natural']},
 deck:{l:'Deck de cumaru',tex:['planks','#8a5634',44,4],size:280,tags:['madeira']},
 saoTome:{l:'Pedra São Tomé',tex:['flag','#e4d5b2'],size:320,tags:['natural']},
 /* paints */
 pBranco:{l:'Branco gelo',c:'#f1efea',tags:['claro']},pOff:{l:'Off-white',c:'#e8e1d4',tags:['claro']},pFendi:{l:'Fendi',c:'#cbbfae',tags:['classico']},
 pCinza:{l:'Cinza nuvem',c:'#c6c9cc',tags:['claro']},pOliva:{l:'Verde oliva',c:'#7d8466',tags:['natural']},pSalvia:{l:'Verde-sálvia',c:'#a6b39c',tags:['natural']},
 pTerra:{l:'Terracota',c:'#b8714f',tags:['natural','mediterraneo']},pAzul:{l:'Azul petróleo',c:'#2c4a5e',tags:['escuro']},pGrafite:{l:'Grafite',c:'#3e4044',tags:['escuro']},
 pRosa:{l:'Rosa antigo',c:'#c9a19a',tags:['mediterraneo']},pAreia:{l:'Areia',c:'#d9c7a6',tags:['natural']},
 /* joinery */
 mBranco:{l:'Laca branca',c:'#f2f2ef',tags:['claro']},mOff:{l:'Off-white',c:'#e4ddd0',tags:['claro','classico']},mSalvia:{l:'Verde-sálvia',c:'#8fa592',tags:['natural']},
 mOliva:{l:'Verde oliva',c:'#5f6648',tags:['natural','escuro']},mAzul:{l:'Azul-noite',c:'#1f2d48',tags:['escuro']},mTerra:{l:'Terracota',c:'#a8603f',tags:['mediterraneo']},
 mGrafite:{l:'Grafite',c:'#3a3d42',tags:['escuro','industrial']},mPreto:{l:'Preto fosco',c:'#1b1c1e',tags:['escuro']},mRosa:{l:'Rosa seco',c:'#c49a8f',tags:['mediterraneo']},
 mMostarda:{l:'Mostarda',c:'#c49a3a',tags:['retro']},
 /* tops */
 quartzo:{l:'Quartzo branco',tex:['tiles','#f4f3f0',1,'#f4f3f0'],size:500,tags:['claro']},saoGabriel:{l:'Granito São Gabriel',tex:['terrazzo','#1e1f22'],size:220,tags:['escuro']},
 /* metals */
 cromado:{l:'Cromado',c:'linear-gradient(90deg,#9aa2ab,#eef1f4 45%,#8d959f)',tags:['classico']},metPreto:{l:'Preto fosco',c:'linear-gradient(90deg,#141518,#3a3c41 45%,#141518)',tags:['escuro','industrial']},
 dourado:{l:'Dourado escovado',c:'linear-gradient(90deg,#a7843f,#e8cf8e 45%,#9c7a38)',tags:['classico']},cobre:{l:'Cobre rosé',c:'linear-gradient(90deg,#9a6248,#e2ab8e 45%,#8f5a42)',tags:['mediterraneo']},
 gunmetal:{l:'Grafite escovado',c:'linear-gradient(90deg,#4a4d52,#9da1a8 45%,#45484d)',tags:['escuro']},
 /* fabrics */
 tCru:{l:'Linho cru',tex:['linen','#d9cdb6'],size:120,tags:['natural','claro']},tCinza:{l:'Linho cinza',tex:['linen','#9c9c98'],size:120,tags:['claro']},
 tOliva:{l:'Verde oliva',tex:['linen','#6e744f'],size:120,tags:['natural']},tTerra:{l:'Terracota',tex:['linen','#b0623f'],size:120,tags:['mediterraneo']},
 tMarinho:{l:'Azul marinho',tex:['linen','#1f2f4a'],size:120,tags:['escuro']},tMostarda:{l:'Mostarda',tex:['linen','#c39337'],size:120,tags:['retro']},
 tRosa:{l:'Rosa antigo',tex:['linen','#c89c95'],size:120,tags:['mediterraneo']},tBoucle:{l:'Bouclê off-white',tex:['boucle','#ece6da'],size:110,tags:['claro']},
 tVeludo:{l:'Veludo esmeralda',tex:['linen','#1f5a48'],size:120,tags:['escuro','natural']},
 /* frames */
 ePreto:{l:'Alumínio preto',c:'#1b1c1e',tags:['escuro']},eBranco:{l:'Alumínio branco',c:'#f1f1ef',tags:['claro']},eBronze:{l:'Bronze',c:'#5a4434',tags:['classico']},
 eChamp:{l:'Champanhe',c:'#b7a27f',tags:['classico']},eMadeira:{l:'Madeira freijó',tex:['planks','#a8774a'],size:200,tags:['madeira']},
};
const cache={};
const bgOf=k=>{const m=M[k];if(m.c)return m.c;if(!cache[k]){seed=(k.split('').reduce((a,c)=>a*31+c.charCodeAt(0),7)%2147483646)+1;cache[k]=TX[m.tex[0]](...m.tex.slice(1))}return `url(${cache[k]}) 0 0/${m.size}px ${m.size}px`};
const swOf=k=>{const m=M[k];if(m.c)return m.c;bgOf(k);return `url(${cache[k]}) center/${Math.round(m.size*.5)}px`};

const FLOOR=['porcelanato','porcelanatoG','calacatta','nero','travertino','cimento','granilite','freijo','carvalho','nogueira','parquet','ladrilho','ladrilhoT','hex'];
const FLOOR_OUT=['deck','saoTome','cimento','porcelanato','granilite','travertino','ladrilhoT','pedraF'];
const PAINT=['pBranco','pOff','pFendi','pAreia','pCinza','pSalvia','pOliva','pTerra','pRosa','pAzul','pGrafite'];
const MARC=['mBranco','mOff','mSalvia','mOliva','mAzul','mTerra','mRosa','mMostarda','mGrafite','mPreto','freijo','carvalho','nogueira'];
const BANC=['quartzo','calacatta','nero','verdeG','saoGabriel','travertino','granilite','cimento'];
const MET=['cromado','metPreto','dourado','cobre','gunmetal'];
const TEC=['tBoucle','tCru','tCinza','tOliva','tVeludo','tTerra','tRosa','tMostarda','tMarinho'];
const ESQ=['ePreto','eBranco','eBronze','eChamp','eMadeira'];
const LUZ={quente:{l:'LED quente',c:'#ffc978'},neutra:{l:'LED neutro',c:'#fff0d2'},fria:{l:'LED frio',c:'#d6ebff'},off:{l:'Desligado',c:null}};
const CLIMA={dia:{l:'Dia',n:0,sky:'linear-gradient(#8fbde3,#dcebf6 70%,#f3efe6)',sun:.32,warm:0},tarde:{l:'Fim de tarde',n:.16,sky:'linear-gradient(#5b6f9c,#e59a6b 55%,#f6cf96)',sun:.28,warm:.14},noite:{l:'Noite',n:.6,sky:'linear-gradient(#060d1e,#18284a 70%,#2a3b5e)',sun:0,warm:0}};

/* ---------- rooms ---------- */
const ROOMS={
 cozinha:{l:'Cozinha',g:{piso:['Piso',FLOOR],rev:['Revestimento da parede',['metroB','metroV','metroA','zellige','zelligeR','hex','pastilha','calacatta','nero','verdeG','ladrilho','tijolo','travertino','ripadoF']],pint:['Pintura',PAINT],marc:['Marcenaria',MARC],ilha:['Frente da ilha',['ripadoF','ripadoP','mAzul','mSalvia','mOliva','mGrafite','mBranco','mTerra','calacatta','nero','cimento']],banc:['Bancada',BANC],met:['Metais e puxadores',MET]},
   def:{piso:'porcelanato',rev:'metroB',pint:'pBranco',marc:'mSalvia',ilha:'mSalvia',banc:'quartzo',met:'cromado',luz:'off',clima:'dia'},
   pre:[['Inspirada numa obra do Renato',{piso:'cimento',rev:'pastilha',pint:'pCinza',marc:'mAzul',ilha:'ripadoF',banc:'quartzo',met:'metPreto',luz:'quente',clima:'noite'},'cozinha-ilha'],['Mediterrânea',{piso:'ladrilhoT',rev:'zellige',pint:'pOff',marc:'mTerra',ilha:'mTerra',banc:'travertino',met:'dourado',luz:'quente',clima:'tarde'}],['Verde e madeira',{piso:'carvalho',rev:'metroV',pint:'pBranco',marc:'freijo',ilha:'mOliva',banc:'calacatta',met:'dourado',luz:'neutra',clima:'dia'}]]},
 banheiro:{l:'Banheiro',g:{rev:['Revestimento da parede',['calacatta','metroB','zellige','zelligeR','hex','metroV','metroA','pastilha','nero','verdeG','travertino','granilite','cimento','ladrilhoT']],piso:['Piso',FLOOR],pint:['Paredes laterais',PAINT],marc:['Gabinete',MARC],banc:['Bancada',BANC],met:['Metais',MET]},
   def:{rev:'calacatta',piso:'porcelanato',pint:'pBranco',marc:'mBranco',banc:'quartzo',met:'cromado',luz:'off',clima:'dia'},
   pre:[['Inspirado numa obra do Renato',{rev:'calacatta',piso:'calacatta',pint:'pOff',marc:'mBranco',banc:'quartzo',met:'cromado',luz:'quente',clima:'noite'},'bancada-depois'],['Spa escuro',{rev:'nero',piso:'porcelanatoG',pint:'pGrafite',marc:'nogueira',banc:'nero',met:'dourado',luz:'quente',clima:'noite'}],['Zellige rosa',{rev:'zelligeR',piso:'granilite',pint:'pRosa',marc:'carvalho',banc:'travertino',met:'cobre',luz:'neutra',clima:'dia'}]]},
 sala:{l:'Sala',g:{rev:['Parede de destaque',['ripadoF','ripadoP','calacatta','nero','verdeG','travertino','tijolo','pedra','cimento','grafiato','pTerra','pOliva','pAzul']],piso:['Piso',FLOOR],pint:['Pintura',PAINT],tec:['Tecido do sofá',TEC],marc:['Marcenaria',MARC],banc:['Tampo da mesa de centro',BANC]},
   def:{rev:'ripadoF',piso:'carvalho',pint:'pOff',tec:'tBoucle',marc:'nogueira',banc:'travertino',luz:'off',clima:'dia'},
   pre:[['Inspirada numa obra do Renato',{rev:'ripadoP',piso:'porcelanato',pint:'pCinza',tec:'tCinza',marc:'mGrafite',banc:'nero',luz:'quente',clima:'noite'},'sala-painel'],['Terra e linho',{rev:'grafiato',piso:'travertino',pint:'pAreia',tec:'tTerra',marc:'freijo',banc:'travertino',luz:'quente',clima:'tarde'}],['Clássico verde',{rev:'verdeG',piso:'parquet',pint:'pOff',tec:'tVeludo',marc:'nogueira',banc:'calacatta',luz:'neutra',clima:'dia'}]]},
 quarto:{l:'Quarto',g:{rev:['Cabeceira',['ripadoF','ripadoP','tCru','tOliva','tMarinho','tRosa','tTerra','carvalho','nogueira','calacatta','grafiato']],pint:['Pintura',PAINT],piso:['Piso',FLOOR],tec:['Roupa de cama',TEC],marc:['Criados-mudos',MARC]},
   def:{rev:'ripadoF',pint:'pOff',piso:'carvalho',tec:'tCru',marc:'freijo',luz:'off',clima:'dia'},
   pre:[['Hotel boutique',{rev:'tMarinho',pint:'pAzul',piso:'nogueira',tec:'tBoucle',marc:'nogueira',luz:'quente',clima:'noite'}],['Natural',{rev:'carvalho',pint:'pSalvia',piso:'carvalho',tec:'tOliva',marc:'carvalho',luz:'quente',clima:'tarde'}],['Romântico',{rev:'tRosa',pint:'pRosa',piso:'parquet',tec:'tBoucle',marc:'mOff',luz:'neutra',clima:'dia'}]]},
 gourmet:{l:'Área gourmet',g:{rev:['Parede da churrasqueira',['tijolo','pedra','pedraF','metroV','zellige','cimento','ladrilhoT','calacatta','granilite','hex','ripadoF']],piso:['Piso',FLOOR_OUT],pint:['Pintura',PAINT],marc:['Marcenaria',MARC],banc:['Bancada',BANC],tec:['Estofado das cadeiras',TEC]},
   def:{rev:'tijolo',piso:'deck',pint:'pOff',marc:'mGrafite',banc:'saoGabriel',tec:'tCru',luz:'quente',clima:'tarde'},
   pre:[['Rústico',{rev:'pedra',piso:'saoTome',pint:'pAreia',marc:'freijo',banc:'travertino',tec:'tTerra',luz:'quente',clima:'tarde'}],['Contemporâneo',{rev:'cimento',piso:'porcelanato',pint:'pGrafite',marc:'mPreto',banc:'nero',tec:'tCinza',luz:'fria',clima:'noite'}],['Tropical',{rev:'metroV',piso:'deck',pint:'pBranco',marc:'carvalho',banc:'quartzo',tec:'tOliva',luz:'neutra',clima:'dia'}]]},
 fachada:{l:'Fachada',g:{rev:['Revestimento principal',['pedra','pedraF','ripadoF','ripadoP','tijolo','cimento','grafiato','travertino','nero','porcelanatoG']],pint:['Pintura',PAINT],esq:['Esquadrias',ESQ],piso:['Piso externo',FLOOR_OUT]},
   def:{rev:'pedra',pint:'pBranco',esq:'ePreto',piso:'cimento',luz:'quente',clima:'dia'},
   pre:[['Moderna escura',{rev:'ripadoP',pint:'pGrafite',esq:'ePreto',piso:'porcelanatoG',luz:'quente',clima:'noite'}],['Casa de campo',{rev:'pedra',pint:'pOff',esq:'eMadeira',piso:'saoTome',luz:'quente',clima:'tarde'}],['Minimalista',{rev:'travertino',pint:'pBranco',esq:'eChamp',piso:'porcelanato',luz:'neutra',clima:'dia'}]]},
};

/* ---------- 3D builder ---------- */
const W=900,H=560,D=560,FY=280;
let room,faces=[],state={},cur='cozinha';
const f=(w,h,tf,role,sh,opt={})=>{const e=document.createElement('div');e.className='f'+(opt.cls?' '+opt.cls:'');
  e.style.cssText=`width:${w}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px;transform:${tf};${opt.css||''}`;
  if(role){e.dataset.r=role;faces.push({e,role,sh:sh||0,ov:opt.ov||'',w,h})}if(opt.html)e.innerHTML=opt.html;room.appendChild(e);return e};
const T=(x,y,z,r='')=>`translate3d(${x}px,${y}px,${z}px) ${r}`;
const wallB=(x,y,w,h,z,role,sh,o)=>f(w,h,T(x,y,z),role,sh,o);
const floorP=(x,z,w,d,role,sh,o,y=FY)=>f(w,d,T(x,y,z,'rotateX(90deg)'),role,sh,o);
const box=(cx,bot,cz,w,h,d,role,o={})=>{const r=o.top||role,s=o.side||role;
  f(w,h,T(cx,bot-h/2,cz+d/2),role,o.fs??.02,{ov:o.ov});
  f(w,d,T(cx,bot-h,cz,'rotateX(90deg)'),r,-.06);
  if(o.bottom)f(w,d,T(cx,bot,cz,'rotateX(90deg)'),s,.32);
  f(d,h,T(cx-w/2,bot-h/2,cz,'rotateY(90deg)'),s,.2);
  f(d,h,T(cx+w/2,bot-h/2,cz,'rotateY(90deg)'),s,.2);};
const glow=(w,h,tf,kind,css='')=>{const e=f(w,h,tf,null,0,{cls:'glow '+kind,css});return e};
const shadow=(x,z,w,d,a=.35)=>f(w,d,T(x,FY-.5,z,'rotateX(90deg)'),null,0,{cls:'shd',css:`background:radial-gradient(closest-side,rgba(0,0,0,${a}),transparent)`});
const deco=(w,h,tf,svg)=>f(w,h,tf,null,0,{cls:'deco',html:svg});
const PLANT=`<svg viewBox="0 0 100 160" width="100%" height="100%"><path d="M30 120h40l-6 40H36z" fill="#d8cfc0"/><path d="M30 120h40l-1 6H31z" fill="#bcb2a3"/>${Array.from({length:11},(_,i)=>{const a=-80+i*16,r=a*Math.PI/180,x=50+Math.sin(r)*55,y=118-Math.cos(r)*80;return `<path d="M50 120Q${50+Math.sin(r)*20} ${100} ${x} ${y}Q${50+Math.sin(r)*40} ${105} 50 120" fill="${i%2?'#4f7a4a':'#3d6640'}"/>`}).join('')}</svg>`;
const ART=`<svg viewBox="0 0 120 90" width="100%" height="100%" preserveAspectRatio="none"><rect width="120" height="90" fill="#efe9de"/><circle cx="44" cy="46" r="26" fill="#b8714f"/><rect x="58" y="18" width="40" height="56" fill="#1f2d48"/><path d="M10 80Q60 40 110 70" stroke="#b8955a" stroke-width="3" fill="none"/><rect x="0" y="0" width="120" height="90" fill="none" stroke="#2a2a2a" stroke-width="5"/></svg>`;
const PEND=(sh)=>`<div class="cord"></div><div class="shade ${sh}"></div><div class="bulb"></div>`;

const shell=(o={})=>{ // room box: back, floor, ceiling, side walls
  wallB(0,0,W+60,H,-D,o.back||'pint',0,{ov:'wall'});
  floorP(0,-D/2+120,W+60,D+240,'piso',0,{ov:'floor'});
  if(!o.noCeil){f(W+60,D+240,T(0,-FY,-D/2+120,'rotateX(90deg)'),'teto',.04,{ov:'ceil'});
    [-260,0,260].forEach(x=>[-420,-200].forEach(z=>glow(70,70,T(x,-FY+1,z,'rotateX(90deg)'),'spot')));
    glow(W+60,60,T(0,-FY+30,-D+1),'sanca');}
  for(let z=-D;z<80;z+=160){f(174,H,T(-W/2-30,0,z+80,'rotateY(90deg)'),o.left||'pint',.16,{ov:'wall',css:`background-position:${-(z+D)}px 0`});
    f(174,H,T(W/2+30,0,z+80,'rotateY(90deg)'),o.right||'pint',.22,{ov:'wall'});}
};
const windowL=(z=-330,y=-30,w=240,h=280)=>{f(w,h,T(-W/2-29,y,z,'rotateY(90deg)'),'sky',0,{cls:'win'});
  f(w+16,h+16,T(-W/2-28,y,z,'rotateY(90deg)'),null,0,{cls:'frame'});
  f(260,300,T(-W/2+160,FY-1,z+40,'rotateX(90deg) rotateZ(-12deg)'),null,0,{cls:'sun'});};

const BUILD={
 cozinha(){shell();windowL(-320);
   wallB(0,FY-170-8-61,720,122,-D+1,'rev',0);
   glow(720,90,T(0,-20+45,-D+2),'led down');
   box(-245,-20,-D+35,230,160,70,'marc',{bottom:1,ov:'doors2'});box(245,-20,-D+35,230,160,70,'marc',{bottom:1,ov:'doors2'});
   box(0,-60,-D+40,180,120,80,'met');box(0,-20,-D+50,240,14,100,'mPreto0');
   glow(700,10,T(0,-21,-D+60,'rotateX(90deg)'),'led strip');
   box(0,FY,-D+40,720,170,80,'marc',{ov:'doors4'});box(0,FY-170,-D+42,736,10,86,'banc');
   f(150,46,T(0,FY-181,-D+40,'rotateX(90deg)'),'mPreto0',0);
   box(-320,FY-181,-D+30,8,40,8,'met');
   shadow(0,-250,620,280,.42);
   box(0,FY,-250,480,176,170,'ilha',{ov:'slats',side:'ilha'});box(0,FY-176,-250,520,12,200,'banc');
   glow(480,40,T(0,FY-150,-250+86),'led down');
   [-150,0,150].forEach(x=>f(70,130,T(x,-215,-250),null,0,{cls:'pend',html:PEND('dome')}));
   deco(110,180,T(390,FY-90,-150),PLANT);},
 banheiro(){shell({back:'rev',right:'rev'});
   glow(520,300,T(-140,-60,-D+1),'halo');
   f(330,220,T(-140,-60,-D+3),null,0,{cls:'mirror'});
   box(-140,140,-D+30,420,70,60,'marc',{bottom:1,ov:'doors2'});box(-140,70,-D+32,436,10,66,'banc');
   f(150,46,T(-140,59,-D+34,'rotateX(90deg)'),null,0,{cls:'sink'});
   box(-140,59,-D+10,10,36,10,'met');box(-140,23,-D+20,10,8,30,'met');
   glow(420,50,T(-140,165,-D+31),'led down');
   wallB(250,-10,170,90,-D+2,null,0,{cls:'niche'});glow(170,24,T(250,-43,-D+3),'led down');
   box(250,-140,-D+30,8,8,60,'met');f(60,8,T(250,-140,-D+60,'rotateX(90deg)'),'met',0);
   f(310,520,T(105,20,-290,'rotateY(90deg)'),null,0,{cls:'glass'});
   shadow(-140,-D+60,460,120,.25);
   deco(90,150,T(-390,FY-75,-260),PLANT);
   f(120,4,T(-140,FY-210,-D+5),null,0,{cls:'towel'});},
 sala(){shell();windowL(-320,-20,250,290);
   wallB(0,0,560,H,-D+1,'rev',0);glow(560,60,T(0,-FY+30,-D+2),'led down');
   deco(240,170,T(0,-110,-D+4),ART);
   shadow(0,-D+90,620,180,.4);
   box(0,FY-18,-D+90,560,52,150,'tec');box(0,FY-70,-D+35,560,90,40,'tec');
   box(-300,FY-18,-D+90,40,92,150,'tec');box(300,FY-18,-D+90,40,92,150,'tec');
   [-180,0,180].forEach(x=>box(x,FY-70,-D+105,170,18,120,'tec'));
   box(0,FY,-D+90,540,18,140,'mPreto0');
   floorP(0,-260,620,300,null,0,{cls:'rug'},FY-1);
   shadow(0,-230,320,160,.4);box(0,FY,-230,260,44,130,'marc');box(0,FY-44,-230,280,10,150,'banc');
   box(-380,FY,-D+70,60,60,60,'marc');
   f(50,300,T(380,FY-150,-D+90),null,0,{cls:'lamp',html:'<i></i>'});
   deco(110,180,T(-395,FY-90,-140),PLANT);},
 quarto(){shell();windowL(-330,-20,240,290);
   wallB(0,FY-150,640,300,-D+1,'rev',0);glow(640,70,T(0,FY-300+35,-D+2),'led down');
   deco(200,140,T(0,-170,-D+3),ART);
   shadow(0,-D+180,520,360,.4);
   box(0,FY,-D+180,440,50,330,'marc');box(0,FY-50,-D+180,430,36,320,'mBranco0');
   box(0,FY-86,-D+215,450,14,260,'tec');f(450,40,T(0,FY-60,-D+345),'tec',.08);
   box(-110,FY-86,-D+50,170,34,40,'mBranco0');box(110,FY-86,-D+50,170,34,40,'mBranco0');
   box(-110,FY-100,-D+80,150,26,34,'tec');box(110,FY-100,-D+80,150,26,34,'tec');
   [-300,300].forEach(x=>{box(x,FY,-D+40,110,110,70,'marc',{ov:'drawer'});f(46,120,T(x,-60,-D+40),null,0,{cls:'pend',html:PEND('cyl')})});
   deco(100,170,T(395,FY-85,-150),PLANT);},
 gourmet(){shell({right:'skyR'});
   for(let z=-D;z<80;z+=160)f(174,H,T(W/2+29,0,z+80,'rotateY(90deg)'),'sky',0,{cls:'win'});
   f(D+240,40,T(W/2+28,-FY+20,-D/2+120,'rotateY(90deg)'),'pint',.2);
   [-200,-420].forEach(z=>deco(150,260,T(W/2+40,FY-130,z),PLANT));
   wallB(-80,0,560,H,-D+1,'rev',0);
   box(-80,FY-140,-D+60,250,20,120,'banc');box(-80,FY-160,-D+50,230,170,100,'rev',{fs:0});
   f(170,110,T(-80,FY-215,-D+101),null,0,{cls:'grill',html:'<i></i>'});
   box(-80,-90,-D+55,180,100,110,'met',{bottom:1});box(-80,-140,-D+30,60,140,40,'met');
   box(-80,FY,-D+60,250,140,120,'marc',{ov:'doors2'});
   box(260,FY,-D+40,300,170,80,'marc',{ov:'doors2'});box(260,FY-170,-D+42,316,10,86,'banc');
   box(-330,FY,-D+40,220,170,80,'marc',{ov:'doors2'});box(-330,FY-170,-D+42,236,10,86,'banc');
   shadow(0,-250,560,260,.4);box(0,FY,-250,380,10,140,'banc',{fs:0});
   [-150,150].forEach(x=>box(x,FY,-250,14,66,100,'mPreto0'));box(0,FY-66,-250,400,12,150,'banc');
   [-120,0,120].forEach(x=>{box(x,FY,-150,70,40,60,'tec');box(x,FY-40,-125,70,60,10,'tec')});
   [-130,130].forEach(x=>f(70,130,T(x,-215,-250),null,0,{cls:'pend',html:PEND('dome')}));},
 fachada(){
   f(2600,1500,T(0,-300,-1400),'sky',0,{cls:'win sky'});
   floorP(0,-500,2400,1300,'piso',0,{ov:'floor'});
   floorP(-640,-650,700,900,null,0,{cls:'grass'},FY-1);floorP(640,-650,700,900,null,0,{cls:'grass'},FY-1);
   shadow(-60,-560,820,200,.45);
   box(-150,FY,-620,520,330,240,'rev');
   box(250,FY,-520,300,230,280,'pint');
   box(-150,FY-330,-620,560,22,280,'pint');box(250,FY-230,-520,330,20,310,'pint');
   box(-60,FY-380,-660,300,50,180,'pint');
   f(140,240,T(250,FY-120,-379),null,0,{cls:'door',css:''});f(150,250,T(250,FY-125,-379.5),'esq',0);
   [[-290,-190],[-40,-190],[-290,-30],[-40,-30]].forEach(([x,y])=>{f(170,110,T(x,FY+y-55,-498),null,0,{cls:'win night'});f(182,122,T(x,FY+y-55,-498.5),'esq',0)});
   f(200,160,T(250,FY-170,-379),null,0,{cls:'win night',css:'display:none'});
   [-330,30].forEach(x=>glow(120,330,T(x,FY-165,-497),'uplight'));glow(100,230,T(400,FY-115,-377),'uplight');
   [[-470,-420],[470,-330],[-560,-250]].forEach(([x,z])=>deco(150,250,T(x,FY-125,z),PLANT));}
};

/* ---------- painting ---------- */
const OV={wall:'linear-gradient(180deg,rgba(0,0,0,.06),transparent 30%,transparent 70%,rgba(0,0,0,.12))',floor:'linear-gradient(180deg,rgba(0,0,0,.28),rgba(0,0,0,0) 60%)',ceil:'linear-gradient(0deg,rgba(0,0,0,.18),rgba(0,0,0,.02))',
  doors2:'linear-gradient(90deg,transparent calc(50% - 1px),rgba(0,0,0,.35) calc(50% - 1px) calc(50% + 1px),transparent 0)',
  doors4:'repeating-linear-gradient(90deg,transparent 0 calc(25% - 2px),rgba(0,0,0,.3) calc(25% - 2px) 25%)',
  drawer:'linear-gradient(180deg,transparent 48%,rgba(0,0,0,.3) 48% 50%,transparent 0)',
  slats:'repeating-linear-gradient(90deg,rgba(0,0,0,.26) 0 3px,transparent 3px 18px)'};
const FIXED={teto:'#f4f3f0',mPreto0:'#1d1e21',mBranco0:'#f5f4f0',skyR:'#000'};
const roleKey=r=>FIXED[r]?null:(state[r]||null);
const paint=()=>{const cl=CLIMA[state.clima],lz=LUZ[state.luz];const night=cl.n,warm=cl.warm;
  const stg=$('#stg');stg.style.setProperty('--sky',cl.sky);stg.style.setProperty('--led',lz.c||'#ffc978');stg.style.setProperty('--ledOn',lz.c?(night>.3?1:.75):0);stg.style.setProperty('--sun',cl.sun);
  stg.style.setProperty('--winGlow',night>.3?1:0);stg.style.setProperty('--dim',1-night*.85);
  stg.dataset.clima=state.clima;
  faces.forEach(({e,role,sh,ov})=>{if(role==='sky')return;const k=roleKey(role);let mat=FIXED[role]||(k&&M[k]?bgOf(k):'#ccc');
    if(role==='ilha'&&k&&M[k].c)ov='slats';
    const lit=lz.c&&night>.3?Math.max(0,night-.18):night;const d=Math.min(.92,1-(1-Math.max(0,sh))*(1-lit));
    const layers=[`linear-gradient(rgba(6,12,24,${d.toFixed(3)}),rgba(6,12,24,${d.toFixed(3)}))`];
    if(sh<0)layers.push(`linear-gradient(rgba(255,255,255,${-sh}),rgba(255,255,255,${-sh}))`);
    if(warm)layers.push(`linear-gradient(rgba(255,140,70,${warm}),rgba(255,140,70,${warm}))`);
    if(lz.c&&night<.3&&state.luz!=='neutra')layers.push(`linear-gradient(${state.luz==='quente'?'rgba(255,190,110,.05)':'rgba(170,200,255,.05)'},transparent)`);
    if(ov&&OV[ov])layers.push(OV[ov]);
    e.style.background=layers.join(',')+','+mat;});
  $('#stName').textContent='Estilo: '+styleName()[0];$('#stDesc').textContent=styleName()[1];
  renderPanel();};
const styleName=()=>{const sc={};Object.keys(ROOMS[cur].g).forEach(g=>{(M[state[g]]?.tags||[]).forEach(t=>sc[t]=(sc[t]||0)+1)});
  const best=Object.entries(sc).sort((a,b)=>b[1]-a[1])[0]?.[0];
  return({escuro:['Contemporâneo sofisticado','Tons profundos, contraste e luz cênica'],madeira:['Brasileiro moderno','Madeira natural em destaque'],natural:['Natural acolhedor','Cores da terra e texturas suaves'],
    industrial:['Industrial elegante','Concreto, tijolo e metal'],classico:['Clássico atemporal','Pedra nobre e tons neutros'],retro:['Retrô contemporâneo','Desenho geométrico e cor'],
    mediterraneo:['Mediterrâneo','Terracota, zellige e luz quente'],claro:['Minimalista claro','Leveza, branco e luz natural']})[best]||['Personalizado','Uma combinação só sua'];};

/* ---------- panel ---------- */
let favs=[];try{favs=JSON.parse(localStorage.getItem('ro-fav')||'[]')}catch(e){}
const saveF=()=>{try{localStorage.setItem('ro-fav',JSON.stringify(favs))}catch(e){}};
const renderPanel=()=>{const r=ROOMS[cur];
  $('#stOpts').innerHTML=Object.entries(r.g).map(([g,[lab,list]])=>`<div class="opt" id="og-${g}"><div class="l">${lab}<span>${esc(M[state[g]].l)}</span></div><div class="sws">${list.map(k=>`<button type="button" data-g="${g}" data-v="${k}" title="${esc(M[k].l)}" aria-label="${lab}: ${esc(M[k].l)}" class="${state[g]===k?'on':''}" style="background:${swOf(k)}"></button>`).join('')}</div></div>`).join('')
   +`<div class="opt"><div class="l">Iluminação<span>${LUZ[state.luz].l}</span></div><div class="seg2">${Object.entries(LUZ).map(([k,v])=>`<button type="button" data-g="luz" data-v="${k}" class="${state.luz===k?'on':''}"><i style="background:${v.c||'repeating-linear-gradient(45deg,#bbb 0 3px,#fff 3px 6px)'}"></i>${v.l}</button>`).join('')}</div></div>`
   +`<div class="opt"><div class="l">Hora do dia<span>${CLIMA[state.clima].l}</span></div><div class="seg2">${Object.entries(CLIMA).map(([k,v])=>`<button type="button" data-g="clima" data-v="${k}" class="${state.clima===k?'on':''}"><i style="background:${v.sky}"></i>${v.l}</button>`).join('')}</div></div>`;
  const keys=Object.keys(r.g);
  $('#ficha').innerHTML=keys.map(g=>`<li><span>${r.g[g][0]}</span><b>${esc(M[state[g]].l)}</b></li>`).join('')+`<li><span>Iluminação</span><b>${LUZ[state.luz].l}</b></li>`;
  $('#stSend').href=wa(`Olá, Renato! Montei meu ambiente no Estúdio de Acabamentos do site:\n• Ambiente: ${r.l}\n• Estilo: ${styleName()[0]}\n`+keys.map(g=>`• ${r.g[g][0]}: ${M[state[g]].l}`).join('\n')+`\n• Iluminação: ${LUZ[state.luz].l}\nQuero agendar uma visita técnica.`);
  $('#stFav').innerHTML=favs.length?favs.map((fv,i)=>`<button type="button" class="fav" data-i="${i}"><b>${esc(ROOMS[fv.room].l)}</b>${esc(fv.name)}</button>`).join(''):'<span class="note" style="margin:0">Salve suas combinações preferidas para comparar depois.</span>';};
const build=()=>{room=$('#room3');room.innerHTML='';faces=[];BUILD[cur]();
  $('#stg').classList.toggle('ext',cur==='fachada');
  $('#stRooms').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.r===cur));
  $('#stPre').innerHTML=ROOMS[cur].pre.map((p,i)=>`<button type="button" class="pre" data-i="${i}">${p[2]?`<img src="img/${p[2]}.jpg" alt="">`:`<span class="pdot" style="background:${swOf(p[1].rev||p[1].piso)}"></span>`}${esc(p[0])}</button>`).join('');
  paint();};
const setRoom=r=>{cur=r;state={...ROOMS[r].def};const s=$('#stg');s.classList.add('swap');setTimeout(()=>{build();s.classList.remove('swap')},220)};
const flash=g=>{const el=document.getElementById('og-'+g);if(!el)return;el.scrollIntoView({behavior:'smooth',block:'nearest'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')};

/* ---------- init (lazy) ---------- */
let ready=false;
window.initStudio=()=>{if(ready)return;ready=true;
  $('#stRooms').innerHTML=Object.entries(ROOMS).map(([k,v])=>`<button type="button" data-r="${k}">${v.l}</button>`).join('');
  $('#stRooms').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.r!==cur)setRoom(b.dataset.r)});
  $('#stOpts').addEventListener('click',e=>{const b=e.target.closest('button[data-g]');if(!b)return;state[b.dataset.g]=b.dataset.v;paint()});
  $('#stPre').addEventListener('click',e=>{const b=e.target.closest('.pre');if(!b)return;Object.assign(state,ROOMS[cur].pre[+b.dataset.i][1]);paint()});
  $('#stRand').onclick=()=>{Object.entries(ROOMS[cur].g).forEach(([g,[,l]])=>state[g]=l[Math.floor(Math.random()*l.length)]);const lk=Object.keys(LUZ);state.luz=lk[Math.floor(Math.random()*3)];paint();$('#stg').classList.remove('pop');void $('#stg').offsetWidth;$('#stg').classList.add('pop')};
  $('#stReset').onclick=()=>{state={...ROOMS[cur].def};paint()};
  $('#stSave').onclick=()=>{favs.unshift({room:cur,name:styleName()[0],s:{...state}});favs=favs.slice(0,6);saveF();renderPanel();$('#stSave').textContent='Salvo!';setTimeout(()=>$('#stSave').textContent='Salvar combinação',1400)};
  $('#stFav').addEventListener('click',e=>{const b=e.target.closest('.fav');if(!b)return;const fv=favs[+b.dataset.i];cur=fv.room;state={...fv.s};build()});
  $('#room3').addEventListener('click',e=>{const fc=e.target.closest('[data-r]');if(!fc)return;const r=fc.dataset.r;if(ROOMS[cur].g[r])flash(r)});
  const wrap=$('#stw'),stg=$('#stg');
  const fit=()=>{const k=wrap.clientWidth/W;stg.style.transform=`scale(${k})`;wrap.style.height=(H*k)+'px'};new ResizeObserver(fit).observe(wrap);fit();
  let tx=0,ty=0,ax=0,ay=0,raf=0;const tick=()=>{ax+=(tx-ax)*.08;ay+=(ty-ay)*.08;$('#room3').style.transform=`rotateY(${ax}deg) rotateX(${ay}deg) scale3d(1.06,1.06,1)`;raf=Math.abs(tx-ax)+Math.abs(ty-ay)>.01?requestAnimationFrame(tick):0};
  wrap.addEventListener('pointermove',e=>{const b=wrap.getBoundingClientRect();tx=((e.clientX-b.left)/b.width-.5)*7;ty=-((e.clientY-b.top)/b.height-.5)*3;if(!raf)raf=requestAnimationFrame(tick)});
  wrap.addEventListener('pointerleave',()=>{tx=0;ty=0;if(!raf)raf=requestAnimationFrame(tick)});
  $('#room3').style.transform='scale3d(1.06,1.06,1)';cur='cozinha';state={...ROOMS.cozinha.def};Object.assign(state,ROOMS.cozinha.pre[0][1]);build();};
})();
