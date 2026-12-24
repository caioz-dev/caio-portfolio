const buttons=[...document.querySelectorAll('[data-panel]')];
const panels=[...document.querySelectorAll('.panel')];
const home=document.querySelector('.left');
const boot=document.getElementById('bootText');
const messages={
  home:'SYSTEM V1 INITIALIZED\nDIAGNOSTICS... OK\nSTANDBY — WAIT FOR INPUT',
  projects:'PROJECT DATABASE OPENED\n4 RECORDS FOUND\nRENDERING SELECTED WORKS...',
  services:'CAPABILITY MODULE LOADED\nSERVICE MATRIX ONLINE\nSELECT A SOLUTION...',
  about:'OPERATOR PROFILE DECRYPTED\nIDENTITY: CAIO\nSTATUS: DEVELOPER IN PROGRESS',
  contact:'COMMUNICATION CHANNEL READY\nWHATSAPP LINK ONLINE\nAWAITING YOUR MESSAGE'
};
let startTimer=null;
function openPanel(name){
  const isHome=name==='home';
  home.style.display=isHome?'block':'none';
  panels.forEach(p=>p.classList.toggle('active',p.id===name));
  buttons.forEach(b=>b.classList.toggle('active',b.dataset.panel===name));
  if(name!=='home') boot.textContent=messages[name]||messages.home;
  if(startTimer){clearInterval(startTimer);startTimer=null;}
}
function startExperience(){
  openPanel('home');
  home.classList.remove('start-replay');
  void home.offsetWidth;
  home.classList.add('start-replay');
  const lines=['BOOTING CAIO_DEV INTERFACE...','LOADING MODULES... OK','SYSTEM ONLINE — WELCOME'];
  let line=0;
  boot.textContent='';
  startTimer=setInterval(()=>{
    boot.textContent+=(line===0?'':'\n')+lines[line];
    line++;
    if(line>=lines.length){
      clearInterval(startTimer);
      startTimer=null;
    }
  },420);
}
buttons.forEach(b=>b.addEventListener('click',()=>{
  openPanel(b.dataset.panel);
  enableMusic();
}));
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>{openPanel('home');enableMusic();}));
document.getElementById('year').textContent=new Date().getFullYear();

const siteMusic=document.getElementById('siteMusic');
const soundToggle=document.getElementById('soundToggle');
function updateSoundButton(){
  const playing=!siteMusic.paused;
  soundToggle.textContent=playing?'♫ SOM: ON':'♫ SOM: OFF';
  soundToggle.setAttribute('aria-label',playing?'Desativar música':'Ativar música');
}
function enableMusic(){
  siteMusic.volume=.42;
  siteMusic.play().then(updateSoundButton).catch(updateSoundButton);
}
soundToggle.addEventListener('click',()=>{
  if(siteMusic.paused) enableMusic();
  else {siteMusic.pause();updateSoundButton();}
});
siteMusic.addEventListener('play',updateSoundButton);
siteMusic.addEventListener('pause',updateSoundButton);

const bgVideo=document.querySelector('.wallpaper-video');
if(bgVideo){
  bgVideo.muted=true;
  const startBackground=()=>bgVideo.play().catch(()=>{});
  startBackground();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) bgVideo.pause();
    else startBackground();
  });
}
