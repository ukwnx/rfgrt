(function(){
const CONTACT_NUMBER='+1234567890'; // <-- REPLACE with your phone number
const FINAL_CODE = atob('NzY0NjU0');
const NAMES=['Klyan Kejuan Thomas','Liam Perry'];

const loader=document.getElementById('loader');
const videoOverlay=document.getElementById('videoOverlay');
const videoText=document.getElementById('videoText');
const main=document.getElementById('main');
const puzzleArea=document.getElementById('puzzleArea');
const scanLog=document.getElementById('scanLog');
const showIP=document.getElementById('showIP');
const ipPanel=document.getElementById('ipPanel');
const ipAddr=document.getElementById('ipAddr');
const ipLoc=document.getElementById('ipLoc');
const ipOrg=document.getElementById('ipOrg');
const audio=document.getElementById('ambient');
if(audio){audio.volume=0.28;audio.play().catch(()=>{});}

const lines=[
"MYSTERIUM — PERSONAL BRIEFING",
"",
"This briefing was built specifically for: "+NAMES.join(' · '),
"",
"Objective: collect hidden fragments through interactive choices and decode the final shard.",
"Mechanic: this experience includes elements of chance to simulate uncertainty and force adaptive thinking.",
"Flow: play through choices, collect fragments, decode the Base64 shard, and submit the final code.",
"",
"Privacy: your IP/location can be displayed only on demand; nothing is stored.",
"Accessibility: site is responsive and works on phones, tablets, and desktops.",
"",
"Begin when ready."
];

let lineIndex=0,charIndex=0,typingTimer=null;
function typeOnce(){
  if(lineIndex>=lines.length){ stopTyping(); onVideoEnd(); return; }
  const line=lines[lineIndex];
  videoText.textContent=lines.slice(0,lineIndex).join('\n')+"\n"+line.slice(0,charIndex);
  charIndex++;
  if(charIndex>line.length){ lineIndex++; charIndex=0; }
}
function startTyping(){ if(typingTimer)return; typingTimer=setInterval(typeOnce,28); }
function stopTyping(){ if(typingTimer){clearInterval(typingTimer);typingTimer=null;} }

setTimeout(()=>{loader.classList.add('hidden');videoOverlay.classList.remove('hidden');startTyping();},900);
function onVideoEnd(){ setTimeout(()=>{videoOverlay.classList.add('hidden');main.classList.remove('hidden');startInteractive();},420); }

// Luck-based interactive flow
const questions=[
{ text:'Choose a stream to attempt extraction:', choices:[{t:'Stream Alpha',c:0.42},{t:'Stream Beta',c:0.28},{t:'Stream Gamma',c:0.30}] },
{ text:'Select the shard to decode:', choices:[{t:'Shard Crimson',c:0.33},{t:'Shard Indigo',c:0.46},{t:'Shard Onyx',c:0.21}] },
{ text:'Final alignment — pick a glyph:', choices:[{t:'Glyph 7',c:0.48},{t:'Glyph 6',c:0.32},{t:'Glyph 4',c:0.20}] }
];
let qIndex=0;
function startInteractive(){ qIndex=0; renderQ(); }
function renderQ(){if(qIndex>=questions.length){showDecoder();return;}
  const q=questions[qIndex]; puzzleArea.innerHTML='<div class="lead">'+q.text+'</div>';
  const list=document.createElement('div'); list.className='choiceList';
  q.choices.forEach(opt=>{const btn=document.createElement('button'); btn.className='choice'; btn.textContent=opt.t;
    btn.addEventListener('click',()=>{const roll=Math.random();scanLog.textContent+='Attempted: '+opt.t+' (roll '+roll.toFixed(2)+', need < '+opt.c.toFixed(2)+')\n'; if(roll<opt.c){scanLog.textContent+='Outcome: SUCCESS\n'; qIndex++; renderQ();} else {scanLog.textContent+='Outcome: FAILURE — redirected down a rabbit hole\n'; enterRabbit();}});
    list.appendChild(btn);}); puzzleArea.appendChild(list);
}
function enterRabbit(){ puzzleArea.innerHTML='<div class="lead">You are redirected deeper into the rabbit hole. Pick to attempt escape.</div>';
  const list=document.createElement('div'); list.className='choiceList'; ['Echo','Silence','Shadow'].forEach(opt=>{const btn=document.createElement('button'); btn.className='choice'; btn.textContent=opt;
    btn.addEventListener('click',()=>{const chances={'Echo':0.42,'Silence':0.25,'Shadow':0.12}; const roll=Math.random();scanLog.textContent+='Rabbit attempt: '+opt+' (roll '+roll.toFixed(2)+')\n';
      if(roll<chances[opt]){scanLog.textContent+='Escape successful. Returning to main path.\n'; renderQ();} else {scanLog.textContent+='Escape failed. You can try again or restart.\n';
      puzzleArea.innerHTML='<div class="choiceList"><button id="tryAgain" class="choice">Try Again</button><button id="restart" class="choice">Restart</button></div>';
      document.getElementById('tryAgain').addEventListener('click',enterRabbit); document.getElementById('restart').addEventListener('click',()=>{qIndex=0;scanLog.textContent='';renderQ();});}});
    list.appendChild(btn);}); puzzleArea.appendChild(list);
}

// Final decoder + congratulatory message
function showDecoder(){puzzleArea.innerHTML='<div class="panel small">Fragments collected. Enter passphrase to decode final shard.</div><div style="margin-top:12px"><input id="pass" placeholder="Passphrase" style="width:100%;padding:10px;border-radius:8px"/><div style="margin-top:8px"><button id="submitPass" class="btn">Submit</button></div></div>';
  document.getElementById('submitPass').addEventListener('click',()=>{const v=(document.getElementById('pass').value||'').trim().toUpperCase();scanLog.textContent+='Passphrase attempt: '+v+'\n';
    const valid=['KKTLP','KPLTK','TPLKK','LKPTK']; if(valid.includes(v)){onCorrectPassphrase(FINAL_CODE);} else {puzzleArea.innerHTML='<div class="lead">Passphrase rejected. Redirecting...</div>'; setTimeout(()=> enterRabbit(),900);}});
}

// IP display
showIP && showIP.addEventListener('click',()=>{ipPanel.classList.remove('hidden');ipAddr.textContent='…';ipLoc.textContent='…';ipOrg.textContent='…';
  fetch('https://ipapi.co/json/').then(r=>r.json()).then(data=>{ipAddr.textContent=data.ip||'—';ipLoc.textContent=[data.city,data.region,data.country_name].filter(Boolean).join(', ')||'—';ipOrg.textContent=data.org||'—';}).catch(()=>{ipAddr.textContent='Unavailable';ipLoc.textContent='Unavailable';ipOrg.textContent='Unavailable';});});

// Congratulatory message function
function onCorrectPassphrase(finalCode){
  // stop audio
  if(audio){try{audio.pause(); audio.src='';}catch(e){}}
  // clear page
  document.documentElement.innerHTML='';
  document.title='Congratulations — MYSTERIUM';
  const style=document.createElement('style');
  style.textContent=`
  html,body{height:100%;margin:0;background:#000;color:#e6eef2;font-family:Inter,system-ui,Roboto,Arial;display:flex;align-items:center;justify-content:center;-webkit-font-smoothing:antialiased}
  .finalWrap{display:flex;align-items:center;justify-content:center;height:100vh;padding:24px}
  .card{max-width:820px;padding:28px;border-radius:12px;background:linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));text-align:center;box-shadow:0 40px 120px rgba(0,0,0,0.8)}
  .code{font-family:monospace;font-size:22px;color:#7ee6c3;margin:12px 0}`;
  document.head.appendChild(style);
  const wrap=document.createElement('div'); wrap.className='finalWrap';
  wrap.innerHTML='<div class="card"><h1>Congratulations!</h1><p>You have successfully completed the exercise.</p><p>Text your number '+CONTACT_NUMBER+' with this code:</p><p class="code">'+finalCode+'</p><p>You will receive the treasure trove of surprises.</p></div>';
  document.body.appendChild(wrap);
}
})();