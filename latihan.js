// Latihan dari bank soal: per bagian, per bab, simulasi ujian dengan waktu, dan ulangan soal salah.
// Baru tersedia dalam bahasa Indonesia, jadi teks di sini tidak lewat kamus.
const LAT=(()=>{
const F=SAYA.F,KUNCI='ssw-latihan',UJIAN={k:{n:'Simulasi keterampilan',menit:60,lulus:.6},j:{n:'Simulasi bahasa Jepang kaigo',menit:30,lulus:.73}};
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
const hari=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const tglTeks=t=>{const[y,m,d]=t.split('-');return tgl(new Date(+y,m-1,+d),{day:'numeric',month:'short'})};
const ada=id=>BHS.kode==='id'&&!!BANK[id];
const R=s=>(s||'').replace(/\{([^|}]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const ringkas=s=>{const t=s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1').replace(/<table>.*<\/table>/,'食事の記録').replace(/<[^>]+>/g,' ').trim();return t.length>90?t.slice(0,88).replace(/\s\S*$/,'')+'…':t};
const soal=(m,id)=>BANK[m].soal.find(q=>q.id===id),jp=(m,q)=>BANK[m].bagian[q.g].u==='j';
const catatan=()=>F.skor.bank??={u:{},s:[]};
const jumlah=(m,u)=>Object.values(BANK[m].bagian).filter(x=>x.u===u).reduce((a,x)=>a+x.n,0);
const batas=(m,u)=>Math.ceil(jumlah(m,u)*UJIAN[u].lulus-1e-9);
const salahnya=(m,semua)=>Object.entries(F.skor.bank?.u||{}).filter(([k,t])=>k.startsWith(m+'_')&&(semua||t<=hari())).map(([k])=>k.slice(m.length+1)).filter(id=>soal(m,id));
// Sesi disimpan di perangkat ini supaya tidak hilang kalau halaman dimuat ulang
let L=null,dimuat='';
const simpanL=()=>{try{L?localStorage.setItem(KUNCI,JSON.stringify(L)):localStorage.removeItem(KUNCI)}catch{}};
function muatL(){const a=SAYA.akun?.id||'';if(dimuat===a)return;dimuat=a;L=null;try{const x=JSON.parse(localStorage.getItem(KUNCI));if(x&&x.akun===a&&BANK[x.m]&&x.ids.every(i=>soal(x.m,i)))L=x}catch{}}
function mulai(m,j,judul,ids,u){L={akun:SAYA.akun?.id||'',m,j,judul,u,ids,o:ids.map(id=>{const p=[0,1,2,3],q=soal(m,id);return q.p.every(x=>/^[A-D]$/.test(x))?p.sort((a,b)=>q.p[a]<q.p[b]?-1:1):acak(p)}),a:ids.map(()=>null),ragu:{},i:0,akhir:u?Date.now()+UJIAN[u].menit*6e4:0,selesai:false};simpanL()}
// Soal salah muncul lagi besok. Hilang dari daftar kalau dijawab benar pada harinya.
function catat(id,benar){const c=catatan(),k=L.m+'_'+id;if(!benar)c.u[k]=hari(1);else if(c.u[k]&&c.u[k]<=hari())delete c.u[k]}
function selesaikan(){if(!L||L.selesai)return;L.selesai=true;L.yakin=false;if(L.u){L.ids.forEach((id,i)=>L.a[i]!=null&&catat(id,L.a[i]===0));const c=catatan();c.s=[...c.s,{m:L.m,u:L.u,t:hari(),b:L.a.filter(x=>x===0).length,n:L.ids.length}].slice(-30);simpanSaya()}simpanL()}
const sisa=()=>Math.max(0,Math.ceil((L.akhir-Date.now())/1000)),jam=d=>Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
const layar=()=>location.hash==='#latihan';
setInterval(()=>{if(SAYA.tahap!=='siap'||!L?.akhir||L.selesai)return;const d=sisa();if(!d){L.habis=true;selesaikan();if(layar())SAYA.gambar(true);return}const e=document.querySelector('#sisa');if(e){e.textContent=jam(d);e.parentElement.classList.toggle('mepet',d<=300)}},1000);
const isiSoal=(m,q)=>`${q.s?`<div class="situasi" ${jp(m,q)?'lang="ja"':''}>${R(q.s)}</div>`:''}${q.i?GK[q.i]:''}<h2 id="q" tabindex="-1" ${jp(m,q)?'lang="ja"':''}>${R(q.t)}</h2>`;
const babnya=(m,q)=>q.b.map(k=>`<button class="tautan" data-lat="bab:${m}:${k}">${BANK[m].bab[k].judul}</button>`).join(', ');
const alasan=(m,q)=>`<p>${q.a}</p><p class="mut">Bab terkait: ${babnya(m,q)}</p>`;
function tanya(){const m=L.m,id=L.ids[L.i],q=soal(m,id),a=L.a[L.i],sim=!!L.u,buka=!sim&&a!=null,n=L.ids.length,kosong=L.a.filter(x=>x==null).length;
return `<section class="band latih"><div class="lhead"><div><b>${L.judul}</b><span>Soal ${L.i+1} dari ${n}${sim?', '+BANK[m].bagian[q.g].nama:''}</span></div>${sim?`<div class="waktu ${sisa()<=300?'mepet':''}" role="timer" aria-label="Sisa waktu"><span id="sisa">${jam(sisa())}</span></div>`:''}</div>
<div class="bar"><i style="width:${(sim?n-kosong:L.a.filter(x=>x!=null).length)/n*100}%"></i></div>${isiSoal(m,q)}
<div class="opt" ${jp(m,q)?'lang="ja"':''}>${L.o[L.i].map(k=>`<button data-lat="jawab:${k}" ${buka?'disabled':''} ${sim?`aria-pressed="${a===k}"`:''} class="${buka?(k===0?'y':k===a?'n':''):''}">${R(q.p[k])}</button>`).join('')}</div>
${sim?`<div class="row"><button class="o" data-lat="ke:${L.i-1}" ${L.i?'':'disabled'}>Sebelumnya</button><button class="o" data-lat="ragu" aria-pressed="${!!L.ragu[L.i]}">${L.ragu[L.i]?'Hapus tanda ragu':'Tandai ragu'}</button>${L.i<n-1?`<button data-lat="ke:${L.i+1}">Berikutnya</button>`:''}</div>
<div class="nomor" role="group" aria-label="Pilih nomor soal">${L.ids.map((_,i)=>`<button data-lat="ke:${i}" class="${L.a[i]!=null?'isi':''} ${L.ragu[i]?'ragu':''}" ${i===L.i?'aria-current="true"':''} aria-label="Soal ${i+1}${L.a[i]!=null?', sudah dijawab':', belum dijawab'}${L.ragu[i]?', ragu':''}">${i+1}</button>`).join('')}</div>
<div class="row"><button class="${kosong&&!L.yakin?'o':''}" data-lat="kumpul">${L.yakin?'Ya, kumpulkan sekarang':'Kumpulkan jawaban'}</button><span class="mut" role="status">${L.yakin?(kosong?`${kosong} soal belum dijawab.`:'Setelah dikumpulkan, jawaban tidak bisa diubah.'):`${n-kosong} dari ${n} terjawab`}</span></div>`
:`<div aria-live="polite">${buka?`<div class="bahas"><b class="${a===0?'ya':'tidak'}">${a===0?'Benar.':'Belum tepat. Soal ini muncul lagi besok.'}</b>${alasan(m,q)}</div><button data-lat="lanjut">${L.i<n-1?'Soal berikutnya':'Lihat hasil'}</button>`:''}</div>`}</section>`}
function hasil(){const m=L.m,n=L.ids.length,b=L.a.filter(x=>x===0).length,min=L.u?batas(m,L.u):0,lulus=L.u?b>=min:b/n>=.8,bag={};
L.ids.forEach((id,i)=>{const g=soal(m,id).g;(bag[g]??=[0,0])[1]++;if(L.a[i]===0)bag[g][0]++});const buruk=L.ids.map((id,i)=>[id,i]).filter(([,i])=>L.a[i]!==0);
return `<section class="band latih"><h1>${L.judul}</h1><div class="hasil ${lulus?'lulus':''}">${daruma(lulus)}<div class="score">${b}/${n}</div></div>
<p style="margin:14px 0 22px">${L.habis?'Waktunya habis, jadi jawaban dikumpulkan otomatis. ':''}${L.u?`<b>${lulus?'Lulus simulasi.':'Belum lulus simulasi.'}</b> Batasnya ${Math.round(UJIAN[L.u].lulus*100)}%, yaitu ${min} dari ${n} soal. Bobot nilai di ujian asli bisa berbeda.`:lulus?'Bagus, kamu menguasai bagian ini.':'Baca penjelasannya, lalu coba lagi besok.'}</p>
${Object.keys(bag).length>1?`<h2>Nilai per bagian</h2><div class="nilai">${Object.entries(bag).map(([g,[x,y]])=>`<div><span>${BANK[m].bagian[g].nama} <small lang="ja">${BANK[m].bagian[g].j}</small></span><b>${x}/${y}</b><div class="bar"><i class="${x/y<.6?'kurang':''}" style="width:${x/y*100}%"></i></div></div>`).join('')}</div>`:''}
<div class="row" style="margin:26px 0"><button data-lat="tutup">Kembali ke latihan</button></div>
${buruk.length?`<h2>Yang perlu dipelajari lagi</h2><p class="mut" style="margin-top:8px">Soal yang salah dijawab muncul lagi besok di “Ulangi soal salah”.</p>${buruk.map(([id,i])=>{const q=soal(m,id),j=jp(m,q)?'lang="ja"':'';return `<details class="ulas"><summary>Soal ${i+1}: <span ${j}>${ringkas(q.s||q.t)}</span></summary><div ${j}>${q.s?`<div class="situasi">${R(q.s)}</div>`:''}${q.i?GK[q.i]:''}<b>${R(q.t)}</b></div><p>Jawabanmu: ${L.a[i]==null?'belum dijawab':`<span ${j}>${R(q.p[L.a[i]])}</span>`}</p><p>Jawaban benar: <b ${j}>${R(q.p[0])}</b></p>${alasan(m,q)}</details>`}).join('')}`:''}</section>`}
function menu(m){muatL();const B=BANK[m],kini=salahnya(m).length,semua=salahnya(m,1).length,H=u=>(F.skor.bank?.s||[]).filter(x=>x.m===m&&x.u===u);
const lanjut=L&&L.m===m?`<div class="lanjutan"><div><b>${L.selesai?'Hasil terakhir':'Belum selesai'}: ${L.judul}</b><span>${L.selesai?`${L.a.filter(x=>x===0).length} dari ${L.ids.length} benar`:`${L.a.filter(x=>x!=null).length} dari ${L.ids.length} terjawab${L.akhir?'. Waktunya terus berjalan.':''}`}</span></div><button class="w btn" data-lat="buka">${L.selesai?'Lihat hasil':'Lanjutkan'}</button></div>`:'';
return `${lanjut}<div class="cols latmenu"><div><h3>Ulangi soal salah</h3><p>${kini?`<b>${kini} soal</b> menunggu hari ini.`:semua?`Tidak ada untuk hari ini. ${semua} soal muncul lagi besok atau sesudahnya.`:'Belum ada. Soal yang kamu jawab salah akan muncul di sini besoknya, sampai dijawab benar.'}</p><button data-lat="ulang:${m}" ${kini?'':'disabled'}>Ulangi sekarang</button></div>
${['k','j'].map(u=>{const h=H(u),x=h.at(-1);return `<div><h3>${UJIAN[u].n}</h3><p>${jumlah(m,u)} soal, ${UJIAN[u].menit} menit. Lulus kalau benar ${batas(m,u)} soal (${Math.round(UJIAN[u].lulus*100)}%).</p>${x?`<p class="mut">Terakhir ${tglTeks(x.t)}: ${x.b}/${x.n}. Terbaik: ${Math.max(...h.map(y=>y.b))}/${x.n}.</p>`:''}<button data-lat="sim:${m}:${u}">Mulai simulasi</button></div>`}).join('')}</div>
<h2 style="margin-top:44px">Latihan per bagian</h2><p class="mut" style="margin-top:8px">Paling banyak 10 soal, dan penjelasannya langsung muncul. Tidak memakai waktu.</p><div class="bagian">${Object.entries(B.bagian).map(([g,x])=>`<button class="o" data-lat="bagian:${m}:${g}"><span>${x.nama}</span><small>${B.soal.filter(q=>q.g===g).length} soal</small></button>`).join('')}</div>
<p class="mut" style="margin-top:28px">Bank ini berisi ${B.soal.length} soal buatan sendiri, dengan susunan yang mengikuti pedoman ujian resmi. Isinya belum diperiksa lulusan SSW kaigo. Karena baru ${B.soal.length} soal, simulasi berikutnya memakai soal yang sama dengan urutan berbeda.</p>`}
// Bab: poin dari materi, ditambah gambar, contoh kejadian, dan soal dari bank
const kunciBab=(m,judul)=>Object.keys(BANK[m].bab).find(k=>BANK[m].bab[k].judul===judul);
const daftarBab=mo=>{const l=[...mo.l],ex=Object.values(BANK[mo.id].bab).filter(x=>x.l).map(x=>[x.judul,x.l]);l.splice(l.length-1,0,...ex);return l};
const akhirBab=(m,judul)=>{const k=kunciBab(m,judul);if(!k)return '';const c=BANK[m].bab[k],n=Math.min(5,BANK[m].soal.filter(q=>q.b.includes(k)).length);return `<div class="kejadian">${c.i?GK[c.i]:''}<div><h4>Contoh kejadian</h4><p>${c.k}</p><h4>Yang sebaiknya dilakukan</h4><p>${c.b}</p></div></div>${n?`<div class="row"><button data-lat="soalbab:${m}:${k}">Kerjakan ${n} soal bab ini</button></div>`:''}`};
// Mengembalikan 'latihan' (buka halaman latihan), {ke} (buka bab), atau pemilih untuk fokus
function klik(p){const[c,a,b]=p.split(':');muatL();const baru=(j,t,ids,u)=>{mulai(a,j,t,ids,u);return 'latihan'};
if(c==='sim')return baru('sim',UJIAN[b].n,Object.entries(BANK[a].bagian).filter(([,x])=>x.u===b).flatMap(([g,x])=>acak(BANK[a].soal.filter(q=>q.g===g)).slice(0,x.n).map(q=>q.id)),b);
if(c==='bagian')return baru('latih',BANK[a].bagian[b].nama,acak(BANK[a].soal.filter(q=>q.g===b)).slice(0,10).map(q=>q.id));
if(c==='soalbab')return baru('latih',BANK[a].bab[b].judul,acak(BANK[a].soal.filter(q=>q.b.includes(b))).slice(0,5).map(q=>q.id));
if(c==='ulang'){const x=salahnya(a);return x.length?baru('latih','Ulangi soal salah',acak(x).slice(0,20)):null}
if(c==='buka')return 'latihan';
if(c==='bab')return {bidang:a,judul:BANK[a].bab[b].judul};
if(!L)return 'kuis';
if(c==='tutup'){L=null;simpanL();return 'kuis'}
if(L.selesai)return '#q';
if(c==='jawab'){const k=+a;if(L.u){L.a[L.i]=k;L.yakin=false}else if(L.a[L.i]==null){L.a[L.i]=k;catat(L.ids[L.i],k===0);simpanSaya()}simpanL();return L.u?`[data-lat="jawab:${k}"]`:'[data-lat=lanjut]'}
if(c==='ragu'){L.ragu[L.i]?delete L.ragu[L.i]:L.ragu[L.i]=1;simpanL();return '[data-lat=ragu]'}
if(c==='ke'){L.i=Math.min(L.ids.length-1,Math.max(0,+a));L.yakin=false;simpanL();return '^#q'}
if(c==='lanjut'){if(L.i<L.ids.length-1)L.i++;else selesaikan();simpanL();return '^#q'}
if(c==='kumpul'){if(L.yakin)selesaikan();else L.yakin=true;simpanL();return L.selesai?'^':'[data-lat=kumpul]'}
return null}
return {ada,menu,klik,daftarBab,akhirBab,hariIni:m=>ada(m)?salahnya(m).length:0,lulus:m=>['k','j'].every(u=>(F.skor.bank?.s||[]).some(x=>x.m===m&&x.u===u&&x.b>=batas(m,u))),
halaman(){muatL();return !L?menu(Object.keys(BANK)[0]).replace(/^/,'<section class="band">')+'</section>':L.selesai?hasil():tanya()}}
})();
