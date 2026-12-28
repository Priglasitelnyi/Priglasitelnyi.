
const target=new Date('2027-07-07T00:00:00+05:00');function tick(){let s=Math.max(0,Math.floor((target-Date.now())/1000));let vals=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];document.querySelector('#count').innerHTML=vals.map((v,i)=>`<div><strong>${String(v).padStart(2,'0')}</strong><span>${['күн','сағат','минут','секунд'][i]}</span></div>`).join('')}tick();setInterval(tick,1000);for(let i=0;i<18;i++){let p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'%';p.style.animationDuration=9+Math.random()*12+'s';p.style.animationDelay=-Math.random()*20+'s';document.body.append(p)}let song=document.querySelector('#song');let music=document.querySelector('#music');function play(){song.play().then(()=>music.textContent='Ⅱ').catch(()=>music.textContent='♫')}
const cover=document.getElementById('cover');
function syncCover(){
const opened=location.hash==='#invite';
cover.style.display=opened?'none':'grid';
for(const el of document.querySelectorAll('main,#music'))el.hidden=!opened;
if(!opened){song.pause();music.textContent="♫";}
window.scrollTo(0,0);
}
window.addEventListener('hashchange',syncCover);
syncCover();
cover.querySelector('a').addEventListener('click',play);
music.onclick=()=>{if(song.paused)play();else{song.pause();music.textContent='♫'}};document.getElementById("respond").onclick=()=>document.querySelector(".reply").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
document.querySelector('#rsvp').onsubmit=async e=>{e.preventDefault();const guest=document.getElementById('guest');if(!guest.value.trim()){guest.focus();return}let msg=guest.value.trim()+' — '+new FormData(e.target).get('answer');let result=document.querySelector('#result');if(navigator.share){try{await navigator.share({text:msg});result.textContent='Рақмет!';return}catch(err){if(err.name==="AbortError")return}}try{await navigator.clipboard.writeText(msg);result.textContent='Жауабыңыз көшірілді. Оны той иелеріне жіберіңіз.'}catch{result.textContent='Той иелеріне жіберіңіз: '+msg}};
