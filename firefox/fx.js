// Ảnh/GIF: của bài viết, cộng thêm của những bình luận đã tick
let postPics=[];
function media(t,meta){
  const urls=[];
  for(const [,k] of t.matchAll(/!\[(?:gif|img)\]\(([^)\s]+)[^)]*\)/g)){
    const s=meta?.[k]?.s;
    let u=s?.gif||s?.u;
    if(!u&&k.startsWith('giphy|'))u='https://i.giphy.com/'+k.split('|')[1]+'.gif';
    urls.push(u||k);
  }
  for(const [u] of t.matchAll(/https:\/\/(?:preview|i)\.redd\.it\/[^\s)\]]+/g))urls.push(u);
  return [...new Set(urls.filter(u=>u&&u.startsWith('https://')))];
}
function showPics(d){
  let urls;
  if(d.gallery_data)urls=d.gallery_data.items.map(i=>{const s=d.media_metadata?.[i.media_id]?.s;return s?.gif||s?.u});
  else if(/\.(jpe?g|png|gif|webp)(\?|$)/i.test(d.url||''))urls=[d.url];
  else urls=[d.preview?.images?.[0]?.source?.url,...media(d.selftext||'',d.media_metadata)];
  postPics=[...new Set(urls.filter(u=>u&&u.startsWith('https://')))];
}
const figures=new Map();
function figure(url,who){
  const key=who+url;
  if(!figures.has(key)){
    const f=document.createElement('figure'),img=new Image(),cap=document.createElement('figcaption');
    img.src=url;img.alt=who;img.loading='lazy';cap.textContent=who;f.append(img,cap);figures.set(key,f);
  }
  return figures.get(key);
}
function refreshPics(){
  const ticked=[];let any=postPics.length>0;
  const walk=c=>{
    if(c.m.length)any=true;
    if(D[c.id]?.on)c.m.forEach(u=>ticked.push(figure(u,'u/'+c.a)));
    c.kids.forEach(walk);
  };
  C.forEach(walk);
  const box=document.getElementById('pics');
  box.replaceChildren(...ticked,...postPics.map(u=>figure(u,'Bài viết')));
  box.hidden=!any;
  document.body.classList.toggle('hasimg',any);
}
document.getElementById('toggle').onclick=e=>{
  e.target.textContent=document.body.classList.toggle('nosnow')?'Bật tuyết':'Tắt tuyết';
};
