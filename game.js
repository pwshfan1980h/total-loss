;(()=>{
const media={"air":"./assets/air.webp","bay":"./assets/bay.webp","copter":"./assets/copter.webp","crown":"./assets/crown.webp","grip":"./assets/grip.webp","heights":"./assets/heights.webp","penny":"./assets/penny.webp","quay":"./assets/quay.webp","rivals":"./assets/rivals.webp","skies":"./assets/skies.webp","street":"./assets/street.webp","strip":"./assets/strip.webp","summit":"./assets/summit.webp","tide":"./assets/tide.webp","traffic":"./assets/traffic.webp","works":"./assets/works.webp","alarm":"./assets/alarm.mp3","bellow":"./assets/bellow.mp3","blowout":"./assets/blowout.mp3","breach0":"./assets/breach0.mp3","breach1":"./assets/breach1.mp3","breach2":"./assets/breach2.mp3","breakaway":"./assets/breakaway.mp3","cascade":"./assets/cascade.mp3","cavein":"./assets/cavein.mp3","chime":"./assets/chime.mp3","clatter0":"./assets/clatter0.mp3","clatter1":"./assets/clatter1.mp3","clatter2":"./assets/clatter2.mp3","contact0":"./assets/contact0.mp3","contact1":"./assets/contact1.mp3","contact2":"./assets/contact2.mp3","crowd":"./assets/crowd.mp3","crush":"./assets/crush.mp3","current":"./assets/current.mp3","deadbolt":"./assets/deadbolt.mp3","droneping":"./assets/droneping.mp3","flex":"./assets/flex.mp3","grunt":"./assets/grunt.mp3","hiss":"./assets/hiss.mp3","horn":"./assets/horn.mp3","howl":"./assets/howl.mp3","leap":"./assets/leap.mp3","lockdown":"./assets/lockdown.mp3","masonry":"./assets/masonry.mp3","mass":"./assets/mass.mp3","pane":"./assets/pane.mp3","panel":"./assets/panel.mp3","pass":"./assets/pass.mp3","pulse":"./assets/pulse.mp3","rake":"./assets/rake.mp3","rotor":"./assets/rotor.mp3","score-midtown":"./assets/score-midtown.mp3","score-roof":"./assets/score-roof.mp3","score-street":"./assets/score-street.mp3","shear":"./assets/shear.mp3","slab":"./assets/slab.mp3","snack":"./assets/snack.mp3","snarl":"./assets/snarl.mp3","snort":"./assets/snort.mp3","split0":"./assets/split0.mp3","split1":"./assets/split1.mp3","split2":"./assets/split2.mp3","splits":"./assets/splits.mp3","storm":"./assets/storm.mp3","strain":"./assets/strain.mp3","train":"./assets/train.mp3","volley":"./assets/volley.mp3","whoom":"./assets/whoom.mp3","win":"./assets/win.mp3"};
const W=512,H=288,BASE=230,G=242,ink='#070f17',navy='#10212c',cream='#fff3c4',gold='#ffbf43',red='#ff5361',cyan='#63ffe2',white='#fffafb';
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
// Hinge, lower dentition outline, eye centre, closed and open stops.
const jawData=[
 [291,266,[[294,250],[315,261],[322,275],[329,270],[333,276],[339,261],[344,272],[351,281],[355,268],[362,272],[372,267],[385,274],[399,289],[396,402],[267,397],[284,317]],336,177,-.08,.64],
 [232,225,[[210,213],[245,218],[269,230],[276,241],[285,238],[294,244],[303,235],[310,248],[317,243],[329,249],[340,241],[350,250],[366,252],[387,271],[389,327],[308,344],[248,306],[204,268]],285,176,-.265,.245],
 [265,268,[[259,249],[273,255],[277,277],[284,272],[290,287],[300,289],[314,301],[323,297],[329,288],[337,300],[346,298],[354,304],[358,351],[308,377],[243,330],[246,294]],311,179,-.36,.28]
];
const jaws=[[],[],[]],jawFrames=24;
function jawImage(id,frame){
 if(jaws[id][frame])return jaws[id][frame];
 const [hx,hy,path,,,lo,hi]=jawData[id],sprite=sheet(432,432);
 let g=sprite.getContext('2d'),angle=mix(lo,hi,frame/(jawFrames-1));
 const source=art[atlas[id]],crop=cuts[id][0];
 const raw=()=>g.drawImage(source,...crop,...crop);
 function rim(){g.moveTo(...path[0]);for(let p of path.slice(1))g.lineTo(...p);g.closePath()}
 // A fixed cheek overlap closes the hinge at the closed stop.
 g.save();g.beginPath();g.ellipse(hx-24,hy+21,30,id===2?43:33,0,0,PI*2);g.clip();raw();g.restore();
 // The throat is behind both jaws. The upper teeth stay fixed in front.
 g.save();g.translate(hx,hy);g.rotate(angle*.5);
 const length=[53,82,45][id],drop=[10,12,22][id];
 g.fillStyle='#210e16';g.beginPath();g.ellipse(length*.46,drop,length*.59,13+max(0,angle)*30,0,0,PI*2);g.fill();
 g.rotate(angle*.49);g.fillStyle='#943944';g.beginPath();g.ellipse(length*.59,drop+4,length*.4,7,.13,0,PI*2);g.fill();g.restore();
 g.save();g.translate(hx,hy);g.rotate(angle);g.translate(-hx,-hy);g.beginPath();rim();g.clip();raw();g.restore();
 g.save();g.beginPath();g.rect(0,0,430,430);rim();g.clip('evenodd');raw();g.restore();
 jaws[id][frame]=sprite;return sprite
}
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
 const [,,,ex,ey]=jawData[id],src=art[atlas[id]],crop=cuts[id][0];
 const raw=()=>c.drawImage(src,...crop,...crop);
 const roar=sin(PI*m.roar),grit=m.extend,breath=.5+.5*sin(t*[2.9,2.2,4.8][id]+id);
 const rest=.07+.11*breath;
 let openness=rest+max(.78*roar,.36*grit,(m.hurt||0)*2);
 if(m.fold)openness*=1-m.fold*.68;
 if(m.panic)openness=.93+.07*breath;
 if(m.bite){
 const q=m.bite.t;
 openness=rest+(.99-rest)*smooth(q/.225)*(1-smooth((q-.246)/.076));
 if(q>.32)openness=.03+.41*abs(sin((q-.32)*29))*clamp((.58-q)*5,0,1)
 }
 const index=R((jawFrames-1)*clamp(openness,0,1));
 c.drawImage(jawImage(id,index),0,0);
 let twitch=m.flare?m.flare/.18:0;
 let tension=clamp(roar*.76+grit*.63+(m.focus?.24:0)+twitch*.2,0,1.18);
 let cycle=[3.27,4.42,2.68][id],phase=(t+.67*id)%cycle;
 let blink=1-smooth((abs(phase-.69)-.022)/.076);
 if(id===2)blink=max(blink,.87*(1-smooth(abs(phase-.925)/.085)));
 let peak=clamp(max(blink,m.fold||0,(m.turnT||0)*6.5),0,1);
 let up=m.eyePitch??m.gaze,look=m.eyeSide??.68;
 let aperture=(1-peak)*(1-.26*tension+.22*roar);
 let width=[16,17,16][id],height=[10,12,11][id];
 let iris=['#ff9b26','#ffcc35','#ff7932'][id];
 let dx=look*width*.48,dy=clamp(up*.77+(up-m.gaze)*.48,-.84,.85)*height;
 let brow=4+7*tension+peak*8+up*4;
 c.save();c.beginPath();c.ellipse(ex-14,ey-23,42,18,.3,0,2*PI);c.clip();c.translate(-3*tension,brow);raw();c.restore();
 local(ex,ey,.18+.2*tension,()=>{
 dot(0,0,width+3,height+2,'#170d0d');
 if(aperture<.06){drawLine(-width,1,width,-1,'#85522b',2);return}
 c.save();c.beginPath();c.ellipse(0,0,width,height*aperture,0,0,2*PI);c.clip();
 rect(-width,-height,width*2,height*2,id===1?'#bc520a':'#e55f0d');
 dot(dx,dy,11,11,iris);dot(dx,dy,8,9,'#ffe183');
 dot(dx+1,dy,id===1?2.6:4.7,id===1?11:6.6,'#210f13');
 dot(dx-2,dy-3.2,2.6,2.6,'#fffdf4');
 if(id===1&&peak>.01)rect(-width,-height,width*2*peak,2*height,'#62b7a888');
 c.restore();
 drawLine(-width,-height*aperture*.8,width,1-height*aperture*.7,'#100c11',2.5);
 glow(dx,dy,25+roar*20,iris,aperture*(.27+.35*roar+.5*twitch))
 });
}
function face(id,t,m,p,width,pose){
 let turn=(m.look||m.dir)==m.dir?1:-1;
 let recoil=m.flare?sin(m.flare/.18*PI):0;
 let yaw=clamp((m.turnDelay||0)*11+(m.turnT||0)*6,0,.72);
 let r=pose+clamp(m.gaze,-.91,1.02)*.64-.21*sin(PI*m.roar)-.09*recoil;
 let lean=(1-yaw)*(m.focus?1.7:0)-recoil*2.3;
 local(p.x+turn*(lean-yaw*10),p.y+yaw*4+recoil,r*turn,()=>{
 c.scale(turn*width/394*(1-yaw*.21),width/394);c.translate(-187,-206);snarl(id,t,m)
 })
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
 if(actor.panic){
 const a=actor.panic*22+(far?PI:0);ankle=pt(hip.x+sin(a)*19,hip.y+17+cos(a)*10)
 }
 let knee=bend(hip,ankle,len,-1);
 let heel=lerp(knee,ankle,.72);heel.x-=id?4:2;
 if(id==2){heel.x-=6;heel.y-=2}
 limb(id,7,knee,heel,thick*.68,6,far);
 limb(id,6,hip,knee,thick,9,far);
 let q=lerp(heel,ankle,.66);q.y+=1;
 mount(id,8,q,id===1?29:24,id===1?19:17,fold?-.68:0,.27,.59,far)
}
function arm(id,a,b,far,len,w,ang,flip=false){
 if(actor.fold){
  b=lerp(b,pt(far?[36,32,40][id]:[1,4,11][id],[-14,-10,-12][id]),actor.fold);
  ang=mix(ang,id===1?.24:-.47,actor.fold)
 }
 if(actor.panic){
 let phase=actor.panic*19+(far?PI:0);
 b=pt(a.x+(far?1:-1)*len*(1+.65*cos(phase)),a.y-len*(1+.69*sin(phase)));
 ang=-1.18+cos(phase)*.9
 }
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
 if(m.bite)return snackHand(m,base,id);
 if(!m.lock||!m.attack)return [base,0,false];
 const a=m.contact||resolveStrike(m,m.lock);
 let back=a.dir!==m.dir,pow=m.extend,side=back?-1:1;
 let aim=atan2(a.y+45,max(8,abs(a.x)));
 let rest=lerp(base,pt(-10*side,-46+(m.low?-13:0)),m.wind);
 let offset=[10,17,13][id];
 let contact=pt(a.x*m.dir-side*offset*cos(aim),a.y-offset*sin(aim));
 let q=lerp(rest,contact,pow);
 q.y+=m.sweep*[-7,m.punchSide?-15:11,m.punchSide?-18:9][id];
 return [q,pow*aim,back]
}
function anchor(m,far){
 let ph=m.step+(far?PI:0),x=m.reach;
 return pt(x-5+sin(ph)*2,-55-13*cos(ph)+(far?-5:4))
}
function toe(m,far){
 return pt(m.reach-8,-13+cos(m.step+(far?PI:0))*11)
}
// Bend the knees and lower the head on high roofs, keeping the rig at world scale.
function tuck(m,hip,chest,skull,id){
 if(m.fold){
  // Bring the pelvis down, lean onto the wrists and bow the head.
  const v=m.fold,b=1.25*sin(sceneT*3.9);
  Object.assign(hip,lerp(hip,pt([-14,-15,-21][id],-18),v));
  Object.assign(chest,lerp(chest,pt([4,3,12][id],-28+b),v));
  Object.assign(skull,lerp(skull,pt([25,25,33][id],-26+b),v))
 }
 const high=clamp(([100,104,87][id]-m.y)*.84,0,38);
 if(!high)return;
 hip.y+=high*.38;
 chest.y+=high*.73;
 skull.x+=high*.29;skull.y+=high*.96
}
function summit(t,m){
 let u=m.step,b=sin(t*3.3),w=m.walk,k=m.extend,turn=m.look!=m.dir?-1:1;
 let wall=m.climb,air=m.air,tilt=turn*(k-.68*(m.wind||0));
 let hip=pt(-9+3*w,-31+3*abs(sin(u))*w+4*air);
 let chest=pt(1+tilt*10+6*w,-55-4*wall+5*w+2*b+k*(m.low?18:3)-m.roar*8);
 let head=pt(chest.x+13*turn,chest.y-16+b*1.5+6*w);
 tuck(m,hip,chest,head,0);
 function foot(f){let a=u+PI*f;return wall?toe(m,f):pt((f?6:-19)+sin(a)*13*w,-5-w*max(0,cos(a))*10-air*(f?16:8))}
 let post=wall?anchor(m,true):air?pt(37,-60):pt(29-w*sin(u)*15,-19-max(0,sin(u))*12*w-12*m.roar);
 arm(0,pt(chest.x+14,chest.y),post,true,24,25,wall?-1.3:0);
 leg(0,pt(hip.x+8,hip.y),foot(1),true,18,27,wall);
 mount(0,2,hip,42,35,-.12);mount(0,1,chest,62,56,.06+tilt*.1);
 leg(0,pt(hip.x-5,hip.y),foot(0),false,18,28,wall);
 let rest=wall?pt(3,-31+3*sin(t*2)):air?pt(-23,-50):pt(-11+18*w*sin(u)-m.roar*11,-19-12*w*max(0,-sin(u))-10*m.roar);
 let [hand,r,back]=freeHand(0,m,rest);
 arm(0,pt(chest.x-14+turn*7*k,chest.y-2),hand,false,25,30,-.32*(1-k)-1.44*k+r,back);
 face(0,t,m,head,41,.02+w*.10)
}
function finTail(t,m,hip){
 let path=[hip],a=hip;
 for(let j=1;j<=17;j++){
 let ang=.66*cos(j*.19)+.14*sin(j*.42-t*3)+(m.climb?.45:0)-.22*m.air;
 if(m.fold)ang=mix(ang,.32+.32*cos(j*.51)+2.49*smooth((j-4)/10),m.fold);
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
 let chest=pt(hip.x+10+8*w+turn*(k*8-6*(m.wind||0)),-57+2*b+7*w+(m.low?17*k:0));
 let skull=pt(chest.x+turn*16,chest.y-18-3*m.roar+3*sin(t*2.8+.8)+7*w);
 tuck(m,hip,chest,skull,1);
 finTail(t,m,hip);
 function foot(f){let p=u+PI*f;return wall?toe(m,f):pt((f?9:-23)+sin(p)*13*w,-5-10*max(0,cos(p))*w-m.air*(f?7:14))}
 arm(1,pt(chest.x+10,chest.y),wall?anchor(m,true):pt(chest.x+24,chest.y+16+7*sin(u)*w),true,15,15,wall?0:.55);
 leg(1,pt(hip.x+7,hip.y),foot(1),true,21,24,wall);
 mount(1,2,hip,43,38,.2);mount(1,1,chest,48,52,.09);
 limb(1,4,chest,skull,25,9,false);
 leg(1,pt(hip.x-6,hip.y),foot(0),false,22,26,wall);
 let [hand,r,back]=freeHand(1,m,wall?pt(3,-35):pt(chest.x+5-sin(u)*w*9,chest.y+21+3*b));
 arm(1,pt(chest.x-11+turn*8*k,chest.y-3),hand,false,17,19,r+(1-k)*(wall?-.18:.62),back);
 face(1,t,m,skull,49,.04)
}
function badger(t,m){
 let w=m.walk,u=m.step,k=m.extend,wall=m.climb,air=m.air,turn=m.look==m.dir?1:-1;
 let rise=wall?1:max(.87*m.roar,k*(m.low?.21:1),air?.7:0,m.focus?.78:0);
 let hip=pt(-19+rise*14,-26-4*sin(u)*w-5*rise);
 let chest=pt(15-12*rise+turn*(k*11-7*(m.wind||0)),-34-21*rise+3*w*cos(u)+1.3*sin(t*4));
 let skull=pt(chest.x+turn*(21-rise*6),chest.y-6-10*rise+2*w*sin(u));
 tuck(m,hip,chest,skull,2);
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
 let [hand,r,back]=freeHand(2,m,wall?pt(-3,-30):hook(0));
 arm(2,pt(chest.x-7+turn*8*k,chest.y),hand,false,17,21,r-.28*(1-k)-.85*k,back);
 face(2,t,m,skull,42,.12-.14*rise)
}
function beast(id,t,m){
 const tilt=m.panic?.21*sin(m.panic*17):0;
 local(0,0,tilt,()=>[summit,riptide,badger][id](t,m));
 if(m.bite&&m.bite.hand&&!m.bite.used)local(m.bite.hand.x,m.bite.hand.y,0,()=>itemIcon(m.bite))}

let reliefDirty=true,fragments=[],plumes=[];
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
// Individual floor additions keep the street plan and existing room proportions.
const extensions=[[],[21,19,22,17],[37,13,79,24],[32,12,47,29],[44,26,31,35],[35,13,18,57,27],[41,19,12,24,38]];
// Floor bays sampled from each building's own masonry, between its cornices.
const bays=[[115,116,37],[85,85,30],[165,134,31],[115,80,35],[165,129,36],[168,130,38],[201,159,42],[130,93,37],[212,173,39],[225,97,30],[121,86,35],[145,85,31],[152,118,34],[197,195,33],[158,129,29],[159,129,30],[165,134,31],[127,96,31],[171,142,29],[146,118,28]];
function upperStoreys(b,g,at,count){
 const [sx,sy,sw,sh,lid,cols]=elevations[b.id];
 const source=art[fronts[F(b.id/4)]],k=source.width/558;
 const [cut,from,size]=bays[b.id];
 const roll=rubbleRandom(8420+b.id*59+stage),n=max(1,R(count/21));
 for(let j=0;j<n;j++){
 const y=R(at+j*count/n),h=R(at+(j+1)*count/n)-y;
 g.save();g.scale(S,S);
 if(b.id===9){
 // Leave the theatre sign intact and repeat side bays as a lobby gallery.
 for(let m=0;m<4;m++)g.drawImage(source,483,from*k,78,size*k,m*b.w/4,y,b.w/4,h);
 }else g.drawImage(source,sx,from*k,sw,size*k,0,y,b.w,h);
 for(let i=0;i<cols.length;i++){
 const x=b.u(cols[i]),w=min(10,b.w/cols.length*.54),lit=roll();
 if(lit<.41){
 g.fillStyle='#090f20b0';g.fillRect(x-w*.5,y+h*.23,w,h*.61);
 if(lit<.23){g.fillStyle='#60769855';g.fillRect(x-w*.5,y+h*.23,w,h*.32)}
 }else if(lit<.65) b.people.push({x,y:y+h*.83,i,j,n:4*(b.id+i+j)})
 }
 g.restore()
 }
}
function city(){
 rewards=[];reliefDirty=true;fragments=[];plumes=[];blocks=[];parts=[];bits=[];flashes=[];fogs=[];pops=[];trafficParts=[];flyers=[];
 let specs=level().spec;
 for(let [x,w,y,id,hp] of specs){
 const [sx,sy,sw,sh,lid,cols,rows]=elevations[id];
 const extra=extensions[stage][blocks.length],oldH=R((BASE-y)*sh/(sy+sh-lid)),high=oldH+extra,top=BASE-high;
 const seam=R(bays[id][0]*art[fronts[F(id/4)]].width/558);
 const split=R((seam-sy)*oldH/sh);
 y-=extra;
 let b={x,w,y,id,hp,full:hp,ping:0,marks:[],fall:0,off:0,dead:false,people:[],high,top};
 partition(b,blocks.length);blocks.push(b);
 b.u=n=>(n-sx)*w/sw;b.v=n=>(n-sy)*oldH/sh+(n>=seam?extra:0);
 b.facade=sheet(w*S,high*S);
 let f=b.facade.getContext('2d'),artwork=art[fronts[F(id/4)]];f.imageSmoothingQuality='high';
 f.drawImage(artwork,sx,sy,sw,seam-sy,0,0,w*S,split*S);
 f.drawImage(artwork,sx,seam,sw,sy+sh-seam,0,(split+extra)*S,w*S,(oldH-split)*S);
 upperStoreys(b,f,split,extra);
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
 box(0,0,W,60,'#09141d');box(0,10,W,12,'#384353');box(0,10,W,1,'#161d26');
 for(let i=0;i<512;i+=17){rect(i,11,16.5,5,i%3?'#505968':'#454e5c');rect(i-1,16,16.5,5.4,'#465261')}
 box(0,16,W,1,'#313947');box(0,21,W,1,'#8996a1');box(0,22,W,2,'#101728');
 for(let i=0;i<W;i+=17)drawLine(i,10,i-3,22,'#101d24');
 for(let x=0;x<W;x+=40){rect(x,38,24,.6,'#dfb376');rect(x,39.5,24,.45,'#be9259')}
 for(let j=0;j<6000;j++)rect(rand()*512,rand()*60,.5+rand()*4,.5,pick(['#9084860d','#14213226','#5866770d','#00071213']));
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
function activeRoom(b,x,y){
 let wy=b.top+y;
 return wy<b.y||tileAt(b,b.x+x,wy).level<2
}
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
function drawCity(normal=false){
 c.save();c.beginPath();c.rect(0,0,W,BASE);c.clip();
 for(let b of blocks){
 let {x,w,y,off,dead,marks}=b;
 if(!dead)local(x+(b.tremor||0),b.top,0,()=>{
 let tex=normal?b.norm:b.skin||b.facade;
 if(b.fall){
 for(let j=b.rows-1;j>=0;j--){
 const a=j===0?0:R(b.y-b.top+j*b.rowH),end=R(b.y-b.top+(j+1)*b.rowH);
 const start=b.rows-1-j,phase=clamp(b.progress-start,0,1);
 if(phase>=1)continue;
 const h=end-a,dy=b.off+(j===0?(b.y-b.top)*phase*phase:0);
 const tilt=sin(j*74+b.id)*.028*phase;
 local(w/2+b.tremor*phase,a+dy,tilt,()=>{
 c.drawImage(tex,0,S*a,w*S,S*h,-w/2,0,w,h*(1-phase*.76))
 })
 }
 }else blit(tex,0,0,w,b.high);
 if(!normal){
 if(!b.fall){
 for(let p of b.people)apartment(b,p);neon(b);
 }
 local(0,b.y-b.top,0,()=>{if(!b.fall)for(let col of b.tiles)for(let t of col)roomItem(b,t)})

 }
 });
 else if(!normal)rubble(b)
 }
 c.restore();
 if(!normal){
 for(let b of blocks){
 let col=neonHue[b.id]||'#ffa149';
 rect(b.x,BASE,b.w,1,'#040814');
 rect(b.x+1,BASE+1,b.w-2,1,'#0c131c91');
 if(!b.dead&&!b.fall){
 for(let i=0;i<3;i++){
 let xx=b.x+b.w*(.19+.31*i),t=tileAt(b,xx,BASE-1);
 if(t.level<2){
 poly(col+'34',xx-6,BASE,xx+6,BASE,xx+10,BASE+9,xx-10,BASE+9);
 rect(xx-6,BASE,12,.6,col+'ae')
 }
 }
 }
 }
 for(let p of parts)if(p.b&&!p.free)prop(p)
 }
}
function curbProps(){
 for(let p of parts)if(!p.b&&!p.free)prop(p)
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
{name:'CHANNEL HEIGHTS',group:'Midtown',clock:'11:42 PM',sky:1,wet:[.79,.2],bonus:'Defeat Mirage',event:'flyer',need:1,tip:'Aim high during the hover',spec:[[8,73,118,3,7],[101,79,92,16,10],[257,87,88,18,12],[361,69,139,10,7],[442,65,110,7,8]]},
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
 else popup(18,72,side+' / '+level().need)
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
 roomGuide(b)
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
 people=Array.from({length:33},(_,k)=>({x:rand()*512,y:BASE+5+(k%3)*2+rand()*.75,s:rand()>.5?1:-1,speed:10+rand()*16,fear:0,coat:pick(['#2a5b65','#3c586b','#a6412b','#d2a359','#573c4c','#9c9d8a','#2a3743']),skin:pick(['#d47d58','#f9b481','#ffdfb2']),k}));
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
 people.sort((a,b)=>a.y-b.y);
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
 const scale=.84+(p.y-BASE-5)*.028;
 c.scale(scale,scale);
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
 if(!menu)flyers=[];else if(stage===5)flyers.push({...flyers[0],x:305,vx:39,index:2,rig:flyers[0].rig.map(r=>({...r}))})
}
function shatter(o){
 if(o.index===undefined)dropItem(o.k%3===0?'meal':'cash',o.x,G-22,.4);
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
 let low=(m.roof&&!(m.focus&&ay<.24))||(!m.wall&&ay>.55&&m.y>=G-8);
 let u=clamp(ay,-1,1);
 if(low)return {dir:m.dir,x:24*m.dir,y:-3,low:true,tilt:.78};
 let x=cast[selected].reach+(m.wall?47:51)-abs(u)*(m.wall?11:19),y=-43+u*(u>0?34:30);
 if(m.wall&&face==m.dir){x=max(x,m.reach+7);y=max(m.wall.y-m.y+1,y)}
 return {dir:face,x:face*x,y,low:false,tilt:atan2(y+50,x)};
}
function sight(m,k,dt){
 m.focus=!!k.focus;
 let ax=k.ax||0,ay=k.ay||0;
 if(m.focus&&(abs(ax)+abs(ay)>.14)){m.ax=ax;m.ay=ay}
 if(!m.focus){m.ax=0;m.ay=k.down&&!m.wall?1:0}
 m.aim=target(m,m.ax,m.ay);
 let a=m.attack>.045&&m.lock?m.lock:m.aim;
 let intent=m.focus||m.attack>0||k.attack||m.roof;
 // Track the same contact point used by the hand. Eyes refocus ahead of the heavier skull.
 let h=resolveStrike(m,a);
 let tilt=intent?clamp(atan2(h.y+49,max(12,abs(h.x)-10)),-.95,1.07):
 m.climb?(k.up?-.51:k.down?.62:-.14):m.walk?.07:.14*sin(sceneT*1.8)+.07*cos(sceneT*3.3);
 if(m.dir!==m.previousDir){m.previousDir=m.dir;m.look=m.dir;m.turnDelay=0}
 if(a.dir!==m.look){
 m.turnDelay+=dt;
 if(m.turnDelay>=.063){m.look=a.dir;m.turnDelay=0;m.turnT=.113}
 }else m.turnDelay=0;
 m.turnT=max(0,m.turnT-dt);
 let gazeTarget=m.look===a.dir?(intent?.83:.44+.29*sin(sceneT*1.57)):-1;
 m.eyeSide+=(gazeTarget-m.eyeSide)*(1-Math.exp(-dt*39));
 m.eyePitch+=(tilt-m.eyePitch)*(1-Math.exp(-dt*34));
 m.gaze+=(tilt-m.gaze)*(1-Math.exp(-dt*[10.5,12,15][selected]));
 m.flare=max(0,m.flare-dt);

}
const effects={pulse:1,lockdown:1,deadbolt:1,rotor:.45,pass:.35,alarm:.3,volley:.38,breakaway:.5,droneping:.24,snack:.4,panel:1,rake:1,cavein:1,bellow:1,howl:1,snarl:1,chime:1.18,crowd:.57,current:.49,train:.21,horn:.26,win:.85,leap:.42};
let audioCtx,rainGain,clips={},silent=false,eventLog=[],record=false;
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
 if(key!=='storm'){clips[key]=data;return}
 let loop=audioCtx.createBufferSource();loop.buffer=data;loop.loop=true;
 loop.connect(rainGain);loop.start()
 }catch(e){console.warn('Could not decode '+key)}
}
function listen(){
 if(!audioCtx){
 audioCtx=new AudioContext();
 mixer();rainGain=audioCtx.createGain();
 for(let g of [rainGain]){g.gain.value=0;g.connect(audioBus)}
 for(let key of ['storm',...Object.keys(effects)])loadClip(key)
 }
 if(audioCtx.state==='suspended')audioCtx.resume()
}
let audioBus,roomSend,duck=0,variant=0,voices=new Set(),lastClink=-1;
for(let key of 'contact0 contact1 contact2 split0 split1 split2 breach0 breach1 breach2 clatter0 clatter1 clatter2 pane strain slab splits whoom grunt hiss snort mass cascade blowout flex shear masonry crush'.split(' '))effects[key]=1;
function mixer(){
 let ctx=audioCtx;
 const master=ctx.createDynamicsCompressor();
 master.threshold.value=-8;master.knee.value=6;master.ratio.value=12;
 master.attack.value=.002;master.release.value=.115;
 audioBus=ctx.createGain();audioBus.gain.value=silent?0:.89;
 audioBus.connect(master);master.connect(ctx.destination);
 roomSend=ctx.createGain();roomSend.gain.value=.12;
 let delay=ctx.createDelay(.2);delay.delayTime.value=.076;
 let low=ctx.createBiquadFilter();low.frequency.value=2450;
 roomSend.connect(delay);delay.connect(low);low.connect(audioBus)
}
function soundAt(key,gain,x=256,rate=1,offset=0,echo=false){
 if(record)eventLog.push([sceneT+offset,key,rate,gain,x]);
 if(silent||!clips[key]||!audioBus)return;
 if(key==='alarm'){alertUntil=audioCtx.currentTime+offset+.85;gain*=.57}
 let ctx=audioCtx,now=ctx.currentTime,src=ctx.createBufferSource(),v=ctx.createGain();
 src.buffer=clips[key];src.playbackRate.value=rate;v.gain.value=gain;
 let pan=ctx.createStereoPanner();pan.pan.value=clamp((x-256)/390,-.68,.68);
 src.connect(v);v.connect(pan);pan.connect(audioBus);
 if(echo)pan.connect(roomSend);
 voices.add(src);src.onended=()=>{voices.delete(src);src.disconnect();v.disconnect();pan.disconnect()};
 src.start(now+offset)
}
function stopCues(){for(let v of voices)v.stop();voices.clear()}
function clatter(x,d){
 if(gameT>=lastClink&&gameT-lastClink<.105)return;
 lastClink=gameT;
 soundAt('clatter'+F(d*9)%3,.15,x,1.3-d*.055)
}
function collapseSound(b){
 const x=b.x+b.w*.5;
 soundAt('strain',.37,x,.66,0,true);
 soundAt('slab',.7,x,.97,.11,true);
 soundAt('pane',.22,x+b.w*.35,1.07,.24);
 soundAt('splits',.29,x-b.w*.39,.84,.4);
 duck=1.15
}
function impactSound(material,breaks,x,building=null){
 const j=variant++%3,rate=[.84,1,1.19][selected]*(1+sin(variant*17)*.065);
 const power=(menu?.3:1)*(selected===2?.85:1);
 const play=(name,g,delay=0,r=1,pan=0,room=false)=>soundAt(name,power*g,x+pan,r*rate,delay,room);
 const strength=building?1-building.hp/building.full:0;
 const dirt=(variant*7+F(x)+stage)%5;
 const heavy=strength>.7||dirt===2;
 const space=building?clamp((building.high-95)/110,.1,1):0;
 play('contact'+j,breaks?.46:.51,0,1,0,true);
 if(selected===2)play('rake',.2,.01,1.4);
 if(!breaks){
 play('split'+(j+dirt)%3,.47,.009);
 if(dirt%2)play('crush',.32,.048,.82+.076*dirt);
 else play('clatter'+j,.24,.043,.73+dirt*.09);
 if(material==='metal')play('strain',.34,.023,1.26);
 else if(material==='glass'||dirt===3)play('pane',.26,.017,1.43);
 if(space>.48)play('mass',.22,.016,.96);
 }else{
 play('mass',.35+space*.18,.009,.9);
 play(heavy?'blowout':'breach'+j,heavy?.6:.55,.018,.96,0,true);
 play(material==='glass'?'pane':material==='metal'?'panel':dirt%2?'masonry':'crush',.44,.037,.93+.057*dirt,-17);
 if(material==='metal'||heavy||dirt===1)play('shear',.29,.062+dirt*.013,.87+dirt*.044,27);
 else play('splits',.26,.095,1.14,23);
 if(building){
 play(dirt%2?'cascade':'pane',material==='glass'?.42:.24,.083+dirt*.034,1.17,-66,true);
 if(heavy)play('flex',.31,.16,.77+space*.18,41);
 }
 play('clatter'+(j+1)%3,.18,.27+j*.037,.81,-55);
 play('clatter'+(j+2)%3,.14,.42+dirt*.04,1.1,77)
 }
 duck=max(duck,breaks?.35:.17)
}
function sfx(key){
 if(key==='claw')key=['ape','lizard','wolverine'][selected];
 let rate=.98+.044*sin(sceneT*23),x=actor?.x??256;
 if(key==='ape'||key==='lizard'||key==='wolverine'){
 soundAt(({ape:'bellow',lizard:'howl',wolverine:'snarl'})[key],intro?.65:menu?.34:.54,intro?256:x,rate,0,true);return
 }
 soundAt(key,effects[key],256,rate)
}
const mats={brick:['#a64754','#ec8861','#85465e','#603456'],glass:[white,cyan,'#59c2ee'],spark:[cream,gold,red],water:['#337cdf',cyan,'#6abaff'],fish:[red],paper:[cream,white],steel:['#515784','#c2c4de','#7c829e']};
function burst(x,y,type,n,power=1){
 for(let k=0;k<n;k++)bits.push({x,y,vx:(rand()-.5)*208*power,vy:-(rand()*120+30)*power,t:0,end:.58+rand()*.9,color:pick(mats[type]),type,r:1+rand()*3,a:rand()*7,bounce:0});
}
function popup(x,y,str){pops.push({x:clamp(x,28,484),y,str,t:0})}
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
function hit(low){
 let m=actor,raw=m.lock;
 let directX=m.x+raw.x,directY=m.y+raw.y;
 let reach=resolveStrike(m,raw);
 let x=m.x+reach.x,y=m.y+reach.y,b=reach.b;
 let impacted=false,material='brick',broken=false;
 let flyer=airTarget(directX,directY);
 if(flyer&&!low){
 airHit(flyer,directX,directY);impacted=true;material='metal';broken=!flyer.hp;
 x=directX;y=directY;reach={...raw,b:null,tile:null}
 }
 if(!impacted&&m.y>=G-16&&!m.roof&&(low||(!m.focus&&!b))){
 let px=low?directX:m.x+33*m.dir;

 for(let p of parts)if(low&&!p.free&&!p.b&&abs(p.x-px)<27){loose(p);impacted=true}
 for(let a of cars)if(!a.wreck&&abs(a.x-px)<a.w/2+13){shatter(a);burst(a.x,a.y-6,'glass',9);impacted=true}
 if(impacted){x=px;y=G-4;material='metal';broken=true;reach={...raw,x:px-m.x,y:y-m.y,low:true,b:null,tile:null}}
 }
 m.contact=reach;
 if(!impacted&&b){
 impacted=damage(b,x,y,reach.tile);
 if(!impacted){soundAt('clatter0',.09,x,.92);return}
 broken=reach.tile.level===2;
 material=wallType(b);
 }
 if(impacted){
 streak=chain>0?min(streak+1,25):1;chain=1.16;score+=100*(streak-1);
 splashes.push({x,y,age:0,id:selected,tilt:raw.tilt,dir:raw.dir});m.flare=.18;impactSound(material,broken,x,reach.b);
 shake=max(broken?1.9:.8,shake);
 flashes.push({x,y,t:0});if(material==='metal')burst(x,y,'spark',broken?8:3);
 for(let p of people)if(abs(p.x-x)<94){p.s=Math.sign(p.x-x)||1;p.fear=1.6}
 for(let r of birds)if(hypot(x-r.x,y-r.y)<145)r.vy-=35
 }
}
function attackStep(m,k,dt){
 m.wind=0;m.sweep=0;
 const repeat=m.holdingStrike;
 m.holdingStrike=k.attack;
 if(k.attack&&m.cool<=0&&m.attack<=0){
 let next=resolveStrike(m,m.aim);
 if(repeat&&!m.aim.low&&next.tile?.level===2&&!airTarget(m.x+m.aim.x,m.y+m.aim.y)){
 m.extend=0;m.cool=.04;return
 }
 m.lock={...m.aim};m.contact=null;
 if(!m.focus&&!m.roof&&!m.wall&&m.y===G&&!next.b&&!airTarget(m.x+m.aim.x,m.y+m.aim.y)&&
 cars.some(a=>!a.wreck&&abs(a.x+a.vx*.14-m.x-31*m.dir)<a.w*.5+6)){
 m.lock={dir:m.dir,x:31*m.dir,y:-5,low:true,tilt:.8}
 }
 m.duration=cast[selected].cycle;m.attack=m.duration;m.cool=menu?.56:m.duration+.02;
 m.low=m.lock.low;m.punchSide=(m.punchSide||0)^1;
 soundAt('whoom',menu?.06:.17,m.x,[1.11,1.3,1.72][selected])
 }
 if(m.attack<=0){m.extend=0;return}
 m.attack=max(0,m.attack-dt);
 const t=1-m.attack/m.duration;

 m.wind=smooth(t/.21)*(1-smooth((t-.21)/.20));
 m.extend=smooth((t-.20)/.23)*(1-smooth((t-.56)/.44));
 m.sweep=sin(PI*clamp((t-.16)/.61,0,1))*(1-m.extend*.69);
 if(!m.contact&&t>=.43){m.extend=1;hit(m.low)}
 if(!m.attack){m.extend=0;m.contact=null;m.low=false}
}
function loseGrip(b){
 const m=actor;
 if(m.wall!==b&&m.roof!==b)return;
 const dir=m.x<b.x+b.w/2?-1:1;
 m.panic=.001;m.fallFrom=m.y;m.wall=m.roof=m.bite=null;
 m.air=true;m.climb=m.focus=false;m.dir=m.look=-dir;
 m.release=.6;m.attack=m.wind=m.sweep=m.extend=0;
 m.vx=dir*52;m.vy=-29;m.roar=.73;
 soundAt(['grunt','hiss','snort'][selected],.61,m.x,1.17)
}
function panicStep(m,dt){
 m.panic+=dt;m.walk=0;m.step+=dt*21;
 m.gaze=-.5+.33*sin(m.step);m.roar=.52+.13*sin(m.step);
 if(m.panic<.22)return;
 m.vy+=dt*422;m.y+=m.vy*dt;m.x=clamp(m.x+m.vx*dt,15,W-15);
 if(m.y<G)return;
 m.y=G;m.vy=m.vx=m.panic=m.roar=0;m.air=false;m.guard=0;
 let cost=clamp(6+R((G-m.fallFrom)*.07),6,18);
 hurtMonster(m.x,G-16,cost,true);shake=4;dustAt(m.x,G,0,14,1.2);
 soundAt('mass',.51,m.x,1.16);popup(m.x,G-54,'-'+cost+' HP')
}
const escapeSeconds=1.5;
function updateObjects(dt){
 for(let b of blocks)if(b.warning>0){
 b.warning=max(0,b.warning-dt);
 const strength=1-b.warning/escapeSeconds;
 b.tremor=(.45+strength*1.2)*(sin(b.warning*45)+.52*sin(b.warning*91));
 reliefDirty=true;
 const beat=F(strength*5);
 if(beat!==b.beat){
 b.beat=beat;
 const x=b.x+b.w*(beat%2?.9:.1);
 dustAt(x,b.y+16+beat*18,beat%2?1:-1,5,.68);
 soundAt('clatter'+beat%3,.21,x,.77+.05*beat)
 }
 if(b.warning===0){b.fall=.001;b.progress=0;loseGrip(b);for(let p of parts)if(p.b===b&&!p.free)loose(p);collapseSound(b)}
 }
 updateFracture(dt);shake=max(0,shake-dt*22);
 for(let b of blocks)if(b.fall&&!b.dead){
 b.fall+=dt;
 b.tremor=sin(b.fall*89)*1.45+sin(b.fall*39)*.8;
 b.progress=clamp((b.fall-.28)/.192,0,b.rows);
 const floor=F(b.progress),phase=b.progress-floor;
 b.off=(floor+phase*phase)*b.rowH;
 if(floor>(b.crushed||0)){
 b.crushed=floor;
 for(let side of [-1,1]){
 const x=b.x+b.w*(.5+side*.38);
 dustAt(x,BASE-4,side,7,1.15);burst(x,BASE-8,'brick',5,.81)
 }
 soundAt('breach'+floor%3,.29,b.x+b.w*(floor%2?.23:.77),.66+floor*.061);
 shake=max(shake,2.3);
 if(floor===1)fogs.push({x:b.x+b.w/2,y:BASE-7,t:0})
 }
 if(floor===b.rows){
 b.dead=true;reliefDirty=true;shake=4.5;
 soundAt('mass',.59,b.x+b.w/2,.79);soundAt('cascade',.31,b.x+b.w/2,1.1,.12);
 burst(b.x+b.w*.5,BASE-4,'brick',23,.94);
 fogs.push({x:b.x+b.w/2,y:BASE,t:.04});
 dropItem('cash',b.x+b.w*.5,BASE-14,.35)
 }
 }
 for(let p of parts)if(p.free){
 p.age+=dt;
 if(p.jet>0){p.jet-=dt;if(rand()<.8)burst(p.ox??=p.x,G,'water',2,1.3)}
 if(p.bounces>1)continue;
 p.vy+=298*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;p.spin+=p.s*dt;
 if(p.y>=G+4&&p.vy>0){p.bounces++;p.y=G+4;p.vy*=-.36;p.vx*=.62;p.s*=-.6;burst(p.x,p.y-3,p.type=='tank'?'water':'spark',9);if(p.bounces===1&&p.b)soundAt(p.type==='ac'?'panel':'strain',.23,p.x,1.14);if(p.bounces==2){p.spin=0;if(p.h>20)p.broken=true}}
 }
 for(let p of bits){
 p.t+=dt;p.vy+=dt*(p.type=='paper'?98:315);p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*8;
 if(p.y>G+12&&p.vy>0){p.y=G+12;p.vy*=-.4;p.vx*=.61;p.bounce++}
 }
 for(let p of [...flashes,...fogs,...pops])p.t+=dt;
 flashes=flashes.filter(p=>p.t<.18);fogs=fogs.filter(p=>p.t<1.55);pops=pops.filter(p=>p.t<.87);bits=bits.filter(p=>p.t<p.end&&p.bounce<3)
}
function debris(){
 for(let p of parts)if(p.free&&!p.broken&&p.age<5)prop(p);
 for(let p of bits){
 let {x,y,r,color,type,a}=p;
 if(type=='fish'){at(x,y,()=>{c.rotate(a);fish(0,0)})}
 else if(type=='brick'||type=='steel'){local(x,y,a,()=>{rect(-r*.5,-r*.3,r,r*.68,color);rect(-r*.5,-r*.3,r,.48,'#db995c');rect(-r*.5,0,r,r*.32,'#180e13a4')})}
 else if(type=='spark'){if(p.t<.44)line(x,y,x-p.vx*.04,y-p.vy*.04,color)}
 else if(type=='water')box(x,y,2,3,color);
 else line(x,y,x+cos(a)*r*1.7,y+sin(a)*r*1.7,color,type=='paper'?3:1)
 }
 for(let f of flashes)at(f.x,f.y,()=>{
 let r=max(0,1-f.t/.11)*6;if(!r)return;glow(0,0,13,'#ffb438',.33);
 for(let k=0;k<9;k++){let a=k*.698;poly(k%2?gold:cream,-sin(a)*6,cos(a)*6,cos(a)*r*(k%2+1),sin(a)*r*(k%2+1),sin(a)*6,-cos(a)*6)}
 oval(0,0,r*.4,r*.4,white)
 })
}
function init(level=1){
 frontPage=null;stage=level;runTime=0;streak=chain=side=bonusTime=0;recordBest=false;gameT=0;shake=0;score=0;news=0;roundEnd=false;seed=844+level;
 let start=[0,163,150,246,270,216,313][level];
 actor={x:menu&&level==1?139:start,y:G,vy:0,vx:0,release:0,reach:28,roof:null,dir:1,walk:0,focus:false,ax:0,ay:0,gaze:0,look:1,eyePitch:0,eyeSide:.5,turnT:0,turnDelay:0,previousDir:1,flare:0,lock:null,aim:null,step:0,air:false,climb:false,wall:null,extend:0,roar:0,cool:0,attack:0,low:false};
 actor.aim=target(actor,0,0);city();life();planes();drops=[];startNight();
}
function murmur(){actor.roar=1;sfx('claw')}
function advance(dt,k,realDt=dt){
 sceneT+=dt;gameT+=dt;duck=max(0,duck-dt);
 if(roundEnd){news+=dt;return}
 if(knockout){rescueStep(dt,k,realDt);return}
 if(!menu){
 for(let b of blocks)b.ping=max(0,b.ping-dt);
 chain=max(0,chain-dt);bonusTime=max(0,bonusTime-dt);
 if(blocks.some(b=>!b.fall))runTime+=dt;
 if(stage===2&&gameT>=.32&&gameT-dt<.32)sfx('horn');
 if([2,4,5].includes(stage)&&(gameT%12)<dt)sfx('train');
 }
 if(actor.panic){
 panicStep(actor,dt);social(dt);updateObjects(dt);pressure(dt);patrol(dt);return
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
 m.wall=m.roof=null;m.vy=-min(213,Math.sqrt(max(1,822*(m.y-50))));m.air=true;sfx('leap')
 }
 if(m.wall){
 let u=m.wall,top=clamp((u.y+39-m.y)/39,0,1);
 let offset=27+2*sin(m.step)-(dx==m.dir?6:0)-top*top*40;
 let dest=m.edge-m.dir*offset;
 m.x+=clamp((dest-m.x)*dt*16,-dt*153,dt*153);
 m.reach=clamp((m.edge-m.x)*m.dir,17,41);
 m.y+=dy*cast[selected].climb*dt;
 if(m.y<=u.y){m.y=u.y;m.x=clamp(m.x,u.x+1,u.x+u.w-1);m.vy=0;m.roof=u;m.wall=null}
 if(m.y>=G&&dy==1){m.wall=null;m.y=G}
 }else{
 if(dx&&!(m.attack>0))m.dir=dx;
 m.x=clamp(m.x+(dx*cast[selected].speed+m.vx)*dt,15,W-15);m.vx*=Math.exp(-dt*3.3);
 let last=m.y;m.vy+=411*dt;m.y+=dt*m.vy;m.roof=null;
 if(k.focus||!k.down||k.attack||m.attack>0)for(let b of blocks)if(!b.fall&&m.x>=b.x&&m.x<=b.x+b.w&&last<=b.y&&m.y>=b.y&&m.vy>0){m.y=b.y;m.vy=0;m.roof=b}
 if(m.y>=G){m.y=G;m.vy=0}if(m.y<50&&m.vy<0){m.y=50;m.vy=0.1}
 }
 m.air=!m.wall&&m.vy!=0;m.climb=!!m.wall;
 m.walk=m.wall?abs(dy):abs(dx);m.step+=dt*m.walk*(m.wall?8.6:[7.1,8.3,9.7][selected]);
 sight(m,k,dt);m.cool-=dt;m.roar=max(0,m.roar-dt*1.15);
 if(k.roar&&m.roar==0){m.roar=1;sfx('claw');for(let b of birds)b.vy-=35}
 lootStep(dt,k);
 if(!m.bite)attackStep(m,k,dt);else{m.look=m.dir;m.gaze=.22}
 social(dt);updateObjects(dt);pressure(dt);patrol(dt);
 if(!menu&&!knockout&&!actor.panic&&blocks.every(b=>b.dead)&&!fogs.length){roundEnd=true;complete();makePaper();sfx(stage===3||stage===6?"crowd":"win");ui()}
}

// Room coordinates are local to the structural rectangle (not the roof decoration).
function partition(b,i){
 b.rows=clamp(Math.ceil((BASE-b.y)/28),3,6);
 b.rowH=(BASE-b.y)/b.rows;
 b.quota=b.rows>=5?3:2;
 b.hp=b.full=4*b.quota;
 b.tiles=Array.from({length:2},(_,col)=>Array.from({length:b.rows},(_,row)=>({
 col,row,x:b.w*(.25+.5*col),y:(row+.5)*b.rowH,level:0
 })));
 let tile=b.tiles[i===0?1:0][F((b.rows-1)*.5)];
 b.target={tile,x:b.x+tile.x,y:b.y+tile.y}
}
function tileAt(b,x,y,col=x<b.x+b.w/2?0:1){
 return b.tiles[col][clamp(F((y-b.y)/b.rowH),0,b.rows-1)]
}
function remaining(b,col){
 // A room only contributes its second point when both hits land.
 let total=0;
 for(let t of b.tiles[col])if(t.level===2)total++;
 return max(0,b.quota-total)
}
function resolveStrike(m,a){
 let dir=a.dir,tx=m.x+a.x,ty=m.y+a.y,b,roof=a.low&&m.roof;
 if(roof)b=m.roof;
 else if(m.wall&&dir===m.dir)b=m.wall;
 else {
 // Prioritize the facade in the fist's path, never a wall behind the actor.
 let best=Infinity;
 for(let q of blocks){
 if(q.fall||q.dead||q===m.wall||ty<q.y-4||ty>G+1)continue;
 let edge=dir===1?q.x:q.x+q.w;
 let v=dir*(edge-m.x);
 if(v>abs(a.x)+3||v+q.w<0)continue;
 // Once past the midpoint, walking away from a facade must allow hitting the next one.
 let cost=abs(v-24);
 if(cost<best){best=cost;b=q}
 }}
 if(!b||b.dead||b.fall)return {...a,b:null,tile:null};
 let col=m.wall===b?(m.dir===1?0:1):m.x<b.x+b.w*.5?0:1;
 let left=b.x+b.w*.5*col,right=left+b.w*.5;
 let x=clamp(tx,left+2,right-2);
 if(!roof&&dir*(x-m.x)<3)return {...a,b:null,tile:null};
 let y=roof?b.y+2:clamp(ty,b.y+2,BASE-2);
 return {...a,x:x-m.x,y:y-m.y,b,tile:tileAt(b,x,y,col)}
}
function damage(b,x,y,tile){
 if(!tile||b.warning||b.fall||b.dead)return false;
 b.ping=2.1;
 if(tile.level===2)return false;
 let first=tile.level===0;
 if(first)b.marks.push(tile);
 tile.level++;
 if(tile.level===2&&tile.item){
 dropItem(tile.item,x,y,tile.item==='live'?.55:1.8);tile.item=null
 }
 tile.strikeX=clamp(x-b.x-tile.x,-b.w*.16,b.w*.16);
 tile.strikeY=clamp(y-b.y-tile.y,-b.rowH*.28,b.rowH*.28);
 tile.time=sceneT;
 fracture(b,tile,x,y);
 reliefDirty=true;
 if(actor.wall===b)eventAt('grip',x,y);
 if(actor.roof===b&&!b.roofHit){b.roofHit=true;eventAt('roof',x,y);score+=1500}
 if(b.id===12&&b.marks.length===1&&first)sfx('current');
 if(b.target?.tile===tile&&tile.level===2){
 b.target=null;eventAt('target',x,y);score+=5000;sfx('chime')
 }
 score+=first?900:2100;
 b.hp=b.tiles.reduce((sum,list,col)=>sum+2*remaining(b,col)-(remaining(b,col)&&list.some(t=>t.level===1)?1:0),0);
 burst(x,y,'glass',first?4:9,.73);burst(x,y,'brick',first?3:6,.69);
 if(!first)for(let p of parts)if(p.b===b&&!p.free&&tileAt(b,p.x,p.y-p.h/2)===tile)loose(p);
 if(b.hp===0){
 if(b.id===4)burst(x,y,'fish',16);
 if(b.id===9||b.id===11)sfx('crowd');
 if(b.id===17||b.id===11)burst(x,y,'paper',65,1.4);
 if(b.id===14)burst(x,y,'water',58,1.5);
 if(b.id===12||b.id===18)sfx('current');
 b.warning=escapeSeconds;score+=25000;shake=2;
 soundAt('flex',.55,b.x+b.w*.5,.67,0,true);soundAt('shear',.38,b.x+b.w*.5,.71,.59);

 for(let p of parts)if(p.b===b&&!p.free&&p.type!=='tank')loose(p);
 popup(b.x+b.w*.5-15,b.y-10,'+25000')
 }
 return true
}
function roomGuide(b){
 if(b.warning){
 const mid=b.x+b.w*.5,y=max(49,b.y-9);
 const escape=actor.wall===b||actor.roof===b;
 const col=sin(30*b.warning)>0?'#ff5c2d':cream;
 rect(mid-22,y-6,44,14,'#180913f0');
 type(escape?'JUMP!':'FALLING',mid,y-4,col,.89,.5);
 rect(mid-21,y+5,42*b.warning/escapeSeconds,1.8,col);
 return
 }
 let t=resolveStrike(actor,actor.aim).tile;
 let aimed=actor.focus&&b.tiles.some(col=>col.includes(t));
 if(!aimed&&b.ping<=0)return;
 c.save();
 c.globalAlpha=aimed?1:min(1,b.ping*3);
 for(let col=0;col<2;col++){
 let n=remaining(b,col),cx=b.x+b.w*(.25+col*.5),y=b.y-6;
 rect(cx-12,y-1,24,5,'#090e19');
 for(let j=0;j<b.quota;j++){
 let w=22/b.quota;
 rect(cx-11+j*w,y,w-1,2.75,j<n?'#ffba62':'#33605f')
 }
 }
 if(aimed){
 c.strokeStyle=t.level===2?'#fb7955':'#ffdf84';c.lineWidth=.85;
 let u=b.x+t.x,v=b.y+t.y;
 for(let a of [-1,1])for(let d of [-1,1]){
 let x=u+a*(b.w*.25-1),y=v+d*(b.rowH*.5-1);
 drawLine(x,y,x-5*a,y,c.strokeStyle,.95);drawLine(x,y,x,y-4*d,c.strokeStyle,.95)
 }
 }
 c.restore()
}

const cast=[
 {hp:130,speed:83,climb:65,cycle:.398,reach:0,attack:3,color:'#ff9143',trait:'HEAVY HITTER'},
 {hp:106,speed:98,climb:76,cycle:.35,reach:9,attack:2,color:'#35eed4',trait:'LONG REACH'},
 {hp:84,speed:141,climb:108,cycle:.242,reach:0,attack:2,color:'#ffee72',trait:'QUICK CLAWS'}
];
const rivals=[
 {name:'REDLINE',tint:'#ff5046',width:79,hp:10,wind:.84,burst:.82,gap:1.46,count:11,damage:4},
 {name:'MIRAGE',tint:'#dd83ff',width:86,hp:13,wind:1.04,burst:1.18,gap:1.57,count:14,damage:5},
 {name:'GOLIATH',tint:'#ffc341',width:98,hp:17,wind:1.22,burst:1.38,gap:2.24,count:17,damage:5}
];
let rival=null,shots=[],splashes=[],knockout=null;
function encounter(){
 const hero=cast[selected];
 Object.assign(actor,{hp:hero.hp,trail:hero.hp,hurt:0,guard:0});
 knockout=null;shots=[];splashes=[];rival=null;
 if(menu)return;
 if(stage===3||stage===6)queueAir('jet',4.5);
 else launchHelicopter(stage===1?5.5:3.4)
}
function launchHelicopter(wait){
 helicopterSent=true;
 let kind=[0,0,1,0,2,1,2][stage],spec=rivals[kind],side=stage%2===0?-1:1;
 let full=spec.hp+(stage>2?2:0)+(stage===6?3:0);
 rival={...spec,kind,hp:full,full,trail:full,x:side>0?575:-63,y:72,side,dir:-side,vx:0,
 phase:'waiting',clock:wait,lap:0,fired:0,stun:0,hurt:0,fall:0,spin:0,parts:[]}
}
function enter(a,state,duration){
 a.phase=state;a.clock=a.period=duration;
 a.fromX=a.x;a.fromY=a.y;
}
// Pick a world-space destination once per pass. The monster can run underneath.
function flightPlan(a,side){
 const offset=[146,172,151][a.kind];
 if(actor.x+offset*side<46||actor.x+offset*side>466)side=-side;
 a.side=side;a.hoverX=clamp(actor.x+side*offset,46,466);
 a.hoverY=clamp(actor.y-[81,88,76][a.kind],53,171)
}
function chase(a,x,y,dt,speed){
 let nx=clamp(x-a.x,-speed*dt,speed*dt);
 a.x+=nx;a.y+=clamp(y-a.y,-speed*.76*dt,speed*.76*dt);
 a.vx+=(nx/dt-a.vx)*(1-Math.exp(-dt*8))
}
function hurtMonster(x,y,power,landed=false){
 if(actor.guard>0||knockout||roundEnd||actor.hp<=0)return;
 actor.hp=max(0,actor.hp-power);
 actor.hurt=.26;actor.guard=.246;actor.flare=.18;
 burst(x,y,'spark',7,.67);shake=max(shake,1.8);streak=chain=0;
 soundAt('contact2',.31,x,1.23);soundAt(['grunt','hiss','snort'][selected],.49,actor.x,.96+.06*sin(gameT*5),.024);
 if(!actor.hp){
 startRescue(landed)
 }
}
function targetRival(x,y){
 const a=rival;
 if(!a||!a.hp||a.phase==='waiting')return null;
 const dx=a.x-actor.x,dy=a.y-actor.y;
 let ahead=(x-actor.x)*dx>=0||abs(dx)<14;
 if(!ahead||abs(dx)>84+cast[selected].reach||abs(dy)>97)return null;
 return abs(y-a.y)<21&&abs(dx)>6&&abs(dx)<=abs(x-actor.x)+a.width*.34?a:null
}
function strikeRival(a,x,y){
 const m=actor,hero=cast[selected];
 let hit=hero.attack;
 a.hp=max(0,a.hp-hit);a.hurt=.21;a.stun=.105;
 burst(x,y,'steel',7);burst(x,y,'spark',12);score+=1250;
 if(!a.hp){
 dropItem('meal',a.x,a.y,.6);eventAt('flyer',a.x,a.y);score+=35000;shots=[];shake=6;
 a.fall=.001;enter(a,'wreck',2.4);
 airBreak();
 burst(a.x,a.y,'spark',44);burst(a.x,a.y,'steel',36);
 soundAt('breakaway',.65,a.x,.94);soundAt('cavein',.46,a.x,1.18,.3);
 popup(clamp(a.x-37,5,425),max(84,a.y-18),'+35000');
 for(let j=0;j<6;j++)a.parts.push({j,x:a.x+(j%3-1)*a.width/3*a.dir,y:a.y+(j<3?-6:6),vx:(rand()-.5)*144,vy:-rand()*92-12,rot:0,w:(rand()-.5)*11})
 }
}
function volley(a){
 let k=a.fired++,phase=k/max(1,a.count-1),cross=phase*2-1;
 let x=a.x+a.dir*a.width*.21,y=a.y+7;
 let endX=a.tx+(a.kind===1?cross*46:sin(k*2.44)*(a.kind===2?19:10));
 let endY=a.ty+cos(k*2.4)*(a.kind===2?24:15);
 shots.push({x,y,endX,endY,age:0,travel:clamp(hypot(x-endX,y-endY)/610,.075,.34),tint:a.tint,damage:a.damage})
}
function patrol(dt){
 updateHelicopter(dt);
 if(roundEnd||menu||knockout)return;
 // Drone pulses travel even while the helicopter is gone or breaking up.
 const m=actor;
 for(let s of shots){
 s.age+=dt;
 let f=min(1,s.age/s.travel),px=mix(s.x,s.endX,f),py=mix(s.y,s.endY,f);
 if(hypot((px-m.x)/21,(py-(m.y-39))/36)<1){
 hurtMonster(px,py,s.damage);s.age=s.travel
 }else if(f===1)burst(px,py,'spark',2,.37)
 }
 shots=shots.filter(s=>s.age<s.travel)
}
function updateHelicopter(dt){
 actor.hurt=max(0,actor.hurt-dt);actor.guard=max(0,actor.guard-dt);
 if(actor.hurt<.08)actor.trail=max(actor.hp,actor.trail-dt*31);
 for(let s of splashes)s.age+=dt;
 splashes=splashes.filter(s=>s.age<.28);
 const a=rival;
 if(!a||roundEnd||menu||knockout)return;
 a.clock-=dt;a.hurt=max(0,a.hurt-dt);a.stun=max(0,a.stun-dt);
 if(!a.hurt)a.trail=max(a.hp,a.trail-8*dt);
 if(!a.hp){
 a.fall+=dt;
 for(let p of a.parts){
 p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=330*dt;p.rot+=p.w*dt;
 if(p.y>G&&p.vy>0){p.y=G;if(p.vy>103)burst(p.x,G,'spark',7);p.vy*=-.3;p.vx*=.5;p.w*=.5}
 }
 if(a.fall>2.5)rival=null;
 return
 }
 if(!blocks.some(b=>!b.fall)){shots=[];a.y-=dt*180;return}
 const m=actor;
 if(a.phase==='waiting'){
 if(a.clock>0)return;
 flightPlan(a,a.side);enter(a,'arrival',2.1);soundAt('rotor',.44,256,1)
 }
 let f=clamp(1-a.clock/a.period,0,1);
 if(a.phase==='arrival'){
 let dest=a.hoverX;
 a.x=mix(a.fromX,dest,smooth(f));a.y=mix(72,a.hoverY,smooth(f));
 a.vx=-a.side*100*(1-f);
 if(a.clock<=0)enter(a,'track',.75)
 }else if(a.phase==='track'){
 if(!a.stun)chase(a,a.hoverX,a.hoverY+sin(gameT*3)*4,dt,29);
 if(a.clock<=0){
 a.tx=m.x;a.ty=m.y-40;enter(a,'lock',a.wind);soundAt('alarm',.33,a.x,1.08-a.kind*.085)
 }
 }else if(a.phase==='lock'){
 if(!a.stun)chase(a,a.hoverX,a.hoverY,dt,19);
 if(a.clock<=0){
 a.fired=0;enter(a,'burst',a.burst);soundAt('volley',.36,a.x,1.1/a.burst)
 }
 }else if(a.phase==='burst'){
 let dx=a.kind===1?-a.side*f*77:0;
 let dy=a.kind===0?sin(f*PI)*21:a.kind===1?-12*f:cos(f*8)*4;
 if(!a.stun)chase(a,clamp(a.fromX+dx,39,473),a.fromY+dy,dt,116);
 while(a.fired<a.count&&f>=a.fired/a.count)volley(a);
 if(a.clock<=0)enter(a,'open',a.gap+.32)
 }else if(a.phase==='open'){
 // Each pass ends with an opening at street or climbing height.
 if(!a.stun&&f<.54)chase(a,clamp(a.fromX-a.side*[28,0,21][a.kind],43,469),clamp(a.ty-13,56,193),dt,64);
 a.vx*=.9;
 if(a.clock<=0){
 a.lap++;flightPlan(a,-a.side);
 enter(a,'circle',max(a.kind===0?1.35:1.8,abs(a.hoverX-a.x)/185));soundAt('rotor',.23,a.x,.95+a.kind*.07)
 }
 }else if(a.phase==='circle'){
 let dest=a.hoverX;
 a.x=mix(a.fromX,dest,smooth(f));
 a.y=max(46,mix(a.fromY,a.hoverY,smooth(f))-sin(f*PI)*(a.kind===2?36:76));
 a.vx=(dest-a.fromX)*6*f*(1-f)/a.period;
 if(a.clock<=0)enter(a,'track',.87)
 }
 let look=a.phase==='burst'?a.tx:m.x;
 if(abs(look-a.x)>8)a.dir=look>a.x?1:-1;

}
function gauge(x,y,w,h,ratio,delay,color,steps){
 rect(x-1,y-1,w+2,h+2,'#050b14');rect(x,y,w,h,'#29313e');
 rect(x,y,w*delay,h,'#ecddbc');rect(x,y,w*ratio,h,color);rect(x,y,w*ratio,.75,'#fffffc6b');
 for(let j=1;j<steps;j++)rect(x+w*j/steps,y,.65,h,'#091220be')
}
function drawRival(){
 let a=rival;if(!a||a.phase==='waiting')return;
 let y0=[65,450,830][a.kind],sh=[295,304,385][a.kind],w=a.width,h=w*sh/1254;
 if(a.fall){
 for(let p of a.parts)local(p.x,p.y,p.rot,()=>{
 c.scale(a.dir,1);c.drawImage(art.rivals,(p.j%3)*418,y0+F(p.j/3)*sh/2,418,sh/2,-w/6,-h/4,w/3,h/2)
 });
 return
 }
 let lock=!knockout&&a.phase==='lock',shoot=!knockout&&a.phase==='burst';
 let x=a.x+a.dir*w*.21,y=a.y+6;
 if(lock||shoot){
 let r=lock?14+13*a.clock/a.period:11;
 c.save();c.globalAlpha=lock?.86:.59;c.strokeStyle=a.tint;c.lineWidth=.85;c.setLineDash([3,2]);
 c.beginPath();c.moveTo(x,y);c.lineTo(a.tx,a.ty);c.stroke();c.setLineDash([]);
 c.beginPath();c.arc(a.tx,a.ty,r,0,PI*2);c.stroke();
 for(let i=0;i<4;i++)local(a.tx,a.ty,i*PI/2,()=>rect(r-3,-.6,7,1.2,'#fff1ce'));
 c.restore()
 }
 let ty=a.hurt>0?-sin(a.hurt*PI/.21)*5:0;
 local(a.x,a.y+ty,clamp(a.vx*.001,-.19,.19)+sin(sceneT*4)*.046+ty*.035,()=>{
 c.scale(a.dir,1);
 if(a.kind===1&&a.phase==='circle'){
 for(let i=1;i<4;i++){c.save();c.globalAlpha=.31/i;blitRival(-a.dir*a.vx*.044*i);c.restore()}
 }
 function blitRival(off){c.drawImage(art.rivals,0,y0,1254,sh,-w/2+off,-h/2,w,h)}
 blitRival(0);
 let p=w*[.147,.097,.092][a.kind],l=w*.49*abs(sin(sceneT*52));
 rect(p-l,-h*.46,l*2,.92,'#93c5db');rect(p-l,-h*.46+1,l*2,.84,ink);dot(p,-h*.44,2.5,1.24,'#162733');
 if(a.kind!==1)local(-w*.406,h*.068,sceneT*33,()=>{rect(-4,-.5,8,1,'#d4ebffa6');rect(-.5,-4,1,8,'#bfdbe680')});
 if(a.hurt>0)glow(6,0,28,'#fff2ae',a.hurt*3);
 if(sin(sceneT*10)>0)glow(-w*.44,0,9,a.tint,.85);
 glow(w*.33,0,11,a.tint,.48);
 if(shoot&&sin(sceneT*68)>-.15){glow(w*.21,7,14,a.tint,.85);dot(w*.21,7,3,2,cream)}
 });
 if(a.hp<a.full*.5)smoke(a.x-a.dir*14,a.y,21,.66,28,7);
}
function combatFX(){
 for(let s of shots){
 let f=clamp(s.age/s.travel,0,1),t=max(0,f-.2),x=mix(s.x,s.endX,f),y=mix(s.y,s.endY,f);
 let u=mix(s.x,s.endX,t),v=mix(s.y,s.endY,t);
 drawLine(u,v,x,y,s.tint,2);drawLine(u,v,x,y,cream,.68);glow(x,y,7,s.tint,.64)
 }
 for(let f of splashes){
 let u=f.age/.28;
 c.save();c.globalAlpha=1-u;
 local(f.x,f.y,f.tilt*f.dir,()=>{
 c.scale(f.dir,1);
 if(f.id===0){
 c.strokeStyle='#ffae48';c.lineWidth=3*(1-u);c.beginPath();c.ellipse(0,0,3+u*16,4+u*24,0,0,PI*2);c.stroke();
 for(let k=0;k<7;k++)local(0,0,k*PI/3.5,()=>poly('#ffe5ac',3+u*7,-1,16+u*9,0,3+u*7,1))
 }else if(f.id===1){
 for(let k=0;k<3;k++){
 c.strokeStyle=k===1?white:cyan;c.lineWidth=1.8-k*.3;c.beginPath();c.arc(-17,2,16+u*19+k*4,-1.1+u*.48,.93);c.stroke()
 }
 }else{
 for(let k=-1;k<=1;k++){
 let v=k*6;
 poly('#ff9a33',-15,v-16,-3,v-4,9,v+15,2,v+1);
 drawLine(-15,v-16,9,v+15,'#fff3bb',1.15)
 }}
 });c.restore()
 }
}
let drones=[],jet=null,passes=0,nextDrone=0,lifeRatio=1,carryLevel=0;
// One major aircraft at a time, including the inbound warning.
const airCooldown=24,passLimit=5;
let pendingAir=null,helicopterSent=false;
function queueAir(type,delay){
 pendingAir=type==='jet'&&passes>=passLimit?null:{type,delay}
}
function airBreak(){
 queueAir(helicopterSent?'jet':'heli',airCooldown)
}
function scheduleAir(dt){
 if(!pendingAir||jet||rival?.hp)return;
 pendingAir.delay-=dt;
 if(pendingAir.delay>0||rival)return;
 const kind=pendingAir.type;pendingAir=null;
 if(kind==='heli'){launchHelicopter(0);return}
 const dir=(passes+stage)%2?1:-1;
 jet={dir,x:dir>0?-63:575,y:clamp(actor.y-41,60,201),warn:1.52,hit:false};
 soundAt('alarm',.16,dir>0?16:496,1.44)
}
function startNight(){
 pendingAir=null;helicopterSent=false;drones=[];jet=null;passes=0;nextDrone=stage===1?9:5;
 encounter();
 if(carryLevel===stage)actor.hp=actor.trail=max(1,R(cast[selected].hp*lifeRatio));
 for(let [i,b] of blocks.entries()){
 let tile=b.tiles[(i+stage)%2][b.rows-2];tile.item='meal';
 let top=b.tiles[(i+stage+1)%2][0];top.item=i%3===1?'live':'cash'
 }
}
function treat(tile,x,y){
 if(!tile.item||menu)return;
 if(tile.item==='meal'){
 let before=actor.hp;actor.hp=min(cast[selected].hp,before+22);actor.trail=max(actor.hp,actor.trail);
 let n=actor.hp-before;
 if(!n)score+=1800;
 prize(x+actor.dir*21,y-51,n?'+'+n+' HP':'+1800','#abff7b');soundAt('snack',.39,x,1)
 }else if(tile.item==='cash'){score+=4200;prize(x,y,'+4200',gold);soundAt('chime',.46,x,1.1)}
 else{soundAt('current',.29,x,.95);let before=actor.hp;hurtMonster(x,y,6);if(before!==actor.hp)prize(x,y,'-6 HP',red,false)}
 tile.item=null
}
function roomItem(b,t){
 if(!t.item||t.level===2||menu||(!t.level&&!actor.focus))return;
 let x=t.x+(t.col?1:-1)*b.w*.11,y=t.y-6;
 local(x,y,0,()=>{
 dot(0,0,6.3,6.3,'#040915ed');
 if(t.item==='meal'){
 dot(-1.4,.6,2.4,3,'#ff4a36');dot(1.5,.6,2.4,3,'#f92932');rect(-2,-1,1,1.4,cream);
 drawLine(0,-1,1,-4,'#a7e44f',1.2);dot(2,-3.4,1.6,.85,'#80d553')
 }else if(t.item==='live')poly(gold,-.5,-4,-3,1,0,1,-1,4,3,-1,0,-1,2,-4);
 else lettering('$',0,2.7,8,gold,900,'monospace','center')
 })
}
function pressure(dt){
 if(menu||roundEnd||knockout)return;
 const m=actor;
 if(!blocks.some(b=>!b.fall)){pendingAir=null;jet=null;drones=[];shots=[];return}
 nextDrone-=dt;scheduleAir(dt);
 if(nextDrone<=0&&drones.length<(stage>3?2:1)){
 let side=m.x>256?-1:1;
 if(rival?.hp>0&&rival.phase!=='waiting')side=rival.x>m.x?-1:1;
 if(drones.length)side=-drones[0].side;
 drones.push({x:side>0?531:-19,y:103,side,age:0,planIn:0,leg:0,hp:4,cool:2.5,flash:0,hurt:0,tx:m.x,ty:m.y});
 nextDrone=stage>3?10:13
 }
 for(let d of drones){
 d.age+=dt;d.cool-=dt;d.flash=max(0,d.flash-dt);d.hurt=max(0,d.hurt-dt);
 // Reposition in short legs, then coast. No continuous correction against player input.
 d.planIn-=dt;
 if(d.planIn<=0){
 d.planIn=1.75+.25*sin(d.age*1.6);d.leg++;
 let offset=104+14*sin(d.leg*1.9);
 if(m.x+d.side*offset<22||m.x+d.side*offset>490)d.side*=-1;
 d.gx=clamp(m.x+d.side*offset,22,490);
 d.gy=clamp(m.y-77+10*cos(d.leg*2),58,179);
 if(rival?.hp>0&&abs(d.gx-rival.x)<68&&abs(d.gy-rival.y)<42)d.gy=max(43,rival.y-56);
 for(let other of drones)if(d!==other&&abs(d.gx-other.gx)<49&&abs(d.gy-other.gy)<38){
 d.gx=clamp(d.gx+d.side*51,22,490);d.gy=max(43,d.gy-42)
 }
 }
 const dx=d.gx-d.x,dy=d.gy+5*cos(d.age*2.6)-d.y;
 const glide=min(1,dt*2.6,dt*61/max(.01,hypot(dx,dy)));
 d.x+=dx*glide;d.y+=dy*glide;
 if(d.cool>.72){
 d.tx+=clamp(m.x-d.tx,-dt*70,dt*70);
 d.ty+=clamp(m.y-31-d.ty,-dt*54,dt*54)
 }
 if(d.cool<=0){
 if(hypot(d.tx-d.x,d.ty-d.y)<147){
 shots.push({x:d.x,y:d.y+6,endX:d.tx,endY:d.ty,age:0,travel:.3,tint:'#5dfaff',damage:3});
 d.flash=.14;soundAt('droneping',.17,d.x,1.21)
 }
 d.cool=2.68
 }
 }
 if(!jet)return;
 let j=jet;
 if(j.warn>0){
 j.warn-=dt;
 if(j.warn<=0){passes++;soundAt('pass',.38,256,1.18)}
 }else{
 j.x+=j.dir*dt*(352+stage*15);
 if(!j.hit&&abs(j.x-m.x)<38&&abs(j.y-(m.y-39))<32){hurtMonster(m.x,j.y,9);j.hit=true}
 if(j.x>585||j.x< -73){
 jet=null;
 const delay=12+4*rand();
 if(passes<passLimit)queueAir('jet',delay);
 else if(!helicopterSent)queueAir('heli',delay)
 }
 }
}
function airTarget(x,y){
 if(menu)return null;
 let a=targetRival(x,y);
 if(a)return a;
 if(jet&&jet.warn<=0&&abs(jet.x-x)<31&&abs(jet.y-y)<16)return jet;
 return drones.find(d=>abs(d.x-x)<20&&abs(d.y-y)<19)
}
function airHit(q,x,y){
 if(q===rival){strikeRival(q,x,y);return}
 if(q===jet){jet=null;score+=12500;airBreak();popup(clamp(x-20,6,458),max(y-18,55),'+12500');burst(x,y,'steel',30);soundAt('breakaway',.37,x,1.28);return}
 q.hp=max(0,q.hp-cast[selected].attack);q.hurt=.21;
 if(!q.hp){drones=drones.filter(d=>d!==q);score+=4500;dropItem('meal',q.x,q.y,.36);burst(x,y,'steel',10);soundAt('panel',.43,x,1.4)}
}
function drawAir(){
 for(let d of drones){
 let alert=(d.cool<.72&&hypot(d.tx-d.x,d.ty-d.y)<147)||d.flash>0;
 let reach=min(1,153/max(.01,hypot(d.tx-d.x,d.ty-d.y)));
 let beamX=mix(d.x,d.tx,reach),beamY=mix(d.y,d.ty,reach);
 let g=c.createLinearGradient(d.x,d.y+7,beamX,beamY);
 g.addColorStop(0,alert?'#fc62558f':'#9af9ffa6');g.addColorStop(1,alert?'#fc474220':'#80f6ff19');
 let a=atan2(d.ty-d.y,d.tx-d.x),dx=-sin(a)*19,dy=cos(a)*19;
 poly(g,d.x-2,d.y+7,beamX-dx,beamY-dy,beamX+dx,beamY+dy,d.x+2,d.y+7);
 glow(beamX,beamY,21,alert?red:cyan,.24);
 local(d.x,d.y+(d.hurt?sin(d.hurt*25)*3:0),sin(d.age*4)*.09,()=>{
 if(d.x>actor.x)c.scale(-1,1);
 c.drawImage(art.air,328,720,598,490,-11,-9,22,18);
 glow(0,6,8,alert?red:cyan,.74)
 });
 gauge(d.x-10,d.y-15,20,2.5,d.hp/4,d.hp/4,cyan,4)
 }
 drawRival();
 if(jet&&jet.warn<=0){
 local(jet.x,jet.y,0,()=>{
 c.scale(jet.dir,1);
 for(let i=0;i<4;i++)rect(-97+11*i,1.7*i-2,76-9*i,.73,i%2?'#67faffab':'#ff52557e');
 glow(-40,1,21,'#1fe2ff',.68);c.drawImage(art.air,0,163,1254,326,-41,-13,82,22)
 })
 }
}
function jetCue(){
 if(!jet||jet.warn<=0||knockout)return;
 let d=jet.dir,y=jet.y,x=d>0?10:502;
 c.save();c.globalAlpha=.64+.36*cos(19*jet.warn);
 local(x,y,0,()=>{
 c.scale(d,1);glow(9,0,33,'#ff1009',.68);
 for(let k=0;k<3;k++){
 let dx=k*9;
 poly('#a60012',dx-2,-11,dx+6,-11,dx+16,0,dx+6,11,dx-2,11,dx+6,0);
 poly('#ff3020',dx,-9,dx+5,-9,dx+14,0,dx+5,9,dx,9,dx+8,0);
 drawLine(dx+5,-9,dx+14,0,cream,1);drawLine(dx+14,0,dx+5,9,cream,1)
 }
 });
 c.restore();
 let u=d>0?26:486;rect(u-19,y+13,38,10,'#240615eb');
 lettering('JET '+(passes+1)+'/'+passLimit,u,y+20,6.6,white,800,'monospace','center')
}

let drops=[],rewards=[];
function prize(x,y,str,color,safe=true){
 rewards.push({x:clamp(x,32,480),y:clamp(y,57,235),str,color,t:0});
 if(safe){soundAt('chime',.16,x,1.45,.045);soundAt('chime',.105,x,1.84,.115)}
}
function showRewards(){
 for(let a of rewards){
 let r=8+smooth(a.t*3)*19;
 c.save();c.globalAlpha=clamp((.93-a.t)*4,0,1);
 if(a.t<.38){
 for(let i=0;i<8;i++){
 let q=i*PI*.25+a.t;
 const x=a.x+cos(q)*r,y=a.y+sin(q)*r;
 rect(x-2,y,4,.88,a.color);rect(x,y-2,.88,4,cream)
 }}
 let y=a.y-16-18*smooth(a.t*1.63);
 type(a.str,a.x,y,a.color,1+.2*sin(PI*clamp(a.t/.26,0,1)),.5,true);c.restore()
 }
}

function dropItem(kind,x,y,floatFor=0){
 if(menu)return;
 let food=(F(x)+stage)%3;
 drops.push({kind,food,x,y,age:0,floatFor,vx:sin(x)*34,vy:-47,ground:false,ttl:10+floatFor})
}
function itemIcon(d){
 let food=d.kind==='meal',col=food?'#b3ff67':d.kind==='cash'?gold:red;
 glow(0,0,13,col,.46);dot(0,0,6,6,'#10141d');
 if(!food){lettering(d.kind==='cash'?'$':'ϟ',0,3.7,10,col,900,'Arial','center');return}
 if(d.food===0){
 dot(-1.45,.55,2.74,3.55,'#f63729');dot(1.45,.55,2.74,3.55,'#ff5940');dot(-1.7,-.85,.86,.92,cream);
 drawLine(0,-2,1,-5,'#acff62',1.25);dot(2,-4,1.7,.9,'#86dd51')
 }else if(d.food===1){
 dot(0,-1.8,4.8,2.9,'#f5a547');rect(-5,-.4,10,1.4,'#ce4a24');rect(-5,1,10,1,'#92d737');rect(-4.5,2,9,1.7,'#eaa54b');
 for(let k=-1;k<=1;k++)rect(k*2,-3,.7,.6,cream)
 }else{rect(-3,-4,6,9,white);rect(-3,-1.5,6,4,'#46a7ee');rect(-2,-5,5,1,gold);rect(-1,-.5,2,2,white)}
}
function lootStep(dt,k){
 const m=actor;
 for(let a of rewards)a.t+=dt;
 rewards=rewards.filter(a=>a.t<.94);
 for(let d of drops){
 d.age+=dt;
 if(d.age>d.floatFor&&!d.ground){
 d.vy+=dt*282;d.x=clamp(d.x+d.vx*dt,8,504);d.y+=d.vy*dt;
 if(d.y>G-6){d.y=G-6;d.ground=true;d.land=d.age;d.vx=0;soundAt('clatter2',.063,d.x,1.7)}
 }
 }
 drops=drops.filter(d=>d.age<d.ttl);
 if(m.bite){
 let d=m.bite;d.t+=dt;
 if(d.t>=.29&&!d.used){d.used=true;treat({item:'meal'},m.x,m.y);burst(m.x+m.dir*25,m.y-53,'paper',4,.26)}
 if(d.t>.54)m.bite=null
 return
 }
 if(menu||!k.attack||m.attack>0||m.cool>.015)return;
 let point=resolveStrike(m,m.aim);
 let d=drops.find(d=>d.age>.14&&(hypot(d.x-m.x-point.x,d.y-m.y-point.y)<23||d.ground&&m.y>=G-7&&abs(m.x-d.x)<29));
 if(!d)return;
 drops=drops.filter(v=>v!==d);
 if(d.kind==='meal'){
 d.t=0;d.ox=clamp((d.x-m.x)*m.dir,-24,49);d.oy=d.y-m.y;
 m.bite=d;m.extend=0;m.attack=0;m.low=false;m.look=m.dir;m.gaze=.3
 }else{treat({item:d.kind},d.x,d.y);m.cool=.2}
}
function snackHand(m,base,id){
 let d=m.bite,u=smooth(d.t/.28),rest=smooth((d.t-.32)/.22);
 let mouth=pt([29,36,38][id],[-57,-62,-48][id]);
 if(id===2&&!m.climb)mouth.y=-33;
 let h=lerp(pt(d.ox,d.oy),mouth,u);h.y-=sin(u*PI)*10;
 d.hand=h;
 return [lerp(pt(h.x-7,h.y+5),base,rest),-1.2*u*(1-rest),false]
}
function drawLoot(){
 for(let d of drops){
 let dy=sin(d.age*5)*1.45-4*sin(PI*min(1,d.age/.25))-(d.ground?6*sin(PI*min(1,(d.age-d.land)/.27)):0);
 if(d.ttl-d.age<1.5&&sin(d.age*22)>0)continue;
 local(d.x,d.y+dy,0,()=>{let pop=1+.5*sin(PI*min(1,d.age/.24));c.scale(pop,pop);itemIcon(d);if(hypot(actor.x-d.x,actor.y-29-d.y)<69)lettering('X',0,-8,6,cream,900,'monospace','center')})
 }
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
 float y=p.y-244.;
 float pool=smoothstep(.25,.78,noise(vec3(p.x*.034,y*.24,1.35)));
 float ripple=sin(p.x*.09+y*1.1+tm*1.8)*wet*pool*.55;
 vec2 ref=vec2(p.x+ripple,1.*dim.y-228.+y*1.55+ripple)/dim;
 vec2 blur=vec2(.0018,.008+y*.00061);
 vec3 mirror=texture2D(env,ref).rgb*.28;
 mirror+=.18*(texture2D(env,ref+blur).rgb+texture2D(env,ref-blur).rgb);
 mirror+=.18*(texture2D(env,ref+vec2(-blur.x,blur.y)*2.).rgb+texture2D(env,ref-vec2(-blur.x,blur.y)*2.).rgb);
 rgb+=mirror*(.045+wet*.30)*(.52+.48*pool);
 n=normalize(vec3(ripple*.04,-.7,.58));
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
 spec+=rad*(.064+.31*sheen+road*(.021+.09*wet));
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
function sources(){
 lights=[];fires=[];
 if(knockout||actor.guard>.26)rescueLights();
 for(let d of drones)light(d.tx,d.ty,42,1.42,[.27,.92,1]);
 for(let b of blocks){
 if(b.dead)fires.push([b.x+b.w*.65,BASE-6,.52]);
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
 if(b.fall&&b.rows-m.row<=b.crushed)continue;
 let x=b.x+m.x,y=b.y+m.y+b.off+6;
 if(y>BASE||m.level<2||(m.row+m.col+b.id)%3===1)continue;
 fires.push([x,y,.38+sin(j)*.07]);light(x,y-8,43,1.29+.23*cos(sceneT*19),[1,.29,.025])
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
 if(audioBus)audioBus.gain.setTargetAtTime(silent||paused?0:.89,audioCtx.currentTime,.016);

 mixScore();
 if(rainGain)rainGain.gain.setTargetAtTime(silent||paused?0:intro?(musicMuted?.82:.41):rain*(duck>0?.39:.73),audioCtx.currentTime,.12);
 if(menu||intro||guide){
 scene.cameras.main.setScroll(0,0);
 begin(uiTex.getContext());
 if(guide)fieldGuide();else if(edition)frontEdition();else if(intro)opening();else selection();
 uiTex.refresh();return
 }
 begin(envTex.getContext());cityBackdrop();mist(0);birdsDraw();street();drawCity();sources();
 for(let [x,y] of fires){
 for(let z=0;z<9;z++){let a=(sceneT*20+z*9)%33;rect(x+sin(z*45+a*.1)*7,y-a,.6,1.5,z%2?gold:red)}
 if(game?.renderer.type===Phaser.CANVAS){glow(x,y-7,31,'#ff641f',.8);for(let j=0;j<9;j++)dot(x+sin(j+sceneT*6)*3,y-j*2,9-j,3,j<3?gold:red)}
 }
 for(let a of cars)vehicle(a);grass();
 const redrawNormals=reliefDirty||blocks.some(b=>b.fall&&!b.dead);
 if(redrawNormals){begin(normTex.getContext());drawCity(true);normTex.refresh();reliefDirty=false}
 begin(liveTex.getContext());for(let p of people)civilian(p);curbProps();
 for(let o of flyers)rotorcraft(o);drawAir();
 if(knockout||actor.guard>.26)rescueBack();
 dot(actor.x,G,32,3,'#02070cd9');
 local(actor.x,actor.y,actor.hurt*.24*actor.dir,()=>{c.scale(actor.dir,1);beast(selected,sceneT,actor)});

 streetDust();debris();
 if(!knockout){drawLoot();combatFX()}
 else drawCage();
 if(actor.focus&&!menu&&!paused&&!roundEnd){
 let a=actor.attack>0&&actor.contact?actor.contact:resolveStrike(actor,actor.aim),x=actor.x+a.x,y=actor.y+a.y;
 for(let i of [-1,1])for(let j of [-1,1]){
 drawLine(x+i*6,y+j*6,x+i*2,y+j*6,'#ffd697',.8);drawLine(x+i*6,y+j*6,x+i*6,y+j*2,'#ffd697',.8)}
 }
 if(!menu&&score>=1500&&actor.extend>.72&&(!frontPage||actor.wall)){
 if(!frontPage)frontPage=sheet(640,360);let g=frontPage.getContext('2d');
 for(let tex of [envTex,liveTex])g.drawImage(tex.canvas,clamp(R(actor.x-121),0,W-248)*2,clamp(R(actor.y-108),0,H-139)*2,496,278,0,0,640,360)
 }
 begin(uiTex.getContext());if(!knockout)markers();hud();
 let cam=scene.cameras.main;cam.setScroll(R(sin(sceneT*87)*shake*.75),R(cos(sceneT*119)*shake*.9));
 for(let tex of [envTex,liveTex,uiTex])tex.refresh()
}

function lettering(text,x,y,size,col,bold=750,font='Arial',align='left'){
 c.fillStyle=col;c.font=bold+' '+size+'px '+font;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(text,x,y)
}
function smooth(v){v=clamp(v,0,1);return v*v*(3-2*v)}

// All damage is painted into a building-specific copy of the original art.
// The same relief map, geometry and lighting then follow every collapsing floor.
function rubbleRandom(n){
 return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
function fracture(b,t,wx,wy){
 const prior=c,u=b.w*.25,v=b.rowH*.5,bottom=b.y-b.top+t.y,open=t.level===2;
 const roll=rubbleRandom(27147+b.id*758+t.col*53+t.row*9854);
 if(!b.skin){
 b.skin=sheet(b.facade.width,b.facade.height);
 b.skin.getContext('2d').drawImage(b.facade,0,0)
 }
 c=b.skin.getContext('2d');c.save();c.scale(S,S);c.translate(t.x,bottom);
 c.beginPath();c.rect(-u,-v,2*u,2*v);c.clip();
 const cx=t.strikeX*(open?.32:.82),cy=t.strikeY*(open?.27:.82);
 let material=wallType(b);
 const rim=material==='metal'?'#99adbc':material==='glass'?'#79d7e4':'#d29873';
 const shade=material==='metal'?'#3a4863':material==='glass'?'#305061':'#6d4844';
 const light=neonHue[b.id]||'#ffa352';
 // Fractures fork outwards in unequal segments. No tint is applied to unbroken brick.
 const fissure=(x,y,a,d,k)=>{
 for(let j=0;j<k;j++){
 let theta=a+(roll()-.5)*1.15,tx=x+cos(theta)*d,ty=y+sin(theta)*d;
 drawLine(x,y+.65,tx,ty+.65,rim+'aa',.62);
 drawLine(x,y,tx,ty,'#060810',.45+(k-j)*.19);
 if(j===2&&roll()>.28)fissure(tx,ty,a+(roll()>.5?1:-1),d*.56,2);
 x=tx;y=ty
 }
 };
 for(let i=0;i<7;i++)fissure(t.strikeX,t.strikeY,i*.898+roll()*.53,2.5+roll()*1.9,3+F(roll()*5));
 const edge=[];
 for(let i=0;i<32;i++){
 const a=PI*i/16,r=.74+.28*roll();
 let x=cx+(open?u*.99:6.9)*r*cos(a),y=cy+(open?v:5.6)*r*sin(a);
 if(open){
 const p=max(abs(cos(a)),abs(sin(a)));
 x=cx+(x-cx)/p;y=cy+(y-cy)/p
 }
 edge.push([R(x*2)/2,R(y*2)/2])
 }
 function path(scale){
 c.beginPath();for(let [x,y] of edge)c.lineTo(cx+(x-cx)*scale,cy+(y-cy)*scale);c.closePath()
 }
 path(1);c.fillStyle='#110f17';c.fill();
 for(let i=0;i<32;i++){
 let [x,y]=edge[i],[xx,yy]=edge[(i+1)%32];
 let high=y>cy;
 drawLine(x,y,xx,yy,high?rim+'af':shade,.48+roll()*.94);
 if(roll()<.66)rect(x,y,1+roll()*2,.7,roll()<.45?shade:rim)
 }
 path(open?.91:.78);c.clip();
 let g=c.createLinearGradient(0,-v,0,v);g.addColorStop(0,'#020611');g.addColorStop(.73,'#171a26');g.addColorStop(1,'#463038');
 rect(-u,-v,u*2,v*2,g);
 if(open){
 // Recessed rear window, floor beams, broken partitions and hanging cable.
 let side=roll()<.5?1:-1;
 const win=side*u*.32;
 rect(win-5,-5,10,9,'#030613');rect(win-4,-4,8,7,'#2c3c50');
 rect(win-3.5,-3,7,5,light+'60');rect(win,-4,.85,7,ink);rect(win-4,-1,8,.7,ink);
 for(let j=0;j<3;j++){
 let px=-u+roll()*u*2;
 rect(px,-v,1.6,2*v,ink);rect(px+.3,-v,.4,2*v,'#716367')
 }
 rect(-u,v*.43,u*2,1,'#635057');rect(-u,v*.46,u*2,2,'#050818');
 for(let j=0;j<9;j++){
 const x=(roll()*2-1)*u,h=v*(.29+roll()*.51);
 drawLine(x,-v,x+roll()*3,-v+h,roll()<.5?'#4e4247':shade,roll()*1.45+.45)
 }
 let beam=side*(3+roll()*7);
 drawLine(-u,-beam,u,beam,'#060913',3.6);drawLine(-u,-beam-1.6,u,beam-1.6,shade,1.2);drawLine(-u,-beam-2,u,beam-2,rim,.39);
 c.beginPath();c.moveTo(-u,-v*.85);c.quadraticCurveTo(-u*.25,v*1.14,u*.66,-v);c.strokeStyle='#02040d';c.lineWidth=.95;c.stroke();
 for(let i=0;i<26;i++){
 let x=(roll()*2-1)*u,y=v*(.52+roll()*.48);
 rect(x,y,4,3,ink);rect(x,y,3.2,1.9,roll()<.48?shade:'#35313a');rect(x,y,3,.6,roll()<.5?rim:'#7e7172')
 }
 glow(-side*u*.28,v*.64,14,light,.56)
 }else{
 for(let j=0;j<10;j++)rect(cx+roll()*12-6,cy+roll()*9-4,1.2,1.1,roll()<.6?shade:ink)
 }
 c.restore();c=prior;b.norm=baseNormal(b.skin,2.4);
 // Chips inherit the local facade color and window detail.
 const out=t.col?1:-1;
 for(let i=0;i<(open?13:5);i++){
 let d=open?2.1+roll()*6:1.1+roll()*2.65;
 let x=t.x+cx+(roll()-.5)*u*(open?1.5:.5),y=bottom+cy+(roll()-.5)*v;
 fragments.push({b,sx:clamp(x-d*.5,0,b.w-d),sy:clamp(y-d*.4,0,b.high-d),d,x:b.x+x,y:b.top+y,t:0,vx:out*(19+roll()*81),vy:-roll()*90-12,a:roll(),spin:(roll()-.5)*15,rim,bounces:0})
 }
 dustAt(wx,wy,out,open?15:5,open?1.07:.55);
 if(open){
 // Debris moves out of the broken half, across the knuckles.
 for(let j=0;j<16;j++){
 let steel=j%5===1;
 bits.push({x:wx,y:wy+roll()*9-5,vx:out*(80+roll()*126),vy:-roll()*165+17,t:0,end:1.04,color:steel?'#8595ac':roll()<.5?'#803531':'#af6042',type:steel?'steel':'brick',r:steel?6:1.6+roll()*3.2,a:roll()*7,bounce:0})
 }
 }
}
function wallType(b){
 return [6,12,13,14].includes(b.id)?'metal':[2,10,16,18].includes(b.id)?'glass':'brick'
}
function dustAt(x,y,side,n,size){
 let roll=rubbleRandom(R(x*502+y*713+gameT*829));
 for(let i=0;i<n;i++)plumes.push({x,y,vx:(side||roll()*2-1)*(7+roll()*51),vy:-6-roll()*28,r:(5+roll()*10)*size,t:-roll()*.09,life:.26+roll()*.39})
}
function updateFracture(dt){
 for(let p of plumes){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.exp(-dt*3)}
 plumes=plumes.filter(p=>p.t<p.life);
 for(let p of fragments){
 p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=385*dt;p.a+=p.spin*dt;
 if(p.y>=BASE+1&&p.vy>0){
 if(p.bounces===0&&p.d>6.3&&p.t>.13)clatter(p.x,p.d);
 p.bounces++;p.y=BASE+1;p.vy*=-.27;p.vx*=.46;p.spin*=.56
 }
 }
 fragments=fragments.filter(p=>p.t<1.43&&p.bounces<3)
}
function streetDust(){
 for(let p of plumes)if(p.t>=0){
 const f=p.t/p.life,r=p.r*Math.sqrt(f);
 c.save();c.globalAlpha=(1-f)*.51;
 dot(p.x,p.y,r,r*.78,'#7b7473');dot(p.x-r*.15,p.y-r*.27,r*.85,r*.52,'#c4b19b');c.restore()
 }
 for(let p of fragments)local(p.x,p.y,p.a,()=>{
 let d=p.d;
 rect(-d*.5,-d*.38,d,d*.88,ink);rect(-d*.5,-d*.38,d,d*.78,p.rim);
 c.drawImage(p.b.facade,p.sx*S,p.sy*S,d*S,d*.65*S,-d*.5,-d*.38,d,d*.65)
 })
}
function rubble(b){
 if(!b.pile){
 const old=c,roll=rubbleRandom(b.id*114+98);
 b.pile=sheet(b.w*S,30*S);c=b.pile.getContext('2d');c.scale(S,S);
 for(let k=0;k<6;k++){
 let x=roll()*b.w,y=30-8-roll()*19;
 drawLine(x,30,x-8,y,ink,3);drawLine(x-1,30,x-9,y,'#886757',.85)
 }
 for(let i=0;i<120;i++){
 const w=2+roll()*10,x=roll()*b.w,h=w*(.35+roll()*.47),v=30-(1-i/120)*(9+sin(x*.14)*4+roll()*8);
 local(x,v,(roll()-.5)*1.75,()=>{
 rect(-.5,-.5,w+1,h+1,ink);
 c.drawImage(b.facade,roll()*(b.w-w)*S,roll()*(b.high-h)*S,w*S,h*S,0,0,w,h);
 rect(0,0,w,h,'#1514219f');rect(0,0,w,.65,roll()<.4?'#877568':'#644e42')
 })
 }
 c=old
 }
 blit(b.pile,b.x,BASE-30,b.w,30)
}

// Repeating painted mist banks move at distant and near skyline speeds.
const mistSheets=[];let titleFog;
function mist(title){
 if(!mistSheets.length)for(let j=0;j<2;j++){
 const layer=sheet(1024,230),g=layer.getContext('2d'),r=rubbleRandom(55788+j*337);
 for(let i=0;i<72;i++){
 let x=r()*1024,y=110+(r()-.5)*94+sin(x*.016)*21,w=57+137*r(),h=16+r()*58;
 for(let offset of [-1024,0,1024]){
 g.save();g.translate(x+offset,y);g.scale(w,h);
 let grad=g.createRadialGradient(0,0,.04,0,0,1);
 grad.addColorStop(0,j?'#86becc26':'#7b91b135');grad.addColorStop(1,'#4875a100');
 g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
 }
 }
 mistSheets.push(layer)
 }
 const old=c;
 if(title){
 titleFog??=sheet(W*S,H*S);
 begin(titleFog.getContext('2d'))
 }
 c.save();
 if(title){
 // The left sky is kept separate from the foreground portrait.
 c.beginPath();c.rect(0,0,310,242);c.clip()
 }
 mistSheets.forEach((img,i)=>{
 const phase=(sceneT*(i?3.8:1.55)+i*188)%512;
 c.globalAlpha=title?.18:i?.32:.2;
 for(let k of [phase-512,phase])blit(img,k,(title?52:86)+i*28+sin(sceneT*.12+i)*3,512,107)
 });
 c.restore();
 if(title){
 let g=c.createLinearGradient(126,0,289,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');
 c.globalCompositeOperation='destination-in';rect(0,0,W,H,g);c.globalCompositeOperation='source-over';
 c=old;blit(titleFog,0,0,W,H)
 }
}
function type(s,x,y,color=white,scale=1,align=0,strong=false){
 s=String(s);
 c.save();c.translate(R(x),R(y));c.scale(scale,scale);
 const width=s.length*(strong?7:6)-1;
 label(s,-R(align*width),0,color,1,strong?1:0,true);c.restore()
}
function medallion(x,y,txt,col){
 panel(x-6,y-6,13,13,ink,col);label(txt,x-2,y-3,ink)
}
function opening(){
 let artboard=art.crown,k=max(W/artboard.width,H/artboard.height);
 c.imageSmoothingQuality='high';
 blit(artboard,(W-artboard.width*k)/2,(H-artboard.height*k)/2,artboard.width*k,artboard.height*k);
 mist(1);
 let shade=c.createLinearGradient(0,0,167,0);
 shade.addColorStop(0,'#0009189b');shade.addColorStop(1,'#01041200');rect(0,0,310,H,shade);
 c.save();c.translate(25,57);c.scale(.71,.71);c.transform(1,-.065,-.16,1,0,0);
 const fill=['#fffce0','#fffbd2','#ffed8a','#ffd34e','#ff9b2c','#ff7028','#f44724'];
 for(let j=0;j<2;j++){
 let y=j*54,txt=['TOTAL','LOSS!'][j];
 for(let n=8;n>=0;n--)label(txt,0,y+n,n>5?'#080916':'#941c18',6,2);
 label(txt,0,y,fill,6,2)
 }
 c.restore();
 type('B L A C K   R A I N',78,133,'#ffdc9b',.78,.5,true);
 box(19,146,92,1,'#de4528');
 type(pad?'PRESS A TO START':'CONNECT CONTROLLER',88,224,cream,1.04,.5,true);
 if(!pad)type('PRESS ANY BUTTON',88,240,'#bfe4f8',.82,.5)
}
const lore=[
 ['SUMMIT IS BELIEVED TO BE THE LAST GIANT APE ON BLACK RIDGE.',
  'HE ANSWERS THE FOGHORNS. SOME NIGHTS THEY ANSWER BACK.'],
 ['RIPTIDE IS A DEEP-SEA LIZARD WHO SLEPT BENEATH COBALT QUAY.',
  'THEN A TUNNEL CREW DRILLED STRAIGHT INTO HER NEST.'],
 ['BAD PENNY IS A GIANT WOLVERINE FROM THE CINDER WORKS MINE.',
  'SHE WAS LAST SEEN RACING THE EXPRESS TRAIN. SHE WON.']
];
function selection(){
 blit(art.bay,0,0,512,288);rect(0,0,W,H,'#050a18a8');mist(0);
 type('TOTAL LOSS!',256,8,gold,.88,.5,true);
 type('SELECT YOUR MONSTER',256,24,cream,1.8,.5,true);
 for(let i=0;i<3;i++){
 let x=38+i*150,s=selected===i,color=cast[i].color,locked=!unlocked(i);
 local(x,49+(s?-3:2),0,()=>{
 const corners=[8,0,140,0,140,136,132,144,0,144,0,8];
 poly(s?color:'#586778',...corners);
 c.save();c.beginPath();c.moveTo(9,2);c.lineTo(138,2);c.lineTo(138,135);c.lineTo(131,142);c.lineTo(2,142);c.lineTo(2,9);c.closePath();c.clip();
 rect(0,0,140,144,'#091527');glow(72,55,91,color,s?.85:.46);
 for(let j=-20;j<160;j+=6)drawLine(j,100,j+55,0,'#03061126',2);
 if(locked)c.filter='grayscale(95%) brightness(65%)';
 mount(i,0,pt(64,63),144,i?125:140,-.045);
 c.filter='none';rect(0,99,140,47,'#050918ef');rect(0,99,140,1,s?color:'#5b6378');
 if(s){rect(5,6,24,13,color);label('1P',11,9,ink)}
 if(locked){rect(119,14,11,9,ink);rect(121,9,7,7,ink);rect(123,11,3,3,cream);rect(120,15,9,7,cream);rect(124,17,1,3,ink)}
 type(names[i],70,108,s?color:white,1.53,.5,true);
 type(locked?(i===1?'REACH BLOCK 02':'CLEAR SOUTH SHORE'):cast[i].trait,70,127,locked?'#9da9b6':cream,.94,.5);
 c.restore()
 })
 }
 type(lore[selected][0],256,204,cream,1.02,.5,true);
 type(lore[selected][1],256,218,'#c3d6e5',1.01,.5);
 type((nextLevel>1?'< ':'')+'BLOCK 0'+stage+'  /  '+level().name+(nextLevel<progress.top?' >':''),256,237,'#a2e5ff',1.13,.5,true);
 if(!pad)type('CONNECT CONTROLLER TO PLAY',256,260,cream,1.1,.5,true);
 else{
 type('< > MONSTER',23,263,cream);
 type('LB / RB BLOCK',108,263,cream);
 medallion(215,266,'X','#8bbfff');type('GUIDE',228,263,cream);
 if(unlocked(selected)){medallion(295,266,'Y',gold);type('REVIVE DRILL',308,263,cream)}
 medallion(424,266,'A',unlocked(selected)?'#84e076':'#667181');
 type(unlocked(selected)?'PLAY':'LOCKED',437,263,cream)
 }
}
function hud(){
 if(roundEnd){story();return}
 if(knockout){if(paused)pausePanel();else rescueHUD();return}
 const h=cast[selected],a=rival;
 c.save();
 const shade=c.createLinearGradient(0,0,0,49);
 shade.addColorStop(0,'#010713f2');shade.addColorStop(1,'#07122300');rect(0,0,W,49,shade);
 if(actor.y<108)c.globalAlpha=.36+.53*smooth((actor.y-70)/38);
 poly(h.color,10,7,43,7,43,32,37,38,10,38);
 c.save();c.beginPath();c.rect(11,8,31,29);c.clip();
 rect(11,8,31,29,'#121928');mount(selected,0,pt(23,24),38,36);c.restore();
 type(names[selected],48,9,cream,1.2,0,true);
 type(actor.hp,159,10,h.color,1,1,true);
 gauge(48,22,111,7,actor.hp/h.hp,actor.trail/h.hp,h.color,13);
 rect(48,22,111*actor.hp/h.hp,1,'#fff8cb97');
 let d=level(),earned=side>=d.need;
 type(earned?'BONUS +30000':d.bonus.toUpperCase()+' '+side+'/'+d.need,48,33,earned?gold:'#bbd1de',.78);
 type('DAMAGE',256,7,'#ffab5a',.86,.5,true);
 type(String(score).padStart(8,'0'),256,18,['#fffce8','#fffbd3','#fff6b4','#ffdf74','#ffc24b','#ffb22c','#ff8b26'],1.65,.5,true);
 type('BLOCK 0'+stage,501,8,'#a2eaff',.9,1,true);
 type(d.name,501,20,cream,1.24,1,true);
 if(a?.hp&&a.phase!=='waiting'&&blocks.some(b=>!b.fall)){
 let alert=['lock','burst'].includes(a.phase);
 type(a.name,198,35,a.tint,.86,0,true);
 type(alert?'DODGE':a.phase==='open'?'OPEN':a.phase==='arrival'?'INBOUND':a.hp+' HP',315,35,alert?red:white,.86,1,true);
 gauge(198,44,117,4,a.hp/a.full,a.trail/a.full,a.tint,a.full)
 }
 c.restore();
 if(streak>2&&chain>0){type(streak+'X',12,46,gold,1.4,0,true);rect(12,58,27*chain/1.16,1.3,gold)}
 showRewards();jetCue();
 for(let p of pops)type(p.str.replaceAll(',',''),p.x,p.y-6-p.t*28,gold,.9,.5,true);
 if(actor.hurt>0){
 let q=c.createRadialGradient(256,144,130,256,144,295);q.addColorStop(0,'#ff090000');q.addColorStop(1,'#ff1408aa');
 c.save();c.globalAlpha=actor.hurt*1.55;rect(0,0,W,H,q);c.restore()
 }
 if(paused)pausePanel()
}
function pausePanel(){
 const h=cast[selected];
 rect(0,0,W,H,'#010711cf');
 type(pad?'PAUSED':'CONTROLLER LOST',256,87,cream,2.45,.5,true);
 type(level().name+'   /   '+String(score).padStart(8,'0'),256,121,h.color,1.2,.5);
 if(knockout){
 type('D-PAD OR LEFT STICK',256,146,white,1,.5);
 type('MATCH THE ARROWS TO REVIVE',256,161,white,1,.5)
 }else{
 type('MOVE / CLIMB     LEFT STICK',256,146,white,1,.5);
 type('AIM             RIGHT STICK',256,161,white,1,.5);
 type('A  JUMP    X  HIT    Y  ROAR',256,176,white,1,.5)
 }
 type((knockout?'':'X  FIELD GUIDE     ')+'R3  MUSIC  '+(musicMuted?'OFF':'ON'),256,192,cyan,1,.5);
 type(pad?(knockout?'START  RESUME':'START  RESUME     B  MENU'):'RECONNECT AND PRESS START',256,213,gold,1.16,.5,true)
}

// The clock runs in real, unpaused seconds from touchdown, independent of the physics cap.
const rescueLimit=5, cageImpact=.58, firstBolt=.88, lastBolt=1.17;
function endedRescue(){return knockout?.phase==='over'||knockout?.phase==='clear'}
function startRescue(landed){
 const m=actor;
 const code=[];
 for(let i=0;i<min(6,4+(m.revivals||0));i++){
  const choices=[0,1,2,3].filter(d=>d!==code[i-1]);
  code.push(choices[F(Math.random()*choices.length)])
 }
 // Knock back towards the stage when there would be no room to land at the edge.
 const goal=clamp(m.x-(landed?0:12*m.dir),76,W-76);
 knockout={phase:'fall',time:0,fromX:m.x,fromY:m.y,goal,
  landed,flight:landed?.16:max(.38,Math.sqrt(max(0,G-m.y)/340)),code,matched:0,miss:0,beat:0};
 Object.assign(m,{wall:null,roof:null,bite:null,contact:null,lock:null,panic:0,
  walk:0,attack:0,wind:0,extend:0,roar:.82,turnT:0,turnDelay:0,focus:false,
  vx:0,vy:0,sweep:0,look:m.dir,air:m.y<G,climb:false,hurt:0,fold:0});
 shots=[];splashes=[];shake=4;alertUntil=0;
 soundAt(['grunt','hiss','snort'][selected],.46,m.x,.68,.08,true);ui()
}
function drill(){
 if(!menu||intro||!pad||!unlocked(selected))return;
 stopCues();menu=false;paused=unplugged=false;init(nextLevel);
 actor.x=256;actor.y=G-78;actor.air=true;
 hurtMonster(actor.x,actor.y-25,actor.hp);knockout.practice=true
}
function leaveRescue(retry){
 if(!endedRescue())return;
 const practice=knockout.practice;
 if(!practice){nextLevel=stage;lifeRatio=1;carryLevel=0}
 paused=unplugged=false;stopCues();
 if(!retry){menu=true;choose(selected);return}
 if(practice){menu=true;drill();return}
 init(nextLevel);ui()
}
// A held direction can't fill a slot twice. Overlapping diagonals don't count.
function rescueDirection(b,x,y){
 const d=[12,15,13,14].map(b);
 if(d.some(Boolean))return d.filter(Boolean).length===1?d.indexOf(true):-2;
 if(max(abs(x),abs(y))<.38)return -1;
 if(max(abs(x),abs(y))<.56||abs(abs(x)-abs(y))<.13)return -2;
 return abs(x)>abs(y)?(x>0?1:3):(y>0?2:0)
}
function rescueStep(dt,k,realDt){
 const r=knockout,m=actor,x=m.x;
 social(dt);updateObjects(dt);
 const prev=r.time;
 r.time+=r.phase==='code'?realDt:dt;
 const t=r.time;
 function phase(name){r.phase=name;r.time=0;ui()}
 if(r.phase==='fall'){
  const f=clamp(t/r.flight,0,1);
  m.x=mix(r.fromX,r.goal,smooth(f));
  m.y=mix(r.fromY,G,f*f)-sin(PI*f)*(r.landed?0:9);
  m.fold=smooth((f-.22)/.78);m.roar=.82*(1-f);
  m.gaze=-.46+f*1.24;m.flare=max(0,m.flare-dt);
  if(f===1){
   m.air=false;m.y=G;m.trail=0;
   if(!r.landed){shake=4.4;dustAt(m.x,G,0,14,1.2);soundAt('mass',.53,m.x,.88)}
   soundAt('pulse',1.08,m.x,.92,.1);phase('code')
  }
  return
 }
 if(r.phase==='code'){
  r.miss=max(0,r.miss-realDt);
  m.fold=1;m.gaze=.68+sin(t*3)*.09;
  if(t+1e-9>=rescueLimit){
   phase('cage');soundAt('flex',.26,x,1.42,0,true);return
  }
  const beat=F(1.06*t+.102*t*t);
  if(beat>r.beat){r.beat=beat;soundAt('pulse',1.25,x,.99+t*.064)}
  const dir=k.rescueTap;
  if(!(dir>=0))return;
  if(dir!==r.code[r.matched]){
   r.matched=0;r.miss=.31;soundAt('chime',.29,x,.48);soundAt('chime',.23,x,.37,.06);return
  }
  r.miss=0;
  soundAt('chime',.29,x,[.77,.91,1.03,1.16,1.37,1.54][r.matched]);
  if(++r.matched===r.code.length){
   phase('rise');m.revivals=(m.revivals||0)+1;
   m.hp=m.trail=R(cast[selected].hp*.35);
   soundAt('win',.36,x,1.29);sfx('claw');shake=2.1
  }
  return
 }
 if(r.phase==='rise'){
  m.fold=1-smooth(t/.48);m.gaze=.66*m.fold-.47*sin(t/.74*PI);
  m.roar=clamp(1-t/.75,0,1);
  if(t>=.75){
   if(r.practice){phase('clear');return}
   knockout=null;m.guard=2;m.release=.16;m.cool=0;duck=0;ui()
  }
  return
 }
 if(r.phase==='cage'){
  if(prev<cageImpact&&t>=cageImpact){
   shake=6;
   soundAt('lockdown',.83,x,.93,0,true);soundAt('mass',.64,x,.82);
   for(let s of [-1,1])dustAt(x+s*53,G,s,12,1.2)
  }
  for(let p of [firstBolt,lastBolt])if(prev<p&&t>=p){
   let side=p===firstBolt?-1:1,px=x+side*62;
   shake=2.4;burst(px,G+2,'spark',12,.61);
   soundAt('deadbolt',.53,px,side<0?1.18:.97);
   soundAt('panel',.28,px,side<0?.95:.72,.045,true)
  }
  if(t>=1.61)phase('over')
 }
}

// Two drawing passes put the monster behind the front bars and in front of the back wall.
function cageTime(){return knockout?.phase==='over'?2:knockout?.phase==='cage'?knockout.time:-1}
function cageBase(t){
 const flight=clamp(t/cageImpact,0,1),hit=max(0,t-cageImpact);
 return R(G+5-257*(1-flight*flight)-sin(PI*clamp(hit/.17,0,1))*5)
}
function rescueLights(){
 const x=actor.x,t=cageTime();
 if(!knockout||['rise','clear'].includes(knockout.phase)){
  light(x,actor.y-26,81,1.48+.5*sin(sceneT*12),[.18,1,.84]);return
 }
 if(t<0){light(x,G-40,89,1.6+.51*sin(sceneT*8),[1,.23,.13]);return}
 const y=cageBase(t)-73;
 light(x-57,y,77,1.4+.57*sin(sceneT*8),[1,.09,.03]);
 light(x+57,y,77,1.4-.57*sin(sceneT*8),[.07,.47,1])
}
function rescueBack(){
 const m=actor,r=knockout,t=cageTime();
 if(!r||r.phase==='rise'||r.phase==='clear'){
  const f=r?.phase==='rise'?r.time/.75:1;
  glow(m.x,m.y-39,74,cyan,r?.phase==='clear'?.24:.19+.1*cos(sceneT*11));
  c.save();c.globalAlpha=r?.phase==='clear'?.31:r?1-f:.35*min(1,m.guard);
  for(let j=0;j<23;j++){
   const h=(sceneT*54+37*j)%102;
   rect(m.x+sin(j*21)*40,m.y-h,1,2+j%6,cyan)
  }
  if(f<1){c.strokeStyle=cyan;c.lineWidth=2.2*(1-f);c.beginPath();c.ellipse(m.x,G,28+92*f,5+17*f,0,0,2*PI);c.stroke()}
  c.restore();return
 }
 const x=m.x;
 const beam=c.createLinearGradient(x,46,x,G);
 beam.addColorStop(0,'#a9ddff00');beam.addColorStop(1,t<0?'#ffd1a337':'#a9efff48');
 poly(beam,x-72,G,x-13,17,x+13,17,x+72,G);
 dot(x,G+1,70,8,t<0?'#ff64302b':'#071020c6');
 if(t<0){
  for(let d of [-1,1])local(x+d*65,G+1,0,()=>{
   c.scale(d,1);for(let i=0;i<3;i++)poly(i===0?gold:'#fa503c',i*6,-4,i*6+3,-4,i*6,0,i*6+3,4,i*6,4,i*6-4,0)
  });
  return
 }
 at(x,cageBase(t),()=>{
  rect(-62,-77,124,71,'#050c17c7');
  for(let i=-55;i<=55;i+=10)rect(i,-76,2,68,'#4d6578');
  for(let d of [-1,1])drawLine(59*d,-73,-59*d,-8,'#3a4d5f',4);
  rect(-61,-10,122,6,'#162638');rect(-61,-10,122,1,'#a0b9c8')
 })
}
function drawCage(){
 const t=cageTime();if(t<0)return;
 const y=cageBase(t);
 at(actor.x,y,()=>{
  function girder(x,y,w,h){
   rect(x-1,y-1,w+2,h+2,'#050914');
   rect(x,y,w,h,'#233042');rect(x,y,w,h*.53,'#526577');
   rect(x,y,w,1,'#ccedf1');rect(x,y+h-2,w,1,'#111c30');
   for(let j=x+3;j<x+w-1;j+=8){rect(j,y+1,2,2,'#16202e');rect(j,y+1,1,1,'#d7ecf9')}
  }
  for(let i=-4;i<=4;i++){
   let x=i*13;
   rect(x-2,-68,4,65,'#080e1c');rect(x-1,-68,2.3,63,'#4a5d74');rect(x-1,-68,.94,63,'#afcfe3');
   rect(x-1,-64,1,13,i<0?'#ff9d7c':'#6ed4ff');
   for(let k of [-66,-10]){rect(x-3,k,6,5,ink);rect(x-2,k,4,4,'#62768b');rect(x-2,k,4,1,'#b0cdd9')}
  }
  girder(-64,-74,128,8);girder(-66,-6,132,8);
  for(let d of [-1,1])local(0,0,0,()=>{
   c.scale(d,1);
   const bolt=d<0?firstBolt:lastBolt,lock=smooth((t-bolt+.13)/.13),lit=.53+.43*d*sin(sceneT*8);
   if(t<.76){
    drawLine(38,-76,30,-260,'#0d1520',2.6);drawLine(38,-76,30,-260,'#91a1b2',.8)
   }
   girder(32,-78,12,4);
   rect(57,-71,9,68,ink);rect(58,-70,6,65,'#4c6578');rect(59,-67,2,53,'#b0d0dd');rect(62,-66,1,54,'#101d32');
   girder(55,-75,13,16);
   for(let k of [-70,-5])for(let j=0;j<6;j++){
    const u=46-j*7;poly('#ecad35',u,k,u+4,k,u+1,k+4,u-3,k+4)
   }
   const lamp=d<0?'#ff4128':'#43bcff';
   rect(51,-80,10,6,ink);rect(52,-79,8,4,lamp);rect(53,-79,4,1,white);
   glow(56,-77,18,lamp,lit);
   // A piston sinks into each foot, lighting its indicator as the bolt seats.
   rect(61,-27+lock*8,5,19,'#8299b1');rect(62,-27+lock*8,1,19,cream);
   girder(58,-29+lock*8,11,5);girder(54,-15,16,16);girder(50,-2,23,6);
   for(let j=0;j<2;j++)rect(56+j*9,-12,3,6,ink);
   local(62,-9,lock*PI,()=>{dot(0,0,4,4,ink);dot(0,0,3,3,'#acbcc8');rect(-2,-.7,4,1.4,ink)});
   rect(57,-3,11,2,lock===1?red:gold);
   if(t>=bolt&&t<bolt+.21)glow(63,0,25,gold,.92*(1-(t-bolt)/.21))
  });
  girder(-19,-77,38,13);rect(-17,-75,34,9,ink);type('MT-0'+stage,0,-74,cream,.93,.5,true)
 })
}
function rescueArrow(x,y,dir,state,miss){
 const done=state<0,now=state===0;
 const col=done?cyan:now?(miss?red:gold):'#a9c0ce';
 const bounce=now?1.6*sin(sceneT*8):0;
 if(now||done)glow(x,y,26,col,now?.29:.15);
 local(x,y-bounce,0,()=>{
  const frame=(s,q)=>poly(q,-s+4,-s,s,-s,s,s-4,s-4,s,-s,s,-s,-s+4);
  frame(17,ink);frame(16,col);frame(14,done?'#064a49':now?(miss?'#681c32':'#59351b'):'#132236');
  local(0,0,dir*PI/2,()=>{
   poly(col,0,-11,11,0,5,0,5,10,-5,10,-5,0,-11,0);
   poly(done?'#c8fff4':now?'#fff7d1':'#d9e8ee',0,-11,11,0,6,-1,0,-7,-6,-1,-11,0)
  });
  if(done){rect(-9,12,18,1,cyan);rect(-4,12,8,1,white)}
  if(now)poly(col,-6,20,0,16,6,20,0,18)
 })
}
function rescueHUD(){
 const r=knockout,t=r.time,code=r.phase==='code',success=r.phase==='clear'||r.phase==='rise';
 const danger=code&&(r.miss>0||t>3.5),tone=success?cyan:danger||!code?red:gold;
 const fade=c.createLinearGradient(0,0,0,255);
 fade.addColorStop(0,'#030917f7');fade.addColorStop(.49,'#060d1ecb');fade.addColorStop(.76,'#060e1a36');fade.addColorStop(1,'#0a0d1400');
 rect(0,0,W,255,fade);
 const v=c.createRadialGradient(actor.x,218,53,actor.x,218,310);
 v.addColorStop(0,'#02061200');v.addColorStop(1,'#03040a93');rect(0,0,W,H,v);
 const tag=r.practice?'REVIVE DRILL':'BLOCK 0'+stage+'  /  '+level().name;
 type(tag,256,13,'#b9deec',1,.5,true);
 if(r.phase==='fall')return;
 if(code){
  const left=max(0,rescueLimit-t);
  type('MONSTER DOWN',256,32,['#fffce9','#fffce9','#ffebbb','#ffdbae','#ffae71','#ff725c','#ff5341'],2.26,.5,true);
  const start=256-(r.code.length-1)*20;
  for(let i=0;i<r.code.length;i++)rescueArrow(start+i*40,82,r.code[i],i-r.matched,r.miss>0);
  const width=194,leftX=256-width/2-17;
  rect(leftX-2,113,width+4,9,ink);rect(leftX,115,width,5,'#60283b');
  rect(leftX,115,width*left/rescueLimit,5,tone);rect(leftX,115,width*left/rescueLimit,1,cream);
  for(let j=1;j<5;j++)rect(leftX+j*width/5,115,1,5,ink);
  type((Math.ceil(left*10-1e-8)/10).toFixed(1)+'S',373,113,tone,1.3,1,true);
  type(r.miss?'MISSED!  START THE CODE AGAIN':'MATCH THE ARROWS TO REVIVE',256,133,r.miss?red:cream,1.11,.5,true);
  type('D-PAD  /  LEFT STICK',256,148,'#acd6ec',.95,.5);
  return
 }
 if(r.phase==='cage'){
  if(t>lastBolt)type('LOCKED DOWN',256,50,red,1.65,.5,true);
  return
 }
 const word=success?'REVIVED!':'GAME OVER';
 const letters=success?['#fdfffd','#e5fff9','#acfff7','#73fff2','#53f2e9','#20e1c8','#16baa6']:
  ['#fffbe5','#fff2cc','#ffd58d','#ffae5e','#ff7e45','#ff5537','#d82a38'];
 const y=39+R(3*(1-smooth(t/.25)));
 for(let i=4;i>0;i--)type(word,256,y+i,ink,3,.5,true);
 type(word,256,y,letters,3,.5,true);
 type(names[selected]+(success?'  /  +'+actor.hp+' HP':'  IN CUSTODY'),256,77,success?cyan:gold,1.23,.5,true);
 if(!success&&!r.practice)type('DAMAGE   '+String(score).padStart(8,'0'),256,96,cream,1.08,.5,true);
 if(success&&!r.practice)return;
 const bottom=265;
 rect(0,254,W,34,'#020817de');
 medallion(141,bottom+3,'A','#84e076');type(r.practice?'TRY AGAIN':'RETRY BLOCK',153,bottom,cream,1,.0,true);
 medallion(269,bottom+3,'B',red);type('MONSTER SELECT',281,bottom,cream,1,.0,true)
}

const guidePref='totalLoss.fieldGuide.v1';
let guide=null,briefed=false;
try{briefed=localStorage.getItem(guidePref)==='read'}catch{}
function openGuide(first=false){
 guide={first,page:0,clock:0};ui()
}
function guideButtons(tap){
 if(tap('back')||tap('attack')){
  guide=null;ui();return
 }
 if(tap('pause')||tap('ok')){
  const launch=guide.first;
  guide=null;briefed=true;
  try{localStorage.setItem(guidePref,'read')}catch{}
  if(launch)play();
  else if(paused)paused=unplugged=false;
  ui();return
 }
 if(tap('left')||tap('right')||tap('prior')||tap('next')){
  guide.page=1-guide.page;guide.clock=0;soundAt('chime',.2,256,1.1)
 }
}
// A separate pose on the real monster rig. The guide never changes the block.
function demonstrate(t){
 const b=blocks[0],a=selected,cycle=t%3.6;
 rect(28,70,171,126,'#5e879e');
 c.save();c.beginPath();c.rect(29,71,169,124);c.clip();
 blit(art.bay,-119,16,384,216);rect(29,71,169,124,'#03132766');
 const climb=smooth(cycle/1.3),attack=clamp((cycle-1.44)/.57,0,2);
 const p=attack%1,hit=smooth((p-.20)/.23)*(1-smooth((p-.56)/.44));
 const m={dir:1,look:1,gaze:climb-.98,focus:false,flare:0,hurt:0,roar:0,step:climb*10,walk:cycle<1.3?1:0,
  air:false,climb:true,wall:b,reach:26,y:173,wind:smooth(p/.21)*(1-smooth((p-.21)/.20)),
  sweep:0,extend:hit,attack:p,lock:{dir:1},contact:{x:46,y:-39},eyePitch:0};
 const shook=attack>0&&p>.43&&p<.73?1.7*sin(p*88):0;
 blit(b.facade,131+shook,59,92,153);
 if(attack>.43){
  for(let i=0;i<10;i++){
   let angle=i*2.4;
   line(150,123,150+16*cos(angle),123+14*sin(angle),ink)
  }
  if(attack>1.43){oval(150,123,14,10,ink);oval(148,125,10,7,'#311b1e')}
  if(p>.4&&p<.8){
   const r=(p-.4)*50;glow(150,123,25,gold,.78);
   for(let i=0;i<9;i++)local(150,123,i*2.4,()=>poly(cream,r,-1,r+8,0,r,1))
  }
 }
 local(105,198-36*climb,0,()=>beast(a,t,m));
 rect(29,178,169,17,'#010a16f2');
 type(cycle<1.36?'UP   /   CLIMB':attack>1.43?'ROOM OPEN':'X   /   PUNCH',113,183,gold,1,.5,true);
 c.restore()
}
function fieldGuide(){
 const second=guide.page,base=guide.clock;
 blit(art.bay,0,0,W,H);rect(0,0,W,H,'#020c1dea');
 rect(25,31,462,1,'#366077');
 type('FIELD GUIDE',28,14,gold,1.21,0,true);
 type(second?'02 / 02':'01 / 02',483,14,cyan,1.11,1,true);
 type(second?'SURVIVE THE NIGHT':'WRECK THE BLOCK',27,42,cream,2.03,0,true);
 if(!second){
  demonstrate(base);
  const rows=[['LEFT STICK','WALK OR CLIMB'],['RIGHT STICK','AIM WHILE GRIPPING'],['X / RT','HOLD TO PUNCH'],['DOWN + X','SMASH CARS OR ROOFS'],['A','JUMP OFF'],['Y','ROAR'],['START','PAUSE']];
  for(let [i,[key,move]] of rows.entries()){
   let y=73+i*18.5;
   type(key,216,y,[cyan,cyan,'#8abaff','#8abaff','#96ef87',gold,cream][i],1,0,true);
   type(move,319,y,white,1.1)
  }
  type('CLIMB A WALL AND HIT A ROOM TWICE TO BREAK IT.',28,209,gold,1.11,0,true);
  type('SWITCH WALLS TO HIT BOTH SIDES. BRING DOWN EVERY BUILDING TO WIN.',28,226,white,1)
 }else{
  const notes=[
   ['GET CLEAR','WHEN A BUILDING SHAKES YOU HAVE 1.5 SECONDS. JUMP OFF WITH A.'],
   ['EAT UP','PRESS X NEAR FOOD TO HEAL. AVOID RED ELECTRICAL DROPS.'],
   ['WATCH THE SKY','RED ARROWS WARN OF JETS. DODGE THE TARGET AND HIT THE CHOPPER.'],
   ['GET BACK UP','MATCH THE ARROWS IN 5 SECONDS USING THE D-PAD OR LEFT STICK.']
  ];
  for(let [i,[head,body]] of notes.entries()){
   const y=74+i*41;
   type(head,29,y,i===3?cyan:gold,1.16,0,true);type(body,29,y+15,white,1.08)
  }
  type('PRESS Y ON MONSTER SELECT TO PRACTICE REVIVING.',29,229,cyan,.96,0,true)
 }
 rect(25,247,462,1,'#366077');
 if(!pad){type('RECONNECT CONTROLLER',256,261,cream,1.11,.5,true);return}
 type(second?'LB / RB   CONTROLS':'LB / RB   SURVIVAL TIPS',28,261,gold,1,0,true);
 medallion(266,264,'B',red);type('BACK',279,261,cream,1,0,true);
 medallion(366,264,'A','#91e477');type(guide.first?'PLAY':paused?'RESUME':'DONE',379,261,cream,1,0,true)
}

// Opening edition. Kept separate from the block-clear paper, which uses live footage.
let edition=true,broadsheet;
function printEdition(){
 const save=c,ink='#211e1a',scarlet='#922e22';
 broadsheet=sheet(1400,844);c=broadsheet.getContext('2d');c.scale(4,4);
 const paperTone=c.createLinearGradient(0,0,330,181);
 paperTone.addColorStop(0,'#f9f1cc');paperTone.addColorStop(1,'#d4c19b');
 rect(0,0,350,211,paperTone);
 const text=(s,x,y,size,weight=500,font='Georgia,serif',align='left',col=ink)=>{
  c.font=weight+' '+size+'px '+font;c.textAlign=align;c.fillStyle=col;
  c.fillText(s,x,y,align==='center'?326:x>=220&&x<339?117:201)
 };
 rect(10,7,330,1,ink);
 text('The Harbor Standard',175,34,29,950,'Georgia,serif','center');
 rect(10,40,330,2,ink);rect(10,53,330,.8,ink);
 text('LATE EDITION',11,50,7.5,900,'Arial','left',scarlet);
 text('SOUTH SHORE     /     MOONLIGHT PIER',175,50,7.5,800,'Arial','center');
 text('25 CENTS',339,50,7.5,800,'Arial','right');
 text('APE CLAIMS PENTHOUSE',175,79,23,1000,'Arial Black, sans-serif','center');
 rect(10,86,201,109,ink);
 c.save();c.filter='grayscale(100%) sepia(38%) contrast(118%)';c.drawImage(art.crown,12,88,197,105);c.restore();
 text('A guest checks in at the Harbor Hotel.',11,203,7.4,700);
 rect(216,86,.6,118,ink);
 text('No vacancy',222,98,14,900);
 rect(222,103,117,.6,ink);
 for(let [i,line] of ['The night clerk reports','a guest on the top floor','of the Harbor Hotel.','The hotel says it has','no top floor.','It did ten minutes ago.'].entries())text(line,222,115+i*11+(i>2?4:0),9.5);
 rect(222,182,117,20,scarlet);
 text('STORY ON PAGE  3',280,195,8.6,900,'Arial','center','#f2e5be');
 const roll=rubbleRandom(73);
 for(let j=0;j<10200;j++)rect(roll()*350,roll()*211,roll()*.74,.35,roll()<.5?'#2d180a18':'#ffefcd22');
 for(let [p,tone] of [[0,'#62483016'],[.4,'#59321824'],[1,'#fffcd458']])rect(175+p*1.5,0,1,211,tone);
 rect(0,109,350,.7,'#47291028');rect(0,110,350,.58,'#ffffda40');
 c=save
}
function frontEdition(){
 if(!broadsheet)printEdition();
 blit(art.bay,0,0,W,H);rect(0,0,W,H,'#030819cb');mist(0);
 const n=1-(1-clamp(sceneT/.91,0,1))**3,z=.03+.97*n+.02*sin(PI*n);
 local(256,128,(n-1)*4*PI-.049,()=>{
  c.scale(z,z);
  rect(-170,-99,350,211,'#0009');rect(-177,-102,349,210,'#938466');rect(-174,-104,351,210,'#c9b488');
  blit(broadsheet,-175,-105.5,350,211)
 });
 if(sceneT>.53){
  c.save();c.globalAlpha=smooth((sceneT-.53)/.32);
  for(let side of [-1,1]){const x=256+side*(122+1.7*sin(sceneT*4));local(x,263,0,()=>{c.scale(side,1);poly(gold,0,0,7,-4,7,4)})}
  type('PRESS ANY KEY TO CONTINUE',256,258,cream,1.21,.5,true);c.restore()
 }
}
function turnPage(){
 if(!edition||!ready)return;
 edition=false;sceneT=0;ui();soundAt('whoom',.19,256,1.3)
}

// One loop for the title and one per district. Keep the title playing through selection.
const musicPref='totalLoss.music';
const districtTheme=n=>n<4?'score-street':'score-midtown';
let musicMuted=false,musicMix,playingMusic,requestedMusic,alertUntil=0;
const musicLoads=new Map();
try{musicMuted=localStorage.getItem(musicPref)==='off'}catch{}
function toggleMusic(){
 musicMuted=!musicMuted;
 try{localStorage.setItem(musicPref,musicMuted?'off':'on')}catch{}
 listen();ui();wakeTools()
}
function prepareTheme(key){
 if(!musicLoads.has(key))musicLoads.set(key,loadClip(key));
 return musicLoads.get(key)
}
function switchTheme(key){
 const now=audioCtx.currentTime;
 if(playingMusic){
  const {voice,level}=playingMusic;
  level.gain.setTargetAtTime(0,now,.095);
  voice.stop(now+.7)
 }
 playingMusic=null;
 if(!clips[key])return;
 const voice=audioCtx.createBufferSource(),level=audioCtx.createGain();
 voice.buffer=clips[key];voice.loop=true;
 level.gain.value=0;
 level.gain.setTargetAtTime(1,now,.055);
 voice.connect(level);level.connect(musicMix);
 voice.onended=()=>{voice.disconnect();level.disconnect()};
 // Begin successive blocks on different phrases, always on a downbeat.
 voice.start(now,key==='score-roof'?0:[0,0,24,40,0,15,30][stage]);
 playingMusic={key,voice,level}
}
function mixScore(){
 if(!audioBus)return;
 if(!musicMix){
  musicMix=audioCtx.createGain();musicMix.gain.value=0;musicMix.connect(audioBus)
 }
 const now=audioCtx.currentTime,home=intro||menu;
 const key=home?'score-roof':districtTheme(stage);
 if(!musicMuted&&!silent){
  if(home)prepareTheme(districtTheme(nextLevel));
  if(requestedMusic!==key){
   requestedMusic=key;
   prepareTheme(key).then(()=>{
    if(requestedMusic===key&&playingMusic?.key!==key)switchTheme(key)
   })
  }
 }
 const level=musicMuted?0:home?.61:knockout?(knockout.phase==='rise'||knockout.phase==='clear'?.31:knockout.phase==='code'?.095:.045):roundEnd?.195:
  duck>.45?.20:now<alertUntil?.205:duck>0?.30:.425;
 if(musicMix.target!==level){
  musicMix.gain.setTargetAtTime(level,now,level<(musicMix.target||0)?.028:.18);
  musicMix.target=level
 }
}

const el=id=>document.getElementById(id);
let ready=false,held={},pad=null,manual=false,nextLevel=1,paused=false,unplugged=false,scene,game;
let intro=true;
restore();nextLevel=progress.top;
const unlocked=i=>progress.top>=[1,2,4][i];
function shiftBlock(step){
 if(!ready||!menu||intro)return;
 let n=clamp(nextLevel+step,1,progress.top);
 if(n===nextLevel)return;
 nextLevel=n;choose(selected);sfx('chime')
}
function ui(){
 el('status').textContent=edition?'Night edition':guide?'Field guide':intro?'Intro':menu?'Select monster':paused?'Paused':knockout?({fall:'Falling',code:'Revive',rise:'Revived',cage:'Captured',over:'Game over',clear:'Drill complete'})[knockout.phase]:roundEnd?'Block cleared':level().name;
 el('replay').hidden=!menu||!!guide||edition;el('replay').textContent=intro?'SKIP':'REPLAY';
 el('audio').setAttribute('aria-label',silent?'Enable sound':'Mute sound');
 el('audio').classList.toggle('muted',!!silent);
 const note=el('music');
 note.classList.toggle('muted',musicMuted);
 note.title=(musicMuted?'Enable music':'Mute music')+' (R3)';
 note.setAttribute('aria-label',note.title)
}
function choose(i){stopCues();intro=false;selected=(i+3)%3;init(nextLevel);ui()}
function play(){
 if(!ready||!pad)return;
 if(intro){choose(0);return}
 if(knockout){leaveRescue(true);return}
 if(roundEnd){if(news<.88)return;nextLevel=stage===6?1:stage+1;carryLevel=stage===6?0:nextLevel;lifeRatio=actor.hp/cast[selected].hp;menu=true;paused=unplugged=false;choose(stage===1?1:stage===3?2:selected);return}
 if(menu&&!unlocked(selected))return;
 if(menu&&!briefed){openGuide(true);return}
 stopCues();menu=!menu;paused=false;unplugged=false;init(nextLevel);if(!menu){actor.roar=1;sfx('claw')}ui()
}
el('music').onclick=()=>{toggleMusic();el('music').blur()};
el('audio').onclick=()=>{listen();silent=!silent;ui();el('audio').blur()};
el('replay').onclick=()=>{listen();if(!ready||!menu||guide)return;if(intro)choose(0);else{choose(0);intro=edition=true;sceneT=0;ui()}};
let hideTools;
function wakeTools(){
 el('screen').classList.add('awake');clearTimeout(hideTools);
 hideTools=setTimeout(()=>el('screen').classList.remove('awake'),2400)
}
document.addEventListener('pointermove',wakeTools);document.addEventListener('pointerdown',wakeTools);
el('screen').onclick=e=>{
 if(!ready||e.target.closest('button')||!menu||guide)return;
 if(edition){turnPage();return}
 if(intro){choose(0);return}
 const r=game.canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 if(y>=46&&y<=196&&x>=31&&x<481)choose(F((x-31)/150));
 else if(y>232&&y<250)shiftBlock(x<256?-1:1);
 else if(y>=250&&x>=205&&x<270)openGuide();
 else if(y>=250&&x>=275&&x<400)drill();
 else if(y>=250&&x>=407)play()
};
document.addEventListener('fullscreenchange',()=>el('full').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen'));
el('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else el("screen").requestFullscreen();el('full').blur()};
document.addEventListener('pointerdown',listen);
document.addEventListener('keydown',e=>{
 if(!ready||!edition||e.repeat||e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('button'))return;
 e.preventDefault();listen();turnPage()
});
function disconnect(){held={};pad=null;if(!menu&&!roundEnd&&!endedRescue()){paused=true;unplugged=true}ui()}
window.addEventListener('gamepaddisconnected',e=>{if(e.gamepad.index===pad?.index)disconnect()});
function pauseOnBlur(){if(!menu&&!roundEnd&&!endedRescue()&&!manual){paused=true;ui()}}
window.addEventListener('blur',pauseOnBlur);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseOnBlur()});
function input(){
 const all=Array.from(navigator.getGamepads?.()||[]).filter(g=>g&&g.connected!==false);
 let g=all.find(p=>p.index===pad?.index)||all.find(p=>p.buttons.some(b=>b.pressed))||all[0];
 if(pad&&(!g||pad.index!==g.index))disconnect();
 if(!g)return {};
 if(!pad){pad=g;held={};ui()}
 let b=n=>!!g.buttons[n]?.pressed,x=g.axes[0]||0,y=g.axes[1]||0,rx=g.axes[2]||0,ry=g.axes[3]||0,rightStick=hypot(rx,ry)>.32;
 let k={left:b(14)||x<-.39,right:b(15)||x>.39,up:b(12)||y<-.39,down:b(13)||y>.39,focus:b(6)||rightStick,ax:rightStick?rx:(b(15)?1:b(14)?-1:x),ay:rightStick?ry:(b(12)?-1:b(13)?1:y),attack:b(2)||b(7),jump:b(0),roar:b(3),prior:b(4),next:b(5),ok:b(0),pause:b(9),music:b(11),back:b(8)||b(1)};
 let tap=name=>k[name]&&!held[name];
 if((!audioCtx||audioCtx.state==='suspended')&&g.buttons.some(o=>o.pressed))listen();

 const dir=rescueDirection(b,x,y);
 k.direction=dir===-2?held.direction:dir;
 k.rescueTap=dir>=0&&dir!==held.direction?dir:-1;
 if(edition){
  if(g.buttons.some(btn=>btn.pressed)&&!held.anyButton)turnPage();
  held={...k,anyButton:g.buttons.some(btn=>btn.pressed)};return {}
 }
 if(tap('music'))toggleMusic();
 if(guide){guideButtons(tap);held=k;return {}}
 if(!intro&&!knockout&&!roundEnd&&(menu||paused)&&tap('attack')){
  openGuide();held=k;return {}
 }
 if(intro){if(tap('ok')||tap('pause'))choose(0)}
 else if(menu){
 if(tap('roar')){drill();held=k;return {}}
 if(tap('prior')||tap('next'))shiftBlock(tap('next')?1:-1);
 if(tap('back')){intro=true;held=k;ui();return k}
 if(tap('left')||tap('right'))choose(selected+(tap('right')?1:-1));if(tap('ok')||tap('pause'))play()
 }else if(unplugged){if(tap('pause')){paused=unplugged=false;ui()}}
 else if(knockout){
  if(endedRescue()){
   if(tap('ok'))leaveRescue(true);
   else if(tap('back'))leaveRescue(false)
  }else if(tap('pause')){paused=!paused;ui()}
  held=k;return {rescueTap:k.rescueTap}
 }
 else if(roundEnd){if(tap('ok')||tap('pause'))play()}
 else if(tap('back'))play();else if(tap('pause')){paused=!paused;ui()}
 let out={...k,jump:!held.ok&&gameT>0&&tap('jump'),roar:tap('roar')};held=k;return out
}
function advanceScene(dt,k,realDt=dt){
 if(guide){guide.clock+=dt;return}
 if(intro||menu){sceneT+=dt;return}
 advance(dt,k,realDt)
}
class Block extends Phaser.Scene{
 create(){
 scene=this;setupLighting(this);prepFur();init(nextLevel);ready=true;ui();renderFrame();el("loader").hidden=true
 }
 update(time,delta){
 if(!ready||manual)return;
 const now=performance.now(),elapsed=paused?0:(now-(this.lastFrame??now))/1000;
 this.lastFrame=now;
 let k=input();if(guide)guide.clock+=min(.05,delta/1000);else if(!paused)advanceScene(min(.05,delta/1000),k,elapsed);renderFrame()
 }
}
async function boot(){
 const images=['bay','copter','crown','grip','traffic','skies','rivals','air',...fronts,...atlas];
 let count=0;
 const meter=el('meter');
 meter.max=images.length;meter.value=0;
 for(let key of ['storm',...Object.keys(effects)])audioBytes(key);
 await Promise.all(images.map(async key=>{
 let img=art[key]=new Image();img.src=media[key];await img.decode();
 meter.value=++count;
 el('loadstate').textContent='LOADING MIDNIGHT RUN   '+Math.round(count*100/images.length)+'%'
 }));
 if(!musicMuted)audioBytes('score-roof');
 game=new Phaser.Game({type:Phaser.AUTO,width:W*S,height:H*S,parent:'screen',scene:Block,pixelArt:true,roundPixels:true,banner:false,audio:{noAudio:true},render:{preserveDrawingBuffer:true,antialias:false},fps:{target:60}})
}
boot().catch(err=>{console.error(err);loadFailed()})

})();