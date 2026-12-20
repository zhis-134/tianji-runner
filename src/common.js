const T=THREE,$=x=>document.getElementById(x),PI=Math.PI,TAU=2*PI,{sin,cos,sqrt,abs,max,min,pow}=Math;
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(x,y,t)=>x+(y-x)*t, ease=x=>(x=clamp(x),x*x*(3-2*x)),smooth=(a,b,x)=>ease((x-a)/(b-a));
const V=(...a)=>new T.Vector3(...a), col=c=>new T.Color(c);
function random(seed){return function(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
let rng=random(715);const pick=a=>a[Math.floor(rng()*a.length)], rr=(a,b)=>mix(a,b,rng());
const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,innerWidth/innerHeight,.06,460);
let renderer;
try{renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance',alpha:false})}catch(e){$('error').hidden=false;throw e}
renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFShadowMap;
renderer.outputColorSpace=T.SRGBColorSpace; scene.fog=new T.FogExp2(0xc1edf9,.0082);
const hemi=new T.HemisphereLight(0xfffaff,0xc2d1ff,1.88);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff1cc,2.37);sun.position.set(10,12,-10);scene.add(sun);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-10,right:10,top:11,bottom:-9,near:.5,far:58});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00018;sun.shadow.normalBias=.016;sun.shadow.radius=2;
sun.target.position.set(0,0,-4);scene.add(sun.target);
const fill=new T.DirectionalLight(0xe4efff,.65);fill.position.set(-4,5,8);scene.add(fill);
const group=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);if(p)p.add(g);return g};
const mats=new Map();function mat(c,unlit=false){if(c&&c.isMaterial)return c;let k=c+'!'+unlit;if(!mats.has(k))mats.set(k,unlit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));return mats.get(k)}
const flat=c=>mat(c,true);
function mesh(p,geo,c,x=0,y=0,z=0){const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);p.add(m);return m}
const unitBox=new T.BoxGeometry(),unitSphere=new T.SphereGeometry(1,16,12),unitPlane=new T.PlaneGeometry();
function box(p,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){let m=mesh(p,unitBox,c,x,y,z);m.scale.set(w,h,d);m.rotation.set(rx,ry,rz);return m}
function orb(p,c,x,y,z,w,h=w,d=w){let m=mesh(p,unitSphere,c,x,y,z);m.scale.set(w,h,d);return m}
function plane(p,c,x,y,z,w,h,rx=0,ry=0){const m=mesh(p,unitPlane,c,x,y,z);m.scale.set(w,h,1);m.rotation.set(rx,ry,0);return m}
const cyls=new Map();function cyl(p,c,x,y,z,r,h,n=12,rt=r){let f=rt/r,k=n+'-'+f;if(!cyls.has(k))cyls.set(k,new T.CylinderGeometry(f,1,1,n));let m=mesh(p,cyls.get(k),c,x,y,z);m.scale.set(r,h,r);return m}
const up=V(0,1,0);
function bar(p,c,a,b,r,d=0,n=9,rt=r){a=V(...a);b=V(...b);let v=b.clone().sub(a),l=v.length(),o=b.add(a).multiplyScalar(.5);const m=d?box(p,c,o.x,o.y,o.z,r,l,d):cyl(p,c,o.x,o.y,o.z,r,l,n,rt);m.quaternion.setFromUnitVectors(up,v.normalize());return m}
function round(p,c,x,y,z,w,h,d,r=.025){const s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-b);s.lineTo(w/2,b);s.quadraticCurveTo(w/2,h/2,a,h/2);s.lineTo(-a,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,b);s.lineTo(-w/2,-b);s.quadraticCurveTo(-w/2,-h/2,-a,-h/2);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:r*.48,bevelSize:r*.34,bevelSegments:2,curveSegments:3});g.translate(0,0,-d/2);return mesh(p,g,c,x,y,z)}
function geom(pos,idx,uv){let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(idx)geo.setIndex(idx);if(uv)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();return geo}
// Cross sections [height, radii x/z, center z/x, slant, ripple].
function loft(p,c,rows,n=16,expo=1){let pos=[],idx=[];const power=v=>Math.sign(v)*pow(abs(v),expo);for(let j=0;j<rows.length;j++){let [y,w,d,z=0,x=0,sl=0,ruffle=0]=rows[j];for(let i=0;i<n;i++){let a=i*TAU/n,cs=power(cos(a)),sn=power(sin(a)),k=1+ruffle*sin(5*a+j*.7);pos.push(x+w*cs*k,y+sl*cs,z+d*sn*k);let a0=j*n+i,b=j*n+(i+1)%n;if(j)idx.push(a0-n,a0,b,b,b-n,a0-n)}}let off=(rows.length-1)*n;for(let i=2;i<n;i++)idx.push(0,i-1,i,off,off+i,off+i-1);return mesh(p,geom(pos,idx),c)}
function face(p,c,pts){let idx=[];for(let h=2;h<pts.length;h++)idx.push(0,h-1,h);return mesh(p,geom(pts.flat(),idx),c)}
function tex(w,h,draw,repeat=false){const cvs=document.createElement('canvas');cvs.width=w;cvs.height=h;const ctx=cvs.getContext('2d');draw(ctx,w,h);const t=new T.CanvasTexture(cvs);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(repeat)t.wrapT=t.wrapS=T.RepeatWrapping;return t}
function mapped(map,basic=false,opts={}){return new (basic?T.MeshBasicMaterial:T.MeshLambertMaterial)({map,...opts})}
function aoMap(){return tex(128,128,(c,w,h)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#071339d9');g.addColorStop(.40,'#13264788');g.addColorStop(1,'#1c325a00');c.fillStyle=g;c.fillRect(0,0,w,h)})}
const blurdot=aoMap(),ao=mapped(blurdot,true,{transparent:true,depthWrite:false});
function shadow(p,x,y,z,w,d,m=ao){return plane(p,m,x,y,z,w,d,-PI/2)}
const batches=[new T.MeshLambertMaterial({vertexColors:true}),new T.MeshBasicMaterial({vertexColors:true})];
// Bake each rigid assembly into vertex-colored draw batches. Leave articulated children intact.
function bake(root,cast=false,receive=cast){let buckets=new Map(),remove=[];root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert(),mx=new T.Matrix4(),nm=new T.Matrix3(),v=V();
root.traverse(m=>{if(!m.isMesh||m.userData.live||m.userData.baked)return;let a=m.material;if(!a||a.isShaderMaterial)return;const tex=!!(a.map||a.transparent||a.side===T.DoubleSide||a.vertexColors),k=tex?a:batches[+!!a.isMeshBasicMaterial];if(a.vertexColors)return;
if(!buckets.has(k))buckets.set(k,{p:[],n:[],c:[],u:[],idx:[]});let {p,n,c,u,idx}=buckets.get(k),base=p.length/3,geo=m.geometry,at=geo.attributes;mx.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(mx);let color=a.color;
for(let i=0;i<at.position.count;i++){v.fromBufferAttribute(at.position,i).applyMatrix4(mx);p.push(v.x,v.y,v.z);v.fromBufferAttribute(at.normal,i).applyNormalMatrix(nm);n.push(v.x,v.y,v.z);if(!tex)c.push(color.r,color.g,color.b);else if(at.uv)u.push(at.uv.getX(i),at.uv.getY(i))}
if(geo.index){for(let i of geo.index.array)idx.push(base+i)}else for(let i=0;i<at.position.count;i++)idx.push(base+i);remove.push(m)});for(let m of remove)m.removeFromParent();
for(let [k,b] of buckets){let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3));geo.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));if(b.c.length)geo.setAttribute('color',new T.Float32BufferAttribute(b.c,3));if(b.u.length)geo.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));geo.setIndex(b.idx);const m=mesh(root,geo,k);m.userData.baked=true;m.castShadow=cast&&!k.transparent;m.receiveShadow=receive&&!k.transparent}return root}
function mark(p,c,x,y,z,w,h,t,rx=0){const m=group(p,x,y,z);for(let s of [-1,1])bar(m,c,[s*w/2,-h/2,0],[0,h/2,0],t,.008);m.rotation.x=rx;return m}
const laneW=2.22;

