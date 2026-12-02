/* Extend existing presentation without replacing the route structure. */
const learning = window.LMSLearning;
function currentActivity(){
 const q=new URLSearchParams(location.hash.split('?')[1]||'');
 if(q.has('type'))return ['video','pretest','posttest'].includes(q.get('type'))?q.get('type'):null;
 const raw=q.get('materi');return raw!==null&&/^(0|[1-9]\d*)$/.test(raw)&&Number(raw)<learning.lessonCount?`materi-${Number(raw)}`:null;
}
function activityTitle(id){return id==='video'?'Video Edukasi Keuangan Sektor Pasar Modal':id==='pretest'?'Pre Test':id==='posttest'?'Post Test':`${Number(id.split('-')[1])+1}. ${lessons[Number(id.split('-')[1])]}`;}
const existingTile=tile;
// A visit keeps its original indicator even if learning state changes meanwhile.
let displayedActivity=null;
let quizRetake=null;
tile=function(title,image,url,extra=''){
 const q=new URLSearchParams(url.split('?')[1]||'');const id=q.get('type')||`materi-${q.get('materi')}`;
 const status=learning.status(id);
 return existingTile(title,image,url,extra).replace('<a ',`<a data-status="${status}" `);
};
function activityIdentityMarkup(id,done){
 const material=id.startsWith('materi-'),index=material?Number(id.slice(7)):null;
 const label=material?'MATERI '+(index+1):id==='video'?'VIDEO PEMBELAJARAN':id==='pretest'?'EVALUASI AWAL':'EVALUASI AKHIR';
 const title=material?lessons[index]:activityTitle(id);
 return `<div class="lesson-heading"><div class="lesson-identity"><span class="lesson-number">${label}</span><h1>${title}</h1></div><span class="lesson-status status${done?' is-completed':''}">${done?activityStatusIcon('completed'):''}${done?'Selesai':'Belum Dimulai'}</span></div>`;
}
function activityNavigationMarkup(id){
 if((id==='pretest'||id==='posttest')&&(learning.status(id)!=='Completed'||quizRetake===location.hash))return '';
 const index=learning.ids.indexOf(id),previous=learning.ids[index-1],next=learning.ids[index+1];
 const label=target=>target.startsWith('materi-')?`Materi ${Number(target.slice(7))+1} - ${lessons[Number(target.slice(7))]}`:activityName(target);
 const buttonLabel=target=>target.startsWith('materi-')?`<span class="lesson-nav-material-full">${label(target)}</span><span class="lesson-nav-material-short" aria-hidden="true">Materi ${Number(target.slice(7))+1}</span>`:label(target);
 return `<nav class="lesson-navigation" aria-label="Navigasi antaraktivitas">${previous?`<a class="lesson-nav-link lesson-previous" href="${activityUrl(previous)}" aria-label="Aktivitas Sebelumnya: ${label(previous)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg><strong>${buttonLabel(previous)}</strong></a>`:`<a class="lesson-nav-link lesson-previous" href="${routes.module}"><strong>Daftar Aktivitas</strong></a>`}${next?`<a class="lesson-nav-link lesson-next" href="${activityUrl(next)}" aria-label="Aktivitas Berikutnya: ${label(next)}"><strong>${buttonLabel(next)}</strong>${moduleChevron}</a>`:`<a class="lesson-nav-link lesson-next" href="${routes.module}"><strong>Kembali ke Daftar Aktivitas</strong>${moduleChevron}</a>`}</nav>`;
}
function activityContentPage(id,done,content){
 const current=id.startsWith('materi-')?'Materi '+(Number(id.slice(7))+1):id==='video'?'Video Edukasi Keuangan Sektor Pasar Modal':activityTitle(id);
 return `<div class="learning-stages lesson-page${id==='pretest'||id==='posttest'?' quiz-page':id==='video'?' video-lesson-page':''}"><div class="stage-topbar">${activityBreadcrumb(current)}${activityDrawerButton()}</div><section class="stage-content detail lesson-detail"><div class="lesson-column">${activityIdentityMarkup(id,done)}${content}${activityNavigationMarkup(id)}</div></section>${activityDrawerMarkup()}</div>`;
}
function readingLessonPage(id,done){
 const index=Number(id.slice(7));
 const content=`<div class="lesson-reading" id="lesson-reading" tabindex="0">${learning.content[index].map((paragraph,i,all)=>`<p${i===all.length-1?' id="lesson-end"':''}>${paragraph}</p>`).join('')}</div>`;
 return activityContentPage(id,done,content);
}
function quizActivityPage(id,done){
 const showResult=done&&quizRetake!==location.hash;
 const title=activityTitle(id),result=learning.getState().results[id];
 const content=showResult?`<div class="quiz-result"><h2>${title} Selesai</h2><p>${result?`Hasil: ${result.score} dari ${result.total} jawaban benar.`:'Aktivitas selesai pada kondisi awal sesi pengujian.'}</p><p>Anda dapat mengulang tes. Hasil terbaru akan disimpan.</p><button id="retake-quiz" class="pretest-start quiz-submit quiz-retake" type="button">Ulangi ${title}</button></div>`:`<form id="learning-quiz" class="activity-quiz">${learning.questions.map((question,i)=>`<fieldset><legend><span class="quiz-question-number">Soal ${i+1}</span>${question.text}</legend><div class="quiz-options">${question.options.map((option,j)=>`<label><input type="radio" name="q${i}" value="${j}" required><span>${option}</span></label>`).join('')}</div></fieldset>`).join('')}<button class="pretest-start quiz-submit" type="submit">Kirim Jawaban</button></form>`;
 return activityContentPage(id,done,content);
}
detail=function(){
 const id=currentActivity();
 if(!id)return `<section class="panel detail"><h1>Aktivitas tidak ditemukan</h1>${back(routes.module)}</section>`;
 const title=activityTitle(id),locked=learning.status(id)==='Locked';
 if(locked)return lockedActivityPage(id);
 if(!locked)learning.start(id);
 const actualDone=learning.status(id)==='Completed';
 if(!displayedActivity||displayedActivity.hash!==location.hash)displayedActivity={hash:location.hash,done:actualDone};
 const done=id==='pretest'||id==='posttest'?actualDone:displayedActivity.done;
 if(id.startsWith('materi-'))return readingLessonPage(id,done);
 if(id==='pretest'||id==='posttest')return quizActivityPage(id,done);
 return activityContentPage(id,done,`<div class="lesson-video"><video id="learning-video" controls playsinline preload="auto" aria-label="Pengantar pasar modal"><source src="assets/pasar-modal-intro.mp4" type="video/mp4"><track kind="subtitles" src="assets/pasar-modal-intro.vtt?v=1" srclang="id" label="Bahasa Indonesia"></video><button class="video-center-play" type="button" aria-label="Putar video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>`);
};

function learningAction(action){try{action();}catch(error){toast(`Perubahan belum tersimpan: ${error.message}`);return false;}return true;}
function setupLocalVideoSubtitles(video,captions){
 const track=video?.querySelector('track');
 if(!track||location.protocol!=='file:')return ()=>{};
 track.dataset.source=track.getAttribute('src');
 const url=URL.createObjectURL(new Blob([captions],{type:'text/vtt'}));
 track.src=url;
 return ()=>URL.revokeObjectURL(url);
}
function observeManualReadingScroll(reading,id,progress=learning){
 const page=document.querySelector('.detail'),root=document.scrollingElement;
 let gesture=null,distance=0,disposed=false;
 const timer=setTimeout(()=>finish(),3000);
 const sources=[];
 for(let element=reading;element;element=element.parentElement){
  if(element===root||(/auto|scroll/.test(getComputedStyle(element).overflowY)&&element.scrollHeight>element.clientHeight))sources.push(element);
 }
 if(!sources.includes(root))sources.push(root);
 const positions=new Map(sources.map(source=>[source,source.scrollTop]));
 function sourceFor(target){return sources.find(source=>source===root||source.contains(target));}
 function arm(event,direction,budget=Infinity){
  if(!event.isTrusted||document.hidden||!page.contains(event.target)||!direction)return;
  const source=sourceFor(event.target);
  // When the full reading already fits, accept a genuine scroll gesture without
  // adding artificial page height. Synthetic input and hidden readings stay ignored.
  const rect=reading.getBoundingClientRect(),headerBottom=document.querySelector('header')?.getBoundingClientRect().bottom||0;
  if(source.scrollHeight<=source.clientHeight+1&&rect.top>=headerBottom&&rect.bottom<=innerHeight&&progress.status(id)!=='Completed'){
   distance+=Math.min(Number.isFinite(budget)?budget:30,30);
   if(distance>=30)finish();
   return;
  }
  // Passive wheel delivery can happen after the compositor moved scrollTop.
  gesture={source,last:positions.get(source),direction:Math.sign(direction),remaining:budget,until:performance.now()+700};
 }
 const wheel=event=>{
  const unit=event.deltaMode===1?(parseFloat(getComputedStyle(reading).lineHeight)||16):event.deltaMode===2?innerHeight:1;
  arm(event,event.deltaY,Math.abs(event.deltaY)*unit);
 };
 const key=event=>{
  if(event.ctrlKey||event.altKey||event.metaKey||event.target.closest('input,textarea,select,button,[contenteditable="true"]'))return;
  const direction=({ArrowDown:1,PageDown:1,End:1,ArrowUp:-1,PageUp:-1,Home:-1,' ':event.shiftKey?-1:1})[event.key];
  arm(event,direction);
 };
 let touchY=null;
 const touchstart=event=>{touchY=event.touches[0]?.clientY??null;};
 const touchmove=event=>{const next=event.touches[0]?.clientY;if(touchY!==null&&next!==undefined)arm(event,touchY-next,Math.abs(touchY-next));touchY=next??null;};
 // Native scrollbar dragging is also manual input. Only accept its gutter.
 let scrollbar=null;
 const pointerdown=event=>{
  if(!event.isTrusted)return;
  const source=sourceFor(event.target),rect=source===root?{right:innerWidth,top:0,bottom:innerHeight}:source.getBoundingClientRect();
  const gutter=source===root?innerWidth-root.clientWidth:source.offsetWidth-source.clientWidth;
  if(gutter>0&&event.clientX>=rect.right-gutter&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom){scrollbar=source;gesture={source,last:source.scrollTop,direction:0,remaining:Infinity,until:Infinity};}
 };
 const pointerup=()=>{scrollbar=null;gesture=null;};
 const scroll=event=>{
  const source=event.target===document?root:event.target;
  if(positions.has(source))positions.set(source,source.scrollTop);
  if(disposed||!gesture||source!==gesture.source||performance.now()>gesture.until||document.hidden||progress.status(id)==='Completed')return;
  const delta=source.scrollTop-gesture.last;gesture.last=source.scrollTop;
  if(!delta||(!scrollbar&&Math.sign(delta)!==gesture.direction))return;
  const manualDistance=Math.min(Math.abs(delta),gesture.remaining);
  distance+=manualDistance;gesture.remaining-=manualDistance;
  if(distance>=30)finish();
 };
 const listeners=[['wheel',wheel],['keydown',key],['touchstart',touchstart],['touchmove',touchmove],['pointerdown',pointerdown],['pointerup',pointerup],['scroll',scroll]];
 listeners.forEach(([type,handler])=>document.addEventListener(type,handler,{capture:true,passive:true}));
 function finish(){
  if(disposed)return;
  if(progress.status(id)!=='Completed'&&learningAction(()=>progress.complete(id))){
   const badge=document.querySelector('.lesson-status');
   if(badge){badge.classList.add('is-completed');badge.innerHTML=activityStatusIcon('completed')+'Selesai';}
  }
  cleanup();
 }
 function cleanup(){disposed=true;clearTimeout(timer);listeners.forEach(([type,handler])=>document.removeEventListener(type,handler,true));}
 return cleanup;
}
function initLearningPage(){
 const id=currentActivity();
 const reading=document.querySelector('#lesson-reading');
 if(reading&&learning.status(id)!=='Completed')learningPageCleanup=observeManualReadingScroll(reading,id);
 document.querySelector('#learning-quiz')?.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(event.currentTarget);
  const answers=learning.questions.map((_,i)=>data.has(`q${i}`)?Number(data.get(`q${i}`)):null);
  if(learningAction(()=>learning.complete(id,answers))){quizRetake=null;render();}
 });
 document.querySelector('#retake-quiz')?.addEventListener('click',()=>{
  quizRetake=location.hash;render();
  document.querySelector('#learning-quiz input')?.focus({preventScroll:true});
 });
 const video=document.querySelector('#learning-video');
 installCenteredVideoPlay(video);
 if(video)learningPageCleanup=setupLocalVideoSubtitles(video,'WEBVTT\n\n00:00:00.000 --> 00:00:02.500\nKenali produk dan tujuan investasimu.\n\n00:00:02.500 --> 00:00:05.200\nPahami risiko dan biaya sebelum membeli.\n');
 video?.addEventListener('ended',()=>{
  if(!video.ended||!Number.isFinite(video.duration))return;
  let watchedUntil=0;
  for(let i=0;i<video.played.length;i++){if(video.played.start(i)>watchedUntil+0.15)return;watchedUntil=video.played.end(i);}
  if(watchedUntil<video.duration-0.15)return;
  learningAction(()=>learning.complete('video'));
 });
 const metric=document.querySelector('.metric-certificates');if(metric){metric.querySelector('b').textContent=String(certificates.length+(learning.getState().certificateAvailable?1:0));metric.setAttribute('aria-label','Lihat sertifikat saya');}
 document.title=document.body.dataset.page==='detail'&&id?`${activityTitle(id)} | LMSKU`:document.title;
}

function installCenteredVideoPlay(video){
 if(!video)return;
 const button=video.parentElement?.querySelector('.video-center-play');if(!button)return;
 const sync=()=>{button.hidden=!video.paused;};
 button.addEventListener('click',()=>{video.play().catch(()=>{});});
 video.addEventListener('play',sync);video.addEventListener('pause',sync);video.addEventListener('ended',sync);sync();
}
const originalRender=render;
let learningPageCleanup=()=>{};
render=function(){learningPageCleanup();learningPageCleanup=()=>{};if(quizRetake!==location.hash)quizRetake=null;if(!location.hash.startsWith(routes.detail))displayedActivity=null;originalRender();initLearningPage();};
window.addEventListener('storage',event=>{
 if(event.storageArea!==localStorage||(event.key!==learning.key&&event.key!==null))return;
 if(!learning.sync(event.key===null?null:event.newValue))return;
 // Preserve the current lesson, quiz answers, video and scroll position.
 // Detail pages use the synchronized state on the next learning action/visit.
 if(document.body.dataset.page!=='detail')render();
});
render();
