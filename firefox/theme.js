// Chọn giao diện và bật tắt tuyết/cánh hoa, nhớ lựa chọn trên máy
const readPref=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let theme=readPref('theme','noel'),flower=readPref('flower','mai'),off=readPref('fall_off','')==='1';
function applyTheme(){
  document.body.dataset.theme=theme;
  document.body.classList.toggle('nosnow',off);
  document.querySelectorAll('[data-pick]').forEach(b=>{
    const p=b.dataset.pick;
    b.classList.toggle('active',p===theme||(p==='tet'&&theme!=='noel'));
    if(b.classList.contains('sub'))b.hidden=theme==='noel';
  });
  document.getElementById('toggle').textContent=(off?'Bật ':'Tắt ')+(theme==='noel'?'tuyết':'cánh hoa');
}
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
  const p=b.dataset.pick;
  if(p==='mai'||p==='dao'){flower=p;keep('flower',p)}
  theme=p==='noel'?'noel':flower;keep('theme',theme);applyTheme();
});
document.getElementById('toggle').onclick=()=>{off=!off;keep('fall_off',off?'1':'');applyTheme()};
applyTheme();
