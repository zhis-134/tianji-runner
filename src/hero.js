const skins=[{name:'日耀黄',price:0,jacket:0xffbf05,shade:0xe78508,shine:0xffe345,scarf:0xf13219,glow:0x54faff},{name:'极地蓝',price:60,jacket:0x19daed,shade:0x0975b5,shine:0xa2f7ff,scarf:0xff5132,glow:0x74ffff},{name:'樱花粉',price:130,jacket:0xff568f,shade:0xc52862,shine:0xffafd1,scarf:0x6d38ec,glow:0x7bffdd},{name:'幻影紫',price:250,jacket:0x8654ff,shade:0x481ca6,shine:0xb9a0ff,scarf:0x36f795,glow:0xa1ff45}];
const player=group(scene),acro=group(player),rig=group(acro);let torso,head,limbs=[],ribbons=[];
const heroBlob=mapped(blurdot,true,{transparent:true,depthWrite:false,opacity:.86});const runnerShadow=shadow(scene,0,.026,0,1.75,1.39,heroBlob);
function buildHero(id){rig.traverse(o=>{if(o.userData.baked||o.userData.ribbon)o.geometry.dispose();if(o.userData.ribbon)o.material.dispose()});rig.clear();limbs=[];ribbons=[];
const {jacket:J,shade:B,shine:L,scarf:S,glow:G}=skins[id],black=0x111729,dark=0x1c2639,blue=0x26334b,ink=0x101322,grey=0x47607b,light=0xb5c4d2,skin=0xf6a664,white=0xf4f6eb,hair=0x11172b,tip=0x222a43;
const body=group(rig);torso=group(body);head=group(torso,0,.649,-.025);
let hips=group(body);loft(hips,dark,[[-.143,.15,.099],[-.091,.219,.144,.018],[.003,.226,.153,.021],[.11,.218,.145],[.15,.18,.121]],18,.84);loft(hips,ink,[[.003,.231,.159,.015],[.08,.234,.163,.015]],16,.78);
for(let k=-2;k<=2;k++)box(hips,grey,k*.082,.036,.177-.015*abs(k),.033,.077,.014,0,k*.29);
for(let s of [-1,1]){let pocket=group(hips,s*.223,-.006,.042);pocket.rotation.y=s*.96;pocket.rotation.z=s*.17;round(pocket,black,0,0,0,.137,.166,.064,.018);box(pocket,blue,0,.021,.037,.135,.064,.018);box(pocket,grey,0,.044,.049,.11,.01,.006);box(pocket,J,s*.032,-.017,.056,.019,.062,.007)}bake(hips,true);
const top=group(torso);
loft(top,J,[[.081,.187,.125],[.099,.238,.171],[.155,.253,.176,.004,0,.012,.038],[.188,.238,.166,0,0,-.012,.041],[.24,.231,.169,.0,0,.017,.045],[.37,.25,.17,-.004,0,0,.026],[.46,.292,.188,-.004],[.537,.299,.175,-.015],[.594,.233,.151,-.014],[.63,.116,.103]],24,.92);
loft(top,B,[[.075,.21,.138],[.092,.241,.169],[.125,.246,.174,0,0,.009,.021]],22);loft(top,black,[[.06,.214,.149],[.088,.225,.152]],20);
// Technical harness, buckle hardware and compact running pack.
for(let s of [-1,1]){
 bar(top,black,[s*.16,.11,.139],[s*.292,.372,.045],.062,.022);bar(top,dark,[s*.226,.55,.117],[s*.185,.374,.177],.065,.044);bar(top,black,[s*.11,.207,.168],[s*.232,.161,.11],.039,.022);
 let pack=round(top,blue,s*.173,.329,.185,.068,.217,.083,.021);pack.rotation.z=-s*.07;
 box(top,grey,s*.173,.342,.235,.055,.036,.016);box(top,black,s*.173,.342,.246,.038,.014,.007);box(top,J,s*.173,.297,.243,.018,.033,.01);
}
round(top,ink,0,.343,.194,.304,.367,.103,.055);round(top,grey,0,.35,.253,.273,.313,.014,.038);round(top,dark,0,.346,.266,.259,.306,.021,.036);round(top,black,0,.369,.282,.211,.221,.016,.029);
for(let y of [.35,.414])mark(top,flat(G),0,y,.313,.146,.046,.025);box(top,grey,0,.235,.3,.174,.014,.009);box(top,white,-.067,.234,.31,.03,.011,.004);box(top,J,.065,.235,.31,.022,.012,.006);
for(let s of [-1,1]){box(top,light,s*.118,.432,.287,.007,.026,.006);box(top,grey,s*.115,.276,.287,.006,.055,.007)}
// Stacked folds of the hood, collar and orange neck wrap.
loft(top,B,[[.427,.085,.059,.16],[.465,.18,.104,.133],[.541,.273,.167,.073],[.583,.282,.165,.056],[.633,.235,.142,.042],[.679,.143,.102]],24,.84);
loft(top,J,[[.436,.069,.045,.186],[.483,.186,.11,.146],[.571,.275,.172,.081],[.619,.265,.161,.059],[.654,.202,.147,.045],[.661,.134,.112,.013]],24,.87);
for(let s of [-1,1]){bar(top,L,[s*.252,.562,.165],[s*.105,.488,.246],.011,0,7,.006);bar(top,B,[s*.209,.529,.204],[s*.16,.526,.229],.005)}
cyl(top,skin,0,.677,-.041,.109,.2,16);loft(top,S,[[.619,.16,.119,.014],[.646,.187,.143,0,0,.014],[.681,.186,.158,.006,0,-.014],[.701,.138,.12,.014]],20);
orb(top,S,-.118,.655,.145,.077,.065,.061);bake(top,true);
// Sculpted head, wind-swept locks and headphone shells.
loft(head,skin,[[.005,.065,.084,-.095],[.049,.12,.137,-.054],[.138,.166,.168,-.032],[.24,.17,.166,-.009],[.331,.133,.129],[.364,.05,.052]],24,.87);
orb(head,skin,0,.111,-.197,.028,.027,.033);orb(head,hair,0,.234,.026,.197,.21,.211);
function lock(a,b,r,color){let v=V(...a),q=V(...b),dir=q.clone().sub(v),len=dir.length();let p=loft(head,color,[[0,r*.72,r*.62],[.26*len,r,r*.85],[len*.65,r*.57,r*.47,r*.12],[len,.002,.002,r*.5]],7);p.position.copy(v);p.quaternion.setFromUnitVectors(up,dir.normalize())}
let R=random(134);for(let j=0;j<3;j++)for(let i=0;i<14;i++){
 const a=(i+.3*j)*TAU/14,cs=cos(a),sn=sin(a),rd=[.155,.149,.12][j];let y=[.211,.273,.33][j];let b=[.208,.245,.213][j]+R()*.041;
 lock([cs*rd,y,.031+sn*rd],[cs*b+.03*sn,y+[-.122,-.034,.055][j]+R()*.081,.092+sn*b],.057+R()*.034,R()<.31?tip:hair)}
for(let k=0;k<12;k++){let a=(R()-.5)*.23;lock([a,.353,R()*.119-.078],[a*1.58-.041,.4+.084*R(),R()*.24+.02],.075,R()>.5?tip:hair)}
for(let s of [-1,1]){
 let eye=orb(head,ink,s*.081,.15,-.188,.013,.032,.009);eye.rotation.y=-s*.51;bar(head,black,[s*.053,.183,-.194],[s*.107,.199,-.163],.009);
 orb(head,skin,s*.164,.108,.001,.041,.056,.036);lock([s*.147,.22,-.086],[s*.179,.079,-.097],.039,hair);
 for(let [r,x,c] of [[.087,.179,black],[.073,.207,grey],[.066,.223,ink],[.051,.234,J],[.036,.245,black]]){let m=cyl(head,c,s*x,.146,.006,r,.02,20);m.rotation.z=PI/2}
 bar(head,black,[s*.201,.139,.035],[s*.165,.061,.159],.025);bar(head,J,[s*.19,.154,.054],[s*.153,.09,.165],.008);
}
loft(head,ink,[[.042,.119,.123,.045],[.08,.163,.146,.047],[.108,.175,.157,.036]],20);bake(head,true);
for(let s of [-1,1]){
 const arm=group(torso,s*.282,.501,-.004),elbow=group(arm,0,-.305,0),thigh=group(body,s*.131,-.03,0),shin=group(thigh,0,-.428,0),ankle=group(shin,0,-.411,.004);limbs.push({s,arm,elbow,thigh,shin,ankle});
 let a=group(arm);loft(a,J,[[-.359,.068,.081],[-.321,.097,.098,.002,0,.024,.044],[-.287,.109,.108,.003,0,-.01,.037],[-.261,.103,.103,.003,0,.007,.022],[-.221,.113,.115,0,0,.014,.029],[-.091,.125,.132],[-.03,.139,.138], [.041,.124,.125],[.097,.085,.092],[.116,.023,.027]],16);
 loft(a,black,[[-.226,.115,.118,0,0,.024*s],[-.145,.124,.131,0,0,.02*s]],18);loft(a,L,[[-.131,.125,.131,0,0,.022*s],[-.113,.129,.134,0,0,.022*s]],18);
 for(let i=-1;i<=1;i++){box(a,i?white:J,s*.062+.021*i,-.186+.003*i,.108-i*.013*s,.012,.044,.012,0,s*.4,-.45)}
 let badge=round(a,dark,s*.118,-.057,.016,.101,.092,.012,.01);badge.rotation.y=s*1.35;box(a,white,s*.129,-.061,.022,.011,.015,.064,.36,0,0);bake(a,true);
 let e=group(elbow);loft(e,blue,[[-.269,.058,.059],[-.25,.07,.072],[-.155,.073,.081],[-.078,.086,.089],[.017,.085,.084]],16);loft(e,ink,[[-.239,.076,.077],[-.169,.082,.084]],15);loft(e,J,[[-.201,.083,.084],[-.184,.084,.086]],16);
 orb(e,black,0,-.304,-.01,.07,.099,.077);round(e,blue,s*.042,-.311,-.015,.055,.095,.116,.017);for(let i=-1;i<=2;i++){orb(e,dark,-s*.01,-.367,-.027+i*.026,.046,.036,.023)}orb(e,black,-s*.046,-.295,-.061,.038,.068,.038);box(e,grey,s*.071,-.298,0,.012,.021,.067);bake(e,true);
 let f=group(thigh);loft(f,dark,[[-.49,.07,.081],[-.446,.089,.103,.003,0,.013,.014],[-.404,.106,.112,0,0,-.019,.05],[-.357,.106,.116,.004,0,.021,.043],[-.308,.117,.124,.008],[-.168,.129,.145,.002],[-.085,.13,.149],[.009,.123,.132],[.063,.084,.087]],18,.87);
 loft(f,black,[[-.303,.122,.131,.006,0,.013],[-.26,.127,.139,.005,0,.014]],18,.87);
 let q=group(f,s*.105,-.194,.043);q.rotation.y=s*1.11;q.rotation.z=-s*.08;round(q,blue,0,0,0,.16,.177,.036,.016);round(q,black,0,.036,.025,.159,.073,.011,.011);box(q,grey,0,.023,.034,.14,.007,.006);box(q,J,.046,-.009,.039,.021,.064,.006);box(q,light,-.041,-.036,.023,.042,.011,.005);
 if(s===-1){let strap=box(f,J,-.124,-.156,.108,.044,.256,.012,.11,-.49,-.12);for(let i=0;i<3;i++)box(f,black,-.134,-.262+.018*i,.109,.028,.009,.014,.11,-.49,.21)}bake(f,true);
 let k=group(shin);loft(k,dark,[[-.386,.068,.072],[-.317,.074,.077,.004,0,.009,.034],[-.279,.088,.092,.011,0,-.011,.032],[-.243,.082,.092,.018],[-.169,.102,.107,.016],[-.092,.108,.107,.009,0,.019,.051],[-.048,.099,.113,0,0,-.015,.034],[.011,.098,.103],[.052,.079,.081]],16,.88);
 loft(k,black,[[-.356,.084,.089],[-.294,.084,.081]],16);loft(k,light,[[-.282,.092,.098,.008,0,.013*s],[-.259,.092,.1,.011,0,.014*s]],16);loft(k,J,[[-.241,.089,.098,.018,0,.012*s],[-.229,.092,.101,.017,0,.012*s]],16);
 bar(k,blue,[s*.091,-.114,.05],[s*.075,-.222,.06],.019,.019);bake(k,true);
 let shoe=group(ankle);loft(shoe,ink,[[-.127,.099,.186,-.071],[-.114,.114,.207,-.069],[-.083,.116,.212,-.067]],20,.69);
 loft(shoe,white,[[-.099,.116,.209,-.066],[-.072,.122,.223,-.069],[-.039,.121,.223,-.073],[-.022,.112,.211,-.066]],20,.7);
 loft(shoe,blue,[[-.032,.113,.211,-.068],[-.005,.109,.209,-.063],[.027,.098,.171,-.035],[.089,.094,.097,.009]],18,.76);
 loft(shoe,J,[[.034,.102,.133,-.015],[.079,.102,.109,.006],[.099,.092,.098,.009]],18,.85);
 for(let j of [-1,1]){bar(shoe,J,[j*.109,-.017,-.166],[j*.108,.045,.042],.038,.016);bar(shoe,white,[j*.111,-.028,-.076],[j*.101,.039,.064],.016,.016)}
 box(shoe,black,0,.033,.124,.12,.081,.035);box(shoe,J,0,.01,.147,.132,.035,.013);box(shoe,white,0,.06,.144,.061,.009,.007);box(shoe,grey,0,-.066,.153,.125,.019,.007);
 for(let j=0;j<5;j++)box(shoe,0x364052,0,-.128,-.207+j*.073,.148,.007,.027);box(shoe,J,0,-.131,.086,.124,.007,.029);bake(shoe,true);
}
for(let i=0;i<2;i++){
 let count=20,arr=new Float32Array((count+1)*3*3),idx=[];
 for(let j=0;j<count;j++)for(let k=0;k<2;k++){let q=j*3+k;idx.push(q,q+3,q+4,q,q+4,q+1)}const geo=geom(arr,idx);let m=mesh(torso,geo,new T.MeshLambertMaterial({color:i?0xff5016:S,side:T.DoubleSide}));m.userData.ribbon=true;m.frustumCulled=false;m.castShadow=true;ribbons.push(m)
}
}
function pose(t,progress,travel,speed,fly,vy,spin,slide,lean,stumble,land,shop){
 let run=ease(progress),r=travel*1.58,b=sin(r),a=cos(r),breath=sin(t*2.77),ready=1-run,pace=(1-fly)*(1-slide),hop=fly*(1-slide);
 let drop=.70*slide+.127*land;
 acro.position.y=.962;acro.rotation.x=-TAU*ease(spin);rig.position.y=-.962;
 rig.children[0].position.y=mix(.904+.009*breath,.968-.034*cos(r*2)*pace,run)+.11*hop-drop;
 rig.rotation.y=(-.44+sin(t*1.4)*.036)*ready-.095*a*run-.23*lean+shop;rig.rotation.z=-.185*lean+.17*stumble;
 torso.rotation.set(-.265-.022*breath+.022*a*run+.08*hop+.89*slide-.51*stumble,.118*ready+.22*a*run*pace-.36*slide,.048*b*run+.035*ready-.24*slide);
 head.rotation.set(.19+.024*breath-.1*hop-.96*slide,-.30*ready-.14*a*run,-.045*b*run);
 for(let {s,arm,elbow,thigh,shin,ankle} of limbs){let u=b*s,v=a*s;let l=s===-1;
 let upper=mix(l?.79:.01,.29+.85*u+.067*v,run),lower=mix(l?-.77:-.87,-.49-1.33*pow(max(0,v),1.37)-.22*max(0,u)-.16*max(0,-u),run);let armU=mix(l?-1.16:.95,.05-.99*u,run),armL=mix(l?1.01:1.19,1.24+.23*u,run);
 let rise=clamp(vy/10,-1,1);upper=mix(upper,(l?1.38:-.24)+.17*rise,hop);lower=mix(lower,(l?-1.36:-1.83)-.21*rise,hop);armU=mix(armU,(l?-1.24:1.77)+.3*rise,hop);armL=mix(armL,l?.84:1.04,hop);
 upper=mix(upper,l?2.04:1.56,slide);lower=mix(lower,l?-1.59:-.38,slide);armU=mix(armU,l?-.38:-1.03,slide);armL=mix(armL,.27,slide);
 thigh.rotation.set(upper+.29*land,.11*s*ready,s*(.29*ready+.075+.12*slide)-lean*.062);shin.rotation.x=lower-.51*land;ankle.rotation.set(-.66*(upper+lower)-.18*max(0,v)*run-.39*hop+.27*slide+.13*land-.22*ready,s*-.08,0);
 arm.rotation.set(armU+.31*stumble,-.16*s,s*(.235+.076*ready+.69*hop+.48*slide+.1*v)+.3*lean);elbow.rotation.set(armL,-s*.18,-s*.168);
 }
 for(let i=0;i<ribbons.length;i++){let m=ribbons[i],att=m.geometry.attributes.position;for(let j=0;j<=20;j++){let f=j/20,h=t*(5+run*7)-f*7+i*.9;let x=-.113-f*(.79-.48*run-i*.23)+(.06*sin(h)+lean*.42)*f,z=.142+f*(.56+.51*run-.17*i),y=.667+f*(.106+.072*run-.25*i)+(.067+.048*run)*sin(h)*f+.077*sin(f*5);
 for(let k=0;k<3;k++){let a=k-1,w=(.074-i*.023)*(1-.34*f);att.setXYZ(j*3+k,x+.019*a*sin(h),y+w*a+.03*abs(a)*f*(j===20),z+w*.33*a-.07*(j===20&&k===1))}}
 att.needsUpdate=true;m.geometry.computeVertexNormals()}
 runnerShadow.position.x=player.position.x;heroBlob.opacity=.83/(1+player.position.y*1.87);runnerShadow.scale.x=1.52+.5*fly;
}



