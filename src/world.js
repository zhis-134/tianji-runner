// The high-altitude coast. The far layer scrolls slowly, independently of the track.
const skyline=group(scene),harbor=group(scene),skyMat=mapped(tex(4096,2048,(c,w,h)=>{
 const r=random(7658),base=1650;const g=c.createLinearGradient(0,140,0,base+50);for(const [k,v] of [[0,'#0758c6'],[.42,'#148ce9'],[.7,'#36bcfa'],[.92,'#95e6ff'],[1,'#e0faff']])g.addColorStop(k,v);c.fillStyle=g;c.fillRect(0,0,w,h);
 function oval(x,y,rx,ry,color,rot=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fill()}
 for(let j=0;j<120;j++){const x=r()*w,y=r()*1450;oval(x,y,60+290*r(),.2+r()*2.6,'rgba(221,251,255,'+(.04+r()*.17)+')',-.15*sin(x/1250))}
 function cloud(x,y,size){c.save();c.translate(x,y);c.scale(size,size);const bubbles=[];
 for(let i=0;i<38;i++){let a=r()*2-1,f=1-abs(a),b=(.15+.85*r())*f;const q=(18+70*r())*(.4+.6*f);bubbles.push([a*310,-b*115-q*.45,q])}
 bubbles.push([-52,-120,94],[24,-138,68],[102,-90,67],[-130,-55,78],[32,-54,88]);
 const outline=[];for(let [a,b,sz] of bubbles){outline.push([a,b,sz,sz*.93]);for(let k=0;k<9;k++){let phi=r()*TAU,t=(.075+r()*.32)*sz;outline.push([a+cos(phi)*sz*.93,b+sin(phi)*sz*.9,t,t*.91])}}
 for(let [a,b,u,v] of outline)oval(a,b,u,v,'#fffefa');oval(-4,-11,308,35,'#fffefa');
 c.save();c.beginPath();for(let [a,b,u,v] of outline){c.moveTo(a+u,b);c.ellipse(a,b,u,v,0,0,TAU)}c.clip();
 for(let [a,b,u,v] of outline)oval(a-u*.18-4,b+v*.48+10,u*.97,v*.97,'#e9f8ff');
 for(let j=0;j<55;j++){let a=r()*600-300,sz=20+r()*53;oval(a,-(1-abs(a)/330)*r()*69,sz*1.3,sz,'#d6f0ff')}
 for(let j=0;j<35;j++){let a=r()*620-310,sz=28+r()*75;oval(a+35,-r()*29+14,sz,sz*.49,'#b9e3fc')}
 c.restore();for(let j=0;j<17;j++)oval((r()-.5)*693,r()*34-8,30+r()*88,1+r()*4,'#f1fbff');c.restore()}
 for(let i=0;i<25;i++)cloud(r()*w,1610-r()*48,.19+r()*.52);
 cloud(662,1235,1.96);cloud(758,1562,1.6);cloud(1580,1475,.59);cloud(1900,1588,.55);cloud(2440,1495,1.18);cloud(2860,1390,1.5);cloud(3380,1120,2.14);cloud(3820,1566,1.8);cloud(1315,1210,.37);cloud(2160,1325,.21);cloud(1740,1050,.16);
 let glow=c.createRadialGradient(2710,890,1,2710,890,630);glow.addColorStop(0,'#fffdebab');glow.addColorStop(.22,'#fffccb4a');glow.addColorStop(1,'#fff4da00');c.fillStyle=glow;c.fillRect(0,0,w,h);
}),true,{side:T.DoubleSide,fog:false,depthWrite:false});
let pp=[],ii=[],uu=[];for(let i=0;i<=120;i++){let a=(i/120-.5)*3.58;for(let j=0;j<2;j++){pp.push(220*sin(a),220*(j?1650:-398)/1144,-220*cos(a));uu.push(i/120,j)}if(i){let a=i*2;ii.push(a-2,a,a+1,a+1,a-1,a-2)}}
const sky=mesh(scene,geom(pp,ii,uu),skyMat);sky.renderOrder=-100;
// Slowly changing pastel sky tint at district boundaries.
const seaMat=new T.ShaderMaterial({uniforms:{t:{value:0},sunset:{value:0},seaNight:{value:0}},vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
fragmentShader:`varying vec3 wp;uniform float t,sunset,seaNight;
float hash(vec2 u){vec3 p=fract(vec3(u.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
void main(){vec2 p=wp.xz;float d=length(p);float a=noise(vec2(.3,2.)*p+t*.67)*.5+noise(vec2(.87,5.8)*p-t*.45)*.5;float g=smoothstep(.64,.74,a);float l=exp(-abs(p.x+p.y*.46)*.05);vec3 c=mix(vec3(.035,.78,.86),vec3(.02,.48,.809),smoothstep(4.,60.,d));c+=vec3(.55,.28,.17)*smoothstep(38.,164.,d); c+=vec3(.13,.17,.13)*(a-.38);c+=g*(.22+.65*l)+l*.081;c=mix(c,c*vec3(1.3,.69,.78)+vec3(.35,.055,.09)*l,sunset);c=mix(c,c*vec3(.18,.29,.51),seaNight);gl_FragColor=vec4(c,1.);}`});
plane(scene,seaMat,0,-6,-86,470,380,-PI/2);
const mtn=group(skyline);
for(let j=0;j<3;j++){let prev;for(let i=0;i<=160;i++){let a=-1.63+3.28*i/160,d=155-j*26,h=(-3+sin(a*17+j)*2.1+sin(a*8+j*5)*3.6+sin(3*a)*3.3+rng()*2.8)+(2-j)*4;h+=pow(abs(a),2)*3;let v=[sin(a)*d,h*.72-2,-cos(a)*d];if(i){let cl=[0x90bde1,0x659dc6,0x468eab][j],b=[prev[0],-11,prev[2]],f=[v[0],-11,v[2]];face(mtn,flat(cl),[prev,b,f,v]);if(j===2){face(mtn,flat(pick([0x277e99,0x488ea6,0x478aa0])),[prev,b,[v[0],-10,v[2]+.1]])}}prev=v}}
bake(mtn);
const glassMaps=[];
for(let j=0;j<5;j++){const map=tex(256,512,(c,w,h)=>{let grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,['#aeeafa','#52b7dc','#f8fbfd','#70b7d1','#c6eff8'][j]);grad.addColorStop(1,['#5488b1','#1d537f','#8eb8cf','#4887ac','#67b4cd'][j]);c.fillStyle=grad;c.fillRect(0,0,w,h);const nx=[8,11,6,5,9][j],ny=[18,16,17,13,18][j];for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){let u=w/nx,v=h/ny;c.fillStyle=rng()<.06?'rgba(246,250,245,.68)':`rgba(12,61,106,${rng()*.19+.14})`;c.fillRect(x*u+1,y*v+2,u-(j===2?8:2),v-(j===2?12:6));if(j===1||j===4){c.fillStyle='#fff7';c.fillRect(x*u,y*v,u,2)}}c.fillStyle='#fff2';c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,110);c.lineTo(0,280);c.fill()});glassMaps.push(mapped(map))}
function tower(g,x,z,w,d,h,style,rich=false){const top=h-11,wall=pick([0xc5d9e3,0xd8e3e8,0xa7c7db,0xc6e2e5,0xece4d6]);box(g,glassMaps[style],x,h/2-11,z,w,h,d);box(g,wall,x,top,z,w+.14,.35,d+.14);box(g,wall,x-.06*w,top+.59,z,w*.65,.99,d*.72);
 if(rich||h>28){for(let s of [-1,1]){for(let sign of [-1,1])box(g,wall,x+s*w*.481,h/2-11,z+sign*d*.48,.048*w,h+.45,d*.062)}for(let a=0;a<3;a++){box(g,0x829fbb,x+w*rr(-.31,.31),top+1.1,z+d*rr(-.25,.22),w*.17,rr(.9,2.6),d*.2)}
 if(style%2){cyl(g,0x33587b,x,top+3,z,.074,5.2,6);cyl(g,0xf54e40,x,top+5.6,z,.09,.38,6)}if(rich&&style%2===0)for(let i=0;i<h-2;i+=3)box(g,0xdae3e8,x,top-1.4-i,z,w+.38,.15,d+.34)}
}
const city=group(skyline);for(let i=0;i<150;i++){let x=rr(-114,106),z=rr(-128,-72);if(x>-5&&x<63)continue;let h=rr(10,x>12?16:27);if(rng()<.1)h*=1.17;tower(city,x,z,rr(4,10),rr(4,9),h,Math.floor(rr(0,5)))}
for(let i=0;i<54;i++){let x=rr(-75,-17),z=rr(-87,-7);tower(city,x,z,rr(5,9),rr(4,8),rr(10,31),Math.floor(rr(0,5)))}
// Landmark communications spire.
function needle(x,z,h){const g=group(city,x,-10,z);cyl(g,0xc5e3ea,0,h*.39,0,1.65,h*.78,12,.68);cyl(g,0x7ca3bb,0,h*.78,0,2.04,1.02,18,2.4);cyl(g,0xebfcff,0,h*.78+.69,0,2.42,.32,18);cyl(g,0x55819e,0,h*.78+1.23,0,1.81,1.04,18,1.25);cyl(g,0xd5e6ec,0,h*.895,0,.43,h*.23,9,.091);for(let a of [.91,.945,.98])cyl(g,0xf45140,0,h*a,0,.19,h*.012,9)}needle(-6,-67,38);bake(city);
function bridge(){const g=group(harbor,9.5,-2.75,-78);g.rotation.y=-1.29;let red=0xef432b,shadowRed=0x9e2830;
 box(g,0x824151,0,0,0,152,.83,3.35);box(g,red,0,.38,0,152,.4,3.57);
 for(let s of [-1,1]){for(let x of [-25,25]){box(g,0xe5d7cd,x,-5,0,3.9,5.5,6.3);box(g,shadowRed,x,7.9,s*2.16,1.18,24,1.12);box(g,red,x+.19,7.9,s*2.16,1.22,24,1.13);box(g,red,x,20.2,s*2.16,1.09,.55,1.05);box(g,0xffedd8,x,20.58,s*2.16,.49,.26,.53);for(let y of [5.28,12.9,18.58]){box(g,red,x,y,0,.92,.9,4.52);bar(g,red,[x,y-.99,2.16*s],[x,y,1.28*s],.37,.44)}}
 for(let j=-2;j<=2;j++){let a=j*50;for(let i=0;i<24;i++){let x=a-25+i*50/24;if(abs(x)>74)continue;let height=x=>2.22+17.93*pow((x-a)/25,2),x2=x+50/24;bar(g,red,[x,height(x),2.16*s],[x2,height(x2),2.16*s],.104,0,6);box(g,red,x,.3+height(x)/2,2.16*s,.053,height(x)-.46,.05)}}
 box(g,red,0,.98,s*1.75,150,.12,.09);for(let a=-74;a<75;a+=1.4)box(g,red,a,.72,s*1.75,.073,.62,.09)}bake(g)}bridge();
function sail(x,z,k){let g=group(harbor,x,-6,z);g.scale.setScalar(k);loft(g,0xf5ffff,[[0,1.21,.28],[.41,1.68,.51],[.52,1.7,.54]],10);box(g,0x55779c,0,2.3,0,.059,4.4,.059);for(let s of [-1,1]){let p=face(g,flat(s===1?0xfffcf6:pick([0xffcf3a,0xff7356,0xfff2cd])),[[s*.09,.79,0],[s*1.44,.82,0],[s*.09,s===1?4.52:3.55,0]]);p.material.side=T.DoubleSide}for(let i=0;i<6;i++)orb(g,flat(0xe5ffff),rr(-2,2),.04,rr(-.8,.8),rr(.36,1.32),.021,.07);bake(g)}
for(let a of [[11,-27,.78],[21,-36,1.12],[10,-55,.56],[32,-26,1.02],[18,-17,.84],[15,-38,.49],[41,-58,1.55]])sail(...a);
const balloon=group(harbor,5.6,14.2,-51);function airballoon(){for(let i=0;i<16;i++){let a=i*TAU/16,b=(i+1)*TAU/16,rows=[[-2.4,.46],[-1.88,.83],[-.72,1.7],[.08,1.91],[.78,1.84],[1.43,1.49],[1.89,.92],[2.09,.04]];let p=[],idx=[];for(let j=0;j<rows.length;j++){let [y,r]=rows[j];for(let k=0;k<=3;k++){let t=mix(a,b,k/3);p.push(sin(t)*r*(k==1||k==2?1.028:1),y,cos(t)*r*(k==1||k==2?1.028:1));let q=j*4+k;if(k&&j)idx.push(q-5,q-4,q,q,q-1,q-5)}}mesh(balloon,geom(p,idx),i%2?0xfff5d3:0xff672e)}cyl(balloon,0xd9802f,0,-3.22,0,.26,.45,8,.32);for(let s of [-1,1])bar(balloon,0x593130,[s*.24,-3,0],[s*.42,-2.38,0],.026);bake(balloon)}airballoon();
const gulls=group(scene);for(let i=0;i<9;i++){let x=rr(-11,15),z=rr(-45,-22),y=rr(5,10.8);for(let s of [-1,1]){let m=face(gulls,flat(0x426589),[[x,y,z],[x+s*.16,y+.13,z],[x+s*.47,y+.16,z],[x+s*.16,y+.08,z],[x,y-.054,z]]);m.material.side=T.DoubleSide}}bake(gulls);
const roadMap=tex(1024,1536,(c,w,h)=>{let r=random(42);const fill=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};fill(0,0,w,h,'#8594a7');
for(let x=0;x<3;x++)for(let i=0;i<2;i++){
 const l=80+x*288,t=768*i;fill(l,t,288,768,'#52627b');fill(l+2,t+2,285,765,['#8596ac','#8899b0','#8192aa','#8b9ab1'][Math.floor(r()*4)]);fill(l+2,t+2,284,2,'#adbbca');fill(l+2,t+2,2,764,'#a2b4c8');for(let a of [l+11,l+276])for(let b of [t+13,t+753]){fill(a-3,b-3,6,6,'#5d7087');fill(a-1,b-2,3,3,'#b8c8d9')}
 for(let i=0;i<60;i++)fill(l+r()*286,t+r()*740,1+r()*3,2+r()*120,'rgba(50,74,98,.055)')}
for(let a of [0,1]){c.save();if(a){c.translate(w,0);c.scale(-1,1)}let g=c.createLinearGradient(0,0,130,0);g.addColorStop(0,'#1c304ac0');g.addColorStop(1,'#24365100');fill(0,0,135,h,g);fill(2,0,42,h,'#415674');fill(43,0,4,h,'#c4d1d6');fill(50,0,21,h,'#ffc129');fill(78,0,4,h,'#ffe37e');for(let y=0;y<h;y+=96){fill(6,y+6,28,87,'#283e53');for(let i=0;i<8;i++)fill(8,y+9+i*10,25,4,'#718497')}for(let y=0;y<h;y+=384){fill(359,y+36,12,178,'#eef4ed');fill(358,y+235,13,10,'#ffffffa8');fill(358,y+257,13,10,'#ffffffa8');fill(90,y+50,6,65,'#e7ecda')}
 for(let i=0;i<2;i++){let y=i*768+398;fill(115,y,76,136,'#5a6b83');fill(117,y+2,72,132,'#7b8da6');fill(124,y+10,15,6,'#51617b');fill(124,y+112,46,3,'#9dadbb')}
 c.restore()}
 let data=c.getImageData(0,0,w,h);for(let i=0;i<data.data.length;i+=4){let j=(r()-.5)*15;for(let a=0;a<3;a++)data.data[i+a]+=j}c.putImageData(data,0,0)
},true);roadMap.anisotropy=8;
const roadMat=mapped(roadMap),stripeYellow=0xffb914;const track=[];
function makeRoad(len){const g=group();let surf=plane(g,roadMat,0,0,0,7.9,len,-PI/2);if(len!=12){surf.geometry=unitPlane.clone();const uv=surf.geometry.attributes.uv;for(let j=0;j<4;j++)uv.setY(j,uv.getY(j)*len/12)}
 box(g,0x314865,0,-.52,0,7.93,1,len);for(let s of [-1,1]){
 box(g,0x708398,s*3.95,.055,0,.25,.26,len);box(g,0xd5e1ed,s*3.94,.184,0,.255,.045,len);
 box(g,0x344b65,s*3.96,.58,0,.105,.087,len);box(g,0xb1c5d8,s*3.96,.64,0,.112,.035,len);
 box(g,0x637c97,s*3.96,.35,0,.047,.047,len);
 for(let zz=-len/2+.35;zz<len/2;zz+=3){box(g,0x364862,s*3.95,.4,zz,.128,.58,.14);box(g,0x202f44,s*3.95,.18,zz,.29,.19,.31);box(g,stripeYellow,s*3.95,.574,zz,.163,.12,.18);box(g,0xced6d9,s*3.95,.702,zz,.162,.053,.17)}
 for(let zz=-len/2+.7;zz<=len/2;zz+=6){box(g,stripeYellow,s*3.96,.634,zz,.127,.1,1.37);box(g,0xffedbc,s*3.96,.69,zz,.127,.009,1.37)}
 }return bake(g,true,true)}
const road12=makeRoad(12),road4=makeRoad(4);
const chevronTex=tex(256,256,(c,w,h)=>{for(let i=0;i<3;i++){let y=4+i*74;c.beginPath();c.moveTo(6,y+48);c.lineTo(128,y);c.lineTo(250,y+48);c.lineTo(250,y+87);c.lineTo(128,y+39);c.lineTo(6,y+87);c.closePath();c.fillStyle=i==0?'#fffcea':'#ffca14';c.fill()}});
const arrowMat=mapped(chevronTex,false,{transparent:true,depthWrite:false,alphaTest:.25});
const zebraMat=mapped(tex(512,32,(c,w,h)=>{c.fillStyle='#181d2f';c.fillRect(0,0,w,h);c.fillStyle='#ffb51e';for(let x=-32;x<=w;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x+24,0);c.lineTo(x+45,h);c.lineTo(x+21,h);c.fill()}}));
const gapTile=group();for(let s of [-1,1]){let a=road4.clone();gapTile.add(a);a.position.z=s*4;let m=plane(gapTile,zebraMat,0,.014,2.24*s,7.44,.47,-PI/2);m.receiveShadow=true;box(gapTile,0xfd9411,0,-.24,2.02*s,7.9,.46,.08)}for(let x of [-laneW,0,laneW])plane(gapTile,arrowMat,x,.012,3.83,1.58,2.3,-PI/2);
const gapAt=i=>((i%12)+12)%12===8;for(let i=0;i<12;i++){let tile=(gapAt(i)?gapTile:road12).clone();scene.add(tile);track.push(tile)}
const startStrip=group(scene);for(let x of [-laneW,0,laneW]){let m=plane(startStrip,arrowMat,x,.015,-2.6,1.38,2.27,-PI/2);m.receiveShadow=true}
for(let s of [-1,1]){plane(startStrip,zebraMat,s*2.23,.013,.67,2.65,.21,-PI/2);box(startStrip,0xf1f6ed,s*2.23,.011,.86,2.68,.01,.044)}
const acTexture=mapped(tex(160,160,(c,w,h)=>{c.translate(80,80);c.fillStyle='#233a52';c.beginPath();c.arc(0,0,76,0,TAU);c.fill();for(let i=0;i<7;i++){c.rotate(TAU/7);c.fillStyle='#6d8798';c.beginPath();c.ellipse(22,35,15,36,-.24,0,TAU);c.fill()}c.strokeStyle='#8b9eac';c.lineWidth=3;for(let r=12;r<78;r+=7){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}}),false,{transparent:true,alphaTest:.4});
const signTexture=mapped(tex(400,206,(c,w,h)=>{c.fillStyle='#087eb1';c.fillRect(0,0,w,h);c.fillStyle='#0aa6c5';for(let i=0;i<w;i+=22)c.fillRect(i,0,2,h);c.save();c.transform(1,0,-.2,1,14,0);c.fillStyle='white';c.font='900 124px Arial';c.fillText('07',29,129);c.fillStyle='#ffe334';for(let j=0;j<3;j++){let x=205+j*52;c.beginPath();c.moveTo(x,44);c.lineTo(x+29,44);c.lineTo(x+57,84);c.lineTo(x+29,124);c.lineTo(x,124);c.lineTo(x+28,84);c.fill()}c.font='bold 32px Arial';c.fillStyle='#ffffff';c.fillText('C O A S T   L I N E',32,175);c.restore()}));
const nearBld=[];for(let i=0;i<8;i++){
 const b=group(scene),w=rr(6.2,9.4),d=rr(8.9,12.7),h=[3.65,6.6,2.4,10.2,4.2,8.6,2.4,8.9][i],x=-(5.35+w/2+rr(0,2));tower(b,x,0,w,d,h+11,i%5,true);const y=h+1.6;
 for(let j=0;j<2;j++){box(b,0xabc0cd,x+w*.28,h+.8,j*1.66,1.22,1.37,1.43);plane(b,acTexture,x+w*.28+.617,h+.85,j*1.66,1.11,1.11,0,PI/2)}
 for(let z of [-d*.4,-d*.36]){cyl(b,0xc8dbe0,x+w/2+.13,h/2-1,z,.106,h+2,10);for(let j=-2;j<h;j+=1.75)cyl(b,0x46667a,x+w/2+.13,j,z,.134,.11,10)}
 if(i%3===0&&i!==0){let m=group(b,x+w/2+.33,h-1.25,.7);m.rotation.y=.97;box(m,0x26496a,0,0,0,4.4,2.41,.23);plane(m,signTexture,0,0,.119,4.21,2.21);for(let s of [-1,1])box(m,0x89a2af,1.55*s,0,-.35,.11,2.87,.29)}
 if(i%2){cyl(b,0x536986,x-2,y+2,0,.064,5.9);for(let j=0;j<5;j++)box(b,0x82929c,x-2,y+3+j*.43,0,2.56-j*.25,.04,.051)}
 bake(b,false,true);nearBld.push(b)
}
// Occasional trackside directional pennants.
const bannerMat=mapped(tex(128,512,(c,w,h)=>{c.fillStyle='#ffb900';c.fillRect(0,0,w,h);c.fillStyle='#17243a';for(let j=0;j<3;j++){let y=j*67+29;c.beginPath();c.moveTo(15,y+35);c.lineTo(64,y);c.lineTo(113,y+35);c.lineTo(113,y+68);c.lineTo(64,y+33);c.lineTo(15,y+68);c.fill()}c.save();c.translate(48,256);c.rotate(PI/2);c.font='italic 900 72px Arial';c.fillText('RUSH',0,10);c.restore()}),false,{side:T.DoubleSide});
const banners=[];for(let j=0;j<6;j++){const g=group(scene);let s=j%2?-1:1;box(g,0x394660,0,1.88,0,.088,4.2,.088);box(g,0xe4eaf7,s*.42,3.94,0,.92,.07,.07);plane(g,bannerMat,s*.44,2.4,0,.76,3);bake(g,true);g.rotation.y=-s*.4;g.position.x=4*s;banners.push(g)}
// Decorative strings on the bridge are lit after dark.
const nightLamps=new T.MeshBasicMaterial({color:0xffe199,fog:false,transparent:true,opacity:0});
const lampGeo=new T.SphereGeometry(.119,5,4),lamps=new T.InstancedMesh(lampGeo,nightLamps,240);let lampCount=0;const lm=new T.Matrix4();
for(let x=-68;x<69;x+=1.35){let rest=x-Math.round(x/50)*50;for(let y of [.97,2.22+17.93*pow(rest/25,2)]){lm.makeTranslation(x,y,2.17);lamps.setMatrixAt(lampCount++,lm)}}lamps.count=lampCount;harbor.children[0].add(lamps);
const starPoints=[];for(let i=0;i<580;i++)starPoints.push(rr(-109,110),rr(2,63),rr(-138,-90));const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(starPoints,3)),new T.PointsMaterial({size:.165,color:0xfffaff,transparent:true,depthWrite:false,fog:false}));scene.add(stars);function worldUpdate(d,t){
 for(let i=0;i<track.length;i++)track[i].position.z=((d-i*12+126+144)%144)-126;
 startStrip.position.z=d;startStrip.visible=d<11;
 nearBld.forEach((b,i)=>{b.position.z=(d+99-i*14+112)%112-99-3});banners.forEach((b,i)=>b.position.z=(d+131-18-i*24+144)%144-131);
 sky.position.copy(camera.position);gulls.position.x=7*sin(t*.089);gulls.position.y=sin(t*.5)*.38;balloon.position.y=14.2+.44*sin(t*.59);balloon.position.x=5.1+sin(t*.15)*1.67;
 skyline.position.z=6*sin(d*.0018);harbor.position.z=8*sin(d*.005);seaMat.uniforms.t.value=t+d*.4;
}



