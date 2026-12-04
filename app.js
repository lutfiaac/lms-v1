const originalAssets={"logo":"assets/lms-logo.png","banner":"assets/original/gambar_1640cfd404e4596b.png","greeting":"assets/profile-avatar.svg","points":"assets/original/gambar_bafef81737dc93d2.png","avatar":"assets/profile-avatar.svg","knowledge":"assets/original/gambar_33c85370dd510452.png","activity-mini":"assets/original/gambar_a5b109061a8e5076.png","document":"assets/original/gambar_8593800292631d19.png","video":"assets/original/gambar_016e2fe0155eda4d.svg","test":"assets/original/gambar_aef53b3469c51628.svg","edit":"assets/original/gambar_22181c748b7b28e0.svg","chart":"assets/original/gambar_25a42a82bdbdab73.svg","rank-star":"assets/original/gambar_0ce2a1354882712c.svg","metric-star":"assets/original/gambar_fae8c926b02319b6.svg","merchandise":"assets/original/gambar_46606f815f283904.svg","heart":"assets/original/gambar_0cddc36df6762bac.svg","learning":"assets/original/gambar_ae43bf860ae9f0bb.svg","forum":"assets/original/gambar_a26abec564d41944.svg","calendar":"assets/original/gambar_6e4432914d590ad8.svg","module-0":"assets/original/gambar_b6de84e1600a2886.jpg","module-1":"assets/original/gambar_23ba9d56b43bd21a.png","module-2":"assets/original/gambar_8e92a54262bc095d.jpg","module-3":"assets/original/gambar_8f8b12a6eaae9bbb.png","module-4":"assets/original/gambar_ece0aec5c45e7daf.png","module-5":"assets/original/gambar_f856ac1a49c0938a.png","module-6":"assets/original/gambar_f3f2035cbcf9cafe.png","module-7":"assets/original/gambar_aa183c17af922104.jpg","module-8":"assets/original/gambar_eeb9284b70ca9d77.jpg","module-9":"assets/original/gambar_8ac90d3365ee61a1.jpg","module-10":"assets/original/gambar_2421076eb810a663.jpg","module-11":"assets/original/gambar_69766aee4eea016c.png","module-12":"assets/original/gambar_24e9810bf33788fa.jpg","module-13":"assets/original/gambar_aa9ef588af3428a9.png","module-14":"assets/original/gambar_d98e553eb0d683d5.jpg","module-15":"assets/original/gambar_92b9169ab57dc89b.png","academy-0":"assets/original/gambar_5b94f2d6166aeea5.png","academy-1":"assets/original/gambar_ecf208e4c9aca774.png","academy-2":"assets/original/gambar_12af2ce955b9be5e.jpg","academy-3":"assets/original/gambar_7faba895c823f46d.jpg","academy-4":"assets/original/gambar_533a0162f58247d6.jpg","academy-5":"assets/original/gambar_5cdba005f4ff6720.jpg","academy-6":"assets/original/gambar_164aecbb2b2b8b12.jpg","academy-7":"assets/original/gambar_b92ab880c9a81e0b.jpg","medal-0":"assets/original/gambar_9b4ce39a49e1a3bd.png","medal-1":"assets/original/gambar_27d509e41e619275.png","medal-2":"assets/original/gambar_268e8e3521a455c2.png","medal-3":"assets/original/gambar_9d3a98241af8e6f9.png","medal-4":"assets/original/gambar_7c3883b754090274.png"};
const originalImage=(name,cls='')=>`<img class="ui-icon original-icon ${cls}" src="${originalAssets[name]}" alt="" aria-hidden="true">`;
const iconBodies={"calendar": "<rect x=\"4\" y=\"6\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 11h16M8 3v6m8-6v6\"/>", "edit": "<path d=\"m15 4 5 5-11 11H4v-5L15 4Z\"/><path d=\"m12 7 5 5M3 22h18\"/>", "bell": "<path d=\"M5 17h14l-2-4V9a5 5 0 0 0-10 0v4l-2 4Z\" fill=\"currentColor\"/><path d=\"M10 20h4M12 2v2\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"currentColor\"/><path d=\"M12 6v6l4 2\" stroke=\"#054f98\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\" fill=\"currentColor\"/><path d=\"M4 21v-3c0-7 16-7 16 0v3Z\" fill=\"currentColor\"/>", "eye": "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "library": "<path d=\"M3 7h7l2-3h9v17H3Z\"/><path d=\"M3 9h18\"/>", "chart": "<rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"m6 15 4-5 4 2 4-6\" stroke=\"white\"/>", "star": "<path d=\"m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1Z\" fill=\"currentColor\" stroke=\"none\"/>", "document": "<path d=\"M6 2h8l6 6v12a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z\" fill=\"#ffda98\" stroke=\"none\"/><path d=\"M14 2v6h6\" stroke=\"white\" stroke-width=\"2\"/><path d=\"M8 13h5m-5 4h7\" stroke=\"#ffa300\" stroke-linecap=\"round\"/>", "chat": "<path d=\"M12 2a10 10 0 0 0-8 16l-2 4 5-2A10 10 0 1 0 12 2Z\" fill=\"#9dbed8\" stroke=\"none\"/><circle cx=\"7\" cy=\"12\" r=\"1.4\" fill=\"#145aa6\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\" fill=\"#145aa6\" stroke=\"none\"/><circle cx=\"17\" cy=\"12\" r=\"1.4\" fill=\"#145aa6\" stroke=\"none\"/>"};
Object.assign(iconBodies, {
 ticket:'<path d="M5 3h14a3 3 0 0 1 3 3v3a3 3 0 0 0 0 6v3a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-3a3 3 0 0 0 0-6V6a3 3 0 0 1 3-3Z" fill="#ffda9f" stroke="none"/><path d="m12 6 2 4 4 .5-3 3 .8 4.5-3.8-2-3.8 2 .8-4.5-3-3 4-.5Z" fill="#ff9f08" stroke="none"/>',
 heart:'<path d="M12 21S1 15 1 8C1 1 9 0 12 6c3-6 11-5 11 2 0 7-11 13-11 13Z" fill="#c72931" stroke="none"/><path d="M15 3c5-2 8 1 8 5 0 4-3 8-8 11Z" fill="#e99a9e" stroke="none"/>',
 copies:'<path d="M8 3h10l3 3v15H8Z" fill="currentColor" stroke="none"/><path d="M5 17H2V1h12v2M15 3v5h6"/>',
 checkbox:'<rect x="3" y="3" width="18" height="18" stroke="#999" stroke-width="2.5" stroke-dasharray="5 2"/>',
 archive:'<path d="M3 5h18v16H3Z" fill="#e5a52a" stroke="#b77919"/><path d="M2 2h20v5H2Z" fill="#ffc85b" stroke="#b77919"/><path d="M10 3h4v11l-2-2-2 2Z" fill="#e4821b" stroke="#a56b21"/>'
});
const icon=(name,cls='')=>({edit:1,chart:1,heart:1,chat:1}[name]?originalImage(name==='chat'?'forum':name,cls):`<svg class="ui-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${iconBodies[name]||''}</svg>`);
const modules=['Perbankan','Pengenalan OJK dan Waspada Investasi','Perencanaan Keuangan','Pasar Modal','Pergadaian','Perusahaan Pembiayaan','Asuransi','Dana Pensiun','Fintech','Digital Financial Literacy','Keuangan Syariah','Bulion','Aset Kripto','Lembaga Keuangan Mikro','Lembaga Penjaminan','Perusahaan Modal Ventura'];
const moduleDescriptions={
 'Perbankan':'Kenali layanan, produk, dan peran bank dalam mengelola keuangan.',
 'Pengenalan OJK dan Waspada Investasi':'Kenali peran OJK dan cara mengenali tawaran investasi yang perlu diwaspadai.',
 'Perencanaan Keuangan':'Pelajari cara mengatur anggaran dan menyusun tujuan keuangan.',
 'Pasar Modal':'Pelajari dasar investasi serta instrumen yang tersedia di pasar modal.',
 'Pergadaian':'Kenali layanan pergadaian dan pemanfaatannya untuk kebutuhan dana.',
 'Perusahaan Pembiayaan':'Pahami layanan pembiayaan dan hal yang perlu dicermati sebelum menggunakannya.',
 'Asuransi':'Kenali perlindungan asuransi, manfaat, dan hal penting dalam polis.',
 'Dana Pensiun':'Pelajari peran dana pensiun dalam menyiapkan kebutuhan masa depan.',
 'Fintech':'Kenali layanan keuangan digital dan cara menggunakannya dengan bijak.',
 'Digital Financial Literacy':'Tingkatkan kecakapan menggunakan layanan keuangan digital secara aman.',
 'Keuangan Syariah':'Kenali prinsip dan pilihan layanan keuangan berbasis syariah.',
 'Bulion':'Pelajari layanan bulion dan pemanfaatan emas dalam kegiatan keuangan.',
 'Aset Kripto':'Kenali karakteristik, risiko, dan hal yang perlu dipahami tentang aset kripto.',
 'Lembaga Keuangan Mikro':'Pahami peran lembaga keuangan mikro dalam melayani masyarakat.',
 'Lembaga Penjaminan':'Kenali fungsi lembaga penjaminan dalam mendukung akses pembiayaan.',
 'Perusahaan Modal Ventura':'Pelajari peran modal ventura dalam mendukung usaha dan perusahaan rintisan.'
};
const moduleLevels={
 'Perbankan':['Basic','Intermediate'],
 'Pengenalan OJK dan Waspada Investasi':['Basic'],
 'Perencanaan Keuangan':['Basic','Intermediate'],
 'Pasar Modal':['Basic','Intermediate'],
 'Pergadaian':['Basic'],
 'Perusahaan Pembiayaan':['Basic'],
 'Asuransi':['Basic','Intermediate'],
 'Dana Pensiun':['Basic'],
 'Fintech':['Basic','Intermediate'],
 'Digital Financial Literacy':['Basic'],
 'Keuangan Syariah':['Basic','Intermediate'],
 'Bulion':['Basic'],
 'Aset Kripto':['Basic'],
 'Lembaga Keuangan Mikro':['Basic'],
 'Lembaga Penjaminan':['Basic'],
 'Perusahaan Modal Ventura':['Basic']
};
const lessons=["Mengapa Kita Perlu Berinvestasi","Mengenal Pasar Modal","Manfaat dan Risiko Pasar Modal","Aktivitas 1","Pengenalan Saham","Karakteristik Investasi Saham","Pengenalan Obligasi","Pengenalan Reksadana","Jenis Reksadana"];
const app=document.querySelector('#app');
const doc=originalImage('document','doc-icon');
const routes={dashboard:'#/Dashboard',category:'#/Course/show/8/sgm',module:'#/Activity/show/27',detail:'#/Activity/detail',certificates:'#/Dashboard/sertifikat'};
const back=(url)=>`<div class="actions"><a class="red" href="${url}">Kembali</a></div>`;
const profile=()=>`<aside class="profile"><h2>Profil</h2><img class="avatar" src="${originalAssets['avatar']}" alt="Foto profil User"><h3>User</h3><p>lutfia260310@gmail.com</p><button class="outline" data-toast="Perubahan foto tidak tersedia pada prototipe frontend.">${icon('edit')} Ubah Foto</button><section class="points"><div class="points-title"><img src="${originalAssets['points']}" alt=""><div><strong>Riwayat</strong><br>Poin Saya</div></div><div class="point-row"><div><b>Riwayat Poin Saya</b><small>Jumlah poin tahun<br>berjalan</small></div><em>410 ${icon('chart')}</em></div><div class="point-row"><div><b>Peringkat Saya</b><small>Peringkat saya dari<br>seluruh peserta</small></div><em>18565 ${originalImage('rank-star')}</em></div><div class="point-row"><b>Merchandise ditukar</b><em>0 ${originalImage('merchandise')}</em></div><div class="point-row"><b>Merchandise<br>Tersedia</b><em>${icon('heart')}</em></div><div class="point-row"><b>Keterangan Learning<br>Poin</b><em class="learning-icon">${originalImage('learning')}</em></div></section></aside>`;
function basicComplete(){
 const learning=window.LMSLearning,state=learning.getState();
 return state.moduleCompleted&&learning.ids.every(id=>state.completed.includes(id));
}
function intermediateRequested(){return new URLSearchParams(location.hash.split('?')[1]||'').get('level')==='intermediate';}
function stageIcon(locked=false){return `<svg viewBox="0 0 24 24" aria-hidden="true">${locked?'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>':'<path d="M12 6C9 4 5 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-2-1-6-1-9 1ZM12 6v14"/>'}</svg>`;}
function syariahRequested(){return new URLSearchParams(location.hash.split('?')[1]||'').get('module')==='keuangan-syariah';}
function stageProgress(progress){
 if(!progress.percent)return '';
 const complete=progress.status==='completed';
 return `<div class="stage-progress"><div><span>${complete&&!progress.total?'Seluruh aktivitas selesai':`${progress.completed} dari ${progress.total} aktivitas selesai`}</span><strong>${progress.percent}%</strong></div><progress max="100" value="${progress.percent}" aria-label="Progres Basic">${progress.percent}%</progress></div>`;
}
function activityDrawerButton(){if(location.hash.startsWith(routes.detail))return '';return `<button type="button" class="activity-toggle" aria-expanded="false" aria-controls="stages-activity" aria-label="Tampilkan Profil"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16M7 9l3 3-3 3"/></svg><span>Profil</span></button>`;}
function activityDrawerMarkup(){return `<div class="activity-overlay" hidden data-close-activity aria-hidden="true"></div><div id="stages-activity" class="activity-drawer" role="dialog" aria-modal="true" aria-label="Profil" tabindex="-1" hidden><div class="activity-drawer-heading"><h2>Profil</h2><button type="button" class="activity-close" data-close-activity aria-label="Tutup Profil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="activity-drawer-content">${profile()}</div></div>`;}
function category(){
 const syariah=syariahRequested(),name=syariah?completedHistory.name:'Pasar Modal';
 const basic=syariah?completedHistory:moduleProgress(modules.indexOf(name));
 const unlocked=syariah?basic.status==='completed':basicComplete();
 const intro=syariah?'Kenali prinsip, produk, dan layanan dasar keuangan syariah.':'Pelajari dasar pasar modal, instrumen investasi, serta manfaat dan risikonya.';
 const basicDescription=syariah?'Pelajari prinsip serta produk dan layanan dasar keuangan syariah.':'Pelajari konsep dan instrumen dasar pasar modal.';
 const advancedDescription=syariah?'Perdalam pemahaman keuangan syariah melalui pembelajaran tingkat lanjutan.':'Perdalam pemahaman pasar modal melalui pembelajaran tingkat lanjutan.';
 return `<div class="learning-stages stage-levels-page"><div class="stage-topbar"><nav class="stage-breadcrumb" aria-label="Breadcrumb"><a href="#/Dashboard?section=modules">Daftar Modul</a><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg><span aria-current="page">${name}</span></nav>${activityDrawerButton()}</div><div class="stage-content"><div class="stage-intro"><h1>${name}</h1><p>${intro}</p></div>${intermediateRequested()?`<p class="stage-notice" role="status">${unlocked?'Prasyarat Intermediate telah terpenuhi. Konten pembelajaran Intermediate belum tersedia.':'Intermediate masih terkunci. Selesaikan seluruh aktivitas wajib Basic terlebih dahulu.'}</p>`:''}<div class="stages-layout" data-activity-open="false"><section class="stages-main" aria-labelledby="stage-level-heading"><h2 id="stage-level-heading" class="stage-level-heading">Tahapan Pembelajaran</h2><div class="stage-grid"><article class="stage-card" data-level="basic" data-status="${basic.status}"><div class="stage-card-top"><div class="stage-icon">${stageIcon()}</div><span class="stage-badge stage-status-${basic.status}">${basic.label}</span></div><h3>Basic</h3><p>${basicDescription}</p>${stageProgress(basic)}${syariah?'<button type="button" class="stage-action" data-toast="Riwayat Keuangan Syariah Basic sudah selesai. Halaman aktivitas Basic belum tersedia pada prototipe.">Lihat Aktivitas'+moduleChevron+'</button>':`<a class="stage-action" href="${routes.module}">Lihat Aktivitas${moduleChevron}</a>`}</article><article class="stage-card ${unlocked?'':'is-locked'}" data-level="intermediate" data-locked="${!unlocked}" data-status="${unlocked?'new':'locked'}"><div class="stage-card-top"><div class="stage-icon">${stageIcon(!unlocked)}</div><span class="stage-badge stage-status-${unlocked?'new':'locked'}">${unlocked?'Belum Dimulai':'Terkunci'}</span></div><h3>Intermediate</h3><p>${unlocked?advancedDescription:'Selesaikan Basic untuk membuka level Intermediate.'}</p>${unlocked?'<small class="stage-unavailable">Konten Belum Tersedia</small>':''}</article></div></section>${activityDrawerMarkup()}</div></div></div>`;
}
function detailLink(i){return routes.detail+'?materi='+i;}
function tile(title,icon,url,extra=''){return `<a class="tile ${extra}" href="${url}">${icon}<span>${title}</span></a>`;}
function nextRequiredActivity(){
 const learning=window.LMSLearning,state=learning.getState();
 return learning.ids.find(id=>!state.completed.includes(id)&&learning.status(id)!=='Locked')||null;
}
function activityUrl(id){return id.startsWith('materi-')?detailLink(Number(id.slice(7))):routes.detail+'?type='+id;}
function activityName(id){return id==='video'?'Video Edukasi Keuangan Sektor Pasar Modal':id==='pretest'?'Pre Test':id==='posttest'?'Post Test':`Materi ${Number(id.slice(7))+1} — ${lessons[Number(id.slice(7))]}`;}
function activityStatusIcon(kind){
 const paths={
  completed:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  locked:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  video:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4Z"/>',
  quiz:'<path d="M8 4H5v17h14V4h-3M9 2h6v5H9ZM8 11h8M8 15h8"/>',
  reading:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>'
 };
 return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[kind]}</svg>`;
}
function activityBreadcrumb(current='Basic'){
 return `<nav class="stage-breadcrumb" aria-label="Breadcrumb"><a href="#/Dashboard?section=modules">Daftar Modul</a>${moduleChevron}<a href="${routes.category}">Pasar Modal</a>${moduleChevron}${current==='Basic'?'<span aria-current="page">Basic</span>':`<a href="${routes.module}">Basic</a>${moduleChevron}<span aria-current="page">${current}</span>`}</nav>`;
}
function learningActivityCard(id){
 const status=window.LMSLearning.status(id),done=status==='Completed',locked=status==='Locked';
 const type=id==='video'?'video':id.startsWith('materi-')?'reading':'quiz';
 const support=id==='video'?'Video pembelajaran':id==='pretest'?'Evaluasi awal pembelajaran':'Evaluasi akhir pembelajaran';
 return `<a class="learning-activity-card activity-${done?'completed':'pending'} activity-type-${type}${locked?' access-locked':''}" data-activity="${id}" data-status="${status}" href="${activityUrl(id)}"><span class="learning-activity-icon">${activityStatusIcon(type)}</span><span class="learning-activity-info">${type==='reading'?`<span class="learning-material-number">MATERI ${Number(id.slice(7))+1}</span>`:''}<span class="learning-activity-title">${type==='reading'?lessons[Number(id.slice(7))]:activityName(id)}</span>${type==='reading'?'':`<small>${support}</small>`}</span><span class="learning-activity-state"><span class="learning-activity-badge">${done?activityStatusIcon('completed'):''}${done?'Selesai':'Belum Dimulai'}</span>${locked?`<span class="learning-access-lock" role="img" aria-label="Selesaikan aktivitas sebelumnya untuk membuka materi ini." title="Selesaikan aktivitas sebelumnya untuk membuka materi ini.">${activityStatusIcon('locked')}</span>`:''}</span>${moduleChevron}</a>`;
}
function modulePage(){
 if(intermediateRequested()||syariahRequested())return category();
 const progress=moduleProgress(modules.indexOf('Pasar Modal')),next=nextRequiredActivity();
 return `<div class="learning-stages activity-overview"><div class="stage-topbar">${activityBreadcrumb()}${activityDrawerButton()}</div><div class="stage-content"><h1>Modul Pasar Modal (Basic)</h1><section class="learning-summary" aria-labelledby="learning-progress-title"><div class="learning-summary-head"><h2 id="learning-progress-title">${next?'Progres Pembelajaran':'Pembelajaran Selesai'}</h2><strong>${progress.percent}%</strong></div><div class="learning-summary-count">${progress.completed} dari ${progress.total} aktivitas selesai</div><progress max="${progress.total}" value="${progress.completed}" aria-label="Progres pembelajaran Basic">${progress.percent}%</progress>${next?`<div class="learning-next"><div class="learning-next-info"><span>Aktivitas berikutnya</span><strong>${activityName(next)}</strong></div><a href="${activityUrl(next)}">Buka Aktivitas${moduleChevron}</a></div>`:''}</section><section class="activity-group" aria-labelledby="ilm-heading"><h2 id="ilm-heading">Video ILM (Iklan Layanan Masyarakat)</h2>${learningActivityCard('video')}</section><section class="activity-group" aria-labelledby="pre-heading"><h2 id="pre-heading">Pre Test</h2>${learningActivityCard('pretest')}</section><section class="activity-group" aria-labelledby="materials-heading"><h2 id="materials-heading">Materi Pembelajaran</h2><div class="learning-material-grid">${window.LMSLearning.ids.filter(id=>id.startsWith('materi-')).map(learningActivityCard).join('')}</div></section><section class="activity-group" aria-labelledby="post-heading"><h2 id="post-heading">Post Test</h2>${learningActivityCard('posttest')}</section></div>${activityDrawerMarkup()}</div>`;
}
function lockedActivityPage(id){
 const next=nextRequiredActivity(),isLesson=id.startsWith('materi-');
 const target=next?.startsWith('materi-')?'Materi '+(Number(next.slice(7))+1):next==='video'?'Video Edukasi Keuangan Sektor Pasar Modal':next?activityName(next):'';
 const explanation=next?`Selesaikan ${activityName(next)} terlebih dahulu untuk membuka ${isLesson?'materi':'aktivitas'} ini.`:'Selesaikan aktivitas sebelumnya terlebih dahulu.';
 return `<div class="learning-stages activity-overview locked-activity lesson-page"><div class="stage-topbar">${activityBreadcrumb(isLesson?'Materi '+(Number(id.slice(7))+1):activityName(id))}${activityDrawerButton()}</div><div class="stage-content">${activityIdentityMarkup(id,false)}<section class="locked prerequisite-panel prerequisite-compact"><span class="prerequisite-icon">${activityStatusIcon('locked')}</span><div class="prerequisite-content"><h2>${isLesson?'Materi':'Aktivitas'} ini belum dapat diakses</h2><p>${explanation}</p><div class="prerequisite-actions">${next?`<a class="stage-action" href="${activityUrl(next)}">Lanjutkan ke ${target}${moduleChevron}</a>`:''}<a class="prerequisite-back" href="${routes.module}">Kembali ke Daftar Aktivitas</a></div></div></section></div>${activityDrawerMarkup()}</div>`;
}
function educationalPlayer(label,poster=''){
 return `<div class="education-player ${poster?'has-poster':'video-placeholder'}" role="group" aria-label="Pratinjau video ${label}">${poster?`<img src="${poster}" alt="Pratinjau video ${label}" width="972" height="547">`:''}<button type="button" class="education-play" aria-label="Putar video ${label}" data-toast="Video ${label} belum dapat diputar karena file atau tautan video belum tersedia."><span aria-hidden="true"></span></button></div>`;
}
function videoActivityPage(){return `<section class="panel detail video-detail"><h1>${originalImage('test','video-heading-icon')}${icon('checkbox','checkbox-icon')}Pre Test</h1><div class="status">${icon('copies')} Anda Belum Menyelesaikan Aktivitas Ini</div><div class="education-scroll" role="region" aria-label="Daftar video edukasi pasar modal" tabindex="0"><div class="education-content"><h2>Video Edukasi Keuangan Sektor Pasar Modal</h2><section class="education-video" aria-labelledby="camilan-title"><h3 id="camilan-title">Camilan</h3>${educationalPlayer('Camilan','assets/video-camilan-poster.png')}</section><section class="education-video" aria-labelledby="kejar-title"><h3 id="kejar-title">Kejar (Satu Rekening Satu Pelajar)</h3>${educationalPlayer('Kejar (Satu Rekening Satu Pelajar)')}</section></div></div>${back(routes.module)}</section>`;}
function pretestActivityPage(){return `<section class="panel detail pretest-detail"><h1>${originalImage('test','pretest-heading-icon')}${icon('checkbox','checkbox-icon')}Pre Test</h1><div class="status">${icon('copies')} Anda Belum Menyelesaikan Aktivitas Ini</div><section class="pretest-intro" aria-labelledby="pretest-title"><h2 id="pretest-title">Pre Test</h2><div class="pretest-attempt"><p>Jumlah percobaan yang diperbolehkan: 1</p><button type="button" class="pretest-start" data-toast="Soal Pre Test belum tersedia pada prototipe ini.">Kerjakan kuis sekarang</button></div></section>${back(routes.module)}</section>`;}
function detail(){const q=new URLSearchParams(location.hash.split('?')[1]||'');const i=Number(q.get('materi')||0);const type=q.get('type');if(type==='video')return videoActivityPage();if(type==='pretest')return pretestActivityPage();let title=type==='video'?'Video Edukasi Keuangan Sektor Pasar Modal':type==='pretest'?'Pre Test':type==='posttest'?'Post Test':`${i+1}. ${lessons[i]||lessons[0]}`;return `<section class="panel detail"><h1>${doc}${icon('checkbox','checkbox-icon')}${title}</h1><div class="status">${icon('copies')} Anda Belum Menyelesaikan Aktivitas Ini</div><div class="locked">${icon('archive')} ${title}<br>Tidak tersedia, kecuali: Aktivitas <b>${type==='pretest'?'Video Edukasi':type==='video'?'Pembelajaran':'Pre Test'}</b> ditandai selesai</div>${back(routes.module)}</section>`;}
// Dashboard reads the existing learning state; it never writes completion/history.
function moduleProgress(i){
 if(i!==modules.indexOf('Pasar Modal'))return null;
 const learning=window.LMSLearning,state=learning.getState();
 const total=learning.ids.length,completed=learning.ids.filter(id=>state.completed.includes(id)).length;
 const percent=Math.round(completed/total*100),done=completed===total;
 const next=nextRequiredActivity();
 const url=done||!next?routes.module:next.startsWith('materi-')?detailLink(Number(next.slice(7))):routes.detail+'?type='+next;
 return {completed,total,percent,accessed:completed>0||state.started.length>0,status:done?'completed':completed?'progress':'new',label:done?'Selesai':completed?'Sedang Berlangsung':'Belum Dimulai',action:done?'Lihat Modul':completed?'Lanjutkan Belajar':'Mulai Belajar',url};
}
const moduleChevron='<svg class="module-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7"/></svg>';
function card(name,i,available=false){
 const progress=moduleProgress(i),status=progress?.status||'new';
 if(available)return `<article class="module-card available catalog-card" data-module="${name}" data-status="${status}"><div class="catalog-thumbnail"><img src="${originalAssets['module-'+i]}" alt="" loading="lazy" width="600" height="320"></div><div class="module-card-body"><h3>Modul ${name}</h3><div class="catalog-levels"><span class="catalog-level-label">Level tersedia</span>${(moduleLevels[name]||[]).map(level=>`<span class="catalog-badge">${level}</span>`).join('')}</div><a class="module-action catalog-action" href="${routes.category}${name==='Keuangan Syariah'?'?module=keuangan-syariah':''}" ${i===3||name==='Keuangan Syariah'?'':'data-toast="Prototipe ini mencakup halaman Modul Pasar Modal. Pilih Modul Pasar Modal untuk melanjutkan."'}>Lihat Modul${moduleChevron}</a></div></article>`;
 return `<article class="module-card ${available?'available':'accessed'}" data-module="${name}" data-status="${status}"><img src="${originalAssets['module-'+i]}" alt="" loading="lazy" width="600" height="320"><div class="module-card-body"><h3>Modul ${name}${progress?' (Basic)':''}</h3><span class="module-status status-${status}"><span aria-hidden="true">${status==='completed'?'✓':status==='progress'?'◷':'○'}</span> ${progress?.label||'Belum Dimulai'}</span>${progress?`<div class="module-progress"><div class="progress-caption">${available?'<span>Progres belajar</span>':`<span>${progress.completed} dari ${progress.total} aktivitas selesai</span>`}<strong>${progress.percent}%</strong></div><progress max="${progress.total}" value="${progress.completed}" aria-label="Progres Modul ${name} (Basic)">${progress.percent}%</progress></div>`:'<p class="module-description">Pelajari literasi dan edukasi keuangan.</p>'}<a class="module-action" href="${progress?.url||routes.category}" ${progress?'':'data-toast="Prototipe ini mencakup halaman Modul Pasar Modal. Pilih Modul Pasar Modal untuk melanjutkan."'}>${progress?.action||'Mulai Belajar'}${moduleChevron}</a></div></article>`;
}
// This completed account-history fixture is independent of Pasar Modal learning.
const completedHistory={name:'Keuangan Syariah',level:'Basic',status:'completed',label:'Selesai',percent:100};
function historyCard(name,i,progress){
 const simulated=progress===completedHistory;
 const action=simulated?'Lihat Modul':progress.action;
 const url=simulated?routes.category+'?module=keuangan-syariah':progress.url;
 return `<article class="history-card" data-module="${name}" data-status="${progress.status}"><div class="history-body"><h3>Modul ${name}</h3><div class="history-badges"><span class="history-level">Basic</span><span class="module-status status-${progress.status}"><span aria-hidden="true">${progress.status==='completed'?'✓':progress.status==='progress'?'◷':'○'}</span> ${progress.label}</span></div><div class="history-progress"><div class="progress-caption"><span>${simulated?'Seluruh aktivitas selesai':`${progress.completed} dari ${progress.total} aktivitas selesai`}</span><strong>${progress.percent}%</strong></div><progress max="${simulated?100:progress.total}" value="${simulated?100:progress.completed}" aria-label="Progres Modul ${name} Basic">${progress.percent}%</progress></div><a class="module-action" href="${url}" >${action}${moduleChevron}</a></div></article>`;
}
function accessedModules(){
 const list=modules.map((name,i)=>({name,i,progress:moduleProgress(i)})).filter(item=>item.progress?.accessed);
 list.push({name:completedHistory.name,i:modules.indexOf(completedHistory.name),progress:completedHistory});
 const order={progress:0,new:1,completed:2};
 list.sort((a,b)=>order[a.progress.status]-order[b.progress.status]);
 return list.map(item=>historyCard(item.name,item.i,item.progress)).join('');
}
const academyData=[{"title": "OJK PEDULI Cerdas (Capacity Building Duta Edukasi dan Literasi Keuangan Se-Indonesia) Seri #10 Tahun 2026", "meta": ["1941", "Prof. Dr. Ratna Candra Sari M.Si. CA. CFP. IFP. CSRS", "09 Oktober 2026 09:00 - 11:30 WIB"]}, {"title": "OJK PEDULI Cerdas (Capacity Building Duta Edukasi dan Literasi Keuangan Se-Indonesia) Seri ke-9 Tahun 2026", "meta": ["451", "asdasda", "10 September 2026 09:30 - 11:30 WIB"]}, {"title": "OJK PEDULI Cerdas (Capacity Building Duta Edukasi dan Literasi Keuangan Se-Indonesia) Seri ke-8", "meta": ["546", "Chrisma Albandjar", "10 Agustus 2026 09:00 - 11:00 WIB"]}, {"title": "OJK PEDULI CERDAS Seri #7 2026", "meta": ["558", "KADEK EVA SUPUTRA", "16 Juli 2026 09:30 - 11:30 WIB"]}, {"title": "OJK PEDULI Cerdas (Capacity Building Edukasi dan Literasi Keuangan Duta Se-Indonesia) Seri #6 Tahun 2026", "meta": ["657", "OJK Indonesia", "10 Juni 2026 09:00 - 11:00 WIB"]}, {"title": "OJK PEDULI Cerdas (Capacity Building Edukasi dan Literasi Keuangan Duta Se-Indonesia) Seri #5 Tahun 2026", "meta": ["923", "Yusuf Adi Pradana", "08 Mei 2026 09:00 - 11:00 WIB"]}, {"title": "Webinar Perayaan Hari Kartini", "meta": ["116", "Berbagai Narasumber Menarik", "21 April 2026 13:30 - 15:30 WIB"]}, {"title": "OJK PEDULI Cerdas (Capacity Building Edukasi dan Literasi Keuangan Duta Se-Indonesia) Seri #4 Tahun 2026", "meta": ["388", "M. Yusuf Musa - Head of Strategic Advocacy Asosiasi Blockchain Indonesia", "10 April 2026 09:00 - 11:00 WIB"]}];
const academyTitles=academyData.map(x=>x.title);
const bannerSlides=[{"src": "assets/original/gambar_1c232c1b49c2d687.png", "alt": "Belajar Seru di LMS Edukasi Keuangan"}, {"src": "assets/original/gambar_1101df0b7323c3f2.png", "alt": "Punya pertanyaan mengenai LMS Edukasi Keuangan? Hubungi Kontak 157"}, {"src": "assets/original/gambar_1640cfd404e4596b.png", "alt": "Follow Media Sosial SikapiUangmu @sikapiuangmu"}, {"src": "assets/original/gambar_d64238eec61d2039.png", "alt": "Ayo, tukarkan poinmu dengan merchandise yang tersedia"}];
function bannerCarousel(){return `<section class="banner-carousel" aria-roledescription="carousel" aria-label="Informasi LMSKU"><div class="banner-slides">${bannerSlides.map((slide,i)=>`<img class="banner banner-slide ${i===0?'is-active':''}" src="${slide.src}" alt="${slide.alt}" width="1500" height="394" aria-hidden="${i!==0}" data-banner-index="${i}">`).join('')}</div><div class="banner-controls"><button type="button" class="banner-prev" aria-label="Banner sebelumnya">‹</button><button type="button" class="banner-next" aria-label="Banner berikutnya">›</button></div></section>`;}
let bannerCleanup=()=>{};
function initBannerCarousel(){
 const carousel=document.querySelector('.banner-carousel');if(!carousel)return;
 const slides=[...carousel.querySelectorAll('.banner-slide')];
 let index=0,timer=null,hovered=false,focused=false;
 const paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function advance(direction=1){
  const previous=index;index=(index+direction+slides.length)%slides.length;
  slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===index);slide.classList.toggle('is-previous',i===previous);slide.setAttribute('aria-hidden',String(i!==index));});
 }
 function sync(){
  if(timer!==null){clearInterval(timer);timer=null;}
  if(!paused&&!hovered&&!focused&&!document.hidden)timer=setInterval(()=>advance(1),5000);
 }
 carousel.querySelector('.banner-prev').addEventListener('click',()=>{advance(-1);sync();});
 carousel.querySelector('.banner-next').addEventListener('click',()=>{advance(1);sync();});
 carousel.addEventListener('mouseenter',()=>{hovered=true;sync();});
 carousel.addEventListener('mouseleave',()=>{hovered=false;sync();});
 carousel.addEventListener('focusin',()=>{focused=true;sync();});
 carousel.addEventListener('focusout',event=>{focused=carousel.contains(event.relatedTarget);sync();});
 document.addEventListener('visibilitychange',sync);
 bannerCleanup=()=>{if(timer!==null)clearInterval(timer);document.removeEventListener('visibilitychange',sync);};
 sync();
}
function dashboard(){return `<div class="dashboard"><div class="dashboard-intro"><div class="greeting"><img src="${originalAssets['greeting']}" alt=""><div><h1><strong>Halo,</strong> User! 👋</h1><small>lutfia260310@gmail.com</small></div><button class="outline" style="margin-left:auto" data-toast="Profil ditampilkan sebagai contoh pada prototipe ini." aria-label="Edit Profil" title="Edit Profil">${icon('edit')}</button></div></div>${bannerCarousel()}<div class="metrics"><div class="metric"><span class="metric-icon metric-blue">${icon('chart')}</span><div><b>410 Poin</b><small>Jumlah Poin Tahun berjalan</small></div></div><div class="metric"><span class="metric-icon metric-gold">${originalImage('metric-star')}</span><div><b>18565</b><small>Peringkat Saya</small></div></div><a class="metric metric-certificates" href="${routes.certificates}" aria-label="Lihat ${availableCertificates().length} sertifikat saya"><span class="metric-icon metric-red">${originalImage('merchandise')}</span><div><b>${availableCertificates().length}</b><small>Jumlah Sertifikat</small></div></a><div class="metric"><img class="activity-mini" src="${originalAssets['activity-mini']}" alt=""><div><b>-</b><small>Kegiatan Saya</small></div></div></div><div class="dashboard-wrap"><section class="learning-section" aria-labelledby="accessed-heading"><div class="section-heading"><div><h2 id="accessed-heading">Modul yang Telah Diakses</h2><p>Lihat progres dan lanjutkan pembelajaran Anda.</p></div><a href="#available-heading" data-browse-modules>Lihat Modul Tersedia</a></div><div class="module-grid accessed-grid">${accessedModules()}</div></section><section class="learning-section" aria-labelledby="available-heading"><div class="section-heading"><div><h2 id="available-heading" tabindex="-1">Modul yang Tersedia</h2><p>Temukan topik keuangan yang ingin Anda pelajari.</p></div></div><div class="search-head"><div class="search-controls"><label class="module-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg><input id="search" type="search" placeholder="Cari modul pembelajaran..." aria-label="Cari modul pembelajaran" autocomplete="off" aria-controls="available"></label><label class="module-sort">Urutkan<select id="sort" aria-label="Urutkan modul"><option value="az">A–Z</option><option value="za">Z–A</option></select></label></div><span id="module-count" role="status" aria-live="polite"></span></div><div class="module-grid" id="available"></div></section><section class="rank"><div class="rank-head"><h3>5 User Peringkat Tertinggi</h3><span>${icon('calendar')} September 2026</span></div><div class="leaders">${['radityasm','devaputra','3wulan17','adeliarahma','joeyy'].map((name,i)=>`<div class="leader"><img class="leader-photo" src="${i===3?'assets/leader-3.png':'assets/original/gambar_2f32cb8cfbd79a3e.png'}" alt=""><div class="leader-caption"><img class="leader-medal" src="${originalAssets['medal-'+i]}" alt="Peringkat ${i+1}"><span>${name}</span></div></div>`).join('')}</div></section></div><section class="academy"><div class="academy-title"><div><h2>LMSKU ACADEMY</h2><h3>Kelas Online Edukasi Keuangan</h3></div><a href="#academy" data-toast="Seluruh kelas contoh ditampilkan di bagian ini.">Lihat Selengkapnya</a></div><div class="academy-grid" id="academy">${academyTitles.map((t,i)=>`<article class="academy-card"><img class="academy-thumbnail" src="${originalAssets['academy-'+i]}" alt="${t}" loading="lazy"><div class="academy-card-body"><h4>${t}</h4><ul class="academy-meta"><li>${icon('eye')}<span>${academyData[i].meta[0]} tayangan</span></li><li>${icon('user')}<span>${academyData[i].meta[1]}</span></li><li>${icon('calendar')}<span>${academyData[i].meta[2]}</span></li></ul><div class="academy-card-footer"><span class="ended">Sesi Telah Berakhir</span></div></div></article>`).join('')}</div></section><section class="bottom-link"><div><h3>${icon('library')} e-library</h3><p>Akses e-library OJK</p></div><button class="red" data-toast="Tautan e-library berada di luar empat halaman prototipe ini.">Lihat disini</button></section><section class="bottom-link"><div><h3>${icon('library')} Minisite Sikapi Uangmu</h3><p>Materi literasi dan edukasi keuangan serta buku panduan Learning Management System dapat<br>diakses melalui minisite <b>SikapiUangmu</b></p></div><button class="red" data-toast="Minisite berada di luar empat halaman prototipe ini.">Masuk</button></section></div>`;}
function availableCertificates(){
 const list=[];
 if(completedHistory.status==='completed'&&completedHistory.percent===100)list.push({id:'keuangan-syariah-basic',module:'Keuangan Syariah',level:'Basic'});
 const learning=window.LMSLearning,state=learning.getState();
 if(state.certificateAvailable&&state.completed.length===learning.ids.length&&learning.ids.every(id=>state.completed.includes(id)))list.push({id:'pasar-modal-basic',module:'Pasar Modal',level:'Basic'});
 return list;
}
function updateCertificateMetric(){
 const metric=document.querySelector('.metric-certificates');
 if(!metric)return;
 const count=availableCertificates().length;
 metric.querySelector('b').textContent=String(count);
 metric.setAttribute('aria-label',`Lihat ${count} sertifikat saya`);
}
function certificateIcon(type){
 const paths={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'};
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+paths[type]+'</svg>';
}
function certificateEntries(){
 const entries=availableCertificates();
 if(window.LMSLearning.task==='T3'){
  const index=entries.findIndex(item=>item.id==='pasar-modal-basic');
  if(index>0)entries.unshift(...entries.splice(index,1));
 }
 if(!entries.some(item=>item.id==='keuangan-syariah-intermediate'))entries.push({id:'keuangan-syariah-intermediate',module:'Keuangan Syariah',level:'Intermediate',unavailable:true});
 return entries;
}
function certificateSummary(entries=certificateEntries()){
 return entries.filter(item=>!item.unavailable).length+' sertifikat tersedia';
}
function unavailableCertificateCard(item){
 const title=item.module+' \u2014 '+item.level;
 const action=' data-certificate-pending aria-haspopup="dialog" aria-controls="certificate-processing"';
 return '<article class="certificate-card" data-certificate="'+item.id+'"><button type="button" class="certificate-preview"'+action+' aria-label="Lihat sertifikat '+title+'"><img src="assets/certificate-cover.png" alt="Preview sertifikat '+title+'" width="371" height="239"></button><div class="certificate-card-body"><h2>'+title+'</h2><div class="certificate-card-actions"><button type="button" class="certificate-download"'+action+'>'+certificateIcon('download')+'Unduh Sertifikat</button><button type="button" class="certificate-view"'+action+'>'+certificateIcon('eye')+'Lihat Sertifikat<span class="sr-only"> '+title+'</span></button></div></div></article>';
}
function certificateProcessingDialog(){
 return '<dialog id="certificate-processing" class="certificate-processing" aria-labelledby="certificate-processing-title" aria-describedby="certificate-processing-description"><button type="button" class="certificate-processing-close" data-close-processing aria-label="Tutup pemberitahuan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><span class="certificate-processing-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><h2 id="certificate-processing-title">Sertifikat Belum Tersedia</h2><p id="certificate-processing-description">Sertifikat Keuangan Syariah Intermediate belum tersedia saat ini. Silakan coba lagi nanti.</p><p class="certificate-processing-status" role="status" aria-live="polite"></p><div class="certificate-processing-actions"><button type="button" class="certificate-download certificate-retry">Coba Lagi</button><a class="certificate-processing-help" href="tel:157">Hubungi Kontak 157</a></div><p class="certificate-processing-note">Jika kendala berlanjut, hubungi bantuan untuk informasi lebih lanjut.</p></dialog>';
}
function certificateCards(query='',available=certificateEntries()){
 const term=query.trim().toLocaleLowerCase('id'),matching=available.filter(item=>(item.module+' '+item.level).toLocaleLowerCase('id').includes(term));
 if(!matching.length)return '<div class="certificate-empty" role="status"><h2>'+(available.length?'Sertifikat tidak ditemukan':'Belum ada sertifikat')+'</h2><p>'+(available.length?'Coba gunakan kata kunci lain.':'Selesaikan modul pembelajaran untuk memperoleh sertifikat Anda.')+'</p>'+(available.length?'<button type="button" class="certificate-clear">Hapus Pencarian</button>':'<a href="'+routes.dashboard+'?section=modules">Lihat Daftar Modul</a>')+'</div>';
 return matching.map(item=>{
  if(item.unavailable)return unavailableCertificateCard(item);
  const title=item.module+' \u2014 '+item.level,file='sertifikat-'+item.id+'.pdf',url='assets/'+file;
  return '<article class="certificate-card" data-certificate="'+item.id+'"><a class="certificate-preview" href="'+url+'" target="_blank" rel="noopener" aria-label="Lihat sertifikat '+title+' pada tab baru"><img src="assets/certificate-cover.png" alt="Preview sertifikat '+title+'" width="371" height="239"></a><div class="certificate-card-body"><h2>'+title+'</h2><div class="certificate-card-actions"><a class="certificate-download" href="'+url+'" download="'+file+'">'+certificateIcon('download')+'Unduh Sertifikat</a><a class="certificate-view" '+(item.id==='pasar-modal-basic'?'id="open-certificate" ':'')+'href="'+url+'" target="_blank" rel="noopener">'+certificateIcon('eye')+'Lihat Sertifikat<span class="sr-only"> '+title+' (tab baru)</span></a></div></div></article>';
 }).join('');
}
function certificatesPage(){return '<div class="certificates-page"><section class="certificates-section" aria-labelledby="certificates-heading"><div class="certificate-page-heading"><h1 id="certificates-heading">Sertifikat Saya</h1><p>Lihat dan unduh sertifikat dari modul pembelajaran yang telah Anda selesaikan.</p></div><div class="certificate-toolbar"><label class="certificate-search">'+certificateIcon('search')+'<input id="certificate-search" type="search" placeholder="Cari sertifikat..." autocomplete="off" aria-label="Cari sertifikat berdasarkan modul atau level" aria-controls="certificate-results"></label><span id="certificate-count" role="status" aria-live="polite">'+certificateSummary()+'</span></div><div class="certificate-grid" id="certificate-results">'+certificateCards()+'</div></section>'+certificateProcessingDialog()+'</div>';}
function initCertificatePage(){
 const search=document.querySelector('#certificate-search'),results=document.querySelector('#certificate-results');
 const dialog=document.querySelector('#certificate-processing');
 const update=()=>{
  const term=search.value.trim().toLocaleLowerCase('id'),available=certificateEntries();
  results.innerHTML=certificateCards(search.value,available);
  document.querySelector('#certificate-count').textContent=certificateSummary(available.filter(item=>(item.module+' '+item.level).toLocaleLowerCase('id').includes(term)));
 };
 dialog.addEventListener('click',event=>{
  if(event.target.closest('[data-close-processing]')){dialog.close();return;}
  if(event.target.closest('.certificate-retry')){
   if(availableCertificates().some(item=>item.id==='keuangan-syariah-intermediate')){
    dialog.close();update();
    results.querySelector('[data-certificate="keuangan-syariah-intermediate"] .certificate-view')?.focus();
   }else dialog.querySelector('.certificate-processing-status').textContent='Sertifikat masih belum tersedia. Silakan coba lagi nanti. Anda juga dapat menghubungi Kontak 157 untuk bantuan.';
  }
 });
 search.addEventListener('input',update);
 results.addEventListener('click',event=>{
  if(event.target.closest('.certificate-clear')){search.value='';update();search.focus();return;}
  const pending=event.target.closest('[data-certificate-pending]');
  if(pending){
   event.preventDefault();
   dialog.querySelector('.certificate-processing-status').textContent='';
   if(!dialog.open)dialog.showModal();
   return;
  }
  const download=event.target.closest('.certificate-download');
  if(!download||location.protocol!=='file:')return;
  // Local file URLs ignore download in Chrome. A Blob keeps the same PDF bytes
  // and lets the browser download it without navigating to the PDF viewer.
  event.preventDefault();
  const filename=download.getAttribute('download'),encoded=window.LMSCertificateFiles?.[filename];
  if(!encoded){toast('Sertifikat belum dapat diunduh. Silakan muat ulang halaman.');return;}
  const bytes=Uint8Array.from(atob(encoded),character=>character.charCodeAt(0));
  const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  const link=document.createElement('a');link.href=url;link.download=filename;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
 });
}
function render(){
 closeActivityDrawer(false);
 bannerCleanup();
 const hash=location.hash||routes.dashboard;
 const page=(intermediateRequested()||syariahRequested())&&(hash.startsWith(routes.module)||hash.startsWith(routes.detail))?'category':hash.startsWith(routes.certificates)?'certificates':hash.startsWith(routes.category)?'category':hash.startsWith(routes.module)?'module':hash.startsWith(routes.detail)?'detail':'dashboard';
 const views={dashboard,category,module:modulePage,detail:intermediateRequested()?category:detail,certificates:certificatesPage};
 const titles={dashboard:'Dashboard',category:'Modul Pasar Modal',module:'Modul Pasar Modal (Basic)',detail:'Detail Materi',certificates:'Sertifikat Saya'};
 document.body.dataset.page=page;
 app.className=page==='dashboard'?'dashboard-main':page==='certificates'?'certificates-main':'';
 app.innerHTML=views[page]();const activityType=new URLSearchParams(hash.split('?')[1]||'').get('type');document.title=(page==='detail'&&activityType==='video'?'Video Edukasi Pasar Modal':page==='detail'&&activityType==='pretest'?'Pre Test':titles[page])+' | LMSKU';
 syncHeaderNavigation(page);closeHeaderDropdown();window.scrollTo(0,0);
 const notificationCount=availableCertificates().length,notificationBadge=document.querySelector(".bell b");notificationBadge.textContent=notificationCount;notificationBadge.hidden=notificationCount===0;document.querySelector(".bell").setAttribute("aria-label","Notifikasi, "+notificationCount+" pemberitahuan");
 if(page==='category')document.title='Modul '+(syariahRequested()?'Keuangan Syariah':'Pasar Modal')+' | LMSKU';
 const search=document.querySelector('#search');
 if(search){search.addEventListener('input',filter);document.querySelector('#sort').addEventListener('change',filter);}
 if(page==='dashboard'){filter();initBannerCarousel();}
 if(page==='certificates')initCertificatePage();
 if(page==='dashboard'&&new URLSearchParams(hash.split('?')[1]||'').get('section')==='modules')requestAnimationFrame(()=>{
  if(location.hash!==hash)return;
  focusModuleCatalog();
 });
}
function filter(){
 const q=document.querySelector('#search').value.trim().toLocaleLowerCase('id');
 let list=modules.map((n,i)=>({n,i})).filter(o=>o.n.toLocaleLowerCase('id').includes(q)).sort((a,b)=>a.n.localeCompare(b.n,'id'));
 if(document.querySelector('#sort').value==='za')list.reverse();
 document.querySelector('#available').innerHTML=list.map(o=>card(o.n,o.i,true)).join('')||'<div class="module-empty"><strong>Modul tidak ditemukan</strong><p>Coba gunakan kata kunci lain.</p></div>';
 document.querySelector('#module-count').textContent=list.length+' modul tersedia';
}
let timeout;function toast(text){const el=document.querySelector('#toast');el.textContent=text;el.style.display='block';clearTimeout(timeout);timeout=setTimeout(()=>el.style.display='none',3800);}
const accountIcon='<img class="account-symbol shared-profile-avatar" src="assets/profile-avatar.svg" alt="" aria-hidden="true">';
const homeIcon='<svg class="home-symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-8H9v8H5a2 2 0 0 1-2-2Z"/></svg>';
function headerDropdownContent(type){
 if(type==='notice'){
  const items=availableCertificates();
  return '<div class="notification-heading"><div><h2>Notifikasi</h2><p>Informasi pembelajaran Anda</p></div><button type="button" class="notification-close" data-close-header aria-label="Tutup notifikasi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="notification-items">'+(items.length?items.map(item=>'<a class="notification-item" href="'+routes.certificates+'" data-close-header><span class="notification-symbol"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v14H7zM9 21l3-2 3 2v-4H9zM10 8l1.5 1.5L14 7"/></svg></span><span class="notification-copy"><strong>Sertifikat berhasil diperoleh</strong><span>Anda telah menyelesaikan modul <b>'+item.module+' '+item.level+'</b>. Sertifikat Anda siap diunduh.</span><small>Lihat sertifikat<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></small></span></a>').join(''):'<div class="notification-empty"><strong>Belum ada notifikasi</strong><p>Informasi pembelajaran akan tampil di sini.</p></div>')+'</div>';
 }
 return `<div class="account-summary"><span class="account-avatar">${accountIcon}</span><div><strong>User</strong><p>lutfia260310@gmail.com</p></div></div><nav class="account-navigation" aria-label="Navigasi akun"><button type="button" data-toast="Halaman Profil Saya belum termasuk dalam empat halaman frontend ini."><span class="account-avatar">${accountIcon}</span>Profil Saya</button></nav><div class="account-last-login"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div><span>Terakhir masuk</span><time datetime="${demoSessionStarted}">${loginValue.year}-${loginValue.month}-${loginValue.day} ${loginValue.hour}:${loginValue.minute}:${loginValue.second} WIB</time></div></div><div class="account-footer"><button type="button" class="account-logout" data-toast="Tombol Keluar hanya simulasi pada frontend ini."><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v16h5M14 7l5 5-5 5M9 12h10"/></svg>Keluar</button></div>`;
}
function syncHeaderNavigation(page){
 const activePage=page==='certificates'?'certificates':page==='dashboard'&&new URLSearchParams(location.hash.split('?')[1]||'').get('section')==='modules'?'modules':'dashboard';
 document.querySelectorAll('[data-nav]').forEach(link=>{const active=link.dataset.nav===activePage;if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
}
function focusModuleCatalog(){
 const heading=document.querySelector('#available-heading');
 if(heading){heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
}
function closeHeaderDropdown(){
 const box=document.querySelector('#header-pop');box.hidden=true;delete box.dataset.kind;
 document.querySelectorAll('[data-pop]').forEach(button=>button.setAttribute('aria-expanded','false'));
}
function toggleHeaderDropdown(button){
 const box=document.querySelector('#header-pop'),kind=button.dataset.pop;
 const wasOpen=!box.hidden&&box.dataset.kind===kind;
 closeHeaderDropdown();if(wasOpen)return;
 box.dataset.kind=kind;box.innerHTML=headerDropdownContent(kind);
 box.setAttribute('aria-label',kind==='notice'?'Notifikasi':'Menu profil');box.hidden=false;
 button.setAttribute('aria-expanded','true');
}
let activityDrawerAnimation=null;
function positionActivityDrawer(){
 document.documentElement.style.setProperty('--activity-header-bottom',Math.max(0,document.querySelector('header').getBoundingClientRect().bottom)+'px');
}
function openActivityDrawer(){
 const drawer=document.querySelector('#stages-activity'),overlay=document.querySelector('.activity-overlay'),toggle=document.querySelector('.activity-toggle');
 if(!drawer||!drawer.hidden)return;
 closeHeaderDropdown();positionActivityDrawer();drawer.hidden=false;overlay.hidden=false;toggle.setAttribute('aria-expanded','true');
 document.body.classList.add('activity-drawer-open');
 document.querySelectorAll('.stages-main>.stage-grid,.stage-breadcrumb,.stage-intro,.stage-notice').forEach(element=>element.inert=true);
 drawer.querySelector('.activity-close').focus({preventScroll:true});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  activityDrawerAnimation=drawer.animate([{transform:'translateX(100%)'},{transform:'translateX(0)'}],{duration:240,easing:'cubic-bezier(.2,.7,.2,1)'});
  overlay.animate([{opacity:0},{opacity:1}],{duration:200});
 }
}
function closeActivityDrawer(restoreFocus=true){
 const drawer=document.querySelector('#stages-activity');
 if(!drawer||drawer.hidden)return;
 activityDrawerAnimation?.cancel();drawer.hidden=true;document.querySelector('.activity-overlay').hidden=true;
 document.body.classList.remove('activity-drawer-open');
 document.querySelectorAll('.stages-main>.stage-grid,.stage-breadcrumb,.stage-intro,.stage-notice').forEach(element=>element.inert=false);
 const toggle=document.querySelector('.activity-toggle');toggle?.setAttribute('aria-expanded','false');
 if(restoreFocus)toggle?.focus({preventScroll:true});
}
window.addEventListener('resize',()=>{if(document.body.classList.contains('activity-drawer-open'))positionActivityDrawer();});
document.addEventListener('keydown',event=>{
 const drawer=document.querySelector('#stages-activity');if(!drawer||drawer.hidden)return;
 if(event.key==='Escape'){event.preventDefault();closeActivityDrawer();return;}
 if(event.key==='Tab'){
  const items=[...drawer.querySelectorAll('button:not(:disabled),a[href],input,select,textarea,[tabindex="0"]')],first=items[0],last=items[items.length-1];
  if(event.shiftKey&&(document.activeElement===first||!drawer.contains(document.activeElement))){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&(document.activeElement===last||!drawer.contains(document.activeElement))){event.preventDefault();first.focus();}
 }
});
let headerNavigationPending=false;
let headerNavigationAnimation=null;
document.addEventListener('click',e=>{
 if(e.target.closest('[data-close-activity]')){closeActivityDrawer();return;}
 if(e.target.closest('.activity-toggle')){openActivityDrawer();return;}
 const navigation=e.target.closest('header a[href^="#/"]');
 if(navigation&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0&&location.hash!==navigation.getAttribute('href'))headerNavigationPending=true;
 const moduleNav=e.target.closest('[data-nav="modules"]');
 if(moduleNav&&location.hash===moduleNav.getAttribute('href')){e.preventDefault();closeHeaderDropdown();focusModuleCatalog();return;}
 const browse=e.target.closest('[data-browse-modules]');
 if(browse){e.preventDefault();const heading=document.querySelector('#available-heading');heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});return;}
 const trigger=e.target.closest('[data-pop]');
 if(trigger){toggleHeaderDropdown(trigger);return;}
 const action=e.target.closest('[data-toast]');
 if(action){e.preventDefault();toast(action.dataset.toast);}
 if(!e.target.closest('#header-pop')||action||e.target.closest('[data-close-header]'))closeHeaderDropdown();
 if(e.target.closest('.notification-close'))document.querySelector('.bell').focus();
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const active=document.querySelector('[data-pop][aria-expanded="true"]');
 closeHeaderDropdown();if(active)active.focus();
});
document.querySelector('#forum').addEventListener('click',()=>toast('Forum Diskusi — tampilan demo. Percakapan belum terhubung.'));
let lastRenderedHash=location.hash||routes.dashboard;
window.addEventListener('hashchange',()=>{
 const from=lastRenderedHash,to=location.hash||routes.dashboard;
 const isActivityList=hash=>hash.startsWith(routes.module);
 const isActivityDetail=hash=>hash.startsWith(routes.detail);
 if(isActivityList(from)&&isActivityDetail(to))sessionStorage.setItem(`lmsku:activity-list-scroll:${LMSLearning.key}:${from}`,String(window.scrollY));
 headerNavigationAnimation?.cancel();
 render();
 lastRenderedHash=to;
 if(isActivityList(to)&&isActivityDetail(from)){
  const saved=sessionStorage.getItem(`lmsku:activity-list-scroll:${LMSLearning.key}:${to}`);
  if(saved!==null)requestAnimationFrame(()=>{if(location.hash===to)window.scrollTo(0,Number(saved)||0);});
 }
 if(headerNavigationPending&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&app.animate){
  headerNavigationAnimation=app.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'cubic-bezier(.2,.7,.2,1)'});
 }
 headerNavigationPending=false;
});

// Header dates use WIB consistently, including when the browser uses another zone.
const headerDateFormat=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',weekday:'long',day:'numeric',month:'long',year:'numeric'});
function updateHeaderDate(){
 const date=document.querySelector('.date');
 if(date?.firstChild)date.firstChild.textContent=headerDateFormat.format(new Date()).toLocaleUpperCase('id-ID')+' ';
}
updateHeaderDate();
setInterval(updateHeaderDate,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateHeaderDate();});

// There is no authentication: Last Login represents the start of this demo session.
let demoSessionStarted=new Date().toISOString();
try{
 const saved=sessionStorage.getItem('lmsku:demo-session-start');
 if(saved&&!Number.isNaN(Date.parse(saved)))demoSessionStarted=saved;
 else sessionStorage.setItem('lmsku:demo-session-start',demoSessionStarted);
}catch{/* The header still works when session storage is unavailable. */}
const loginParts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date(demoSessionStarted));
const loginValue=Object.fromEntries(loginParts.map(part=>[part.type,part.value]));
const lastLogin=document.querySelector('.last');
if(lastLogin){
 lastLogin.lastChild.textContent=`Last Login : ${loginValue.year}-${loginValue.month}-${loginValue.day} ${loginValue.hour}:${loginValue.minute}:${loginValue.second}`;
 lastLogin.title='Waktu mulai sesi prototipe (WIB)';
}
