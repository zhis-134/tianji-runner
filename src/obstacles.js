// Modular obstacle and pickup prefabs. Collision dimensions are in world meters.
function gate(t){const p=group(),red=0xff442b,iron=0x202b41,w=0xe7f3fa;let top=t===2?2.64:1.07;
 if(t===3){ // double-stacked cargo container
 for(let i=0;i<2;i++){let y=.755+1.51*i;box(p,0xd85921,0,y,0,2.01,1.49,1.73);for(let a=-3;a<=3;a++)box(p,0xf87529,a*.229,y,.884,.15,1.31,.062);
 for(let s of [-1,1]){box(p,0xffa02e,s*.966,y,.893,.12,1.51,.128);box(p,iron,0,y+.695*s,.899,2.05,.098,.106);bar(p,0x632e24,[-.88,y+.59*s,.944],[.88,y-.59*s,.944],.142,.038);box(p,lightSteel(),s*.966,y+.58,.961,.132,.18,.048);box(p,w,s*.965,y-.58,.962,.123,.089,.041)}
 box(p,iron,0,y,.98,.48,.55,.067);box(p,flat(0xffda34),0,y+.065,1.018,.088,.216,.009);box(p,flat(0xffda34),0,y-.129,1.018,.091,.085,.009)}
 }else{
 for(let s of [-1,1]){let x=.917*s;box(p,iron,x,.09,0,.31,.18,.63);box(p,0x75859b,x,top*.49,0,.163,top*.965,.251);box(p,iron,x,top*.47,.138,.119,top*.86,.034);for(let y=.3;y<top-.17;y+=.41)box(p,t===2?0x35e7fd:red,x,y,.157,.127,.17,.024);
 box(p,iron,x,top-.046,0,.243,.231,.305);box(p,flat(0xffd139),x,top+.11,0,.144,.105,.147)}
 if(t===1){box(p,iron,0,.655,0,2.01,.711,.293);box(p,red,0,.684,.152,1.94,.56,.051);box(p,w,0,.974,.178,1.84,.044,.03);box(p,red,0,.28,.03,1.678,.087,.135);
 for(let s of [-1,1])for(let a=0;a<2;a++)box(p,0xfff9e7,s*(.477+a*.321),.675,.19,.144,.51,.026,0,0,s*.43);
 box(p,0xc32124,0,.67,.196,.6,.538,.018);for(let y of [.59,.762])mark(p,flat(0xffffff),0,y,.213,.398,.133,.081);
 }else{box(p,iron,0,1.969,0,1.93,1.64,.469);box(p,0x137aa7,0,1.969,.241,1.851,1.49,.031);box(p,0x194564,0,1.87,.264,1.55,1.026,.02);box(p,flat(0x39f7ff),0,1.186,.247,1.93,.078,.077);for(let y of [1.695,2.038])mark(p,flat(0x58faff),0,y,.295,.891,-.252,.127);for(let s of [-1,1])for(let j=-2;j<=2;j++)box(p,0x58b9db,s*.655,1.87+j*.168,.284,.124,.067,.016);box(p,0xb6e1eb,0,2.663,.266,1.73,.071,.01)}
 }
 shadow(p,0,.013,.046,2.85,t===3?3.11:.99);return bake(p,true,true)
}
function lightSteel(){return 0xc7ced0}
const coinBase=group();for(let [r,d,z,c] of [[.325,.092,0,0xff9100],[.312,.098,.01,flat(0xffce00)],[.268,.024,.051,0xffeb66],[.233,.019,.069,flat(0xffa600)]]){let m=cyl(coinBase,c,0,0,z,r,d,20);m.rotation.x=PI/2}
const boltShape=new T.Shape();boltShape.moveTo(.009,.191);for(let q of [[-.14,-.026],[-.024,-.026],[-.064,-.203],[.147,.049],[.033,.049],[.078,.191]])boltShape.lineTo(...q);
mesh(coinBase,new T.ExtrudeGeometry(boltShape,{depth:.014,bevelSize:.004,bevelThickness:.003,bevelSegments:1}),flat(0xfffeaa),0,0,.08);
const shineMap=tex(128,128,(c,w,h)=>{let g=c.createRadialGradient(64,64,14,64,64,64);g.addColorStop(0,'#fffec5c9');g.addColorStop(.36,'#ffca2485');g.addColorStop(1,'#ffab0200');c.fillStyle=g;c.fillRect(0,0,w,h)});const shineMat=mapped(shineMap,true,{transparent:true,depthWrite:false,blending:T.AdditiveBlending});plane(coinBase,shineMat,0,0,-.055,1.2,1.2);bake(coinBase);
const shieldBase=group();let gem=mesh(shieldBase,new T.OctahedronGeometry(.564),0x00cde7);gem.scale.z=.4;let center=mesh(shieldBase,new T.OctahedronGeometry(.412),0x124686,0,0,.13);center.scale.z=.4;
for(let s of [-1,1]){bar(shieldBase,flat(0xcaffff),[0,.17,.374],[.153*s,.123,.374],.028);bar(shieldBase,flat(0xcaffff),[.153*s,.123,.374],[.116*s,-.066,.374],.027);bar(shieldBase,flat(0xcaffff),[.116*s,-.066,.374],[0,-.17,.374],.027)}bake(shieldBase);
const pad=group();box(pad,0x15263d,0,.035,0,2.04,.072,2.46);box(pad,0x235668,0,.087,0,1.85,.038,2.31);
for(let s of [-1,1]){box(pad,flat(0x40ffc0),s*.93,.131,0,.091,.064,2.18);for(let z of [-1,1])box(pad,0x425979,s*.96,.094,z*1.105,.22,.182,.35)}
for(let i=-1;i<2;i++)mark(pad,flat(0x41ff99),0,.129,i*.639,1.33,.341,.166,-PI/2);bake(pad,false,true);
const models=[coinBase,gate(1),gate(2),gate(3),shieldBase,pad],pool=models.map(()=>[]);let stuff=[],nextChunk=0;
function addItem(type,d,lane,y=0){const mesh=pool[type].pop()||new T.Object3D();mesh.visible=true;const x=lane*laneW;mesh.position.set(x,y,-d);stuff.push({type,d,x,y,mesh,hit:false})}
function recycle(o){o.mesh.removeFromParent();pool[o.type].push(o.mesh)}
function resetCourse(){for(let o of stuff)recycle(o);stuff=[];nextChunk=0;spawnChunk();placeCourse(0,0)}
function spawnChunk(){const chunk=nextChunk++,base=chunk*144,r=random(chunk*1732+492),choice=a=>a[Math.floor(r()*a.length)];
 const early=chunk===0,spots=early?[32,54,75,118,139]:chunk<3?[18,39,59,77,116,137]:[13,29,45,61,77,114,130];
 let prevLane=0;
 if(early)for(let i=0;i<10;i++)addItem(0,7+i*1.92,-1+ease((i-2)/5),.81);
 for(let j=0;j<spots.length;j++){
 let d=base+spots[j],lane=choice([-1,0,1]);if(abs(lane-prevLane)>1)lane=0;
 let layout=[0,0,0],kind=choice([1,2,3]);if(early&&j===0){layout=[0,1,1];lane=0}else if(early&&j===1){layout=[2,2,2];lane=0}else if(early&&j===2){layout=[0,3,3];lane=-1}else if(early&&j===3){layout=[1,1,1];lane=-1}else{
 if(r()<(chunk>=3?.74:.49)){layout=[choice([1,2,3]),choice([1,2,3]),choice([1,2,3])];layout[lane+1]=choice([0,0,1,2]);if(kind===1&&r()<.3)layout=[1,1,1];if(kind===2&&r()<.3)layout=[2,2,2]}
 else{layout[lane+1]=0;layout[(lane+2)%3]=kind;layout[(lane+3)%3]=choice([0,1,2,3])}}
 for(let k=-1;k<=1;k++)if(layout[k+1])addItem(layout[k+1],d,k);
 let path=layout[lane+1];for(let i=-3;i<=2;i++){let y=path===1?.79+1.56*max(0,1-(i/2.95)**2):path===2?.54:.89;addItem(0,d+i*1.93,lane,y)}
 if(j===1&&chunk%2===1)addItem(4,d+8,lane,1.04);prevLane=lane;
 }
 for(let i=-4;i<=4;i++){const y=.76+1.76*max(0,1-(i/3.36)**2);addItem(0,base+96+i*1.86,early?-1:0,y)}
 if(chunk%2===1){let padLane=chunk%4===1?1:-1;addItem(5,base+88,padLane);for(let k=0;k<10;k++){let f=k/9;addItem(0,base+88+k*1.83,padLane,.96+17.6*f*(1-f))}}
}
function placeCourse(d,t){for(let pack of instanced)for(let m of pack)m.count=0;if(nextChunk*144<d+123)spawnChunk();for(let j=stuff.length-1;j>=0;j--){let o=stuff[j],dz=o.d-d;
 if(dz< -8||o.hit){recycle(o);stuff.splice(j,1);continue}let m=o.mesh;m.visible=dz<111;if(!m.visible)continue;m.position.z=-dz;
 if(o.type===2||o.type===3){let f=o.type===2?smooth(-1.15,-.18,dz):smooth(-2.82,-1.06,dz);if(f<=.004)continue;m.scale.y=f}
 if(o.type===0||o.type===4){m.rotation.y=sin(t*3.28+o.d*.28)*.59;m.rotation.z=.091*sin(t*2+.42*o.d);m.position.y=o.y+.044*sin(t*3.4+o.d*.48);if(o.type===4)m.rotation.y*=.5}m.updateMatrix();for(let f of instanced[o.type])f.setMatrixAt(f.count++,m.matrix);
 }for(let pack of instanced)for(let m of pack){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}}
const fragments=[],freeFX=[],particleGeo=new T.BoxGeometry(1,1,1);
function burst(x,y,z,count,color,little=false){for(let i=0;i<count;i++){let m=freeFX.pop()||new T.Mesh(particleGeo,flat(color));m.material=flat(i%4?color:0xfffee2);m.position.set(x,y,z);let sz=rr(.043,.128)*(little?.53:1);scene.add(m);fragments.push({m,sz,vx:rr(-2.9,2.9),vy:rr(.5,4.6),vz:rr(-2,2),life:rr(.23,.52)})}}
function fxUpdate(dt,move){for(let i=fragments.length-1;i>=0;i--){const f=fragments[i];f.life-=dt;let m=f.m;if(f.life<=0){m.removeFromParent();freeFX.push(m);fragments.splice(i,1);continue}m.position.x+=f.vx*dt;m.position.y+=f.vy*dt;m.position.z+=move*.57+dt*f.vz;f.vy-=9*dt;m.rotation.x+=dt*8;m.rotation.y+=dt*4;let a=f.sz*min(1,f.life*6);m.scale.set(a,a*.58,a*1.27)}}
const bubbleMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:col(0x37edff)}},vertexShader:`varying vec3 n,v;void main(){n=normalMatrix*normal;vec4 eye=modelViewMatrix*vec4(position,1.);v=-eye.xyz;gl_Position=projectionMatrix*eye;}`,fragmentShader:`varying vec3 n,v;uniform vec3 c;void main(){float r=1.-max(dot(normalize(n),normalize(v)),0.);gl_FragColor=vec4(c,.046+pow(r,3.)*.83);}`});
const bubble=orb(player,bubbleMat,0,1,0,1.038,1.21,1.038);bubble.visible=false;


const instanced=models.map(model=>{let pack=[];model.traverse(child=>{if(child.isMesh){let m=new T.InstancedMesh(child.geometry,child.material,128);m.castShadow=child.castShadow;m.receiveShadow=child.receiveShadow;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.count=0;scene.add(m);pack.push(m)}});return pack});
