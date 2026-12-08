(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var EASE='cubic-bezier(.2,.7,.2,1)';
var $=function(i){return document.getElementById(i)};
var SHOTS='assets/screenshots/';

/* app tour */
var TOUR=[
 {k:'Player',ic:'music_note',t:'One recording, one screen.',d:'The app opens straight on the player. The line being sung sits in the middle and brightens, and the lines around it fade back.',b:['Starts singing as the app opens, if you like','Back 10 s, play or pause, forward 10 s','Seek bar with the full 4:19 at a glance'],i:'01_player_gujarati.webp'},
 {k:'हिन्दी',ic:'translate',t:'The verses in Devanagari.',d:'One tap on the pills at the bottom switches the verses to हिन्दी. The app’s own language is a separate setting, so nothing else changes.',b:['Gujarati, Devanagari or Roman','Remembered for next time','Same timing in every script'],i:'02_player_hindi.webp'},
 {k:'Roman',ic:'abc',t:'Roman transliteration for every line.',d:'For readers who do not read Gujarati or Devanagari, every line is also written in Roman letters, set in a calm serif italic.',b:['Diacritics kept for correct pronunciation','Highlight follows the singing','Easy to pick up by ear and eye'],i:'03_player_english.webp'},
 {k:'All scripts',ic:'view_agenda',t:'All three scripts, line by line.',d:'Show Gujarati, Devanagari and Roman stacked under each other, which is how many people learn a stotra they already half know.',b:['Three scripts for every sung line','Active block brighter and larger','Great for learning with family'],i:'04_all_scripts.webp'},
 {k:'Meaning',ic:'menu_book',t:'The sense of the line, as it is sung.',d:'Turn on verse meaning in Settings and a plain-English sense of the line appears quietly under the one being sung.',b:['Shown only under the active line','Never crowds the verses','Switch on or off at any time'],i:'05_verse_meaning.webp'},
 {k:'Full text',ic:'article',t:'Turn off the highlight and simply read.',d:'The Full text pill turns the highlight off. The whole stotra sits still as one plain, even page, read at your own speed.',b:['No auto-scroll, no dimming','One tap from the player','Same setting as in Settings'],i:'06_full_text.webp'},
 {k:'Light theme',ic:'light_mode',t:'A light theme, designed on its own.',d:'Light is not an inverted dark. The artwork fades almost out and the contrast is carried in the ink, so the verses stay crisp in daylight.',b:['Dark, Light or System','Artwork softly behind the verses','Readable in bright sun'],i:'07_player_light.webp'},
 {k:'Speed',ic:'speed',t:'Slow it down to learn, speed it up to recite.',d:'Pick a speed from 0.75× to 2× right from the player. The lyrics keep perfect pace at every speed.',b:['Six speeds to choose from','Volume control on the player','Repeat when the stotra ends'],i:'08_speed.webp'},
 {k:'Settings',ic:'tune',t:'Everything in one calm page.',d:'Theme, the app’s language, auto-play, repeat, highlight and meaning, each a single tap and remembered on your phone.',b:['App in ગુજરાતી, हिन्दी or English','Auto-play and repeat switches','Nothing leaves your phone'],i:'10_settings.webp'},
 {k:'Mahatva',ic:'auto_stories',t:'Why the Yamunashtakam is recited.',d:'A short note on the stotra, its eight verses and its phalashruti, and its place in daily nitya seva in Pushtimarg.',b:['Yamunashtak Mahatva','About and contact pages','Privacy policy and terms inside the app'],i:'12_mahatva.webp'}
];
var tabsEl=$('tabs'),img=$('tImg'),tl=document.querySelector('.tl'),cur=-1,timer;
TOUR.forEach(function(x,i){
  var b=document.createElement('button');b.className='tab';b.setAttribute('role','tab');
  b.innerHTML='<span class="material-symbols-outlined">'+x.ic+'</span>'+x.k;
  b.addEventListener('click',function(){show(i);stopAuto()});tabsEl.appendChild(b);
  var pre=new Image();pre.src=SHOTS+x.i;
});
var tabs=tabsEl.querySelectorAll('.tab');
function fill(i){
  var t=TOUR[i];
  $('tNum').textContent=(i+1<10?'0':'')+(i+1)+' / '+(TOUR.length<10?'0':'')+TOUR.length;
  $('tTitle').textContent=t.t;$('tDesc').textContent=t.d;
  $('tBul').innerHTML=t.b.map(function(x){return '<li><span class="material-symbols-outlined">check_circle</span>'+x+'</li>'}).join('');
  img.style.visibility='visible';img.src=SHOTS+t.i;img.alt=t.k+' screen';
}
function show(i){
  if(i===cur)return;var first=cur<0;cur=i;
  tabs.forEach(function(b,j){b.classList.toggle('active',j===i);b.setAttribute('aria-selected',j===i)});
  if(tabsEl.scrollWidth>tabsEl.clientWidth){var b=tabs[i];tabsEl.scrollTo({left:b.offsetLeft-(tabsEl.clientWidth-b.clientWidth)/2,behavior:reduce?'auto':'smooth'})}
  if(first||reduce){fill(i);return}
  img.classList.add('out');tl.classList.add('out');
  setTimeout(function(){fill(i);img.classList.remove('out');tl.classList.remove('out')},300);
}
show(0);
var auto=!reduce,visible=false;
function stopAuto(){auto=false;clearInterval(timer)}
if(auto){
  new IntersectionObserver(function(es){visible=es[0].isIntersecting},{threshold:.35}).observe(document.querySelector('.tcard'));
  timer=setInterval(function(){if(visible&&!document.hidden)show((cur+1)%TOUR.length)},5200);
}

/* live lyrics demo: verse 1, as in the app */
var V=[
 ['નમામિ યમુનામહં','नमामि यमुनामहं','namāmi yamunāmahaṁ','I bow, with joy, to Shri Yamunaji'],
 ['સકલ સિદ્ધિ હેતું મુદા','सकल सिद्धि हेतुं मुदा','sakala siddhi hetuṁ mudā','the cause of every attainment, and of joy'],
 ['મુરારિ પદ પંકજ','मुरारि पद पंकज','murāri pada paṁkaja','from the lotus feet of Murari'],
 ['સ્ફુરદમન્દ રેણૂત્કટામ્','स्फुरदमन्द रेणूत्कटाम्','sphuradamanda reṇūtkaṭām','she bears their shining, abundant dust'],
 ['તટસ્થ નવ કાનન','तटस्थ नव कानन','taṭastha nava kānana','the fresh groves standing along her banks'],
 ['પ્રકટ મોદ પુષ્પામ્બુના','प्रकट मोद पुष्पाम्बुना','prakaṭa moda puṣpāmbunā','make her waters fragrant with their blossoms'],
 ['સુરાસુરસુપૂજિત','सुरासुरसुपूजित','surāsurasupūjita','worshipped alike by gods and by asuras'],
 ['સ્મરપિતુઃ શ્રિયં બિભ્રતીમ્','स्मरपितुः श्रियं बिभ्रतीम्','smarapituḥ śriyaṁ bibhratīm','she carries the splendour of the father of Kama']
];
var LINE=3.532,demo=$('demo'),list=$('dList'),lyr=$('dLyr'),script='gu',full=false,playing=!reduce,idx=0,dt;
var CLS=['gu','hi','en'];
function render(){
  list.innerHTML=V.map(function(l,i){
    var s=script==='all'?[0,1,2]:[CLS.indexOf(script)];
    return '<div class="dl" data-i="'+i+'">'+s.map(function(k){return '<span class="'+CLS[k]+'">'+l[k]+'</span>'}).join('')+'<em>'+l[3]+'</em></div>';
  }).join('');
  demo.classList.toggle('all',script==='all');
  place();
}
function place(){
  var els=list.children;
  for(var i=0;i<els.length;i++){
    els[i].classList.toggle('on',!full&&i===idx);
    els[i].classList.toggle('near',!full&&Math.abs(i-idx)===1);
  }
  var y;
  if(full){y=Math.max(16,(lyr.clientHeight-list.scrollHeight)/2)}
  else{var a=els[idx];y=lyr.clientHeight/2-(a.offsetTop+a.offsetHeight/2)}
  list.style.transform='translateY('+y+'px)';
  var t=full?0:idx*LINE+1;
  $('dNow').textContent=Math.floor(t/60)+':'+('0'+Math.floor(t%60)).slice(-2);
  $('dFill').style.width=(t/259.3*100)+'%';
}
function tick(){if(!playing||full)return;idx=(idx+1)%V.length;place()}
function setPlay(p){playing=p;$('dPlayIc').textContent=p?'pause':'play_arrow';$('dPlay').setAttribute('aria-label',p?'Pause':'Play')}
$('dPills').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-full')){full=!full;b.classList.toggle('on',full);demo.classList.toggle('full',full);place();return}
  script=b.getAttribute('data-s');
  [].forEach.call(this.querySelectorAll('button[data-s]'),function(x){x.classList.toggle('on',x===b)});
  render();
});
list.addEventListener('click',function(e){var d=e.target.closest('.dl');if(d&&!full){idx=+d.getAttribute('data-i');place()}});
$('dPlay').addEventListener('click',function(){setPlay(!playing)});
$('dMean').addEventListener('change',function(){demo.classList.toggle('mean',this.checked);place()});
setPlay(playing);render();
dt=setInterval(function(){if(!document.hidden)tick()},LINE*1000);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
addEventListener('resize',place);

/* gallery */
var GAL=[['01_player_gujarati','Player'],['02_player_hindi','हिन्दी lyrics'],['03_player_english','Roman lyrics'],['04_all_scripts','All three scripts'],['05_verse_meaning','Verse meaning'],['06_full_text','Full text'],['07_player_light','Light theme'],['16_player_light_all','Light, all scripts'],['08_speed','Playback speed'],['09_volume','Volume'],['10_settings','Settings'],['11_settings_more','More settings'],['15_settings_gujarati','સેટિંગ્સ'],['12_mahatva','Mahatva'],['13_about','About'],['14_contact','Contact']];
var html=GAL.map(function(g){return '<div class="gi"><div class="gp"><div class="pscr"><img src="'+SHOTS+g[0]+'.webp" alt="'+g[1]+' screen" loading="lazy" onerror="this.style.visibility=\'hidden\'"></div></div><span>'+g[1]+'</span></div>'}).join('');
$('track').innerHTML=html+html.replace(/class="gi"/g,'class="gi" aria-hidden="true"');

/* scaling of fixed-size stages */
function fit(wrapId,innerId,w,h,max){
  var wr=$(wrapId),s=Math.min(max||1,wr.clientWidth/w);
  $(innerId).style.transform='scale('+s+')';wr.style.height=(h*s)+'px';return s;
}
function scale(){
  fit('stageWrap','stage',1000,700);
  fit('pcWrap','pcIn',1000,650);
  var f=$('fanWrap'),fs=Math.min(1.3,f.clientWidth/900);
  $('fan').style.transform='scale('+fs+')';f.style.height=(620*fs)+'px';
  $('fan').style.left=f.clientWidth>900*fs?((f.clientWidth-900*fs)/2)+'px':'0';
}
scale();addEventListener('resize',scale);addEventListener('load',scale);
if(reduce)return;

/* hero entrance */
var opts=function(d,delay){return{duration:d,delay:delay,easing:EASE,fill:'backwards'}};
Array.prototype.forEach.call($('heroL').children,function(el,i){
  el.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],opts(800,100+i*90));
});
$('stageWrap').animate([{opacity:0,transform:'translateX(60px) scale(.96)'},{opacity:1,transform:'none'}],opts(1100,250));

/* scroll reveal */
var els=[].slice.call(document.querySelectorAll('[data-reveal]'));
var groups=new Map();
els.forEach(function(el){var p=el.parentNode;if(!groups.has(p))groups.set(p,[]);var a=groups.get(p);el._i=a.length;a.push(el)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;io.unobserve(e.target);
  e.target.animate([{opacity:0,translate:'0 48px'},{opacity:1,translate:'0 0'}],opts(800,(e.target._i%4)*90));
})},{threshold:.1});
els.forEach(function(el){
  var r=el.getBoundingClientRect();
  if(r.top<innerHeight&&r.bottom>0)return;
  io.observe(el);
});
})();
