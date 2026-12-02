/* Additional courses use isolated storage; the Pasar Modal task fixtures remain intact. */
window.SyariahLearning=(()=>{
 const ids=['video','pretest',...Array.from({length:9},(_,i)=>'materi-'+i),'posttest'];
 const key=level=>`lmsku:syariah:${encodeURIComponent(LMSLearning.session)}:${LMSLearning.task}:${level}:v1`;
 const fresh=level=>({schema:1,moduleId:'keuangan-syariah-'+level,completed:level==='basic'?[...ids]:[],started:[],results:{},lastActivity:null});
 function get(level){
  let state;try{state=JSON.parse(localStorage.getItem(key(level)));}catch{}
  if(!state||state.schema!==1||!Array.isArray(state.completed))state=fresh(level);
  const missing=ids.findIndex(id=>!state.completed.includes(id));
  state.completed=ids.slice(0,missing<0?ids.length:missing);
  state.started=Array.isArray(state.started)?state.started.filter(id=>ids.includes(id)):[];
  state.results=state.results||{};
  // Keep prior completion while adapting saved results to the current four questions.
  for(const id of ['pretest','posttest']){
   const result=state.results[id],questions=SyariahContent[level][id];
   if(result&&Array.isArray(result.answers)&&result.answers.length>=questions.length){
    result.answers=result.answers.slice(0,questions.length);result.total=questions.length;
    result.score=result.answers.filter((answer,i)=>answer===questions[i].answer).length;
   }
  }
  return state;
 }
 const unlocked=level=>level==='basic'||get('basic').completed.length===ids.length;
 function status(level,id){const state=get(level),i=ids.indexOf(id);return !unlocked(level)||i<0?'Locked':state.completed.includes(id)?'Completed':i>0&&!state.completed.includes(ids[i-1])?'Locked':state.started.includes(id)?'In Progress':'Available';}
 function start(level,id){if(status(level,id)==='Locked')return;const state=get(level);if(state.lastActivity===id&&state.started.includes(id))return;state.lastActivity=id;if(!state.started.includes(id))state.started.push(id);localStorage.setItem(key(level),JSON.stringify(state));}
 function complete(level,id,answers){
  if(status(level,id)==='Locked')throw Error('Selesaikan aktivitas sebelumnya terlebih dahulu.');
  const state=get(level),quiz=id==='pretest'||id==='posttest';
  if(quiz){const questions=SyariahContent[level][id];if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=questions[i].options.length))throw Error('Jawab seluruh soal terlebih dahulu.');state.results[id]={answers,score:answers.filter((a,i)=>a===questions[i].answer).length,total:questions.length};}
  if(!state.completed.includes(id))state.completed.push(id);state.lastActivity=id;localStorage.setItem(key(level),JSON.stringify(state));
 }
 return {ids,key,get,status,start,complete,unlocked};
})();

window.createSupplementaryCourse=function(options){
 const store=options.store,content=options.content,courseName=options.name;
 const total=l=>store.total?store.total(l):store.ids.length;
 const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const query=()=>new URLSearchParams(location.hash.split('?')[1]||'');
 const level=()=>query().get('level')==='intermediate'?'intermediate':'basic';
 const isCourse=options.matches;
 const listUrl=l=>options.listUrl?options.listUrl(l):routes.module+'?module='+options.slug+'&level='+l;
 const categoryUrl=routes.category+'?module='+options.slug;
 const activityUrl=(l,id)=>routes.detail+'?module='+options.slug+'&level='+l+'&'+(id.startsWith('materi-')?'materi='+id.slice(7):'type='+id);
 const currentId=()=>query().has('type')?query().get('type'):/^[0-8]$/.test(query().get('materi')||'')?'materi-'+query().get('materi'):null;
 const title=(l,id)=>id==='video'?content[l].videoTitle:id==='pretest'?'Pre Test':id==='posttest'?'Post Test':content[l].lessons[Number(id.slice(7))]?.title||'Aktivitas tidak ditemukan';
 const next=l=>store.ids.find(id=>store.status(l,id)!=='Completed'&&store.status(l,id)!=='Locked');
 let retakeHash=null;
 function breadcrumb(l,current){return `<nav class="stage-breadcrumb" aria-label="Breadcrumb"><a href="#/Dashboard?section=modules">Daftar Modul</a>${moduleChevron}<a href="${categoryUrl}">${escape(courseName)}</a>${moduleChevron}${current?`<a href="${listUrl(l)}">${content[l].name}</a>${moduleChevron}<span aria-current="page">${escape(current)}</span>`:`<span aria-current="page">${content[l].name}</span>`}</nav>`;}
 const topbar=(l,current)=>`<div class="stage-topbar">${breadcrumb(l,current)}${activityDrawerButton()}</div>`;
 function card(l,id){
  const status=store.status(l,id),done=status==='Completed',locked=status==='Locked',type=id==='video'?'video':id.startsWith('materi-')?'reading':'quiz';
  return `<a class="learning-activity-card activity-${done?'completed':'pending'} activity-type-${type}${locked?' access-locked':''}" data-activity="${id}" data-status="${status}" href="${activityUrl(l,id)}"><span class="learning-activity-icon">${activityStatusIcon(type)}</span><span class="learning-activity-info">${type==='reading'?`<span class="learning-material-number">MATERI ${Number(id.slice(7))+1}</span>`:''}<span class="learning-activity-title">${escape(title(l,id))}</span>${type==='reading'?'':`<small>${id==='video'?'Video pembelajaran':id==='pretest'?'Evaluasi awal pembelajaran':'Evaluasi akhir pembelajaran'}</small>`}</span><span class="learning-activity-state"><span class="learning-activity-badge">${done?activityStatusIcon('completed'):''}${done?'Selesai':'Belum Dimulai'}</span>${locked?`<span class="learning-access-lock" role="img" aria-label="Selesaikan aktivitas sebelumnya">${activityStatusIcon('locked')}</span>`:''}</span>${moduleChevron}</a>`;
 }
 function overview(l){
  const count=store.get(l).completed.length,pct=Math.round(count/total(l)*100),upcoming=next(l);
  return `<div class="learning-stages activity-overview syariah-page">${topbar(l)}<div class="stage-content"><h1>Modul ${escape(courseName)} (${content[l].name})</h1><section class="learning-summary"><div class="learning-summary-head"><h2>${count===total(l)?'Pembelajaran Selesai':'Progres Pembelajaran'}</h2><strong>${pct}%</strong></div><div class="learning-summary-count">${count} dari ${total(l)} aktivitas selesai</div><progress max="${total(l)}" value="${count}" aria-label="Progres ${content[l].name}">${pct}%</progress>${upcoming?`<div class="learning-next"><div class="learning-next-info"><span>Aktivitas berikutnya</span><strong>${escape(title(l,upcoming))}</strong></div><a href="${activityUrl(l,upcoming)}">Buka Aktivitas${moduleChevron}</a></div>`:''}</section>${store.ids.includes('video')?`<section class="activity-group"><h2>Video ILM (Iklan Layanan Masyarakat)</h2>${card(l,'video')}</section>`:''}<section class="activity-group"><h2>Pre Test</h2>${card(l,'pretest')}</section><section class="activity-group"><h2>Materi Pembelajaran</h2><div class="learning-material-grid">${store.ids.filter(id=>id.startsWith('materi-')).map(id=>card(l,id)).join('')}</div></section><section class="activity-group"><h2>Post Test</h2>${card(l,'posttest')}</section></div>${activityDrawerMarkup()}</div>`;
 }
 function identity(l,id){const done=store.status(l,id)==='Completed',label=id==='video'?'VIDEO PEMBELAJARAN':id==='pretest'?'EVALUASI AWAL':id==='posttest'?'EVALUASI AKHIR':'MATERI '+(Number(id.slice(7))+1);return `<div class="lesson-heading"><div class="lesson-identity"><span class="lesson-number">${label}</span><h1>${escape(title(l,id))}</h1></div><span class="lesson-status status${done?' is-completed':''}">${done?activityStatusIcon('completed'):''}${done?'Selesai':'Belum Dimulai'}</span></div>`;}
 const navigationLabel=(l,id)=>id.startsWith('materi-')?`Materi ${Number(id.slice(7))+1} - ${title(l,id)}`:title(l,id);
 const buttonLabel=(l,id)=>id.startsWith('materi-')?`<span class="lesson-nav-material-full">${escape(navigationLabel(l,id))}</span><span class="lesson-nav-material-short" aria-hidden="true">Materi ${Number(id.slice(7))+1}</span>`:escape(navigationLabel(l,id));
 function navigation(l,id){if(store.status(l,id)==='Locked')return '';if((id==='pretest'||id==='posttest')&&(store.status(l,id)!=='Completed'||retakeHash===location.hash))return '';const i=store.ids.indexOf(id),previous=store.ids[i-1],following=store.ids[i+1];return `<nav class="lesson-navigation" aria-label="Navigasi antaraktivitas">${previous?`<a class="lesson-nav-link lesson-previous" href="${activityUrl(l,previous)}">${moduleChevron}<strong>${buttonLabel(l,previous)}</strong></a>`:`<a class="lesson-nav-link lesson-previous" href="${listUrl(l)}"><strong>Daftar Aktivitas</strong></a>`}${following?`<a class="lesson-nav-link lesson-next" href="${activityUrl(l,following)}"><strong>${buttonLabel(l,following)}</strong>${moduleChevron}</a>`:`<a class="lesson-nav-link lesson-next" href="${listUrl(l)}"><strong>Kembali ke Daftar Aktivitas</strong>${moduleChevron}</a>`}</nav>`;}
 function quiz(l,id){
  const questions=content[l][id],result=store.get(l).results[id];
  if(store.status(l,id)==='Completed'&&retakeHash!==location.hash)return `<div class="quiz-result"><h2>${title(l,id)} Selesai</h2><p>${result?`Hasil: ${result.score} dari ${result.total} jawaban benar.`:'Aktivitas ini sudah selesai pada riwayat akun.'}</p><p>Anda dapat mengulang tes. Hasil terbaru akan disimpan.</p><button type="button" class="pretest-start quiz-submit quiz-retake" id="syariah-retake">Ulangi ${title(l,id)}</button></div>`;
  return `<form id="syariah-quiz" class="activity-quiz">${questions.map((q,i)=>`<fieldset><legend><span class="quiz-question-number">Soal ${i+1}</span>${escape(q.text)}</legend><div class="quiz-options">${q.options.map((option,j)=>`<label><input type="radio" name="q${i}" value="${j}" required><span>${escape(option)}</span></label>`).join('')}</div></fieldset>`).join('')}<button type="submit" class="pretest-start quiz-submit">Kirim Jawaban</button></form>`;
 }
 function reading(l,id){
  const item=content[l].lessons[Number(id.slice(7))];
  return '<div class="lesson-reading" id="supplementary-reading" tabindex="0"><p>'+escape(item.concept)+'</p><p id="lesson-end">'+escape(item.example)+'</p></div>';
 }
 function lockedPage(l,id){
  const upcoming=next(l),isLesson=id.startsWith('materi-');
  const target=upcoming?.startsWith('materi-')?'Materi '+(Number(upcoming.slice(7))+1):upcoming?title(l,upcoming):'';
  const explanation=upcoming?'Selesaikan '+navigationLabel(l,upcoming)+' terlebih dahulu untuk membuka '+(isLesson?'materi':'aktivitas')+' ini.':'Selesaikan aktivitas sebelumnya terlebih dahulu.';
  return '<div class="learning-stages activity-overview locked-activity lesson-page syariah-page">'+topbar(l,isLesson?'Materi '+(Number(id.slice(7))+1):title(l,id))+'<div class="stage-content">'+identity(l,id)+'<section class="locked prerequisite-panel prerequisite-compact"><span class="prerequisite-icon">'+activityStatusIcon('locked')+'</span><div class="prerequisite-content"><h2>'+(isLesson?'Materi':'Aktivitas')+' ini belum dapat diakses</h2><p>'+escape(explanation)+'</p><div class="prerequisite-actions">'+(upcoming?'<a class="stage-action" href="'+activityUrl(l,upcoming)+'">Lanjutkan ke '+escape(target)+moduleChevron+'</a>':'')+'<a class="prerequisite-back" href="'+listUrl(l)+'">Kembali ke Daftar Aktivitas</a></div></div></section></div>'+activityDrawerMarkup()+'</div>';
 }
 function detailPage(l,id){
  if(!store.ids.includes(id))return `<div class="learning-stages syariah-page">${topbar(l,'Aktivitas')}<div class="stage-content"><h1>Aktivitas tidak ditemukan</h1><a href="${listUrl(l)}">Kembali ke Daftar Aktivitas</a></div>${activityDrawerMarkup()}</div>`;
  const quizPage=id==='pretest'||id==='posttest';
  if(store.status(l,id)==='Locked')return lockedPage(l,id);
  store.start(l,id);const body=id==='video'?`<div class="lesson-video"><video id="syariah-video" controls playsinline preload="metadata" aria-label="${escape(content[l].videoTitle)}"><source src="${content[l].video}" type="video/webm"><track kind="subtitles" src="${content[l].subtitle||`assets/syariah-${l}-intro.vtt?v=2`}" srclang="id" label="Bahasa Indonesia"></video><button class="video-center-play" type="button" aria-label="Putar video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>`:quizPage?quiz(l,id):reading(l,id);
  return `<div class="learning-stages lesson-page syariah-page${quizPage?' quiz-page':''}${id==='video'?' video-lesson-page':''}">${topbar(l,id.startsWith('materi-')?'Materi '+(Number(id.slice(7))+1):id==='video'?'Video Edukasi':title(l,id))}<section class="stage-content detail lesson-detail"><div class="lesson-column">${identity(l,id)}${body}${navigation(l,id)}</div></section>${activityDrawerMarkup()}</div>`;
 }
 const originalCategory=category;
 category=function(){
  if(!(options.matchesCategory||isCourse)())return originalCategory();
  return `<div class="learning-stages stage-levels-page syariah-page"><div class="stage-topbar"><nav class="stage-breadcrumb" aria-label="Breadcrumb"><a href="#/Dashboard?section=modules">Daftar Modul</a>${moduleChevron}<span aria-current="page">${escape(courseName)}</span></nav>${activityDrawerButton()}</div><div class="stage-content"><div class="stage-intro"><h1>${escape(courseName)}</h1><p>${escape(options.intro)}</p></div><h2 class="stage-level-heading">Tahapan Pembelajaran</h2><div class="stage-grid">${['basic','intermediate'].map(l=>{const count=store.get(l).completed.length,locked=!store.unlocked(l),pct=Math.round(count/total(l)*100);return `<article class="stage-card${locked?' is-locked':''}" data-level="${l}"><div class="stage-card-top"><span class="stage-icon">${stageIcon(locked)}</span><span class="stage-badge stage-status-${locked?'locked':count===total(l)?'completed':count?'progress':'new'}">${locked?'Terkunci':count===total(l)?'Selesai':count?'Sedang Berlangsung':'Belum Dimulai'}</span></div><h3>${content[l].name}</h3><p>${content[l].intro}</p>${count?`<div class="stage-progress"><div><span>${count} dari ${total(l)} aktivitas selesai</span><strong>${pct}%</strong></div><progress max="${total(l)}" value="${count}" aria-label="Progres ${content[l].name}"></progress></div>`:''}${locked?'<span class="stage-unavailable">Selesaikan Basic terlebih dahulu.</span>':`<a class="stage-action" href="${listUrl(l)}">Lihat Aktivitas${moduleChevron}</a>`}</article>`;}).join('')}</div></div>${activityDrawerMarkup()}</div>`;
 };
 const originalCertificates=availableCertificates;
 availableCertificates=function(){const list=originalCertificates();if(options.certificateId&&store.get('intermediate').completed.length===total('intermediate')&&store.unlocked('intermediate'))list.push({id:options.certificateId,module:courseName,level:'Intermediate'});return list;};
 function updateCounts(){const count=availableCertificates().length,badge=document.querySelector('.bell b');badge.textContent=count;badge.hidden=count===0;document.querySelector('.bell').setAttribute('aria-label','Notifikasi, '+count+' pemberitahuan');const metric=document.querySelector('.metric-certificates b');if(metric)metric.textContent=count;}
 function init(l,id){
  document.querySelector('#syariah-retake')?.addEventListener('click',()=>{retakeHash=location.hash;render();document.querySelector('#syariah-quiz input')?.focus({preventScroll:true});});
  document.querySelector('#syariah-quiz')?.addEventListener('submit',event=>{event.preventDefault();const form=new FormData(event.currentTarget),answers=content[l][id].map((_,i)=>form.has('q'+i)?Number(form.get('q'+i)):null);if(learningAction(()=>store.complete(l,id,answers))){retakeHash=null;render();}});
  const reading=document.querySelector('#supplementary-reading');
  if(reading&&store.status(l,id)!=='Completed')learningPageCleanup=observeManualReadingScroll(reading,id,{status:activity=>store.status(l,activity),complete:activity=>store.complete(l,activity)});
  const video=document.querySelector('#syariah-video');
  installCenteredVideoPlay(video);
  if(video)learningPageCleanup=setupLocalVideoSubtitles(video,'WEBVTT\n\n00:00:00.000 --> 00:00:05.200\n'+content[l].slides.map(slide=>slide.filter(Boolean).join('. ')).join(' ')+'\n');
  video?.addEventListener('ended',()=>{if(!video.ended||!Number.isFinite(video.duration))return;let end=0;for(let i=0;i<video.played.length;i++){if(video.played.start(i)>end+.15)return;end=video.played.end(i);}if(end<video.duration-.15)return;if(learningAction(()=>store.complete(l,'video'))){const badge=document.querySelector('.lesson-status');badge.classList.add('is-completed');badge.innerHTML=activityStatusIcon('completed')+'Selesai';}});
 }
 const baseRender=render;
 render=function(){
  if(retakeHash!==location.hash)retakeHash=null;
  if(isCourse()&&(location.hash.startsWith(routes.module)||location.hash.startsWith(routes.detail))){
   learningPageCleanup();learningPageCleanup=()=>{};closeActivityDrawer(false);bannerCleanup();closeHeaderDropdown();
   const l=level(),detail=location.hash.startsWith(routes.detail),id=detail?currentId():null;
   document.body.dataset.page=detail?'detail':'module';app.className='';app.innerHTML=!store.unlocked(l)?category():detail?detailPage(l,id):overview(l);
   document.title=(detail&&id?title(l,id):courseName+' '+content[l].name)+' | LMSKU';syncHeaderNavigation(document.body.dataset.page);window.scrollTo(0,0);init(l,id);
  }else baseRender();
  updateCounts();
 };
 render();
};
window.createSupplementaryCourse({store:SyariahLearning,content:SyariahContent,name:"Keuangan Syariah",slug:"keuangan-syariah",intro:"Pelajari fondasi keuangan syariah, lalu perdalam penerapannya melalui analisis dan studi kasus.",certificateId:"keuangan-syariah-intermediate",matches:()=>new URLSearchParams(location.hash.split("?")[1]||"").get("module")==="keuangan-syariah"});
