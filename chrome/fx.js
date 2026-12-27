function showPics(d){
  let urls=[];
  if(d.gallery_data)urls=d.gallery_data.items.map(i=>{const s=d.media_metadata?.[i.media_id]?.s;return s?.u||s?.gif});
  else if(/\.(jpe?g|png|gif|webp)(\?|$)/i.test(d.url||''))urls=[d.url];
  else urls=[d.preview?.images?.[0]?.source?.url];
  urls=urls.filter(u=>u&&u.startsWith('https://'));
  const box=document.getElementById('pics');
  box.replaceChildren(...urls.map(u=>Object.assign(new Image(),{src:u,alt:'Ảnh trong bài viết'})));
  box.hidden=!urls.length;
  document.body.classList.toggle('hasimg',urls.length>0);
}
const lights=Object.assign(document.createElement('div'),{id:'lights'});
for(let i=0;i<24;i++){
  const b=document.createElement('i');
  b.style.setProperty('--c',['#ff3b3b','#ffc53d','#3ecf72','#4aa8ff','#ff6fd0'][i%5]);
  b.style.animationDelay=(Math.random()*3)+'s';
  lights.append(b);
}
const cv=Object.assign(document.createElement('canvas'),{id:'snow'});
const btn=Object.assign(document.createElement('button'),{id:'toggle'});
document.body.append(lights,cv,btn);
const g=cv.getContext('2d');
const flakes=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.2+.8,v:Math.random()*.0009+.0004}));
let on=!matchMedia('(prefers-reduced-motion:reduce)').matches,t=0,frame=0;
function snow(){
  if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}
  g.clearRect(0,0,cv.width,cv.height);g.fillStyle='#ffffffb0';t+=.01;
  for(const f of flakes){
    f.y=(f.y+f.v)%1;
    g.beginPath();g.arc(f.x*cv.width+Math.sin(t+f.r*9)*14,f.y*cv.height,f.r,0,7);g.fill();
  }
  frame=requestAnimationFrame(snow);
}
function setSnow(){
  btn.textContent=on?'Tắt tuyết':'Bật tuyết';cv.hidden=!on;
  cancelAnimationFrame(frame);if(on)snow();
}
btn.onclick=()=>{on=!on;setSnow()};
setSnow();
