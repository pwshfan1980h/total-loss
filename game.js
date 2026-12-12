;(()=>{
const media={"bay":"./assets/bay.webp","clerk":"./assets/clerk.webp","copter":"./assets/copter.webp","eye":"./assets/eye.webp","grip":"./assets/grip.webp","heights":"./assets/heights.webp","penny":"./assets/penny.webp","quay":"./assets/quay.webp","skies":"./assets/skies.webp","street":"./assets/street.webp","strip":"./assets/strip.webp","summit":"./assets/summit.webp","tide":"./assets/tide.webp","traffic":"./assets/traffic.webp","works":"./assets/works.webp","ape":"./assets/ape.mp3","chime":"./assets/chime.mp3","crowd":"./assets/crowd.mp3","cup":"./assets/cup.mp3","current":"./assets/current.mp3","fall":"./assets/fall.mp3","horn":"./assets/horn.mp3","leap":"./assets/leap.mp3","lizard":"./assets/lizard.mp3","music":"./assets/music.mp3","punch":"./assets/punch.mp3","storm":"./assets/storm.mp3","train":"./assets/train.mp3","win":"./assets/win.mp3","wolverine":"./assets/wolverine.mp3"};
const W=512,H=288,G=242,ink='#070f17',navy='#10212c',cream='#fff3c4',gold='#ffbf43',red='#ff5361',cyan='#63ffe2',white='#fffafb';
const {sin,cos,round:R,floor:F,max,min,abs,hypot,atan2,PI}=Math, clamp=(v,a,b)=>max(a,min(b,v));
let seed=23569, rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),pick=a=>a[F(rand()*a.length)];
function sheet(w=W,h=H){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
const S=2,art={};let c;
function begin(ctx){c=ctx;c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium'}
function rect(x,y,w,h,q){c.fillStyle=q;c.fillRect(x,y,w,h)}
function drawLine(x,y,a,b,col,w=.5){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function dot(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill()}
function local(x,y,angle,draw){c.save();c.translate(x,y);c.rotate(angle);draw();c.restore()}
function blit(img,x,y,w,h){c.drawImage(img,x,y,w,h)}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
function oval(x,y,w,h,col){for(let i=-R(h);i<=R(h);i++){let d=R(w*Math.sqrt(max(0,1-i*i/((R(h)+.3)**2))));box(x-d,y+i,d*2+1,1,col)}}
function line(x,y,u,v,col,w=1){let n=max(1,Math.ceil(max(abs(x-u),abs(y-v))));for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,w,w,col)}
function poly(col,...p){
 let ymin=999,ymax=-999;
 for(let j=1;j<p.length;j+=2){ymin=min(ymin,p[j]);ymax=max(ymax,p[j])}
 for(let y=R(ymin);y<R(ymax);y++){
 let cuts=[];for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
 let a=p[i+1],b=p[j+1];if((a<=y)!=(b<=y))cuts.push(R(p[i]+(p[j]-p[i])*(y-a)/(b-a)))}
 cuts.sort((a,b)=>a-b);for(let i=0;i<cuts.length;i+=2)box(cuts[i],y,cuts[i+1]-cuts[i]+1,1,col)
 }}
function at(x,y,fn,s=1){c.save();c.translate(R(x),R(y));c.scale(s,1);fn();c.restore()}
function glow(x,y,r,color,str=.45){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=str;let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#00000000');box(x-r,y-r,r*2,r*2,g);c.restore()}
const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?-.+:/<> ';
const bitfont=['0e11111f111111','1e11111e11111e','0f10101010100f','1e11111111111e','1f10101e10101f','1f10101e101010','0f10101711110f','1111111f111111','0e04040404040e','0702020212120c','11121418141211','1010101010101f','111b1515111111','11191513111111','0e11111111110e','1e11111e101010','0e11111115120d','1e11111e141211','0f10100e01011e','1f040404040404','1111111111110e','11111111110a04','11111115151b11','11110a040a1111','11110a04040404','1f01020408101f','0e11131519110e','040c040404040e','0e11010204081f','1e01010e01011e','02060a121f0202','1f10101e01011e','0e10101e11110e','1f010204080808','0e11110e11110e','0e11110f01010e','04040404040004','0e110102040004','0000001f000000','00000000000c0c','0004041f040400','00040000040000','01010204081010','02040810080402','08040201020408','00000000000000'].map(s=>s.match(/../g).map(n=>parseInt(n,16)));
function label(txt,x,y,color=cream,scale=1,bold=0,shadow=false){
 if(shadow)label(txt,x+1,y+1,ink,scale,bold);
 for(let j=0;j<txt.length;j++){let a=bitfont[chars.indexOf(txt[j])];if(!a)continue;for(let i=0;i<7;i++)for(let k=0;k<5;k++)if(a[i]&(16>>k))box(x+(j*6+k)*scale+j*bold,y+i*scale,scale+bold,scale,Array.isArray(color)?color[i]:color)}
}
function panel(x,y,w,h,col,inside){
box(x+2,y,w-4,h,col);box(x,y+2,w,h-4,col);box(x+1,y+1,w-2,h-2,col);if(inside)panel(x+1,y+1,w-2,h-2,inside)}

const names=['SUMMIT','RIPTIDE','BAD PENNY'], atlas=['summit','tide','penny'];
const cuts=[
 [[10,12,391,397],[415,20,419,390],[875,39,362,364],[80,425,264,401],[499,428,232,398],[889,425,316,389],[57,842,310,410],[508,842,225,401],[844,896,401,294]],
 [[9,48,400,339],[427,10,415,405],[885,84,357,297],[83,416,262,413],[494,415,241,413],[845,471,402,329],[54,831,302,419],[504,831,230,416],[830,918,414,307]],
 [[10,34,405,346],[419,15,421,384],[842,65,407,289],[77,417,283,402],[504,425,224,398],[861,434,380,367],[63,830,322,411],[515,830,213,415],[833,865,406,343]]
];
const jawData=[
 [302,271,[[289,258],[320,270],[335,279],[348,282],[363,278],[393,277],[396,404],[300,397],[255,304]],336,177,.53],
 [237,224,[[213,214],[244,220],[273,238],[305,251],[356,254],[390,255],[392,338],[315,337],[251,306],[183,242]],285,176,.27],
 [264,269,[[239,255],[273,268],[294,295],[312,300],[323,298],[353,292],[349,374],[249,374],[212,302]],311,179,.26]
];
const pt=(x,y)=>({x,y}),mix=(a,b,t)=>a+(b-a)*t,lerp=(a,b,t)=>pt(mix(a.x,b.x,t),mix(a.y,b.y,t));
function mount(id,k,q,w,h,r=0,px=.5,py=.5,shade=false){
 local(q.x,q.y,r,()=>{
 let source=art[atlas[id]+(shade?'Shadow':'')];
 c.drawImage(source,...cuts[id][k],-w*px,-h*py,w,h)
 })
}
function prepFur(){
 for(let key of atlas){
 let layer=sheet(1254,1254),g=layer.getContext('2d');g.drawImage(art[key],0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#05132383';g.fillRect(0,0,1254,1254);art[key+'Shadow']=layer
 }
}
function snarl(id,t,m){
 let [hx,hy,path,ex,ey,angle]=jawData[id],src=art[atlas[id]],crop=cuts[id][0];
 const raw=()=>c.drawImage(src,...crop,...crop);
 let roar=sin(PI*m.roar),grit=m.extend,breath=(sin(t*3)+1)*.5;
 let gape=angle*(roar*.94+grit*.34+breath*.12)-(id===0?.01:.13);
 function trace(){c.moveTo(...path[0]);for(let k=1;k<path.length;k++)c.lineTo(...path[k]);c.closePath()}
 // Three discrete facial articulations: mandible, muzzle, supraorbital ridge.
 c.save();c.beginPath();c.rect(0,0,415,412);trace();c.clip('evenodd');raw();c.restore();
 local(hx,hy,gape*.45,()=>{
 let deep=id==1?112:63;
 dot(deep*.28,2,deep*.51,16+roar*10,'#1c0d13');
 dot(deep*.44,9+roar*3,deep*.33,5+roar*7,'#8f3942');
 if(id==0)for(let j=0;j<4;j++){let x=25+13*j;poly('#ffdba3',x,-12,x+11,-14,x+6,j==2?15:2)}
 });
 local(hx,hy,gape,()=>{
 c.translate(-hx,-hy);
 c.beginPath();trace();c.clip();raw();
 });
 let tension=roar*.74+grit*.71+(m.focus?.35:0);
 c.save();c.beginPath();c.ellipse(ex+27,ey+42,60,20,0,0,PI*2);c.clip();c.translate(0,-6*tension);raw();c.restore();
 let blink=clamp((.12-abs(((t+id*.85)%3.72)-.38))/.075,0,1);
 c.save();c.beginPath();c.ellipse(ex-12,ey-22,44,19,.31,0,2*PI);c.clip();c.translate(0,8*tension+8*blink);raw();c.restore();
 let pupil=ex+2,eyeY=ey+m.gaze*6,light=id==1?'#f99d23':'#ff7019';
 dot(ex,ey,11,8,'#160f14');
 if(blink<.98){
 c.save();c.translate(pupil,eyeY);c.rotate(.3);c.scale(1,1-blink);
 dot(0,0,10,5+tension*2,light);dot(3,0,5,4,'#ffe487');dot(5,0,1.5,4,'#3a1509');dot(1,-1,2.4,2.4,white);c.restore();
 glow(ex,ey,30+roar*16,light,.48+roar*.3)
 }
}
function face(id,t,m,p,width,pose){
 let turn=(m.look||m.dir)==m.dir?1:-1;
 let r=pose+clamp(m.gaze,-.8,.88)*.69-.22*sin(PI*m.roar);
 local(p.x,p.y,r*turn,()=>{c.scale(turn*width/394,width/394);c.translate(-187,-206);snarl(id,t,m)})
}
function bend(a,b,len,side){
 const dx=b.x-a.x,dy=b.y-a.y,l=hypot(dx,dy)||.01;
 let h=Math.sqrt(max(1,len*len-l*l*.25))*side;
 return pt((a.x+b.x)/2-dy/l*h,(a.y+b.y)/2+dx/l*h)
}
function limb(id,k,a,b,width,margin,far){
 let angle=atan2(a.x-b.x,b.y-a.y),length=hypot(b.x-a.x,b.y-a.y);
 let adjust=k===3?[.00,-.08,.05][id]:k===4?[.10,.18,.11][id]:k===6?[.12,.12,-.17][id]:[-.03,-.16,-.04][id];
 mount(id,k,lerp(a,b,.50),width,length+2*margin,angle+adjust,.5,.5,far)
}
function leg(id,hip,ankle,far,len,thick,fold){
 let knee=bend(hip,ankle,len,-1);
 let heel=lerp(knee,ankle,.72);heel.x-=id?4:2;
 if(id==2){heel.x-=6;heel.y-=2}
 limb(id,7,knee,heel,thick*.68,6,far);
 limb(id,6,hip,knee,thick,9,far);
 let q=lerp(heel,ankle,.66);q.y+=1;
 mount(id,8,q,id===1?29:24,id===1?19:17,fold?-.68:0,.27,.59,far)
}
function arm(id,a,b,far,len,w,ang,flip=false){
 let elbow=bend(a,b,len,flip?-1:1);
 if(id==2&&b.y>a.y+10)elbow.x-=5;
 limb(id,3,a,elbow,w,9,far);limb(id,4,elbow,b,w*.88,7,far);
 local(b.x,b.y,0,()=>{
 if(flip)c.scale(-1,1);
 if(id===0&&actor.climb&&far){local(0,0,.65,()=>{blit(art.grip,-9,-16,18,20)});return}
 mount(id,5,pt(0,0),[24,27,27][id],[27,21,25][id],ang,id===1?.19:.43,id===1?.46:.29,far)
 })
}
function freeHand(id,m,base){
 if(!m.lock||!m.attack)return [base,0,false];
 let back=m.lock.dir!==m.dir,pow=m.extend;
 let wind=clamp((m.attack-.31)/.08,0,1);
 let aim=atan2(m.lock.y+45,abs(m.lock.x));
 let rest=pt(base.x-8*sin(wind*PI),base.y-9*sin(wind*PI));
 let contact=pt(m.lock.x*m.dir-(back?-1:1)*9*cos(aim),m.lock.y-8*sin(aim));
 return [lerp(rest,contact,pow),pow*aim,back&&pow>.15]
}
function anchor(m,far){
 let ph=m.step+(far?PI:0),x=m.reach;
 return pt(x-5+sin(ph)*2,-55-13*cos(ph)+(far?-5:4))
}
function toe(m,far){
 return pt(m.reach-8,-13+cos(m.step+(far?PI:0))*11)
}
function summit(t,m){
 let u=m.step,b=sin(t*3.3),w=m.walk,k=m.extend,turn=m.look!=m.dir?-1:1;
 let wall=m.climb,air=m.air,tilt=turn*k;
 let hip=pt(-9+3*w,-31+3*abs(sin(u))*w+4*air);
 let chest=pt(1+tilt*10+6*w,-55-4*wall+5*w+2*b+k*(m.low?18:3)-m.roar*8);
 let head=pt(chest.x+13*turn,chest.y-16+b*1.5+6*w);
 function foot(f){let a=u+PI*f;return wall?toe(m,f):pt((f?6:-19)+sin(a)*13*w,-5-w*max(0,cos(a))*10-air*(f?16:8))}
 let post=wall?anchor(m,true):air?pt(37,-60):pt(29-w*sin(u)*15,-19-max(0,sin(u))*12*w-12*m.roar);
 arm(0,pt(chest.x+14,chest.y),post,true,24,25,wall?-1.3:0);
 leg(0,pt(hip.x+8,hip.y),foot(1),true,18,27,wall);
 mount(0,2,hip,42,35,-.12);mount(0,1,chest,62,56,.06+tilt*.1);
 leg(0,pt(hip.x-5,hip.y),foot(0),false,18,28,wall);
 let rest=wall?anchor(m,false):air?pt(-23,-50):pt(-11+18*w*sin(u)-m.roar*11,-19-12*w*max(0,-sin(u))-10*m.roar);
 let [hand,r,back]=freeHand(0,m,rest);
 arm(0,pt(chest.x-14, chest.y-2),hand,false,25,30,(wall?-1.30:0)*(1-k)-1.44*k+r,back);
 face(0,t,m,head,41,.02+w*.10)
}
function finTail(t,m,hip){
 let path=[hip],a=hip;
 for(let j=1;j<=17;j++){
 let ang=.66*cos(j*.19)+.14*sin(j*.42-t*3)+(m.climb?.45:0)-.22*m.air;
 a=pt(a.x-cos(ang)*5.3,min(-3,a.y+sin(ang)*5.3));path.push(a)
 }
 for(let j=17;j>0;j--){
 let p=path[j],q=path[j-1],w=17-j*.91;
 local(p.x,p.y,atan2(q.y-p.y,q.x-p.x),()=>{
 dot(2,0,w*.68+3,w,'#081d24');
 dot(2,-.3,w*.68+2,w*.86,'#206061');dot(2,w*.37,w*.61+2,w*.45,'#203438');
 drawLine(-1,-w*.69,5,-w*.77,'#37acab',1);
 c.save();c.beginPath();c.ellipse(1,0,w*.64+2,w*.87,0,0,PI*2);c.clip();
 c.drawImage(art.tide,126,458,100,116,-w*.67-2,-w*.9,w*1.43+7,w*1.83);
 c.restore();
 if(j<13){poly('#702e1b',-2,-w*.6,-7,-w*1.6,5,-w*.74);drawLine(-7,-w*1.6,5,-w*.74,'#f78a35',1)}
 })
 }
}
function riptide(t,m){
 let u=m.step,w=m.walk,b=sin(t*2.8),k=m.extend,wall=m.climb,turn=m.look==m.dir?1:-1;
 let hip=pt(-7,-33+w*3*sin(2*u)+m.air*5);
 let chest=pt(hip.x+10+8*w+turn*k*5,-57+2*b+7*w+(m.low?17*k:0));
 let skull=pt(chest.x+turn*16,chest.y-18-3*m.roar+3*sin(t*2.8+.8)+7*w);
 finTail(t,m,hip);
 function foot(f){let p=u+PI*f;return wall?toe(m,f):pt((f?9:-23)+sin(p)*13*w,-5-10*max(0,cos(p))*w-m.air*(f?7:14))}
 arm(1,pt(chest.x+10,chest.y),wall?anchor(m,true):pt(chest.x+24,chest.y+16+7*sin(u)*w),true,15,15,wall?0:.55);
 leg(1,pt(hip.x+7,hip.y),foot(1),true,21,24,wall);
 mount(1,2,hip,43,38,.2);mount(1,1,chest,48,52,.09);
 limb(1,4,chest,skull,25,9,false);
 leg(1,pt(hip.x-6,hip.y),foot(0),false,22,26,wall);
 let [hand,r,back]=freeHand(1,m,wall?anchor(m,false):pt(chest.x+5-sin(u)*w*9,chest.y+21+3*b));
 arm(1,pt(chest.x-11,chest.y-3),hand,false,17,19,r+(1-k)*(wall?-.18:.62),back);
 face(1,t,m,skull,49,.04)
}
function badger(t,m){
 let w=m.walk,u=m.step,k=m.extend,wall=m.climb,air=m.air,turn=m.look==m.dir?1:-1;
 let rise=wall?1:max(.87*m.roar,k*(m.low?.21:1),air?.7:0,m.focus?.78:0);
 let hip=pt(-19+rise*14,-26-4*sin(u)*w-5*rise);
 let chest=pt(15-12*rise+turn*k*9,-34-21*rise+3*w*cos(u)+1.3*sin(t*4));
 let skull=pt(chest.x+turn*(21-rise*6),chest.y-6-10*rise+2*w*sin(u));
 let end=pt(hip.x-31,hip.y-7+8*sin(t*4));
 mount(2,2,lerp(hip,end,.55),37,19,atan2(hip.y-end.y,hip.x-end.x)+.12);
 function paw(f){let a=u+PI*f;return wall?toe(m,f):pt(hip.x+(f?5:-12)+sin(a)*14*w,-5-max(0,cos(a))*9*w-11*air)}
 function hook(f){let a=u+PI*f+1.3;return wall?anchor(m,f):pt(chest.x+(f?16:1)+w*sin(a)*14,-15-w*max(0,cos(a))*11-rise*17)}
 arm(2,pt(chest.x+8,chest.y),hook(1),true,16,18,wall?-.69:-.23);
 leg(2,pt(hip.x+6,hip.y),paw(1),true,17,21,wall);
 let middle=lerp(hip,chest,.44);middle.y-=3;
 mount(2,2,middle,55,36,atan2(chest.y-hip.y,chest.x-hip.x));
 mount(2,1,chest,46,44,.32-.56*rise);
 leg(2,hip,paw(0),false,18,23,wall);
 let [hand,r,back]=freeHand(2,m,hook(0));
 arm(2,pt(chest.x-7,chest.y),hand,false,17,21,r+(wall?-1:-.28)*(1-k)-.9*k,back);
 face(2,t,m,skull,42,.12-.14*rise)
}
function beast(id,t,m){[summit,riptide,badger][id](t,m)}

let blocks,parts,bits,flashes,people,birds,cars,fogs,pops,sceneT=0,gameT=0,shake=0,actor,score,news=0,stage=1,selected=0,menu=true,roundEnd=false;
let vents=[],trafficParts=[],flyers=[],lamps=[],rain=.5,shock=0,roadTex;
const stone=['#263139','#713c30','#58413d','#42606c','#151c22','#82624c'];
const elevations=[
 [2,71,434,806,217,[101,189,274,358],[354,471,587,700]],
 [456,0,401,877,153,[552,615,704,764],[242,332,425,518,610,706]],
 [882,222,443,655,278,[973,1044,1163,1238],[414,525,635]],
 [1337,70,431,807,109,[1431,1519,1600,1695],[237,349,460,568,678]]
];
function baseNormal(img,strength){
 let a=sheet(img.width,img.height),d=a.getContext('2d'),p=img.getContext('2d').getImageData(0,0,img.width,img.height),q=p.data,h=new Float32Array(q.length/4),w=img.width;
 for(let i=0;i<h.length;i++){let k=i*4;h[i]=(.5+(q[k]*.2+q[k+1]*.65+q[k+2]*.15)/255)*q[k+3]/255}
 for(let j=w;j<h.length-w;j++){
 let dx=(h[j-1]-h[j+1])*.74+(h[j-2]-h[j+2])*.45,dy=(h[j-w]-h[j+w])*.74+(h[j-2*w]-h[j+2*w])*.45;
 dx=(dx||0)*strength;dy=(dy||0)*strength;
 let v=1/Math.sqrt(1+dx*dx+dy*dy);q[4*j]=128+127*dx*v;q[4*j+1]=128+127*dy*v;q[4*j+2]=255*v
 }
 d.putImageData(p,0,0);return a
}
function city(){
 blocks=[];parts=[];bits=[];flashes=[];fogs=[];pops=[];trafficParts=[];flyers=[];
 let specs=level().spec;
 for(let [x,w,y,id,hp] of specs){
 let [sx,sy,sw,sh,lid,cols,rows]=elevations[id],high=R((G-y)*sh/(sy+sh-lid)),top=G-high;
 let b={x,w,y,id,hp,full:hp,ping:0,target:{x:x+w*.48,y:y+(G-y)*[.42,.54,.37,.5,.45][blocks.length]},marks:[],fall:0,off:0,dead:false,people:[],high,top,slices:[0,...rows.map(v=>R((v+8-sy)*high/sh)),high]};
 blocks.push(b);
 b.u=n=>(n-sx)*w/sw;b.v=n=>(n-sy)*high/sh;
 b.facade=sheet(w*S,high*S);
 let f=b.facade.getContext('2d');f.imageSmoothingQuality='high';f.drawImage(art[fronts[F(id/4)]],sx,sy,sw,sh,0,0,w*S,high*S);
 b.norm=baseNormal(b.facade,2.4);
 for(let i=0;i<cols.length;i++)for(let j=0;j<rows.length;j++)b.people.push({x:b.u(cols[i]),y:b.v(rows[j]),i,j,n:i*7+j*13+id});
 let add=(type,a,v,width,height)=>parts.push({type,x:x+a,y:top+v,w:width,h:height,b,dir:1});
 if(id>=4)fixtures(b,add);
 if(id===0){add('market',.51*w,b.v(731),69,10);add('ac',b.u(357),b.v(476),10,7);add('ac',b.u(102),b.v(581),10,7)}
 if(id===1){add('hotel',w-.5,b.v(475),14,63);add('ac',b.u(550),b.v(514),10,7);add('antenna',10,b.v(120),12,25)}
 if(id===2){add('antenna',16,8,12,21);add('ac',w-9,b.v(414),10,7)}
 if(id===3){add('tank',25,7,28,34);add('ac',b.u(1422),b.v(565),10,7);add('ac',b.u(1522),b.v(459),10,7);add('ac',b.u(1421),b.v(679),10,7)}
 }
 for(let x of [3,...blocks.slice(0,-1).map(b=>b.x+b.w+4),505])parts.push({type:'lamp',x,y:G,w:7,h:39,dir:x>300?-1:1});
 for(let x of [43,137,250,389,475])parts.push({type:'bin',x,y:G,w:10,h:14,dir:1});
 for(let x of [93,291,440])parts.push({type:'hydrant',x,y:G,w:8,h:11,dir:1});
 roadTex=sheet(1024,120);let fc=roadTex.getContext('2d'),old=c;c=fc;c.scale(S,S);
 box(0,0,W,60,'#09141d');box(0,10,W,11,'#394451');box(0,10,W,1,'#6a818a');
 for(let i=0;i<W;i+=17)drawLine(i,10,i-3,22,'#101d24');
 for(let x=0;x<W;x+=40){rect(x,38,24,.6,'#dfb376');rect(x,39.5,24,.45,'#be9259')}
 for(let j=0;j<6000;j++)rect(rand()*512,rand()*60,.5+rand()*4,.5,pick(['#90848634','#14213290','#58667724','#00071255']));
 for(let i=0;i<2;i++)for(let x=0;x<6;x++)rect(118+i*252+x%2,24+3*x,11,1.8,'#787674');
 for(let v of [22,23,51])rect(0,v,W,.5,'#788694');c=old
}
function fish(x,y,s=1){at(x,y,()=>{
 poly(ink,-8,-3,-3,-1,2,-4,7,-2,9,1,5,4,0,4,-3,2,-8,4);
 poly('#ff6175',-7,-2,-3,0,2,-3,6,-2,8,1,4,3,0,3,-3,1,-7,3);box(0,1,6,2,cream);box(4,-1,2,2,ink)
 },s)}
function prop(p){
 let {type,w,h}=p;
 at(p.x,p.y,()=>{
 if(p.spin)c.rotate(p.spin);
 if(type=='pipe'){box(-1,-h,3,h,ink);box(0,-h,1,h-1,'#9b8ac0');box(-2,-h,5,2,navy);box(-2,-h,5,1,'#c37e9c')}
 if(type=='ac'){c.scale(.67,.7);box(-7,-8,15,10,ink);box(-6,-7,13,7,'#929cc1');box(-6,-7,13,1,cream);oval(-2,-4,3,2,navy);box(-3,-5,2,3,'#54608c');for(let i=0;i<3;i++)box(2,-6+i*2,4,1,navy);box(5,-1,1,1,red)}
 if(type=='lamp'){c.scale(.81,.93);box(-2,-5,5,5,ink);box(-1,-34,3,31,ink);box(0,-33,1,29,'#626398');line(0,-33,5,-39,ink,2);panel(3,-40,11,5,ink,gold);box(5,-38,7,2,cream);glow(9,-37,18,'#ff8232',.59);if(!p.free){poly('#ffb54820',5,-35,12,-35,26,0,-6,0);glow(10,-3,17,'#f6551c')}}
 if(type=='bin'){rect(-4,-9,8,9,ink);rect(-3.5,-8,6,7,'#203433');rect(-4,-9,8,.52,'#718882');for(let i=-3;i<3;i+=1.4)rect(i,-7,.55,5,'#111f20');rect(2,-8,.45,6,'#b99665')}
 if(type=='hydrant'){c.scale(.62,.72);panel(-3,-10,7,10,ink,'#fa3645');box(-4,-2,9,2,ink);box(-4,-7,9,3,'#e63839');box(-2,-9,3,1,gold);box(-1,-6,3,2,cream)}
 if(type=='antenna'){if(p.b.id==2&& !p.free){box(-5,0,13,2,navy);box(0,2,1,1,ink)}line(0,-h,-6,0,ink,2);line(0,-h,6,0,ink,2);for(let i=5;i<h;i+=6){let w=F(i*5/h);line(-w,-i,w,-i-5,navy);line(w,-i,-w,-i-5,'#b76696')}box(0,-h,1,h,'#8b80b9');if(sin(sceneT*4)>-.3){box(-1,-h,3,2,red);glow(0,-h,8,red,.7)}}
 if(type=='tank'){
 for(let x of [-9,8]){rect(x,-12,1.8,12,ink);rect(x+.25,-11,.5,10,'#514344')}
 drawLine(-9,-9,10,-1,navy,1.2);drawLine(9,-9,-8,-1,'#645c57',.75);
 rect(-11.6,-26,23.2,18,ink);
 for(let i=-11;i<11;i++){
 let l=R(65+24*cos(i*.23+1)+sin(i*17)*9);
 rect(i,-26,1,17,'rgb('+l+','+R(l*.74)+','+R(l*.65)+')');
 rect(i,-26,.28,17,'#0e121ca3')
 }
 for(let v of [-25,-21,-14,-10]){
 rect(-11.5,v,23.5,1.15,ink);rect(-11,v,12,.38,'#a0978a')
 }
 poly(ink,-13,-25,0,-33,14,-25);poly('#283842',-13,-26,0,-33,11,-26);
 for(let v=-11;v<10;v+=3)drawLine(0,-33,v,-26,v<0?'#417386':'#172129');
 drawLine(-13,-26,-.5,-33,'#58aebe',.55);rect(-11,-25,.45,16,'#5fa8ad');
 for(let j=-26;j<-8;j+=2)drawLine(6,j,10,j,'#736967');
 rect(6,-26,.75,18,ink);rect(10,-26,.75,18,ink)
 }
 if(type==='hotel'){
 box(-6,-61,12,62,ink);rect(-5,-60,10,60,'#4e171b');rect(-5,-60,.6,60,'#ff5731');rect(4,-60,.65,60,'#fe7033');
 for(let i=0;i<5;i++){
 let e=sin(sceneT*23)>.94&&i==3;
 lettering('HOTEL'[i],.3,-48+i*11,9.3,e?'#762016':'#ffeacd',900,'Arial Black, sans-serif','center');if(!e)glow(0,-53+i*11,13,'#ff2910',.72)
 }}
 if(type==='market'){
 rect(-34,-10,68,11,ink);rect(-33,-9,66,9,'#401712');lettering('PIER MARKET',0,-1.92,8,'#ffe4a9',900,'Georgia','center');rect(-33,0,65,.5,'#ff6934')
 }
 },p.dir)
}
function activeRoom(b,x,y){return !b.marks.some(m=>hypot(x-m.x,y+b.top-b.y-m.y)<15)}
function apartment(b,p){
 let {x,y,n,i,j}=p;
 if(!activeRoom(b,x,y))return;
 let t=sceneT+n*.72;
 if(b.id==2){
 let color=['#f22a70','#15b6fa','#ffe27a'][n%3];
 rect(x-2,y-6,4,2,'#133055');rect(x-2+((t*7)%3),y-6,1,1,color);glow(x,y-6,6,color,.25+.17*sin(t*8));
 if(n%4>0)return
 }
 if(n%7==4||n%7==2){let j=.35+.19*sin(t*3)+.11*cos(t*11);glow(x,y-4,7,'#58e7ff',j);rect(x-.9,y-4,2,1,'#8ff2ff')}
 if(n%5==1){let l=2+1.25*cos(t*.61);rect(x-5,y-13,l,13,'#381d22bf');drawLine(x-5+l,y-13,x-5+l,y-1,'#d87c564d')}
 if(n%4==0||n%9==7||n==22){
 let pace=sin(t*.77)*2.65;let panic=abs(actor.x-x-b.x)<56&&abs(actor.y-47-y-b.top)<47;
 if(panic)pace+=sin(sceneT*5);
 dot(x+pace,y-7,1.2,1.45,'#100f16');rect(x+pace-1.5,y-6,3,6,'#120f17');drawLine(x+pace-1,y-5,x+pace-2.6,y-(panic?8:1),'#1a1517',1);
 drawLine(x+pace+1,y-5,x+pace+2.8,y-(panic?9+sin(10*t):3),'#13141b',1);
 rect(x+pace+.7,y-7.5,.45,1.8,'#dc9f5a')
 }
}
function neon(b){
 if(b.id>=4)animateFront(b);
 if(b.id===1){
 let x=b.u(660),y=b.v(101),r=7.6;
 if(activeRoom(b,x,y)){
 let a=sceneT*PI/30;
 drawLine(x,y,x+sin(a)*r,y-cos(a)*r,'#c04e1e');glow(x,y,14,'#ffad4a',.28)
 }
 }
 if(b.id===2&&activeRoom(b,b.w/2,b.v(688))){
 for(let i=0;i<5;i++){let v=b.v(673),x=b.w*.27+i*b.w*.115;glow(x,v,13,'#fe1576',.23+.12*sin(sceneT*3+i))}
 for(let z=0;z<3;z++){let y=b.v(455+z*107);rect(39,y-4,1,7,'#86ffff66')}
 }
}
function brokenWall(m){
 at(m.x,m.y,()=>{
 for(let k=0;k<8;k++){let a=k*.785+m.y;drawLine(0,0,cos(a)*17,sin(a)*16,ink,1);drawLine(cos(a)*17,sin(a)*16,cos(a+.19)*23,sin(a+.19)*21,ink)}
 poly('#090e12',-13,-3,-8,-10,2,-12,3,-9,10,-10,14,-1,10,8,5,6,-1,11,-8,8,-12,10);
 for(let j=0;j<6;j++){let a=j*1.09;drawLine(11*cos(a),10*sin(a),9*cos(a+.7),10*sin(a+.7),stone[j],1.35)}
 drawLine(-10,6,10,4,'#773d2e',2);for(let j=-2;j<3;j++)drawLine(j*4,5,j*4-1,j%2+1,'#984728',1)
 })
}
function drawCity(normal=false){
 c.save();c.beginPath();c.rect(0,0,W,G+1);c.clip();
 for(let b of blocks){
 let {x,w,y,off,dead,marks}=b;
 if(!dead)local(x,b.top+off,0,()=>{
 let tex=normal?b.norm:b.facade;
 if(b.fall){
 for(let j=1;j<b.slices.length;j++){
 let a=b.slices[j-1],d=b.slices[j]-a,jolt=sin(j*5+b.fall*9)*min(1,b.fall*3);
 local(jolt*b.fall*12+w/2,a-b.fall*(b.slices.length-j)*2,jolt*b.fall*.19,()=>{
 c.drawImage(tex,0,S*a,w*S,S*d,-w/2,0,w,d)
 })
 }
 }else blit(tex,0,0,w,b.high);
 if(!normal){
 if(!b.fall){
 for(let p of b.people)apartment(b,p);neon(b);
 if(b.id===1&&marks.length>=3){
 for(let p of b.people)if(activeRoom(b,p.x,p.y)){
 rect(p.x-5,p.y-12,10,12,'#030d15b3');
 if(p.j%2===0)glow(p.x,p.y-10,10,'#ff2304',.38+.31*sin(sceneT*6+p.i))
 }
 }
 }
 local(0,b.y-b.top,0,()=>{for(let m of marks)brokenWall(m)})
 }
 });
 else if(!normal)for(let k=0;k<w;k+=2){let v=sin(k*25)*5+9;box(x+k,G-v,4,v,ink);box(x+k,G-v,3,v-3,stone[k%5]);box(x+k,G-v,3,1,'#917e69')}
 }
 c.restore();
 if(!normal)for(let p of parts)if(!p.free||(!p.broken&&p.age<5&&p.b))prop(p)
}
function street(){
 for(let x=0;x<W;x+=8)rect(x,215,1,9,'#06141e');rect(0,215,W,1,'#101a21');
 blit(roadTex,0,220,512,60);
 for(let x of [95,172,315,441]){
 rect(x-6,245,13,2,ink);
 for(let j=-5;j<6;j+=1.5)drawLine(x+j,245,x+j-.7,247,'#586976');
 smoke(x,245,x,.80,28,0)
 }
}
function grass(){
 let v=seed;seed=43;
 rect(0,281,W,7,'#071013');rect(0,280,W,.7,'#375159');
 for(let j=0;j<650;j++){let x=rand()*W;drawLine(x,288,x+rand()*5-2,286-rand()*(6+sin(x*.1)*4),pick(['#1f4642','#135055','#132529','#223336','#2f6057']),.7)}
 for(let i=0;i<W;i+=32){rect(i,277,1.5,12,'#020608');rect(i,277,1,.5,'#61737a')}
 rect(0,278,W,1,'#070c14');seed=v
}

// x position, width, roof line, facade, structural integrity
const route=[null,
{name:'MOONLIGHT PIER',group:'South Shore',clock:'10:14 PM',sky:0,wet:[.55,.42],bonus:'Burst two hydrants',event:'hydrant',need:2,tip:'Down + X by a red hydrant',spec:[[9,94,126,0,6],[224,86,93,1,9],[328,78,144,2,5],[424,80,108,3,7]]},
{name:'COBALT QUAY',group:'South Shore',clock:'10:33 PM',sky:1,wet:[0,0],bonus:'Wreck four vehicles',event:'car',need:4,tip:'Smash low as traffic passes',spec:[[7,100,121,4,7],[196,81,93,5,10],[294,112,151,6,6],[424,81,102,7,8]]},
{name:'RIALTO ROW',group:'South Shore',clock:'10:57 PM',sky:2,wet:[.29,.2],bonus:'Land eight wall hits',event:'grip',need:8,tip:'Climb with Up, then punch',spec:[[8,86,107,8,8],[110,87,85,9,11],[294,102,137,10,7],[418,87,111,11,9]]},
{name:'CINDER WORKS',group:'Midtown',clock:'11:19 PM',sky:3,wet:[0,0],bonus:'Smash three roofs',event:'roof',need:3,tip:'Climb to the top and punch',spec:[[7,103,143,12,8],[130,93,111,13,11],[305,89,104,14,9],[408,97,135,15,8]]},
{name:'CHANNEL HEIGHTS',group:'Midtown',clock:'11:42 PM',sky:1,wet:[.79,.2],bonus:'Swat a news chopper',event:'flyer',need:1,tip:'Aim with the right stick',spec:[[8,73,118,3,7],[101,79,92,16,10],[257,87,88,18,12],[361,69,139,10,7],[442,65,110,7,8]]},
{name:'CROWN SQUARE',group:'Midtown',clock:'11:59 PM',sky:2,wet:[.14,.14],bonus:'Hit five marked rooms',event:'target',need:5,tip:'Strike the glowing diamonds',spec:[[6,71,123,11,8],[87,79,96,19,9],[183,92,83,17,13],[355,75,91,16,11],[441,65,118,8,8]]}
];
let progress={top:1,best:{},stars:{},cleared:{}},side=0,bonusTime=0,runTime=0,streak=0,chain=0,recordBest=false;
const level=()=>route[stage], money=v=>'$'+v.toLocaleString('en-US');
function restore(){
 try{
 let p=JSON.parse(localStorage.getItem('totalLoss.night.v1'));
 if(p&&p.top>=1&&p.top<route.length&&p.best&&p.stars&&p.cleared)progress=p;
 if(localStorage.getItem('totalLoss.preview.level2')==='yes')progress.top=max(2,progress.top)
 }catch{}
}
function complete(){
 let d=progress;
 recordBest=score>(d.best[stage]||0);
 d.best[stage]=max(score,d.best[stage]||0);d.cleared[stage]=true;
 if(side>=level().need)d.stars[stage]=true;
 d.top=max(d.top,min(stage+1,route.length-1));
 try{localStorage.setItem('totalLoss.night.v1',JSON.stringify(d))}catch{}
}
function eventAt(key,x,y){
 if(menu||roundEnd||level().event!==key||side>=level().need)return;
 side++;
 if(side===level().need){score+=30000;bonusTime=2.15;sfx('win')}
 else popup(clamp(x,48,464),max(y,64),side+' / '+level().need)
}
function strikeBonus(b,x,y){
 let t=b.target;
 if(t&&hypot(t.x-x,t.y-y)<23){
 b.target=null;eventAt('target',x,y);
 burst(x,y,'spark',19);score+=5000;sfx('chime');return 2
 }
 return 0
}
function campaignHUD(){
 let d=level(),a=d.need;
 if(menu){
 let s=progress.best[stage],v=progress.stars[stage];
 let text=d.group.toUpperCase()+'   /   '+d.clock+(s?'   /   '+(v?'★  ':'')+money(s):'');
 lettering(text,256,36,6.5,'#c3dbe0',650,'monospace','center');return
 }
 let earned=side>=a;
 let msg=bonusTime>0?'BONUS   +$30,000':d.bonus.toUpperCase()+'   '+side+'/'+a;
 lettering(msg,256,31,6.6,earned?gold:'#ceeaed',700,'monospace','center');
 if(gameT<3.8){
 c.save();c.globalAlpha=clamp(min(gameT*6,3.8-gameT),0,1);
 rect(136,255,240,19,'#071221ec');rect(136,255,2,19,'#fc6b36');
 lettering(d.tip,256,267.8,8.6,white,650,'monospace','center');c.restore()
 }
 if(streak>2&&chain>0){
 lettering(streak+'×',18,44,12,gold,900,'Arial Black');
 rect(19,47,33*chain/1.16,1.3,gold)
 }
}
function markers(){
 if(menu||roundEnd)return;
 for(let b of blocks)if(!b.fall&&!b.dead){
 let t=b.target;
 if(t&&(stage===6||actor.focus)){
 let r=6+sin(sceneT*4);
 glow(t.x,t.y,14,'#ff6921',.52);
 local(t.x,t.y,PI/4,()=>{c.strokeStyle='#301510';c.lineWidth=2.25;c.strokeRect(-r,-r,r*2,r*2);c.strokeStyle=gold;c.lineWidth=.95;c.strokeRect(-r,-r,r*2,r*2)});
 dot(t.x,t.y,1.4,1.4,cream)
 }
 if(b.ping>0){
 let x=b.x+b.w*.5,y=b.y-8;
 c.save();c.globalAlpha=min(1,b.ping*4);
 rect(x-20,y,40,3,'#060b13');rect(x-19.5,y+.5,39*b.hp/b.full,2,b.hp/b.full>.33?'#ffe183':'#ff5326');c.restore()
 }
 }
}

const fronts=['street','quay','strip','works','heights'];
elevations.push(
 [7,231,433,650,339,[106,188,283,371],[511,630]],
 [449,2,425,879,230,[519,618,707,803],[403,520,619]],
 [878,264,464,617,406,[965,1105,1230],[617]],
 [1343,0,428,881,135,[1414,1500,1597,1702],[264,388,510,626]],
 [10,6,437,873,177,[110,347],[303,418,536,630]],
 [451,0,444,879,158,[539,801],[280,385,489,590]],
 [901,164,420,715,234,[965,1054,1192],[371,479]],
 [1330,1,442,878,130,[1404,1478,1555,1634,1702],[250,353,456,558]],
 [7,0,432,882,238,[102,295],[350,468]],
 [450,0,432,882,225,[523,674,805],[352,595,697]],
 [888,30,441,852,224,[983,1101,1188],[385,498,616,704]],
 [1339,0,432,882,339,[1427,1550,1689],[477,591]],
 [16,0,411,881,207,[92,199,293],[287,421,528,614]],
 [446,0,460,881,184,[503,592,677,758,843],[302,381,475]],
 [931,0,434,881,164,[1045,1178,1255],[302,437,536,627,707]],
 [1386,0,386,881,168,[1521,1640],[283,361,452,540,625]]
);
const neonHue=['#ff9226','#ff6337','#ff329b','#68ffee','#ffad31','#ffca46','#ff821a','#ff253d','#ff471e','#ff4623','#02c3ff','#ff148c','#129cff','#ff6c19','#54ff26','#f63224','#119bff','#ffc026','#387aff','#ff4720'];
function colorVec(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)}
function fixtures(b,add){
 const i=b.id,u=b.u,v=b.v;
 if(i===4)add('ac',u(377),v(643),10,7);
 if(i===5)add('antenna',b.w*.84,v(214),10,25);
 if(i===6)add('ac',u(954),v(625),10,7);
 if(i===7)for(let [x,y] of [[1414,390],[1414,506],[1500,633]])add('ac',u(x),v(y),11,8);
 if(i===8||i===11||i===19)add('ac',b.w*.2,b.high*.74,11,8);
 if(i===10){add('tank',b.w*.29,v(227),24,32);add('ac',b.w*.15,b.high*.46,11,8)}
 if(i===16||i===18)add('antenna',b.w*.81,b.y-b.top-7,12,22);
 if(i===13||i===14)add('pipe',b.w*.11,b.y-b.top,7,25);
 if(i===17)add('antenna',b.w*.5,5,9,14);
}
function animateFront(b){
 let i=b.id,u=b.u,v=b.v,t=sceneT;
 let shine=(x,y,r,q,s)=>{if(activeRoom(b,u(x),v(y)))glow(u(x),v(y),r,q,s)};
 if(i===5&&activeRoom(b,u(660),v(106))){
 let l=sin(t*1.6)*160;let g=c.createLinearGradient(u(660),v(106),u(660)+l,v(106)+7);
 g.addColorStop(0,'#ffed987a');g.addColorStop(1,'#ffee9c00');
 poly(g,u(660),v(106)-3,u(660)+l,v(106)-14,u(660)+l,v(106)+26,u(660),v(106)+3);
 shine(660,105,25,'#ffb03a',.58)
 }
 if(i===6){for(let x of [975,1254])shine(x,458,10,'#ffa637',.42+.3*cos(t*10))}
 if(i===9){
 for(let j=0;j<6;j++)shine(671,200+j*61,13,'#ff4113',.12+.55*max(0,sin(t*5-j)));
 for(let j=0;j<17;j++)shine(475+j*24,610+abs(j-8)*2,4,'#ffc22d',sin(j*1.8+t*13)>.05?.64:.08)
 }
 if(i===10&&activeRoom(b,u(1111),v(537))){
 let a=t*5;dot(u(1111)+cos(a)*5,v(537)+sin(a)*5,.6,.6,cream);shine(1100,705,18,'#258bff',.37)
 }
 if(i===11)shine(1541,643,27,'#ff297e',.35+.15*sin(t*4));
 if(i===12&&activeRoom(b,u(201),v(525))){
 for(let j=0;j<16;j++){let dx=(j)=>u(119+13*j),dy=j=>v(518+16*sin(j*.45)+22*sin(j*7.1+F(t*11)));
 drawLine(dx(j),dy(j),dx(j+1),dy(j+1),'#a4f1ff',.75)}
 shine(201,533,23,'#1c69ff',.4+.21*sin(t*21))
 }
 if(i===13)for(let x of [533,673,797])shine(x,519,19,'#ff570a',.32+.19*sin(x+t*9));
 if(i===14){shine(1086,106,22,'#45ef11',.35);for(let j=0;j<15;j++){let y=497-(j*11+t*70)%54,x=1121+sin(j*68)*14;if(activeRoom(b,u(x),v(y)))dot(u(x),v(y),.48,.6,'#daff9a')}}
 if(i===15){shine(1380,307,12,red,.46+.45*cos(t*10));shine(1737,307,12,red,.46-.45*cos(t*10))}
 if(i===16){shine(241,360,26,'#1a95ff',.22);shine(212,730,17,'#ffc454',.3)}
 if(i===17)shine(679,789,28,'#ffa526',.45);
 if(i===18){shine(1146,142,22,'#ff3601',.5);shine(1150,377,22,'#2668ff',.35+.21*sin(t*18));}
 if(i===19)for(let x of [1460,1694])shine(x,753,17,red,.4)
}
function cityBackdrop(){
 const d=level(),t=sceneT;
 if(!d.sky){blit(art.bay,0,0,W,264);return}
 c.save();
 if(stage>=5){c.translate(W,0);c.scale(-1,1)}
 let zoom=stage===5?1.32:stage===6?1.20:1.08;
 let h=1254/3*W*zoom/1254;
 rect(0,0,W,245,['','#010b21','#100323','#091516'][d.sky]);
 c.drawImage(art.skies,0,[0,0,419,837][d.sky],1254,415,-(zoom-1)*W*.5,220-h,W*zoom,h);
 let g=c.createLinearGradient(0,213-h,0,256-h);g.addColorStop(0,['','#010b21','#100323','#091516'][d.sky]);g.addColorStop(1,'#04071000');rect(0,211-h,W,45,g);
 if(stage===5)rect(0,0,W,220,'#003c4959');
 if(stage===6)rect(0,0,W,220,'#48100831');
 rect(0,0,W,220,'#04122435');c.restore();
 if(stage===3||stage===6){
 for(let j=0;j<2;j++){
 let x=(j?404:120),q=sin(t*.92+j*3.8)*115;
 let g=c.createLinearGradient(0,32,0,190);g.addColorStop(0,'#bfdeff00');g.addColorStop(1,'#c3eeff66');
 poly(g,x,193,x+q-27,14,x+q+28,14,x+4,193)
 }}
 if(stage===2||stage===4||stage===5){
 let y=stage==5?151:190;
 for(let a=20;a<512;a+=88){
 rect(a,y,5,220-y,'#0a1420');rect(a+4,y,.6,220-y,'#657487');
 drawLine(a-10,y,a+2,y+12,ink,2);drawLine(a+13,y,a+2,y+12,ink,2)
 }
 rect(0,y-2,W,5,ink);rect(0,y-1,W,.55,'#6e696a');
 for(let i=0;i<512;i+=10)rect(i,y,1,1.6,'#e77936');
 let x=((gameT+2)%12)*85-260;
 for(let j=0;j<5;j++)at(x-j*53,y-3,()=>{
 rect(0,-12,52,12,'#1a2335');rect(1,-11,50,9,'#455161');rect(1,-5,50,2,stage===4?'#d56923':'#b33624');rect(2,-13,45,1,'#7b90a4');
 for(let k=2;k<49;k+=6){rect(k,-10,5,4,ink);if((k+j)%5)rect(k+.5,-9,4,2.5,(k+j)%4?'#ffdca1':'#9fbbd2');if(k%3)rect(k+1,-8,1.5,2,'#342632')}
 if(!j){rect(51,-7,2,2,white);glow(54,-5,15,'#ffd189',.4)}
 })
 }
 if(stage===4){
 for(let j=0;j<84;j++){
 let y=208-(t*(9+j%13)+j*139.51)%190,x=(j*67.21+t*8+4*sin(y*.11))%512;
 rect(x,y,.6,1.2,j%2?'#ffb03fbb':'#ff713277')
 }}
 if(stage===6){
 for(let j=0;j<4;j++){
 let u=(t+.83*j)%3.4,x=60+112*j+28*sin(j*4),y=50+27*abs(sin(j*37)),color=[gold,'#ff68a6',cyan,'#ff9345'][j];
 if(u>1.7)continue;
 c.save();c.globalAlpha=1-u/1.7;
 glow(x,y,34,color,.19);
 for(let k=0;k<46;k++){
 let r=(1-Math.exp(-2*u))*(27+13*sin(k*75)),dx=r*sin(2.4*k),dy=r*cos(2.4*k);
 drawLine(x+dx*.9,y+dy*.9+10*u*u,x+dx,y+dy+10*u*u,color,.78)
 }c.restore()
 }}
}

function life(){
 birds=Array.from({length:52},(_,i)=>({x:(i%3)*171+rand()*110,y:44+rand()*52,vx:rand()*27+10,vy:rand()*20-10,group:i%3,index:i}));
 people=Array.from({length:33},(_,k)=>({x:rand()*512,y:236+rand()*12,s:rand()>.5?1:-1,speed:10+rand()*16,fear:0,coat:pick(['#2a5b65','#3c586b','#a6412b','#d2a359','#573c4c','#9c9d8a','#2a3743']),skin:pick(['#d47d58','#f9b481','#ffdfb2']),k}));
 cars=Array.from({length:6},(_,k)=>({x:(k%3)*177+rand()*64,y:k<3?262:276,vx:k<3?58:-78,k}))
}
function social(dt){
 for(let b of birds){
 let a=0,h=0,v=0,t=0,n=0;
 for(let r of birds){if(r==b)continue;let dx=r.x-b.x,dy=r.y-b.y,d=dx*dx+dy*dy;if(d<1600){n++;a+=dx;h+=dy;v+=r.vx;t+=r.vy;if(d<196){b.vx-=dt*dx*14;b.vy-=dt*dy*14}}}
 if(n){b.vx+=dt*(a/n*.72+v/n-b.vx);b.vy+=dt*(h/n*.72+t/n-b.vy)}
 let target=70+9*sin(b.index*29)+sin(sceneT*.85+b.group*4)*25+sin(b.x*.038)*13;
 b.vy+=dt*((target-b.y)*1.25-b.vy*.7);
 b.vx+=dt*((b.group==1?-35:30)-b.vx)*.65;
 let d=hypot(b.x-actor.x,b.y-actor.y+60);
 if(d<64){b.vy-=dt*190;b.vx+=dt*110*Math.sign(b.x-actor.x)}
 b.x+=clamp(b.vx,-76,76)*dt;b.y=clamp(b.y+clamp(b.vy,-52,52)*dt,31,147);
 if(b.x>523)b.x=-8;else if(b.x< -10)b.x=520
 }
 for(let p of people){
 if(p.fear<=0&&abs(p.x-actor.x)<49&&actor.y>180){p.fear=1+rand();p.s=Math.sign(p.x-actor.x)||1}
 p.fear-=dt;p.x+=p.s*p.speed*dt*(p.fear>0?3:1);
 if(p.x< -12||p.x>524){p.x=p.x<0?523:-11;p.fear=0}
 }
 trafficStep(dt)
}
function birdsDraw(){
 for(let b of birds){
 let f=sin(sceneT*9+b.index),w=1.6+b.index%4*.4;
 drawLine(b.x-w,b.y-f*w*.65,b.x,b.y+.6,'#08141a',.7);drawLine(b.x,b.y+.6,b.x+w,b.y-f*w*.6,'#071620',.65);
 rect(b.x,b.y,1,.6,'#7d9389')
 }
}
function civilian(p){
 let panic=p.fear>0,q=sin(sceneT*(panic?17:10)+p.k);
 at(p.x,p.y,()=>{
 dot(0,0,3.6,.8,'#02080bba');
 if(p.k%12==2){dot(0,-2.5,3,1.4,'#543f31');dot(2,-4,1.3,1.3,'#a57354');drawLine(-3,-3,-5,-5+q,ink);for(let d of [-1,1])drawLine(2*d,-2,2*d+q,0,ink,1);return}
 let y=-7+abs(q)*.8;
 for(let d of [-1,1]){
 drawLine(0,y,2*d*q,0,ink,1.45);rect(2*d*q-.3,-.4,1.8,.7,'#090b11');
 drawLine(0,y-2,d*q*2.6,y+2,navy,1);rect(d*q*2.6,y+1,1,1,p.skin)
 }
 rect(-1.6,y-3,3.3,5,ink);rect(-1.2,y-3,2.5,4,p.coat);rect(1,y-3,.5,4,'#ffffff63');
 dot(0,y-4.2,1.46,1.67,ink);rect(0,y-5,1.45,1.92,p.skin);
 if(p.k%4==0)rect(-1.6,y-6.3,3.8,1,p.coat);
 if(rain>.25&&!panic&&p.k%3==0){drawLine(1,y-8,1,y,ink);dot(1,y-7,5,1.9,p.k%2?'#1c343d':'#892b28');rect(-4,y-7,10,1,ink)}
 },p.s)
}
const autoRects=[[32,108,575,245],[635,144,595,210],[16,496,604,238],[635,455,619,282],[0,880,629,270],[643,818,611,336]];
function smoke(x,y,key,str,size,wind){
 for(let k=0;k<8;k++){
 let f=(sceneT*(wind?.93:.55)+k/8+key*.154)%1;
 let a=x+sin(4*f+key)*f*6+f*wind,z=y-f*size,w=2+f*size*.35;
 let g=c.createRadialGradient(a,z,0,a,z,w);g.addColorStop(0,'#aecad7');g.addColorStop(1,'#7191af00');c.globalAlpha=str*(1-f)*.39;rect(a-w,z-w,w*2,w*2,g);c.globalAlpha=1
 }
}
function carRig(a){
 let [x,y,w,h]=autoRects[a.k],width=[38,37,39,45,60,46][a.k],height=h/w*width;
 a.w=width;a.h=height;
 let wheels=[[.25,.78],[.22,.78],[.275,.78],[.245,.777],[.267,.726],[.244,.769]][a.k];
 a.rig=[{key:'cabin',x:0,y:-height*.67},{key:'rail',x:0,y:-height*.18},...wheels.map(v=>({key:'wheel',x:width*(v-.5),y:-3.1}))];
 a.rig.forEach(o=>{o.a=0;o.vx=0;o.vy=0})
}
function vehicle(a){
 let s=a.vx>0?1:-1,w=a.w,h=a.h,bus=a.k==4,med=a.k==5;
 let [sx,sy,sw,sh]=autoRects[a.k];
 if(!a.wreck){
 smoke(a.x-s*w*.5,a.y-3,a.k,bus?.95:.65,[5,3,6,9,13,8][a.k],-s*(bus?23:13));
 dot(a.x,a.y,w*.6,1.9,'#040809cc');
 glow(a.x+s*w*.44,a.y-5,9,'#ffe9a1',.6);glow(a.x-s*w*.44,a.y-5,8,'#ee1709',.72);
 if(med)glow(a.x-s*12,a.y-h+3,17,sin(19*sceneT)>0?'#ff1700':'#0763ff',.85)
 }
 for(let o of a.rig){
 c.save();c.translate(a.x,a.y);c.scale(s,1);c.translate(o.x,o.y);c.rotate(o.a);
 if(o.key=='wheel'){
 let r=bus?3.68:3.1;dot(0,0,r,r,ink);dot(0,0,r*.64,r*.64,'#818181');dot(0,0,r*.45,r*.45,'#3e424b');
 for(let i=0;i<5;i++)rect(cos(i*1.256)*1.2-.3,sin(i*1.256)*1.2-.3,.7,.7,'#c4c8cc')
 }else{
 let bottom=o.key=='rail';let f=bottom?.64:0,frac=bottom?.36:.64;
 c.drawImage(art.traffic,sx,sy+sh*f,sw,sh*frac,-w/2,-h*(1-f)+(bottom?.18:.67)*h+(bottom?0:.22*sin(sceneT*15+a.k)),w,frac*h+.28);
 }
 c.restore()
 }
}
function rotorcraft(o){
 let center=o.x,y=o.y,side=o.vx>0?1:-1,v=o.index;
 if(!o.wreck){
 let targetX=center+side*15+sin(sceneT*1.9)*50;
 let g=c.createLinearGradient(center,y,targetX,y+120);g.addColorStop(0,'#cdfbff46');g.addColorStop(1,'#81dfff00');
 poly(g,center+side*9,y+5,targetX-28,y+124,targetX+28,y+124,center+side*13,y+5);
 glow(center+side*11,y+6,9,'#afefff',.85);
 if(sin(sceneT*6)>0)glow(center-31*side,y-5,6,red,.95)
 }
 c.save();c.translate(center,y);c.scale(side,1);c.rotate(o.wreck?0:sin(sceneT*2)*.046);
 for(let r of o.rig){
 local(r.x,r.y,r.a,()=>{
 if(r.key=='rotor'){
 let l=o.wreck?21:26*abs(cos(sceneT*49));rect(-l,-.4,l*2,.8,'#060913');rect(-l,-.5,l*2,.25,'#a6ccd5');rect(-.8,0,1.6,3,ink)
 }else if(r.key=='skid'){
 rect(-8,-.3,16,.8,ink);drawLine(-5,0,-4,-4,ink,1);drawLine(4,0,5,-4,ink,1)
 }else{
 c.scale(.043,.043);c.translate(-900-r.rx/.043,-240-r.ry/.043);
 let path=r.key==='tail'?[[80,210],[121,206],[64,60],[101,55],[200,202],[652,176],[642,304],[190,246],[130,328],[66,331],[119,239],[78,237]]:[[615,181],[633,142],[688,107],[929,103],[1002,154],[1095,161],[1154,189],[1238,285],[1236,329],[1190,350],[982,366],[752,362],[594,296]];
 c.beginPath();for(let p of path)c.lineTo(...p);c.closePath();c.clip();c.drawImage(art.copter,0,v? -520:0)
 }
 });
 }
 c.restore()
}
function planes(){
 flyers=[0,1].map((index)=>({x:index?490:77,y:index?86:117,index,vx:index?-30:25,wreck:0,rig:[['body',0,0],['skid',-2,8],['tail',-22,0],['rotor',0,-8]].map(([key,x,y])=>({key,x,y,rx:x,ry:y,a:0}))}));
 for(let a of cars){a.vx*=[1,1,1.12,.77,.98,1.22,1.26][stage];carRig(a)}
 if(stage===5)flyers.push({...flyers[0],x:305,vx:39,index:2,rig:flyers[0].rig.map(r=>({...r}))})
}
function shatter(o){
 o.wreck=.01;eventAt(o.index!==undefined?'flyer':'car',o.x,o.y-10);
 for(let r of o.rig){r.vx=rand()*106-53;r.vy=-rand()*94-35;r.spin=rand()*13-6.5}
 burst(o.x,o.y,'steel',12);burst(o.x,o.y,'spark',15);score+=o.rig[0].key=='body'?7600:3200
}
function trafficStep(dt){
 for(let a of [...cars,...flyers]){
 let plane=a.index!==undefined;
 if(a.wreck){
 a.wreck+=dt;
 for(let r of a.rig){
 r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=300*dt;r.a+=r.spin*dt;
 let lower=(plane?G-a.y:-2);
 if(r.y>lower&&r.vy>0){r.y=lower;r.vy*=-.35;r.vx*=.85;r.spin*=.66}
 }
 if(a.wreck>5){
 a.x=a.vx>0?-55:567;a.wreck=0;
 if(!plane)carRig(a);else for(let p of a.rig){p.x=p.rx;p.y=p.ry;p.a=0}
 }
 continue
 }
 a.x+=a.vx*dt;if(a.x>563)a.x=-48;if(a.x< -51)a.x=560;
 if(plane)a.y=(a.index===2?155:a.index?70:121)+sin(sceneT*1.4+a.index*2)*12+cos(sceneT*.61)*9;
 else for(let r of a.rig)if(r.key==='wheel')r.a+=dt*abs(a.vx)/3;
 }
}

function target(m,ax,ay){
 let face=ax<-.27?-1:ax>.27?1:m.dir;
 let low=m.roof||(!m.wall&&ay>.55&&m.y>=G-8);
 let u=clamp(ay,-1,1);
 if(low)return {dir:m.dir,x:24*m.dir,y:-3,low:true,tilt:.78};
 let x=(m.wall?51:54)-abs(u)*(m.wall?11:19),y=-43+u*(u>0?34:30);
 if(m.wall&&face==m.dir){x=max(x,m.reach+7);y=max(m.wall.y-m.y+1,y)}
 return {dir:face,x:face*x,y,low:false,tilt:atan2(y+50,x)};
}
function sight(m,k,dt){
 m.focus=!!k.focus;
 let ax=k.ax||0,ay=k.ay||0;
 if(m.focus&&(abs(ax)+abs(ay)>.14)){m.ax=ax;m.ay=ay}
 if(!m.focus){m.ax=0;m.ay=k.down&&!m.wall?1:0}
 m.aim=target(m,m.ax,m.ay);
 let a=m.attack>.04&&m.lock?m.lock:m.aim;
 m.gaze+=(a.tilt-m.gaze)*(1-Math.exp(-dt*18));m.look=a.dir;
}
const effects={chime:1.18,crowd:.57,current:.49,train:.21,horn:.26,win:.85,cup:1.9,punch:.68,ape:.43,lizard:.39,wolverine:.45,fall:1.07,leap:.42};
let audioCtx,musicGain,rainGain,clips={},silent=false,eventLog=[],record=false;
const downloaded={};
function audioBytes(key){
 return downloaded[key]??=fetch(media[key]).then(r=>{
 if(!r.ok)throw Error('Missing audio '+key);
 return r.arrayBuffer()
 }).catch(e=>{console.warn(e.message);return null})
}
async function loadClip(key){
 let bytes=await audioBytes(key);
 if(!bytes)return;
 try{
 let data=await audioCtx.decodeAudioData(bytes.slice(0));
 if(key!=='music'&&key!=='storm'){clips[key]=data;return}
 let loop=audioCtx.createBufferSource();loop.buffer=data;loop.loop=true;
 loop.connect(key==='music'?musicGain:rainGain);loop.start()
 }catch(e){console.warn('Could not decode '+key)}
}
function listen(){
 if(!audioCtx){
 audioCtx=new AudioContext();
 musicGain=audioCtx.createGain();rainGain=audioCtx.createGain();
 for(let g of [musicGain,rainGain]){g.gain.value=0;g.connect(audioCtx.destination)}
 for(let key of ['music','storm',...Object.keys(effects)])loadClip(key)
 }
 if(audioCtx.state==='suspended')audioCtx.resume()
}
function sfx(key){
 if(key==='claw')key=['ape','lizard','wolverine'][selected];let speed=.95+sin(sceneT*23)*.08;
 if(record)eventLog.push([sceneT,key,speed,effects[key]]);
 if(silent||!clips[key])return;
 let a=audioCtx.createBufferSource(),vol=audioCtx.createGain();vol.gain.value=effects[key];a.buffer=clips[key];a.playbackRate.value=speed;a.connect(vol);vol.connect(audioCtx.destination);a.start()
}
const mats={brick:['#a64754','#ec8861','#85465e','#603456'],glass:[white,cyan,'#59c2ee'],spark:[cream,gold,red],water:['#337cdf',cyan,'#6abaff'],fish:[red],paper:[cream,white],steel:['#515784','#c2c4de','#7c829e']};
function burst(x,y,type,n,power=1){
 for(let k=0;k<n;k++)bits.push({x,y,vx:(rand()-.5)*208*power,vy:-(rand()*120+30)*power,t:0,end:.58+rand()*.9,color:pick(mats[type]),type,r:1+rand()*3,a:rand()*7,bounce:0});
}
function popup(x,y,str){pops.push({x,y,str,t:0})}
function loose(p){
 if(p.free)return;
 p.free=true;p.vx=(rand()-.5)*120;p.vy=-32-rand()*53;p.spin=0;p.s=(rand()-.5)*10;p.age=0;p.bounces=0;
 score+=p.type=='ac'?450:200;
 if(p.type=='hydrant'){p.jet=3;eventAt('hydrant',p.x,G-17)}
 if(p.type=='bin')burst(p.x,p.y-10,'paper',12);
 if(p.type=='tank')burst(p.x,p.y-14,'water',45,1.3);
 if(p.type=='market'||p.type=='fish')burst(p.x,p.y-10,'fish',10,1.3);
 if(p.type=='ac')burst(p.x,p.y,'spark',12)
}
function damage(b,x,y){
 let bonus=strikeBonus(b,x,y);
 if(actor.wall)eventAt('grip',x,y);
 if(actor.roof===b&&!b.roofHit){b.roofHit=true;eventAt('roof',x,y);bonus++}
 if(b.id===12&&!b.marks.length)sfx('current');
 let u=clamp(x-b.x,11,b.w-11),v=clamp(y-b.y,11,G-b.y-11);
 let overlaps=()=>b.marks.some(m=>hypot(m.x-u,m.y-v)<19);
 let ux=u,vy=v;
 for(let k=0;k<(actor.focus?0:32)&&overlaps();k++){
 let q=k*2.4,dist=23+k*2;
 u=clamp(ux+cos(q)*dist,11,b.w-11);v=clamp(vy+sin(q)*dist,11,G-b.y-11)
 }
 b.marks.push({x:u,y:v});b.hp=max(0,b.hp-1-bonus);b.ping=1.15;score+=1500+bonus*1500;
 x=b.x+u;y=b.y+v;
 burst(x,y,'glass',15);burst(x,y,'brick',10);burst(x,y,'spark',10);
 for(let p of parts)if(p.b==b&&!p.free&&abs(p.x-x)<p.w/2+20&&abs(p.y-p.h/2-y)<p.h/2+22)loose(p);
 if(b.hp<=0){
 if(b.id===4)burst(x,y,'fish',16);
 if(b.id===9||b.id===11)sfx('crowd');
 if(b.id===17||b.id===11)burst(x,y,'paper',65,1.4);
 if(b.id===14)burst(x,y,'water',58,1.5);
 if(b.id===12||b.id===18)sfx('current');
 b.fall=.01;score+=25000;sfx('fall');shake=7;
 for(let p of parts)if(p.b==b)loose(p);
 popup(b.x+b.w/2,b.y-10,'+25000');
 }
}
function hit(low){
 let m=actor,x=m.x+m.lock.x,y=m.y+m.lock.y;
 let b=blocks.filter(b=>!b.fall&&!b.dead&&x>b.x-16&&x<b.x+b.w+16&&y>b.y-12&&y<=G).sort((b,a)=>abs(b.x+b.w/2-x)-abs(a.x+a.w/2-x))[0];
 if(low&&m.roof){b=m.roof;x=clamp(x,b.x+5,b.x+b.w-5);y=b.y+5}
 if(m.wall&&m.lock.dir==m.dir)b=m.wall;
 if(m.focus&&m.wall&&m.lock.dir!=m.dir&&b===m.wall)b=null;
 let impacted=false;
 for(let a of flyers)if(!a.wreck&&abs(a.x-x)<28&&abs(a.y-y)<19){shatter(a);impacted=true}
 if(!impacted&&!low&&b){damage(b,x,y);impacted=true}
 if(m.y>=G-16){
 for(let p of parts)if(!p.free&&!p.b&&abs(p.x-x)<(low?39:20)){loose(p);impacted=true}
 for(let a of cars)if(!a.wreck&&abs(a.x-x)<(low?49:22)){shatter(a);burst(a.x,a.y-6,'glass',9);impacted=true}
 }
 if(low&&b&&!impacted){damage(b,x,y);impacted=true}
 if(impacted){
 streak=chain>0?min(streak+1,25):1;chain=1.16;score+=100*(streak-1);
 sfx('punch');shake=max(3,shake);flashes.push({x,y,t:0});burst(x,y,'spark',14);
 for(let p of people)if(abs(p.x-x)<94){p.s=Math.sign(p.x-x)||1;p.fear=1.6}
 for(let r of birds)if(hypot(x-r.x,y-r.y)<145)r.vy-=35
 }
}
function updateObjects(dt){
 shake=max(0,shake-dt*15);
 for(let b of blocks)if(b.fall&&!b.dead){
 b.fall+=dt;b.off=F(b.fall*b.fall*255);
 if(rand()<dt*30){burst(b.x+rand()*b.w,G-10,'brick',3);burst(b.x+rand()*b.w,b.y+b.off,'glass',2)}
 if(b.fall>.24&&!b.fog){b.fog=true;fogs.push({x:b.x+b.w/2,y:G-8,t:0})}
 if(b.y+b.off>=G-6&&!b.landing){b.landing=true;burst(b.x+b.w/2,G-28,'steel',14);if(b.id==1)burst(b.x+b.w/2,G-32,'glass',21)}
 if(b.y+b.off>=G+(b.id==1?56:15)){b.dead=true;shake=6;burst(b.x+b.w*.5,G-5,'brick',54,1.6);fogs.push({x:b.x+b.w/2,y:G,t:.02});if(actor.wall===b)actor.wall=null}
 }
 for(let p of parts)if(p.free){
 p.age+=dt;
 if(p.jet>0){p.jet-=dt;if(rand()<.8)burst(p.ox??=p.x,G,'water',2,1.3)}
 if(p.bounces>1)continue;
 p.vy+=298*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.spin+=p.s*dt;
 if(p.y>=G+4&&p.vy>0){p.bounces++;p.y=G+4;p.vy*=-.36;p.vx*=.62;p.s*=-.6;burst(p.x,p.y-3,p.type=='tank'?'water':'spark',9);if(p.bounces==2){p.spin=0;if(p.h>20)p.broken=true}}
 }
 for(let p of bits){
 p.t+=dt;p.vy+=dt*(p.type=='paper'?98:315);p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*8;
 if(p.y>G+12&&p.vy>0){p.y=G+12;p.vy*=-.4;p.vx*=.61;p.bounce++}
 }
 for(let p of [...flashes,...fogs,...pops])p.t+=dt;
 flashes=flashes.filter(p=>p.t<.18);fogs=fogs.filter(p=>p.t<1.55);pops=pops.filter(p=>p.t<.87);bits=bits.filter(p=>p.t<p.end&&p.bounce<3)
}
function debris(){
 for(let p of parts)if(p.free&&!p.b&&!p.broken&&p.age<5)prop(p);
 for(let p of bits){
 let {x,y,r,color,type,a}=p;
 if(type=='fish'){at(x,y,()=>{c.rotate(a);fish(0,0)})}
 else if(type=='brick'||type=='steel'){local(x,y,a,()=>{rect(-r*.5,-r*.3,r,r*.68,color);rect(-r*.5,-r*.3,r,.48,'#db995c');rect(-r*.5,0,r,r*.32,'#180e13a4')})}
 else if(type=='spark'){if(p.t<.44)line(x,y,x-p.vx*.04,y-p.vy*.04,color)}
 else if(type=='water')box(x,y,2,3,color);
 else line(x,y,x+cos(a)*r*1.7,y+sin(a)*r*1.7,color,type=='paper'?3:1)
 }
 for(let f of flashes)at(f.x,f.y,()=>{
 let r=(1-f.t/.18)*11;glow(0,0,25,'#ff9b2b',.5);
 for(let k=0;k<9;k++){let a=k*.698;poly(k%2?gold:cream,-sin(a)*6,cos(a)*6,cos(a)*r*(k%2+1),sin(a)*r*(k%2+1),sin(a)*6,-cos(a)*6)}
 oval(0,0,r*.4,r*.4,white)
 })
}
function init(level=1){
 frontPage=null;stage=level;runTime=0;streak=chain=side=bonusTime=0;recordBest=false;gameT=0;shake=0;score=0;news=0;roundEnd=false;seed=844+level;
 let start=[0,163,150,246,270,216,313][level];
 actor={x:menu&&level==1?139:start,y:G,vy:0,vx:0,release:0,reach:28,roof:null,dir:1,walk:0,focus:false,ax:0,ay:0,gaze:0,look:1,lock:null,aim:null,step:0,air:false,climb:false,wall:null,extend:0,roar:0,cool:0,attack:0,low:false};
 actor.aim=target(actor,0,0);city();life();planes();
}
function murmur(){actor.roar=1;sfx('claw')}
function advance(dt,k){
 sceneT+=dt;gameT+=dt;
 if(roundEnd){news+=dt;return}
 if(!menu){
 for(let b of blocks)b.ping=max(0,b.ping-dt);
 chain=max(0,chain-dt);bonusTime=max(0,bonusTime-dt);
 if(blocks.some(b=>!b.fall))runTime+=dt;
 if(stage===2&&gameT>=.32&&gameT-dt<.32)sfx('horn');
 if([2,4,5].includes(stage)&&(gameT%12)<dt)sfx('train');
 }
 if(menu){
 let v=gameT;
 if(v>=.045&&v<.045+dt){murmur()}
 
 if(!selected){
 k={right:v>.78&&v<1.48,up:v>1.5&&v<2.36||v>4.64&&v<5.44,focus:v>=2.36&&v<=4.64,ax:1,ay:v<2.86?-1:v<3.53?0:1,attack:v>2.62&&v<4.45||v>5}
 }else if(selected==1){
 k={right:v>.6&&v<1.2,jump:v>.85&&v<=.85+dt,up:v>1.2&&v<1.96,attack:v>2.4,focus:v>2,ax:1,ay:sin(v*3.4)}
 }else{
 k={left:v>.75&&v<.89,jump:v>1&&v<=1+dt,up:v>1.2&&v<1.63,attack:v>1.91,focus:v>1.64,ax:-1,ay:cos(v*3)}
 }
 if(stage>1){
 let left=selected===2,ref=left?blocks.filter(b=>b.x<actor.x).at(-1):blocks.find(b=>b.x>actor.x);
 let approach=v>.68&&v<1.35&&!actor.wall&&ref&&abs((left?ref.x+ref.w:ref.x)-actor.x)>29;
 k={left:left&&approach,right:!left&&approach,up:v>1.34&&v<2.55,focus:v>=2.55,ax:left?-1:1,ay:sin(v*3),attack:v>2.68&&v<5.2}
 if(v<.69)actor.dir=left?-1:1;
 }
 if(v>7.65){init(stage);return}
 }
 let m=actor,dx=Number(!!k.right)-Number(!!k.left),dy=Number(!!k.down)-Number(!!k.up);
 m.release=max(0,m.release-dt);
 if(k.focus){dx=0;dy=0}
 if(m.wall&&(m.wall.dead||m.wall.fall||dx==-m.dir)){
 m.wall=null;m.release=.19;m.vx=dx*72
 }
 if(!k.focus&&k.up&&!m.wall&&!m.release){
 let opts=[];
 for(let b of blocks){
 if(b.fall||m.y<=b.y+2)continue;
 for(let dir of [-1,1]){
 let edge=dir==1?b.x:b.x+b.w,dist=(edge-m.x)*dir;
 if(dist< -13||dist>49||edge-dir*26<15||edge-dir*26>W-15||dx==-dir)continue;
 opts.push({b,dir,edge,cost:abs(dist-26)+(m.dir==dir?0:15)})
 }}
 let grip=opts.sort((a,b)=>a.cost-b.cost)[0];
 if(grip){m.dir=grip.dir;m.edge=grip.edge;m.wall=grip.b;m.vy=m.vx=0;m.roof=null}
 }
 if(k.jump&&(!m.air||m.wall)){
 if(m.wall){m.vx=(dx||-m.dir)*140;m.release=.26}
 m.wall=m.roof=null;m.vy=-min(213,Math.sqrt(max(1,822*(m.y-80))));m.air=true;sfx('leap')
 }
 if(m.wall){
 let u=m.wall,top=clamp((u.y+39-m.y)/39,0,1);
 let offset=27+2*sin(m.step)-(dx==m.dir?6:0)-top*top*40;
 let dest=m.edge-m.dir*offset;
 m.x+=clamp((dest-m.x)*dt*16,-dt*153,dt*153);
 m.reach=clamp((m.edge-m.x)*m.dir,17,41);
 m.y+=dy*65*dt;
 if(m.y<=u.y){m.y=u.y;m.x=clamp(m.x,u.x+1,u.x+u.w-1);m.vy=0;m.roof=u;m.wall=null}
 if(m.y>=G&&dy==1){m.wall=null;m.y=G}
 }else{
 if(dx)m.dir=dx;
 m.x=clamp(m.x+(dx*[83,94,106][selected]+m.vx)*dt,15,W-15);m.vx*=Math.exp(-dt*3.3);
 let last=m.y;m.vy+=411*dt;m.y+=dt*m.vy;m.roof=null;
 if(k.focus||!k.down||k.attack||m.attack>0)for(let b of blocks)if(!b.fall&&m.x>=b.x&&m.x<=b.x+b.w&&last<=b.y&&m.y>=b.y&&m.vy>0){m.y=b.y;m.vy=0;m.roof=b}
 if(m.y>=G){m.y=G;m.vy=0}if(m.y<79&&m.vy<0){m.y=79;m.vy=0.1}
 }
 m.air=!m.wall&&m.vy!=0;m.climb=!!m.wall;
 m.walk=m.wall?abs(dy):abs(dx);m.step+=dt*m.walk*(m.wall?8.6:[7.1,8.3,9.7][selected]);
 sight(m,k,dt);m.cool-=dt;m.roar=max(0,m.roar-dt*1.15);
 if(k.roar&&m.roar==0){m.roar=1;sfx('claw');for(let b of birds)b.vy-=35}
 if(k.attack&&m.cool<=0){m.lock={...m.aim};m.attack=.39;m.cool=menu?.51:[.43,.41,.36][selected];m.low=m.lock.low}
 if(m.attack>0){
 let last=m.attack;m.attack-=dt;
 if(last>.2&&m.attack<=.2)hit(m.low);
 m.extend=clamp(min((.31-m.attack)*9.1,m.attack*6.7),0,1);
 }else m.extend=0;
 social(dt);updateObjects(dt);
 if(!menu&&blocks.every(b=>b.dead)&&!fogs.length){roundEnd=true;complete();makePaper();sfx(stage===3||stage===6?"crowd":"win");ui()}
}

// Four texture lighting pass for Phaser 4 ShaderQuad.
// World normal texture carries facade normals and a material mask.
// Limb normals are rebuilt in posed screen space from relief and coverage.
let lights=[],fires=[],envTex,normTex,liveTex,uiTex,stormFlash=0;
function light(x,y,r,power,rgb){lights.push([x,y,r,power,...rgb])}
function setupLighting(scene){
 let layer=name=>scene.textures.createCanvas(name,W*S,H*S);
 envTex=layer('albedo');normTex=layer('relief');liveTex=layer('moving');uiTex=layer('titles');
 if(scene.sys.renderer.type===Phaser.CANVAS){
 for(let v of [envTex,liveTex,uiTex])scene.add.image(0,0,v.key).setOrigin(0);return
 }
 let frag=`precision highp float;
 uniform sampler2D env,relief,moving,titles;
 uniform float tm,wet,flash;
 uniform vec4 lpos[24],lcol[24],flame[10],dust[3];
 uniform int num,nf,nd;
 varying vec2 outTexCoord;
 const vec2 dim=vec2(512.,288.);
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float noise(vec3 x){
 vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 vec3 a=vec3(1.,0.,0.),b=a.yxz,c=a.yzx;
 return mix(mix(mix(hash(i),hash(i+a),f.x),mix(hash(i+b),hash(i+a+b),f.x),f.y),
 mix(mix(hash(i+c),hash(i+c+a),f.x),mix(hash(i+c+b),hash(i+c+a+b),f.x),f.y),f.z);}
 float heightAt(vec2 uv){vec4 v=texture2D(moving,uv);return dot(v,vec4(.22,.49,.19,.8));}
 vec3 faceNormal(vec2 uv){
 vec2 a=vec2(.58/512.,0.),b=vec2(0.,.58/288.);
 vec2 grad=vec2(heightAt(uv-a)-heightAt(uv+a),heightAt(uv-b)-heightAt(uv+b));
 grad+=.46*vec2(heightAt(uv-3.*a)-heightAt(uv+3.*a),heightAt(uv-3.*b)-heightAt(uv+3.*b));
 return normalize(vec3(grad*vec2(1.8,-1.8),1.));}
 void main(){
 vec2 uv=outTexCoord;
 vec2 p=vec2(uv.x,1.-uv.y)*dim;
 vec4 type=texture2D(relief,uv);
 float road=step(244.,p.y)*step(p.y,279.);
 vec2 tex=uv;
 if(p.y>278.)tex.x+=.00053*(288.-p.y)*sin(tm*3.+p.x*.14);
 vec3 rgb=texture2D(env,tex).rgb;
 vec4 fg=texture2D(moving,uv);
 float material=max(type.a,road);
 vec3 n=normalize(vec3(type.rg*2.-type.aa,max(type.b,.03)));
 if(road>.0){
 float y=p.y-244.,m=hash(vec3(floor(p.x*.18),floor(p.y*2.),floor(tm*8.)));
 vec2 ref=vec2(p.x+(m-.5)*(3.+y*.28),244.-y*2.44+m*6.)/dim;
 rgb+=texture2D(env,vec2(ref.x,1.-ref.y)).rgb*(.17+wet*.62)*(.25+m*.65);
 n=normalize(vec3((m-.5)*wet*.68,-.7+m*.24,.58));
 }
 for(int i=0;i<10;i++){
 if(i>=nf)break;
 vec2 a=(p-flame[i].xy)/flame[i].z;
 if(abs(a.x)>39.||abs(a.y)>44.)continue;
 float flicker=.9+.13*sin(tm*19.+float(i));
 rgb+=vec3(.69,.185,.014)*flicker*max(0.,1.-length(a+vec2(0.,7.))/34.)*max(0.,1.-length(a)/49.);
 if(abs(a.x)<12.&&a.y<2.&&a.y> -33.){
 float fil=noise(vec3(a*vec2(.33,.15)+vec2(0.,tm*7.),tm*2.));
 float shape=1.-length(vec2(a.x*.09,a.y*.048))+fil*.94-.5;
 if(shape>.05)rgb=shape>.83?vec3(1.,1.,.8):shape>.53?vec3(1.,.77,.11):shape>.29?vec3(1.,.32,.027):vec3(.84,.1,.02);
 }}
 for(int i=0;i<3;i++){
 if(i>=nd)break;
 vec4 d=dust[i];vec2 off=(p-d.xy)/vec2(d.z,d.z*.58);if(dot(off,off)>1.5)continue;
 float opacity=0.;vec3 lit=vec3(0.);
 for(int j=0;j<9;j++){
 vec3 pos=vec3(off,float(j)*.24-1.);
 vec3 u=pos*2.65+vec3(tm*.44,tm*1.42,float(i));
 float density=clamp((.57-length(pos)+noise(u)*.62+noise(u*2.3)*.28)*.45,0.,1.)*d.w;
 vec3 tint=mix(vec3(.08,.1,.13),vec3(.67,.61,.54),clamp(.38-pos.y*.49-pos.z*.22+noise(u)*.21,0.,1.));
 lit+=(1.-opacity)*density*tint;opacity+=(1.-opacity)*density;
 }
 rgb=rgb*(1.-opacity)+lit;
 }
 if(fg.a>.04){n=mix(n,faceNormal(uv),fg.a);material=max(material,fg.a);}
 rgb=rgb*(1.-fg.a)+fg.rgb;
 float k=max(0.,dot(n,vec3(-.63,-.7,.34)));
 vec3 illum=vec3(.83,.88,.94)+vec3(.25,.43,.56)*k;
 vec3 spec=vec3(0.);
 for(int j=0;j<24;j++){
 if(j>=num)break;
 vec4 lp=lpos[j];vec2 diff=lp.xy-p;
 vec2 span=diff/(lp.z*mix(vec2(1.),vec2(.46,1.75),road));
 float d=dot(span,span);if(d>1.)continue;
 vec3 l=normalize(vec3(diff,lp.z*.37));
 float att=(1.-sqrt(d));att*=att*lp.w;
 vec3 rad=lcol[j].rgb*att;
 illum+=rad*(.23+.98*max(dot(l,n),0.));
 float sheen=pow(max(dot(normalize(l+vec3(0.,0.,1.)),n),0.),12.);
 spec+=rad*(.064+.31*sheen+road*(.04+.2*wet));
 }
 vec3 radiance=rgb*illum+spec;
 radiance=mix(radiance,rgb*(1.+.52*(illum-1.))+spec*.55,fg.a);
 vec3 high=max(vec3(0.),radiance-.75);
 radiance=min(radiance,vec3(.75))+.29*high/(.29+high);
 rgb=mix(rgb,radiance,material);
 rgb+=flash*vec3(.47,.72,1.)*(.12+.42*k+.55*(1.-material));
 if(wet>.06){
 vec2 grid=vec2(p.x+p.y*.20,p.y-tm*231.);
 float drift=hash(vec3(floor(grid.x*1.45),floor(grid.y*.068),2.));
 if(drift>1.-wet*.018)rgb+=vec3(.085,.14,.19)*fract(grid.y*.068);
 }
 vec2 vign=(uv-.5)*1.55;rgb*=1.05-.245*dot(vign,vign);
 vec4 h=texture2D(titles,uv);
 gl_FragColor=vec4(rgb*(1.-h.a)+h.rgb,1.);
 }`;
 scene.add.shader({shaderName:'BlackRain',fragmentSource:frag,setupUniforms:set=>{
 set('env',0);set('relief',1);set('moving',2);set('titles',3);
 set('tm',sceneT);set('flash',stormFlash);set('wet',rain);
 let ps=new Float32Array(96),cs=new Float32Array(96),fl=new Float32Array(40),fs=new Float32Array(12);
 lights.slice(0,24).forEach((a,i)=>{ps.set(a.slice(0,4),i*4);cs.set(a.slice(4),i*4)});
 fires.slice(-10).forEach((a,i)=>fl.set(a,4*i));
 fogs.slice(-3).forEach((a,i)=>fs.set([a.x,a.y-a.t*22,20+79*Math.sqrt(a.t),max(0,1-a.t/1.55)],i*4));
 set('num',min(24,lights.length));set('nf',min(10,fires.length));set('nd',min(3,fogs.length));
 set('lpos[0]',ps);set('lcol[0]',cs);set('flame[0]',fl);set('dust[0]',fs)
 }},W,H,W*S,H*S,[envTex,normTex,liveTex,uiTex])
}

let frontPage,paper;
function makePaper(){
 if(stage!==2)return;
 paper=sheet(648,432);let old=c;begin(paper.getContext('2d'));
 let black='#201f21',ivory='#ede1bf';
 box(0,0,324,216,black);box(2,2,320,212,ivory);
 lettering('THE HARBOR STANDARD',162,25,19,black,950,'Georgia','center');
 box(10,31,304,2,black);label('NIGHT EDITION',10,36,black);label('PRICE 25 CENTS',231,36,black);box(9,46,306,1,black);
 lettering('FERRY SEEKS NEW PIER',162,67,20,black,950,'Arial Black, sans-serif','center');
 box(10,75,155,90,black);c.drawImage(frontPage||envTex.canvas,13,78,149,84);
 lettering('ON THE WATERFRONT',174,88,10,black,900);box(174,93,138,1,black);
 for(let [i,line] of ['The last ferry to Cobalt','Quay arrived on time.','Witnesses say the dock','left ten minutes early.'].entries())lettering(line,174,106+i*12,9.1,black,500,'Georgia');
 lettering('LOSS    '+money(score),174,160,11,'#982e24',800);
 box(10,175,304,30,black);label('NEXT   /   RIALTO ROW',32,187,cream,1,1);label('A    CONTINUE',215,187,cream,1,1);c=old
}
function story(){
 let z=smooth(news*1.28),img=frontPage||envTex.canvas,d=level();
 rect(0,0,512,288,'rgba(1,8,14,'+(.75*z)+')');
 c.save();c.globalAlpha=z;
 let line=(s,y,size,col=white,font='Arial Black, sans-serif',x=256)=>lettering(s,x,y,size,col,900,font,'center');
 let bonus=side>=d.need;
 if(stage===2)local(256,137,(z-1)*4*PI-.027,()=>{c.scale(z,z);blit(paper,-162,-108,324,216)});
 else if(stage===1){
 c.translate(0,(1-z)*244);
 rect(75,27,362,218,'#091117');c.drawImage(img,78,30,356,189);
 rect(78,30,62,16,'#de4827');lettering('7    LIVE',85,42,12,white,900);
 rect(78,172,356,47,'#08121bef');rect(78,172,356,1,'#ef7344');
 lettering('MOONLIGHT PIER GOES DARK',89,193,18,white,900,'Arial Black, sans-serif');
 lettering('LAST SIGHTING     /     COBALT QUAY    •    BLOCK 02',90,209,8,cyan,500,'monospace');
 lettering('RIPTIDE UNLOCKED',86,235,10,gold);lettering('A    CONTINUE',428,235,10,cream,700,'monospace','right');
 }else if(stage===3){
 c.translate(0,(1-z)*-230);
 rect(77,39,358,199,'#240d15');rect(80,42,352,193,'#891d1e');rect(90,52,332,173,'#110d18');
 for(let i=0;i<29;i++)for(let y of [47,230])dot(88+i*12,y,2,2,(i+F(news*7))%3?cream:'#b65321');
 for(let i=0;i<14;i++)for(let x of [85,427])dot(x,60+i*12,2,2,(i+F(news*7))%3?cream:'#b65321');
 line('R I A L T O     •     L A S T   S H O W',71,8,gold);
 rect(99,82,314,46,'#fff0bf');line('SOUTH SHORE CLEARED',112,20,'#531a21');
 c.save();c.beginPath();c.rect(103,132,95,86);c.clip();face(2,sceneT,{dir:1,look:1,gaze:0,roar:.7,extend:0},pt(145,173),96,0);c.restore();
 line('INTRODUCING',152,8,gold,'monospace',303);line('BAD PENNY',177,20,white,'Arial Black, sans-serif',303);
 line('A    /    CINDER WORKS',205,9,cyan,'monospace',303)
 }else if(stage===4){
 rect(94,34,324,207,'#151a1d');rect(99,39,314,197,'#061613');
 for(let j=0;j<94;j++)rect(100,42+j*2,312,1,'#34ffbe0c');
 c.save();c.beginPath();c.rect(101,45,309,188);c.clip();
 let lines=['GRID CONTROL    /    INCIDENT 044','--------------------------------','CINDER WORKS           OFFLINE','RESERVE POWER          OFFLINE','BREAK ROOM FRIDGE      RUNNING','', 'ROUTING TO CHANNEL HEIGHTS...'];
 for(let i=0;i<lines.length;i++)lettering(lines[i].slice(0,max(0,F(news*140)-i*25)),120,66+i*19,10.5,i===4?gold:'#73ffaf',700,'monospace');
 c.restore();line('A    CONTINUE',221,9,white,'monospace')
 }else if(stage===5){
 let x=104,y=39;
 for(let [j,col] of [cream,'#ffe773',cyan,'#31bd63','#ee539f','#ce3022','#274cce'].entries())rect(x+j*43,y,44,151,col);
 c.save();c.globalAlpha=.32;c.drawImage(img,x,y,302,151);c.restore();
 rect(104,190,302,46,'#080811');rect(126,88,260,45,'#080811');
 line('7     SIGNAL LOST',109,18);line('PLEASE STAND BY',124,8,cyan,'monospace');
 for(let i=0;i<100;i++)rect(104,y+1.51*i,302,.5,'#0b09153d');
 line('A    /    NEXT STOP    CROWN SQUARE',217,10,cream,'monospace')
 }else{
 rect(73,26,366,216,'#09121bf5');rect(73,26,366,2,'#ff6d31');
 line('TOTAL LOSS INSURANCE     •     CLAIMS DEPT.',48,9,gold,'monospace');
 line('CITY WRITTEN OFF',74,21);
 for(let i=1;i<=6;i++){
 let y=81+i*16;lettering('0'+i+'   '+route[i].name,103,y,9.5,'#cfe3e8',650,'monospace');
 lettering(money(progress.best[i]||0),401,y,9.5,cream,700,'monospace','right');
 if(progress.stars[i])lettering('★',305,y,10,gold)
 }
 rect(102,184,299,.6,'#537787');lettering('COMBINED BEST',103,201,11,gold,800,'monospace');
 lettering(money(Object.values(progress.best).reduce((a,b)=>a+b,0)),401,201,12,gold,800,'monospace','right');
 line('A    /    PLAY AGAIN',227,9,white,'monospace')
 }
 line((bonus?'★  BONUS WON':'BONUS  '+side+'/'+d.need)+'    •    '+runTime.toFixed(1)+' s    •    '+(recordBest?'BEST  ':'')+money(score),265,8.5,bonus?gold:white,'monospace');
 c.restore()
}
function hud(){
 if(intro){film(filmTime);return}
 if(roundEnd){story();return}
 let v=c.createLinearGradient(0,0,0,45);v.addColorStop(0,'#02080cdd');v.addColorStop(1,'#04101e00');rect(0,0,W,45,v);
 if(actor.y<110&&!menu)c.globalAlpha=.62;
 if(menu){title(256,24,.45)}
 else{lettering('DAMAGE   $'+score.toLocaleString('en-US'),256,20,11,white,900,'monospace','center')}
 rect(12,10,3,17,'#ff7343');lettering(names[selected],20,18,11,white,900,'Arial Black, sans-serif');
 for(let j=0;j<15;j++){rect(20+j*5.5,22,4.5,3.5,j<Math.ceil(blocks.reduce((n,b)=>n+(1-b.hp/b.full),0)*15/blocks.length)?'#ff883f':'#78919573')}
 lettering(level().name,500,17,10,white,850,'Arial Black, sans-serif','right');
 lettering('0'+stage+'    /    '+(rain>.68?'SQUALL':rain>.1?'SHOWERS':'CLEAR'),500,26,6.5,'#abd4dd',650,'monospace','right');
 campaignHUD();c.globalAlpha=1;
 for(let p of pops)lettering(p.str,p.x,p.y-p.t*28,8,'#ffde92',800,'monospace','center');
 if(paused){rect(0,0,W,H,'#040810bd');lettering(!pad?'CONTROLLER DISCONNECTED':'PAUSED',256,139,18,white,900,'Arial Black, sans-serif','center');lettering(!pad?'Reconnect to continue':'Press Start to resume',256,158,9,cream,500,'monospace','center')}
}
function sources(){
 lights=[];fires=[];
 for(let b of blocks){
 if(b.dead)fires.push([b.x+b.w*.65,G-6,.6]);
 else{
 if(!b.fall){
 let x=b.x+b.w*.5;
 if(b.id==1){light(x,218,60,1.41,[1,.43,.13]);light(x,b.top+21,34,1.2,[1,.46,.13])}
 if(b.id==2){if(activeRoom(b,b.w*.5,b.v(678))){light(x,205,56,1.35,[1,.05,.35]);light(x-30,177,60,1.14,[.02,.74,1])}}
 if(b.id==3)light(x,221,44,1,[.42,1,.93]);
 if(b.id>=4){
 let col=colorVec(neonHue[b.id]);
 light(x,213,55,1.26,col);
 if([5,9,12,13,14,16,17,18].includes(b.id))light(x,b.top+b.high*(b.id==13?.6:b.id==9?.4:.175),51,1.2+.25*sin(sceneT*4),col)
 }
 if(b.id==0)light(x,226,61,1.14,[1,.46,.1])
 }
 for(let [j,m] of b.marks.entries()){
 let x=b.x+m.x,y=b.y+m.y+b.off+3;
 if(y>G||j%2==1)continue;
 fires.push([x,y,.92+sin(j)*.13]);light(x,y-8,64,2.45+.4*cos(sceneT*19),[1,.29,.025])
 }}
 }
 for(let p of parts)if(!p.free){
 if(p.type=='lamp')light(p.x+p.dir*7,p.y-35,53,1.8,[1,.52,.17]);
 if(p.type=='hotel')light(p.x,p.y-30,51,1.55,[1,.09,.025]);
 }
 for(let a of cars){
 if(a.wreck){fires.push([a.x,a.y-4,.72]);continue}
 if(a.k===5)light(a.x,a.y-17,53,2.55,sin(19*sceneT)>0?[1,.025,.01]:[.06,.32,1]);
 light(a.x+Math.sign(a.vx)*a.w*.48,a.y-6,35,1.6,[1,.78,.51])
 }
}
function renderFrame(){
 rain=level().wet[0]+level().wet[1]*sin(sceneT*.58+.4);stormFlash=(stage==1||stage==5)?max(0,1-abs((sceneT+1.6)%7.15-3.12)*7)*.75:0;
 if(musicGain)musicGain.gain.setTargetAtTime(silent||paused||intro&&filmTime<6.58?0:menu?.39:.46,audioCtx.currentTime,.04);
 if(rainGain)rainGain.gain.setTargetAtTime(silent||paused?0:intro?.94:rain*1.21,audioCtx.currentTime,.12);
 begin(envTex.getContext());cityBackdrop();birdsDraw();street();drawCity();sources();
 for(let [x,y] of fires){
 for(let z=0;z<9;z++){let a=(sceneT*20+z*9)%33;rect(x+sin(z*45+a*.1)*7,y-a,.6,1.5,z%2?gold:red)}
 if(game?.renderer.type===Phaser.CANVAS){glow(x,y-7,31,'#ff641f',.8);for(let j=0;j<9;j++)dot(x+sin(j+sceneT*6)*3,y-j*2,9-j,3,j<3?gold:red)}
 }
 for(let a of cars)vehicle(a);grass();
 begin(normTex.getContext());drawCity(true);
 begin(liveTex.getContext());for(let p of people)if(p.y<G)civilian(p);
 for(let o of flyers)rotorcraft(o);
 dot(actor.x,G,32,3,'#02070cd9');
 local(actor.x,actor.y,0,()=>{c.scale(actor.dir,1);beast(selected,sceneT,actor)});
 for(let p of people)if(p.y>=G)civilian(p);
 debris();
 if(actor.focus&&!menu&&!paused&&!roundEnd){
 let a=actor.aim,x=actor.x+a.x,y=actor.y+a.y;
 for(let i of [-1,1])for(let j of [-1,1]){
 drawLine(x+i*6,y+j*6,x+i*2,y+j*6,'#ffd697',.8);drawLine(x+i*6,y+j*6,x+i*6,y+j*2,'#ffd697',.8)}
 }
 if(!menu&&score>=1500&&actor.extend>.72&&(!frontPage||actor.wall)){
 if(!frontPage)frontPage=sheet(640,360);let g=frontPage.getContext('2d');
 for(let tex of [envTex,liveTex])g.drawImage(tex.canvas,clamp(R(actor.x-121),0,W-248)*2,clamp(R(actor.y-108),0,H-139)*2,496,278,0,0,640,360)
 }
 begin(uiTex.getContext());markers();hud();
 let cam=scene.cameras.main;cam.setScroll(R(sin(sceneT*87)*shake*.75),R(cos(sceneT*119)*shake*.9));
 for(let tex of [envTex,normTex,liveTex,uiTex])tex.refresh()
}

function lettering(text,x,y,size,col,bold=750,font='Arial',align='left'){
 c.fillStyle=col;c.font=bold+' '+size+'px '+font;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(text,x,y)
}
function smooth(v){v=clamp(v,0,1);return v*v*(3-2*v)}
function title(x,y,size){
 c.save();c.translate(x,y);c.transform(1,0,-.115,1,0,0);c.scale(size,size);
 c.font='1000 49px "Arial Black",Impact,sans-serif';c.textAlign='center';
 let l=c.measureText('TOTAL LOSS').width;
 c.shadowColor='#03070b';c.shadowBlur=18;c.shadowOffsetY=5;
 c.fillStyle='#e9efe6';c.fillText('TOTAL LOSS',-6,0);c.shadowBlur=c.shadowOffsetY=0;
 rect(l/2-2,-35,10,25,'#ff6135');rect(l/2-2,-8,10,8,'#ff6135');
 for(let j=0;j<13;j++){rect(-l*.5+((j*59)%l),-34+(j*19)%32,5+(j%3)*7,.68,'#0e1c2960')}
 c.restore()
}
function eye(t){
 let u=smooth((t-3.45)/2.08);
 rect(0,0,W,H,'#210d0c');
 c.save();c.translate(256,144);c.scale(1.02+u*.45,1.02+u*.45);
 c.drawImage(art.eye,-254,-140,512,288);
 dot(0,0,73+u*9,74+u*9,'#070b10');
 c.save();c.beginPath();c.arc(0,0,72+u*9,0,PI*2);c.clip();
 c.globalAlpha=.37;c.drawImage(art.bay,-182,-100,363,203);c.globalAlpha=.96;
 let z=.93+u*.30,ap={roar:clamp(.96-u*.8,.1,.99),extend:u,focus:true,look:1,dir:1,gaze:-.05};
 c.scale(z,z);
 mount(0,1,pt(-30,50),152,137);
 face(0,t,ap,pt(-23,-18),114,.04);
 let s=smooth((t-4.70)/.86);
 mount(0,3,pt(47,62),58,91,-.2);
 local(48-48*s,35-29*s,.15-s*.3,()=>{
 let d=55+183*s;
 c.drawImage(art.grip,-d*.5,-d*.58,d,d)
 });
 c.restore();
 dot(-39,-51,16,5,'#ffffff65');dot(-61,-45,5,3,white);dot(46,49,6,2,'#7fdfea99');
 rect(-70,-50,6,96,'#cdf6ff15');rect(47,-45,4,95,'#cdf6ff13');rect(-63,-32,133,5,'#cdf6ff12');
 c.restore()
}
function film(t){
 let dark='#060e14',w=art.clerk.width/3;
 if(t<3.71){
 let z=smooth((t-2.8)/.94),slot=t<1.24?0:t<2.44?1:2;
 c.save();c.translate(256+62*(1-z),135-52*(1-z));c.scale(1+11*z*z,1+11*z*z);c.translate(-318,-83);
 c.drawImage(art.street,582,257,64,82,-15,-108,554,541);
 rect(0,0,512,288,'#160d07a9');glow(101,105,163,'#ff7727',.72);glow(469,112,172,'#0789af',.53);
 for(let i=0;i<8;i++){rect(8+i*14,0,11,288,i%2?'#36201b':'#641f0f');rect(8+i*14,0,1,288,'#ff951566')}
 let sx=165,sy=12+sin(t*3)*1.2;
 c.drawImage(art.clerk,slot*w+2,0,w-4,w,sx,sy,304,304);
 smoke(293,slot===2?244:191,6,1,50,0);
 rect(0,0,512,288,'#133d5328');
 c.save();c.globalAlpha=.15;c.drawImage(art.bay,0,0,512,288);c.restore();
 let curtain=1-smooth(t/.9);
 for(let j=0;j<2;j++){
 let v=j===0?0:414-curtain*152;
 rect(v,0,98+curtain*153,288,'#170f11');
 for(let i=0;i<8;i++)rect(v+i*(11+curtain*19),0,8+curtain*17,288,i%2?'#451d16':'#2d1717')
 }
 for(let i=0;i<125;i++){
 let x=(41*i+15.61*i*i)%512,y=(27*i+t*(i%7+1)*6)%288;
 drawLine(x,y,x+.25,y+2+i%7,'#c4edff38');rect(x,y+3+i%7,.75,.85,'#d1ffff86')
 }
 for(let x of [82,145,418,450]){
 rect(x,0,6,288,'#090f14');rect(x,0,1,288,'#527380')
 }
 rect(0,258,512,31,'#101416');rect(0,258,512,1.5,'#bb8062');c.restore();
 if(t<2.82){
 c.globalAlpha=smooth((t-.2)/.4)*(1-smooth((t-2.47)/.36));
 let g=c.createLinearGradient(0,0,231,0);g.addColorStop(0,'#04090dea');g.addColorStop(1,'#04090d00');rect(0,0,248,288,g);
 rect(26,171,32,2,'#fe7844');lettering('LENNY PIKE',25,199,24,white,950,'Arial Black, sans-serif');lettering('about to get smashed',27,216,11,'#ffc293',600,'monospace');
 c.globalAlpha=1
 }
 }else if(t<5.53)eye(t);
 else if(t<5.65)rect(0,0,512,288,'#fbe1b9');
 else{
 let u=t-5.65;
 rect(0,0,512,288,dark);c.globalAlpha=.26;c.drawImage(art.bay,0,0,512,288);c.globalAlpha=1;
 rect(0,233,512,55,'#060a0c');rect(0,232,512,1,'#d6844e');rect(0,235,512,.6,'#4a5359');
 for(let k=0;k<67;k++){
 let x=260+sin(k*43)*u*223,y=68+u*u*301-166*u*abs(cos(k*54));
 local(x,min(231-k%3,y),k+u*6,()=>poly('#8fd5e9aa',-4,-4,2,0,0,3))
 }
 let spin=min(u/.65,1);
 local(259+u*6, min(212,43+u*u*469)-max(0,1-u)*abs(sin(16*(u-.6)))*39,1.52*spin+sin(u*15)*.36*(1-smooth(u)),()=>{
 c.drawImage(art.clerk,266,415,89,122,-16,-21,32,43);c.beginPath();c.arc(-16,-2,8,PI*.5,PI*1.5);c.strokeStyle='#b69576';c.lineWidth=3;c.stroke()
 });
 if(u>.8){c.globalAlpha=smooth((u-.8)/.22)*(1-smooth((u-2.49)/.36));title(256,125,1.02);lettering('B  L  A  C  K     R  A  I  N',256,150,10,'#e3a779',600,'monospace','center');c.globalAlpha=1}
 }
 if(t>8){
 let mix=smooth((t-8)/.5);c.save();c.globalAlpha=mix;
 let zoom=1+2.3*(1-mix);
 c.translate(256,144);c.scale(zoom,zoom);c.translate(-256,-144);
 c.drawImage(envTex.canvas,0,0,512,288);c.drawImage(liveTex.canvas,0,0,512,288);c.restore()
 }
 rect(0,0,W,16,dark);rect(0,H-16,W,16,dark)
}

const el=id=>document.getElementById(id),choices=[...el('select').querySelectorAll('button')].slice(0,3);
let ready=false,held={},pad=null,manual=false,nextLevel=1,paused=false,unplugged=false,scene,game;
let intro=true,filmTime=0;
restore();nextLevel=progress.top;
const unlocked=i=>progress.top>=[1,2,4][i];
function shiftBlock(step){
 if(!ready||!menu||intro)return;
 let n=clamp(nextLevel+step,1,progress.top);
 if(n===nextLevel)return;
 nextLevel=n;choose(selected);sfx('chime')
}
el('prev').onclick=()=>{listen();shiftBlock(-1);el('prev').blur()};
el('next').onclick=()=>{listen();shiftBlock(1);el('next').blur()};
function ui(){

 choices.forEach((b,i)=>{b.className=selected==i?'on':'';b.setAttribute('aria-pressed',selected==i);b.style.display=menu?'':'none'});
 el('switch').hidden=!menu||intro;
 el('prev').disabled=nextLevel<=1;el('next').disabled=nextLevel>=progress.top;
 el('block').textContent='0'+nextLevel+' / 06   '+route[nextLevel].name;
 choices[2].querySelector('small').textContent=unlocked(2)?'BAD PENNY':'CLEAR SOUTH SHORE';
 choices[1].querySelector('small').textContent=unlocked(1)?'RIPTIDE':'REACH BLOCK 02';
 let locked=!unlocked(selected);
 el('play').textContent=!pad?'CONNECT CONTROLLER':intro?'A  /  SKIP':roundEnd?'A  /  CONTINUE':!menu?paused?'START  /  RESUME':'START  /  PAUSE':locked?'PREVIEW ONLY':'A  /  PLAY';
 el('play').disabled=!pad||(!intro&&menu&&locked)||unplugged;
 el('status').textContent='TOTAL LOSS!    /    '+(intro?'BLACK RAIN':menu?'MONSTER SELECT':roundEnd?'BLOCK CLEARED':paused?'PAUSED':'BLOCK 0'+stage);
 el('replay').textContent=intro?'SKIP INTRO':'REPLAY INTRO';el('replay').hidden=!menu;
 el('audio').textContent=silent?'SOUND OFF':'SOUND ON';
 el('tips').textContent=intro?'Click for sound   /   A to skip':menu?(pad?'D-pad  Monster    •    LB / RB  Block    •    A  Play':'Select a monster to preview    •    Connect a controller and press a button to play'):'Left stick  Move / climb   •   Right stick  Aim   •   A  Jump   •   X / RT  Punch   •   ↓ X  Smash   •   Y  Roar   •   Back  Menu';
 el('device').textContent=pad?'PAD 01':'CONTROLLER REQUIRED'
}
function choose(i){intro=false;filmTime=0;selected=(i+3)%3;init(nextLevel);ui()}
function play(){
 if(!ready||!pad)return;
 if(intro){choose(0);return}
 if(roundEnd){if(news<.88)return;nextLevel=stage===6?1:stage+1;menu=true;paused=unplugged=false;choose(stage===1?1:stage===3?2:selected);return}
 if(menu&&!unlocked(selected))return;
 menu=!menu;paused=false;unplugged=false;init(nextLevel);if(!menu){actor.roar=1;sfx('claw')}ui()
}
choices.forEach((b,i)=>b.onclick=()=>{listen();if(ready&&menu)choose(i);b.blur()});
el('play').onclick=()=>{listen();if(!pad)return;if(menu||roundEnd)play();else{paused=!paused;unplugged=false;ui()}el('play').blur()};
el('audio').onclick=()=>{listen();silent=!silent;ui();el('audio').blur()};
el('replay').onclick=()=>{listen();if(!ready||!menu)return;if(intro)choose(0);else{choose(0);intro=true;filmTime=0;ui()}};
el('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();el('full').blur()};
document.addEventListener('pointerdown',listen);
function disconnect(){held={};pad=null;if(!menu&&!roundEnd){paused=true;unplugged=true}ui()}
window.addEventListener('gamepaddisconnected',e=>{if(e.gamepad.index===pad?.index)disconnect()});
window.addEventListener('blur',()=>{if(!menu&&!roundEnd&&!manual){paused=true;ui()}});
function input(){
 const all=Array.from(navigator.getGamepads?.()||[]).filter(g=>g&&g.connected!==false);
 let g=all.find(p=>p.index===pad?.index)||all.find(p=>p.buttons.some(b=>b.pressed))||all[0];
 if(pad&&(!g||pad.index!==g.index))disconnect();
 if(!g)return {};
 if(!pad){pad=g;held={};ui()}
 let b=n=>!!g.buttons[n]?.pressed,x=g.axes[0]||0,y=g.axes[1]||0,rx=g.axes[2]||0,ry=g.axes[3]||0,rightStick=hypot(rx,ry)>.32;
 let k={left:b(14)||x<-.39,right:b(15)||x>.39,up:b(12)||y<-.39,down:b(13)||y>.39,focus:b(6)||rightStick,ax:rightStick?rx:(b(15)?1:b(14)?-1:x),ay:rightStick?ry:(b(12)?-1:b(13)?1:y),attack:b(2)||b(7),jump:b(0),roar:b(3),prior:b(4),next:b(5),ok:b(0),pause:b(9),back:b(8)||b(1)};
 let tap=name=>k[name]&&!held[name];
 if((!audioCtx||audioCtx.state==='suspended')&&g.buttons.some(o=>o.pressed))listen();
 if(intro){if(tap('ok')||tap('pause'))choose(0)}
 else if(menu){
 if(tap('prior')||tap('next'))shiftBlock(tap('next')?1:-1);
 if(tap('left')||tap('right'))choose(selected+(tap('right')?1:-1));if(tap('ok')||tap('pause'))play()
 }else if(unplugged){if(tap('pause')){paused=unplugged=false;ui()}}
 else if(roundEnd){if(tap('ok')||tap('pause'))play()}
 else if(tap('back'))play();else if(tap('pause')){paused=!paused;ui()}
 let out={...k,jump:!held.ok&&gameT>0&&tap('jump'),roar:tap('roar')};held=k;return out
}
function advanceScene(dt,k){
 if(intro){
 let last=filmTime;filmTime+=dt;sceneT+=dt;
 if(last<4.14&&filmTime>=4.14)sfx('ape');
 if(last<5.53&&filmTime>=5.53){sfx('punch');sfx('fall')}
 if(last<6.25&&filmTime>=6.25)sfx('cup');
 if(filmTime>=8.5)choose(0)
 }else advance(dt,k)
}
class Block extends Phaser.Scene{
 create(){
 scene=this;setupLighting(this);prepFur();init(nextLevel);ready=true;ui();renderFrame();el("loader").hidden=true
 }
 update(time,delta){
 if(!ready||manual)return;
 let k=input();if(!paused)advanceScene(min(.05,delta/1000),k);renderFrame()
 }
}
async function boot(){
 const images=['bay','copter','eye','grip','clerk','traffic','skies',...fronts,...atlas];
 let count=0;
 const meter=el('meter');
 meter.max=images.length;meter.value=0;
 for(let key of ['music','storm',...Object.keys(effects)])audioBytes(key);
 await Promise.all(images.map(async key=>{
 let img=art[key]=new Image();img.src=media[key];await img.decode();
 meter.value=++count;
 el('loadstate').textContent='LOADING MIDNIGHT RUN   '+Math.round(count*100/images.length)+'%'
 }));
 game=new Phaser.Game({type:Phaser.AUTO,width:W*S,height:H*S,parent:'screen',scene:Block,pixelArt:true,roundPixels:true,banner:false,audio:{noAudio:true},render:{preserveDrawingBuffer:true,antialias:false},fps:{target:60}})
}
boot().catch(err=>{console.error(err);loadFailed()})

})();