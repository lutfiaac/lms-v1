/* Select the progress source before any view reads learning state. */
window.LMSLearning = (() => {
 const params = new URLSearchParams(location.search);
 const study = window.LMSStudy;
 const taskNumber=study
  ? study.scope?.task
  : ({'1':1,'2':2,'3':3,T1:1,T2:2,T3:3})[params.get('task')];
 const taskPreview=!study&&Number.isInteger(taskNumber);
 const testing=Boolean(study)||taskPreview;
 const task=Number.isInteger(taskNumber)?`T${taskNumber}`:'practice';
 const session = params.get('session') || 'default';
 const reset=!study&&params.get('reset')==='1';
 // A task-only URL resumes this tab's attempt. Use a unique run for each Maze attempt.
 const attemptKey=`lmsku:redesign:attempt:${encodeURIComponent(session)}:${task}`;
 let run=taskPreview?(params.get('run')||sessionStorage.getItem(attemptKey)):null;
 if(taskPreview&&(!run||(reset&&!params.get('run'))))run=crypto.randomUUID();
 if(taskPreview)sessionStorage.setItem(attemptKey,run);
 const prefix=study
  ? `lmsku:redesign:study:${study.scope?.id ?? 'pending'}:`
  : taskPreview ? `lmsku:redesign:test:${encodeURIComponent(session)}:${task}:${encodeURIComponent(run)}:` : null;
 function storageKey(course,level){
  if(testing)return `${prefix}${course}${level?':'+level:''}:v1`;
  if(course==='existing')return `lmsku:existing:${encodeURIComponent(session)}:practice:v1`;
  if(course==='syariah')return `lmsku:syariah:${encodeURIComponent(session)}:practice:${level}:v1`;
  return `lmsku:${course}:${encodeURIComponent(session)}:practice:v1`;
 }
 const key=storageKey('existing');
 const lessonCount=9;
 const ids = ['video','pretest',...Array.from({length:lessonCount},(_,i)=>`materi-${i}`),'posttest'];
 let state;
 function save(){localStorage.setItem(key, JSON.stringify(state));}
 function fresh(){
  const count=task==='T2'?5:task==='T3'?ids.length:0;
  return {schema:1,moduleId:'pasar-modal-basic',completed:ids.slice(0,count),lastActivity:null,started:[],results:{},moduleCompleted:count===ids.length,certificateAvailable:count===ids.length};
 }
 if(reset&&testing){
  for(const storedKey of Object.keys(localStorage))if(storedKey.startsWith(prefix))localStorage.removeItem(storedKey);
 }
 try{state=JSON.parse(localStorage.getItem(key));}catch{state=null;}
 const storedProgress=state?.schema===1&&Array.isArray(state.completed);
 const newAttempt=taskPreview&&!storedProgress;
 if(newAttempt||reset){
  params.delete('reset');
  const search=params.toString();
  history.replaceState(null,'',`${location.pathname}${search?'?'+search:''}${newAttempt?'#/Dashboard':location.hash}`);
 }
 if(!storedProgress)state=fresh();
 // Keep completion a unique, contiguous prefix so prerequisites cannot drift.
 state.completed=ids.slice(0,ids.findIndex(id=>!state.completed.includes(id))===-1?ids.length:ids.findIndex(id=>!state.completed.includes(id)));
 state.started=Array.isArray(state.started)?state.started.filter(id=>ids.includes(id)):[];
 state.results=state.results||{};
 if(!ids.includes(state.lastActivity))state.lastActivity=null;
 state.moduleCompleted=state.certificateAvailable=state.completed.length===ids.length;
 if(!study||(study.scope&&!storedProgress))save();
 function status(id){const i=ids.indexOf(id);return i<0?'Locked':state.completed.includes(id)?'Completed':i>0&&!state.completed.includes(ids[i-1])?'Locked':state.started.includes(id)?'In Progress':'Available';}
 // Receiving another tab's progress must never write it back or restart a visit.
 function sync(serialized){
  let next;try{next=JSON.parse(serialized);}catch{return false;}
  if(next===null)next=fresh();
  if(!next||next.schema!==1||!Array.isArray(next.completed))return false;
  const firstMissing=ids.findIndex(id=>!next.completed.includes(id));
  next.completed=ids.slice(0,firstMissing<0?ids.length:firstMissing);
  next.started=Array.isArray(next.started)?next.started.filter(id=>ids.includes(id)):[];
  next.results=next.results||{};
  if(!ids.includes(next.lastActivity))next.lastActivity=null;
  next.moduleCompleted=next.certificateAvailable=next.completed.length===ids.length;
  state=next;return true;
 }
 function start(id){
  if((study&&!study.tracking)||status(id)==='Locked')return false;
  if(state.lastActivity===id&&state.started.includes(id))return true;
  const next=structuredClone(state);
  next.lastActivity=id;
  if(!next.started.includes(id))next.started.push(id);
  commit(next);
  return true;
 }
 function commit(next){localStorage.setItem(key,JSON.stringify(next));state=next;}
 function complete(id,answers){
  if(study&&!study.tracking)return;
  if(status(id)==='Locked')throw new Error('Prasyarat aktivitas belum selesai.');
  const quiz=id==='pretest'||id==='posttest';
  if(state.completed.includes(id)&&!quiz)return;
  const next=structuredClone(state);
  if(id==='pretest'||id==='posttest'){
   if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=questions[i].options.length))throw new Error('Jawab seluruh soal terlebih dahulu.');
   next.results[id]={answers,score:answers.filter((a,i)=>a===questions[i].answer).length,total:questions.length};
  }
  if(!next.completed.includes(id))next.completed.push(id);next.lastActivity=id;
  next.moduleCompleted=next.certificateAvailable=next.completed.length===ids.length;
  commit(next);
  study?.onProgress?.();
 }
 const questions=[
  {text:'Apa tujuan berinvestasi?',options:['Mencapai tujuan keuangan di masa depan','Mendapat keuntungan pasti setiap hari','Menghilangkan seluruh risiko'],answer:0},
  {text:'Saham merupakan bukti ...',options:['Simpanan bank','Kepemilikan pada perusahaan','Jaminan keuntungan'],answer:1},
  {text:'Mengapa investasi perlu didiversifikasi?',options:['Agar risiko menjadi nol','Agar tidak perlu membaca informasi','Untuk menyebarkan risiko pada beberapa aset'],answer:2},
  {text:'Apa yang perlu diperiksa sebelum berinvestasi?',options:['Janji keuntungan tertinggi saja','Legalitas penyedia, risiko, dan biaya','Jumlah pengikut media sosial saja'],answer:1}
 ];
 const content=[
  ['Investasi adalah penempatan dana untuk mencapai tujuan keuangan di masa depan. Berbeda dari uang untuk belanja sehari-hari, dana investasi disiapkan sesuai waktu kebutuhan. Tujuan yang jelas membantu kita memilih produk dan menilai apakah risikonya sesuai kemampuan.', 'Misalnya, Rani ingin menyiapkan biaya pendidikan beberapa tahun lagi. Ia menghitung dana yang dapat disisihkan setelah kebutuhan pokok dan dana darurat. Ia juga mempertimbangkan bahwa harga barang dapat meningkat, sementara nilai investasi dapat naik atau turun. Karena itu, uang yang segera diperlukan sebaiknya tidak bergantung pada hasil penjualan aset yang harganya berfluktuasi.'],
  ['Pasar modal menghubungkan pihak yang membutuhkan pendanaan dengan masyarakat yang ingin berinvestasi melalui efek. Perusahaan dapat memperoleh dana untuk mengembangkan usaha, sedangkan investor memperoleh hak sesuai instrumen yang dibelinya. Saham merupakan kepemilikan, sementara obligasi merupakan surat utang.', 'Pada penawaran awal, investor membeli efek yang ditawarkan penerbit. Setelah itu, efek tertentu dapat diperdagangkan antarinvestor di pasar sekunder. Sebagai contoh, membeli saham dari investor lain berbeda dengan memberikan pinjaman langsung kepada perusahaan. Pahami instrumennya dan baca informasi penerbit sebelum melakukan transaksi.'],
  ['Manfaat investasi di pasar modal dapat berupa dividen, pembayaran kupon, atau selisih harga jual dan beli. Bentuk manfaat tersebut bergantung pada produk dan ketentuannya. Tidak semua instrumen membagikan pendapatan berkala, dan hasil investasi tidak selalu positif.', 'Risiko harga muncul ketika nilai aset turun. Risiko likuiditas muncul ketika aset sulit dijual saat dana diperlukan, sedangkan risiko gagal bayar berkaitan dengan ketidakmampuan penerbit memenuhi kewajibannya. Menyebarkan dana ke beberapa aset dapat mengurangi ketergantungan pada satu investasi, tetapi tidak menjamin bebas kerugian.'],
  ['Bayangkan Dita memiliki dana untuk biaya kursus yang harus dibayar dalam waktu dekat. Di sisi lain, ia ingin mulai menyiapkan dana untuk kebutuhan beberapa tahun mendatang. Kedua tujuan tersebut memiliki waktu penggunaan yang berbeda sehingga tidak seharusnya diperlakukan sama.', 'Pikirkan dana mana yang harus mudah digunakan dan dana mana yang dapat ditempatkan lebih lama. Jika harga investasi turun tepat saat biaya kursus jatuh tempo, Dita mungkin harus menjual dalam keadaan rugi. Pelajaran dari contoh ini adalah menentukan tujuan dan waktu kebutuhan terlebih dahulu, baru mempertimbangkan produk serta risikonya.'],
  ['Saham adalah bukti penyertaan kepemilikan pada perusahaan. Ketika membeli saham, investor ikut memiliki bagian dari perusahaan tersebut. Hak pemegang saham mengikuti jenis saham dan ketentuan yang berlaku; kepemilikan saham tidak berarti investor dapat mengambil uang perusahaan sesuka hati.', 'Potensi hasil berasal dari dividen jika perusahaan membagikannya dan keuntungan ketika harga jual melebihi harga beli. Sebaliknya, menjual di bawah harga beli menimbulkan kerugian. Misalnya, usaha perusahaan dapat berkembang tetapi harga sahamnya tetap berfluktuasi karena ekspektasi dan kondisi pasar.'],
  ['Harga saham bergerak mengikuti transaksi di pasar. Kinerja usaha, prospek perusahaan, dan perubahan kondisi ekonomi dapat memengaruhi penilaian investor. Karena itu, membeli saham memerlukan kesiapan menghadapi perubahan harga, termasuk penurunan nilai investasi.', 'Sebelum membeli, pelajari cara perusahaan menghasilkan pendapatan, kondisi keuangan, dan risiko usahanya. Hindari memilih hanya karena harga baru saja naik atau ramai dibicarakan. Memiliki saham beberapa perusahaan dapat membantu menyebarkan risiko, tetapi perusahaan yang berbeda tetap dapat terdampak kondisi pasar yang sama.'],
  ['Obligasi adalah surat utang yang memuat kewajiban penerbit kepada pemegangnya sesuai ketentuan penerbitan. Informasi penting meliputi nilai pokok, jatuh tempo, serta pembayaran kupon bila ada. Membeli obligasi berarti menjadi pemberi pinjaman kepada penerbit, bukan pemilik perusahaan seperti pada saham.', 'Obligasi memiliki risiko, antara lain penerbit tidak mampu membayar dan perubahan harga di pasar. Jika dijual sebelum jatuh tempo, harga penjualan dapat lebih rendah dari harga pembelian. Periksa kemampuan penerbit memenuhi kewajiban dan jangan menilai obligasi hanya dari besarnya kupon yang ditawarkan.'],
  ['Reksadana merupakan wadah penghimpunan dana pemodal untuk diinvestasikan dalam portofolio efek oleh manajer investasi. Investor memiliki unit penyertaan yang nilainya mengikuti perkembangan portofolio. Investor tidak memilih sendiri setiap efek yang dibeli oleh pengelola.', 'Sebelum membeli, baca prospektus dan ringkasan informasi produk untuk memahami kebijakan investasi, biaya, serta risiko. Contohnya, reksadana dengan portofolio saham akan terpengaruh pergerakan harga saham di dalamnya. Pengelolaan oleh profesional tidak menjamin nilai investasi selalu naik atau hasilnya pasti.'],
  ['Reksadana pasar uang, pendapatan tetap, saham, dan campuran dibedakan terutama oleh jenis aset dalam portofolionya. Reksadana pasar uang berfokus pada instrumen pasar uang, pendapatan tetap pada efek utang, dan saham pada efek saham. Reksadana campuran menggabungkan beberapa kelompok aset.', 'Nama produk saja belum cukup untuk memahami risikonya. Periksa kebijakan dan isi portofolio dalam dokumen produk. Sebagai contoh, kebutuhan dana yang dekat memerlukan perhatian khusus pada fluktuasi dan proses pencairan, sedangkan tujuan jangka panjang tetap membutuhkan evaluasi risiko meskipun waktu investasinya lebih lama.']
 ];
 return {ids,lessonCount,questions,content,status,start,complete,sync,getState:()=>structuredClone(state),key,task,session,testing,run,storageKey};
})();
