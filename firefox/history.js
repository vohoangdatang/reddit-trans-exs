// Bài đã Export được lưu trong bộ nhớ của tiện ích trên máy này
const KEY='bai_';
async function saveBai(){
  const rec={P,C,D,postPics,foot:$('foot').value,out:$('out').value,time:Date.now()};
  try{
    await chrome.storage.local.set({[KEY+P.id]:JSON.parse(JSON.stringify(rec))});
    $('copyMsg').textContent='Đã lưu vào mục Bài đã dịch.';
  }catch(e){$('copyMsg').textContent='Chưa lưu được vào máy, hãy chép bản dịch ra ngoài.'}
}
async function allBai(){
  return Object.entries(await chrome.storage.local.get(null)).filter(([k])=>k.startsWith(KEY)).map(([,v])=>v).sort((a,b)=>b.time-a.time);
}
function tab(history){
  $('editor').hidden=history;$('history').hidden=!history;
  $('tabEdit').classList.toggle('active',!history);$('tabOld').classList.toggle('active',history);
  if(history)showHistory();
}
function edit(r){
  ({P,C,D}=structuredClone(r));postPics=r.postPics||[];
  $('foot').value=r.foot;$('url').value='https://redd.it/'+P.id;
  $('out').value=r.out;$('result').hidden=true;$('work').hidden=false;$('msg').textContent='Đang sửa bài đã lưu. Bấm Export để cập nhật.';
  tab(false);draw();
}
function card(r){
  const text=el('textarea',{value:r.out,rows:12});
  const note=el('span',{});
  const button=(label,onclick)=>el('button',{textContent:label,onclick});
  return el('details',{className:'card'},
    el('summary',{},r.P.title),
    el('p',{className:'by'},'r/'+r.P.sub+', lưu lúc '+new Date(r.time).toLocaleString('vi-VN')),
    text,
    el('p',{className:'row'},
      button('Sửa từng mục',()=>edit(r)),
      button('Lưu chỉnh sửa',async()=>{r.out=text.value;await chrome.storage.local.set({[KEY+r.P.id]:r});note.textContent='Đã lưu.'}),
      button('Chép',async()=>{await navigator.clipboard.writeText(text.value);note.textContent='Đã chép.'}),
      button('Xóa',async()=>{if(confirm('Xóa bài này khỏi máy?')){await chrome.storage.local.remove(KEY+r.P.id);showHistory()}}),
      note));
}
async function showHistory(){
  const list=await allBai();
  $('oldList').replaceChildren(...(list.length?list.map(card):[el('p',{},'Chưa có bài nào. Bài sẽ xuất hiện ở đây sau khi bạn bấm Export.')]));
}
$('tabEdit').onclick=()=>tab(false);
$('tabOld').onclick=()=>tab(true);
$('backup').onclick=async()=>el('a',{href:URL.createObjectURL(new Blob([JSON.stringify(await allBai())],{type:'application/json'})),download:'transredd-sao-luu.json'}).click();
$('restore').onchange=async e=>{
  try{
    const list=JSON.parse(await e.target.files[0].text());
    const good=list.filter(r=>r?.P?.id&&r.P.title&&r.C&&r.D&&typeof r.out==='string');
    await chrome.storage.local.set(Object.fromEntries(good.map(r=>[KEY+r.P.id,r])));
    $('oldMsg').textContent='Đã khôi phục '+good.length+' bài.';showHistory();
  }catch(err){$('oldMsg').textContent='File này không phải file sao lưu của TransRedd.'}
  e.target.value='';
};
