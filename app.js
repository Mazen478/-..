// ── BG CANVAS ──
const bgC=document.getElementById('bg-canvas'),bgX=bgC.getContext('2d');
function resizeBg(){bgC.width=innerWidth;bgC.height=innerHeight;}
resizeBg();window.addEventListener('resize',resizeBg);
const bgPts=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:Math.random()*.7+.15,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12,a:Math.random(),da:(Math.random()-.5)*.005,c:Math.random()>.5?'201,168,76':'201,107,138'}));
function drawBg(){const W=bgC.width,H=bgC.height;bgX.clearRect(0,0,W,H);bgPts.forEach(p=>{p.x+=p.vx/W;p.y+=p.vy/H;p.a+=p.da;if(p.a<.05||p.a>.82)p.da*=-1;if(p.x<0)p.x=1;if(p.x>1)p.x=0;if(p.y<0)p.y=1;if(p.y>1)p.y=0;const px=p.x*W,py=p.y*H,g=bgX.createRadialGradient(px,py,0,px,py,p.r*6);g.addColorStop(0,`rgba(${p.c},${p.a})`);g.addColorStop(1,`rgba(${p.c},0)`);bgX.beginPath();bgX.arc(px,py,p.r*6,0,Math.PI*2);bgX.fillStyle=g;bgX.fill();});requestAnimationFrame(drawBg);}
drawBg();

// ── FIREWORKS ──
const fwC=document.getElementById('fw-canvas'),fwX=fwC.getContext('2d');
function resizeFw(){fwC.width=innerWidth;fwC.height=innerHeight;}
resizeFw();window.addEventListener('resize',resizeFw);
let fwParts=[],fwRunning=false;

function launchFw(){
  const x=Math.random()*innerWidth;
  const y=Math.random()*innerHeight*.45+60;
  const colors=['#e8d08a','#f0aac4','#c9a84c','#ffffff','#d4a0ff','#80d0ff','#ff8fb0'];
  const col=colors[Math.floor(Math.random()*colors.length)];
  for(let i=0;i<60;i++){
    const a=Math.random()*Math.PI*2,sp=2+Math.random()*4;
    fwParts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:1.5+Math.random()*2,alpha:1,col,decay:.013+Math.random()*.01});
  }
}
function drawFw(){
  if(!fwRunning)return;
  fwX.clearRect(0,0,fwC.width,fwC.height);
  fwParts=fwParts.filter(p=>p.alpha>0);
  fwParts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.alpha-=p.decay;p.vx*=.98;
    const hex=p.col,r2=parseInt(hex.slice(1,3),16),g2=parseInt(hex.slice(3,5),16),b2=parseInt(hex.slice(5,7),16);
    fwX.beginPath();fwX.arc(p.x,p.y,p.r,0,Math.PI*2);
    fwX.fillStyle=`rgba(${r2},${g2},${b2},${p.alpha})`;fwX.fill();
  });
  requestAnimationFrame(drawFw);
}
let fwTimer;
function startFw(){
  fwRunning=true;drawFw();
  launchFw();launchFw();launchFw();
  fwTimer=setInterval(launchFw,500);
  setTimeout(()=>{clearInterval(fwTimer);fwRunning=false;setTimeout(()=>fwX.clearRect(0,0,fwC.width,fwC.height),3000);},7000);
}

// ── FLOAT PARTICLES ──
function spawnFloats(syms,count=20){
  for(let i=0;i<count;i++){
    setTimeout(()=>{
      const h=document.createElement('div');h.className='float-p';
      h.textContent=syms[Math.floor(Math.random()*syms.length)];
      h.style.cssText+=`left:${10+Math.random()*80}vw;font-size:${.85+Math.random()*1.2}rem;animation-duration:${2.5+Math.random()*2.5}s;`;
      document.body.appendChild(h);setTimeout(()=>h.remove(),5500);
    },i*150);
  }
}

// ── SHOW SECTION ──
function showSection(id,delay=0){
  setTimeout(()=>{
    const el=document.getElementById(id);
    el.hidden=false;
    el.style.opacity='0';
    el.style.animation='fadeUp .9s ease forwards';
  },delay);
}

// ── GIFT OPEN ──
const giftScene=document.getElementById('gift-scene');
const secGift=document.getElementById('sec-gift');
let opened=false;

function openGift(){
  if(opened)return;
  opened=true;
  giftScene.classList.add('opened');

  setTimeout(()=>{
    spawnFloats(['🎁','✨','💗','🎊','👑'],26);
    startFw();

    setTimeout(()=>{
      // fade out gift
      secGift.style.transition='opacity .8s ease, transform .8s ease';
      secGift.style.opacity='0';
      secGift.style.transform='scale(.96)';

      setTimeout(()=>{
        secGift.hidden=true;
        // show hero
        showSection('sec-hero');
        spawnFloats(['👑','🎉','✨','💗','🌟'],22);

        // show track after delay
        setTimeout(()=>{
          showSection('sec-track');
          spawnFloats(['🎵','💗','✨'],14);
          document.getElementById('sec-track').scrollIntoView({behavior:'smooth',block:'start'});
        },3000);

        // show letter after more delay
        setTimeout(()=>{
          showSection('sec-letter');
          document.getElementById('site-footer').hidden=false;
          spawnFloats(['💗','🌙','✨','💌'],16);
          document.getElementById('sec-letter').scrollIntoView({behavior:'smooth',block:'start'});
        },6000);

      },800);
    },700);
  },600);
}

giftScene.addEventListener('click',openGift);
giftScene.addEventListener('touchstart',e=>{e.preventDefault();openGift();},{passive:false});

// ── MUSIC PLAYER ──
const audio = document.getElementById('bg-audio');
const musicBtn = document.getElementById('music-btn');
let playing = false;

function toggleMusic() {
  if (playing) {
    audio.pause();
    musicBtn.querySelector('.music-icon').textContent = '▶';
    musicBtn.classList.remove('active');
    playing = false;
  } else {
    audio.play();
    musicBtn.querySelector('.music-icon').textContent = '⏸';
    musicBtn.classList.add('active');
    playing = true;
  }
}
