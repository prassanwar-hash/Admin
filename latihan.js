// Kuis semua bidang: ujian lengkap, soal per kelompok, dan ulangan soal salah.
// Bidang yang punya bank soal (baru kaigo, bahasa Indonesia) memakai BANK. Bidang lain memakai m.q dari data.js dan materi.js.
// Teks lewat T() ada di kamus semua bahasa. Teks yang hanya muncul bersama BANK ditulis langsung dalam bahasa Indonesia.
const LAT=(()=>{
const F=SAYA.F,KUNCI='ssw-latihan',ATUR='ssw-kuis-tampilan',UJIAN={k:{n:'Keterampilan',menit:60,lulus:.6},j:{n:'Bahasa Jepang kaigo',menit:30,lulus:.73}};
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
const hari=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ada=id=>BHS.kode==='id'&&!!BANK[id];
const R=s=>(s||'').replace(/\{([^|}]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const modul=id=>MODULES.find(m=>m.id===id);
// Sumber soal dalam satu bentuk: p[0] selalu jawaban yang benar
const SB={};
const sumber=id=>ada(id)?BANK[id]:SB[id]??={bagian:{q:{nama:modul(id).n,j:modul(id).j,n:modul(id).q.length,u:''}},bab:{},soal:modul(id).q.map((q,i)=>({id:'q'+i,g:'q',b:[],p:[q[1],q[2],q[3]],t:q[0],a:q[4]}))};
const soal=(m,id)=>sumber(m).soal.find(q=>q.id===id),jp=(m,q)=>sumber(m).bagian[q.g].u==='j',ja=(m,q)=>jp(m,q)?'lang="ja"':'';
const perBagian=(m,g)=>sumber(m).soal.filter(q=>q.g===g).map(q=>q.id);
// Kelompok berisi sekitar 5 soal, urutannya tetap supaya nilainya bisa dibandingkan
function kelompok(m,g){const a=perBagian(m,g),n=Math.max(1,Math.round(a.length/5)),r=[];let i=0;for(let k=0;k<n;k++){const j=ada(m)&&k<n-1?i+5:Math.round((k+1)*a.length/n);r.push({key:g+(k+1),no:k+1,g,ids:a.slice(i,j)});i=j}return r}
const jumlah=(m,u)=>Object.values(BANK[m].bagian).filter(x=>x.u===u).reduce((a,x)=>a+x.n,0);
const batas=(m,u)=>Math.ceil(jumlah(m,u)*UJIAN[u].lulus-1e-9);
const paketnya=m=>Math.max(1,Math.min(...Object.entries(BANK[m].bagian).map(([g,x])=>Math.floor(perBagian(m,g).length/x.n))));
function cari(m,key){const x=key.match(/^paket([kj])(\d+)$/);
if(x){const u=x[1],p=+x[2];return {key,u,p,judul:UJIAN[u].n,sub:'Paket '+p,menit:UJIAN[u].menit,ids:Object.entries(BANK[m].bagian).filter(([,b])=>b.u===u).flatMap(([g,b])=>perBagian(m,g).slice((p-1)*b.n,p*b.n))}}
if(key==='semua1'){const ids=perBagian(m,'q');return {key,judul:T('Ujian lengkap'),sub:T(modul(m).n),menit:ids.length,ids}}
const k=kelompok(m,key.replace(/\d+$/,'')).find(k=>k.key===key),b=sumber(m).bagian[k.g];return {...k,judul:T(b.nama),sub:T('Kelompok {0}',k.no),menit:Math.ceil(k.ids.length*(b.u==='j'?2:b.u==='k'?4/3:1))}}
const catatan=()=>{const c=F.skor.bank??={u:{},s:[]};c.k??={};return c};
const nilai=(m,key,n)=>{const v=F.skor.bank?.k?.[m+'_'+key];return v==null?null:Math.min(v,n)};
const salahnya=(m,semua)=>Object.entries(F.skor.bank?.u||{}).filter(([k,t])=>k.startsWith(m+'_')&&(semua||t<=hari())).map(([k])=>k.slice(m.length+1)).filter(id=>soal(m,id));
// Sesi disimpan di perangkat ini supaya tidak hilang kalau halaman dimuat ulang
let L=null,dimuat='',buka='',lembar=false,aa=false,atur={h:'m',f:true};
try{atur={...atur,...JSON.parse(localStorage.getItem(ATUR))}}catch{}
const simpanL=()=>{try{L?localStorage.setItem(KUNCI,JSON.stringify(L)):localStorage.removeItem(KUNCI)}catch{}};
function muatL(){const a=SAYA.akun?.id||'',tanda=a+'|'+BHS.kode;if(dimuat===tanda)return;dimuat=tanda;L=null;buka='';try{const x=JSON.parse(localStorage.getItem(KUNCI));if(x&&x.v===2&&x.akun===a&&modul(x.m)&&x.ids.every(i=>soal(x.m,i)))L=x}catch{}}
function mulai(m,s,uji){L={v:2,akun:SAYA.akun?.id||'',m,key:s.key||'',judul:s.judul,sub:s.sub||'',u:s.u||'',p:s.p||0,uji,ids:s.ids,o:s.ids.map(id=>{const q=soal(m,id),p=q.p.map((_,i)=>i);return q.p.every(x=>/^[A-D]$/.test(x))?p.sort((a,b)=>q.p[a]<q.p[b]?-1:1):acak(p)}),a:s.ids.map(()=>null),ragu:{},i:0,akhir:uji?Date.now()+s.menit*6e4:0,selesai:false};lembar=aa=false;simpanL()}
// Soal salah muncul lagi besok. Hilang dari daftar kalau dijawab benar pada harinya.
function catat(id,benar){const c=catatan(),k=L.m+'_'+id;if(!benar)c.u[k]=hari(1);else if(c.u[k]&&c.u[k]<=hari())delete c.u[k]}
const benarnya=()=>L.a.filter(x=>x===0).length;
function selesaikan(){if(!L||L.selesai)return;L.selesai=true;L.yakin=false;if(L.uji)L.ids.forEach((id,i)=>L.a[i]!=null&&catat(id,L.a[i]===0));
const c=catatan(),b=benarnya();if(L.key){c.k[L.m+'_'+L.key]=b;if(!ada(L.m)){const jml=L.key==='semua1'?b:kelompok(L.m,'q').reduce((a,k)=>a+(nilai(L.m,k.key,k.ids.length)||0),0);F.skor[L.m]=Math.max(F.skor[L.m]||0,jml)}}
if(L.u&&L.uji)c.s=[...c.s,{m:L.m,u:L.u,t:hari(),b,n:L.ids.length}].slice(-30);simpanSaya();simpanL()}
const sisa=()=>Math.max(0,Math.ceil((L.akhir-Date.now())/1000)),jam=d=>Math.floor(d/60)+':'+String(d%60).padStart(2,'0');
setInterval(()=>{if(SAYA.tahap!=='siap'||!L?.akhir||L.selesai)return;const d=sisa();if(!d){L.habis=true;selesaikan();if(location.hash==='#latihan')SAYA.gambar(true);return}const e=document.querySelector('#sisa');if(e){e.textContent=jam(d);e.classList.toggle('mepet',d<=60)}},1000);
const ikonK={ulang:'M4 12a8 8 0 1 0 2.500-5.800M4 4v5h5',panah:'M9 5l7 7-7 7',kiri:'M15 5l-7 7 7 7',kotak:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'};
const ik=n=>`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${ikonK[n]}"/></svg>`;
const garis=(b,n,min)=>`<span class="kz-bar"><i class="${b/n<(min??.8)?'low':''}" style="width:${b/n*100}%"></i>${min?`<s style="left:${min*100}%"></s>`:''}</span>`;
const tombol=(m,key)=>`<div class="kz-act"><button class="kb" data-lat="mulai:${m}:${key}:1">Mulai ujian</button><button class="kb g" data-lat="mulai:${m}:${key}:0">Latihan terpandu</button></div>`;
// Beranda kuis
function kartuUjian(m,key){const s=cari(m,key),n=s.ids.length,v=nilai(m,key,n),min=s.u?UJIAN[s.u].lulus:.8,lulus=v!=null&&v>=Math.ceil(n*min-1e-9),bag=s.u?Object.entries(BANK[m].bagian).filter(([,b])=>b.u===s.u):[];
return `<article class="kz-card"><div class="kz-hd"><div><small data-t>${s.sub}</small><h3 data-t>${s.judul}</h3></div>${v!=null?`<span class="chip ${lulus?'ya':'gagal'}"><b>${v}</b>/${n}${s.u?lulus?' Lulus':' Belum lulus':''}</span>`:''}</div><p class="kz-meta" data-t>${T('{0} soal, {1} menit',n,s.menit)}${s.u?`. Lulus kalau benar ${batas(m,s.u)} soal.`:''}</p>
${bag.length?`<ul class="kz-bag">${bag.map(([g,b])=>`<li><span>${b.nama}</span><small lang="ja">${b.j}</small><b>${b.n}</b></li>`).join('')}</ul>`:v!=null?garis(v,n,min):''}${tombol(m,key)}</article>`}
function baris(m,k){const s=cari(m,k.key),n=k.ids.length,v=nilai(m,k.key,n),o=buka===m+':'+k.key;return `<li class="${o?'open':''}"><button class="kz-row" data-lat="baris:${m}:${k.key}" aria-expanded="${o}"><span class="kz-no ${v==null?'':v/n>=.8?'ya':'gagal'}">${k.no}</span><span class="kz-t"><b data-t>${s.sub}</b>${v!=null?garis(v,n):`<small data-t>${T('{0} soal, {1} menit',n,s.menit)}</small>`}</span><span class="kz-v">${v!=null?`${v}/${n}`:''}</span>${ik('panah')}</button>${o?tombol(m,k.key):''}</li>`}
function menu(m,pilih){muatL();const B=sumber(m),kini=salahnya(m).length,semua=salahnya(m,1).length,kel=Object.keys(B.bagian).map(g=>[g,kelompok(m,g)]),jk=kel.reduce((a,x)=>a+x[1].length,0),mo=modul(m);
const uji=ada(m)?Array.from({length:paketnya(m)},(_,i)=>['k','j'].map(u=>kartuUjian(m,'paket'+u+(i+1))).join('')).join(''):kartuUjian(m,'semua1');
return `<div class="kz"><section class="band kz-home"><header class="kz-hero">${ikon(m)}<span class="kick" lang="ja">${mo.j}</span><h1><span>Latihan soal</span><br><em>${mo.n}</em></h1><p>Kerjakan sebagai ujian dengan waktu, atau latihan dengan penjelasan di setiap soal.</p><div class="kz-stat"><div><b>${B.soal.length}</b><span>Soal</span></div><div><b>${jk}</b><span>Kelompok</span></div><div><b>${semua}</b><span>Perlu diulang</span></div></div></header>
<div class="kz-pilih">${pilih}</div>
${L&&L.m===m?`<div class="kz-lanjut"><div><small>${L.selesai?'Hasil terakhir':'Sedang dikerjakan'}</small><b data-t>${L.judul}${L.sub?', '+L.sub:''}</b><span class="kz-num">${L.selesai?benarnya():L.a.filter(x=>x!=null).length}/${L.ids.length}</span></div><button class="kb" data-lat="buka">${L.selesai?'Lihat hasil':'Lanjutkan'}</button></div>`:''}
${semua?`<div class="kz-ulang">${ik('ulang')}<div><b>Ulangi soal salah</b>${kini?`<span data-t>${T('{0} soal menunggu hari ini.',kini)}</span>`:'<span>Soal yang salah muncul lagi di sini besoknya, sampai dijawab benar.</span>'}</div>${kini?`<button class="kb" data-lat="ulang:${m}">Ulangi sekarang</button>`:''}</div>`:''}
<h2 class="kz-h"><span>Ujian lengkap</span></h2><div class="kz-grid">${uji}</div>
${jk>1?`<h2 class="kz-h"><span>Per kelompok</span></h2><div class="kz-grid">${kel.map(([g,k])=>`<article class="kz-card"><div class="kz-hd"><div><small lang="ja">${B.bagian[g].j}</small><h3>${B.bagian[g].nama}</h3></div><span class="chip" data-t>${T('{0} soal',k.reduce((a,x)=>a+x.ids.length,0))}</span></div><ul class="kz-list">${k.map(x=>baris(m,x)).join('')}</ul></article>`).join('')}</div>`:''}
${ada(m)?`<p class="kz-foot">Semua soal buatan sendiri, dengan susunan yang mengikuti pedoman ujian resmi. Isinya belum diperiksa lulusan SSW kaigo.</p>`:''}</section></div>`}
// Layar soal
const babnya=(m,q)=>q.b.map(k=>`<button class="tautan" data-lat="bab:${m}:${k}">${BANK[m].bab[k].judul}</button>`).join(', ');
const bahas=(m,q)=>`<div class="kz-bahas"><h4>Pembahasan</h4><p>${q.a}</p>${q.b.length?`<p class="mut">Bab terkait: ${babnya(m,q)}</p>`:''}</div>`;
const pop=()=>`<div class="kz-aa"><div><span>Ukuran huruf</span><div class="seg">${[['s','Kecil'],['m','Sedang'],['l','Besar']].map(([k,t])=>`<button data-lat="huruf:${k}" aria-pressed="${atur.h===k}">${t}</button>`).join('')}</div></div>${ada(L.m)?`<div><span>Furigana</span><button class="sakelar" role="switch" aria-checked="${atur.f}" aria-label="Furigana" data-lat="furigana"><i></i></button></div>`:''}</div>`;
const kelas=()=>`kz huruf-${atur.h} ${atur.f?'':'tanpa-furi'}`;
const kepala=(kanan)=>`<div class="kz-x"><button class="kz-ic" data-lat="keluar" aria-label="Kembali">${ik('kiri')}</button><div class="kz-xt"><b data-t>${L.judul}</b><span data-t>${L.sub}</span></div>${kanan}</div>`;
function tanya(){const m=L.m,i=L.i,id=L.ids[i],q=soal(m,id),a=L.a[i],n=L.ids.length,buka=!L.uji&&a!=null,pil=L.uji?a:L.pil??null,isi=L.a.filter(x=>x!=null).length,h=!!(q.s||q.i);
return `<div class="${kelas()}">${kepala(`${L.uji?`<span class="kz-jam ${sisa()<=60?'mepet':''}" id="sisa" role="timer" aria-label="Sisa waktu">${jam(sisa())}</span>`:''}<button class="kz-ic" data-lat="aa" aria-expanded="${aa}" aria-label="Pengaturan tampilan">Aa</button><button class="kz-nomor" data-lat="lembar" aria-expanded="${lembar}" aria-label="Lembar jawaban">${ik('kotak')}<b>${i+1}/${n}</b></button>`)}<div class="kz-garis"><i style="width:${isi/n*100}%"></i></div>
<section class="band kz-main">${aa?pop():''}${lembar?`<div class="kz-lembar"><h3>Lembar jawaban</h3><div class="nomor">${L.ids.map((_,k)=>{const x=L.a[k];return `<button data-lat="ke:${k}" class="${x==null?'':L.uji?'jwb':x===0?'ya':'gagal'} ${L.ragu[k]?'ragu':''}" ${k===i?'aria-current="true"':''} aria-label="${T('Soal {0}',k+1)}, ${T(x==null?'Belum dijawab':'Sudah dijawab')}${L.ragu[k]?', '+T('Ragu'):''}">${k+1}</button>`}).join('')}</div><p class="ket">${L.uji?'<span><i class="jwb"></i><span>Sudah dijawab</span></span><span><i class="ragu"></i><span>Ragu</span></span>':'<span><i class="ya"></i><span>Benar</span></span><span><i class="gagal"></i><span>Salah</span></span>'}<span><i></i><span>Belum dijawab</span></span></p></div>`:''}
<article class="kz-soal ${h?'duo':''}">${h?`<div class="kz-teks">${q.s?`<div class="situasi" ${ja(m,q)}>${R(q.s)}</div>`:''}${q.i?GK[q.i]:''}</div>`:''}<div><div class="kz-q"><span class="kz-qno">${i+1}</span><h2 id="q" tabindex="-1" ${ja(m,q)}>${R(q.t)}</h2></div>
<div class="kz-opt" ${ja(m,q)}>${L.o[i].map((k,x)=>`<button data-lat="pilih:${k}" ${buka?'disabled':''} aria-pressed="${pil===k}" class="${buka?(k===0?'y':k===a?'n':''):pil===k?'sel':''}"><span class="on">${x+1}</span><span class="ot">${R(q.p[k])}</span></button>`).join('')}</div>
<div aria-live="polite">${buka?`<p class="kz-hasil ${a===0?'ya':'gagal'}"><b>${a===0?'Benar.':'Belum tepat.'}</b>${a===0?'':' <span>Soal ini muncul lagi besok.</span>'}</p>${bahas(m,q)}`:''}</div></div></article></section>
<div class="kz-kaki">${L.yakin?`<span role="status" data-t>${isi<n?T('{0} soal belum dijawab. Kumpulkan sekarang?',n-isi):T('Kumpulkan jawaban sekarang?')}</span><div class="kz-kt"><button class="kb g" data-lat="batal">Batal</button><button class="kb" data-lat="kumpul">Ya, kumpulkan</button></div>`
:L.uji?`<span class="kz-ter" data-t>${T('{0} dari {1} terjawab',isi,n)}</span><div class="kz-kt"><button class="kb g ic" data-lat="ke:${i-1}" ${i?'':'disabled'} aria-label="Sebelumnya">${ik('kiri')}</button><button class="kb g ${L.ragu[i]?'on':''}" data-lat="ragu" aria-pressed="${!!L.ragu[i]}">Ragu</button>${i<n-1?`<button class="kb g ic" data-lat="ke:${i+1}" aria-label="Berikutnya">${ik('panah')}</button>`:''}<button class="kb ${isi<n?'g':''}" data-lat="selesai">Selesai</button></div>`
:`<span class="kz-ter" data-t>${T('{0} dari {1} terjawab',isi,n)}</span><div class="kz-kt">${buka?`<button class="kb" data-lat="lanjut">${isi<n?'Soal berikutnya':'Lihat hasil'}</button>`:`<button class="kb" data-lat="jawab" ${pil==null?'disabled':''}>Jawab</button>`}</div>`}</div></div>`}
// Hasil
function hasil(){const m=L.m,n=L.ids.length,b=benarnya(),min=L.u?batas(m,L.u):Math.ceil(n*.8),lulus=b>=min,bag={};
L.ids.forEach((id,i)=>{const g=soal(m,id).g;(bag[g]??=[0,0])[1]++;if(L.a[i]===0)bag[g][0]++});
return `<div class="${kelas()}">${kepala('')}<section class="band kz-main"><div class="kz-res">${daruma(lulus)}<div class="kz-total"><b>${b}</b><span>/${n}</span></div>${L.u?`<p class="kz-lulus ${lulus?'ya':'gagal'}">${lulus?'Lulus':'Belum lulus'}</p><p>Batasnya ${Math.round(UJIAN[L.u].lulus*100)}%, yaitu ${min} dari ${n} soal. Bobot nilai di ujian asli bisa berbeda.</p>`:`<p>${lulus?'Bagus, kamu menguasai bagian ini.':'Baca materinya lagi, lalu coba ulang.'}</p>`}${L.habis?'<p>Waktunya habis, jadi jawaban dikumpulkan otomatis.</p>':''}
${Object.keys(bag).length>1?`<ul class="kz-nilai">${Object.entries(bag).map(([g,[x,y]])=>`<li><span>${sumber(m).bagian[g].nama}<small lang="ja">${sumber(m).bagian[g].j}</small></span><b>${x}/${y}</b>${garis(x,y,.6)}</li>`).join('')}</ul>`:''}
<div class="kz-act">${L.u==='k'&&L.key?`<button class="kb" data-lat="mulai:${m}:paketj${L.p}:1">Lanjut ke ujian bahasa Jepang</button>`:''}${L.key?`<button class="kb ${L.u==='k'?'g':''}" data-lat="mulai:${m}:${L.key}:${L.uji?1:0}">Ulangi</button>`:''}<a class="kb g" href="#${m}">Baca materi</a><button class="kb g" data-lat="tutup">Kembali ke daftar</button></div></div>
<h2 class="kz-h"><span>Pembahasan</span></h2><p class="mut" style="margin-bottom:14px">Ketuk soal untuk melihat jawabannya.</p>${L.ids.map((id,i)=>{const q=soal(m,id),a=L.a[i];return `<details class="kz-ul"><summary><span class="kz-no ${a===0?'ya':'gagal'}">${i+1}</span><span class="kz-t" ${ja(m,q)}>${ringkas(q.s||q.t)}</span><span class="kz-v" aria-label="${T(a===0?'Benar':'Salah')}">${a===0?'○':'×'}</span></summary><div>${q.s||q.i?`<div ${ja(m,q)}>${q.s?`<div class="situasi">${R(q.s)}</div>`:''}${q.i?GK[q.i]:''}</div>`:''}<p class="kz-uq" ${ja(m,q)}><b>${R(q.t)}</b></p><div class="kz-opt" ${ja(m,q)}>${L.o[i].map((k,x)=>`<div class="${k===0?'y':k===a?'n':''}"><span class="on">${x+1}</span><span class="ot">${R(q.p[k])}</span></div>`).join('')}</div>${a==null?'<p class="kz-hasil gagal">Belum dijawab</p>':''}${bahas(m,q)}</div></details>`}).join('')}</section></div>`}
const ringkas=s=>{if(!/[{<]/.test(s)&&s.length<=90)return s;const t=s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1').replace(/<table>.*<\/table>/,'食事の記録').replace(/<[^>]+>/g,' ').trim();return t.length>90?t.slice(0,88).replace(/\s\S*$/,'')+'…':s.includes('{')?t:s};
// Bab: poin dari materi, ditambah gambar, contoh kejadian, dan soal dari bank
const kunciBab=(m,judul)=>Object.keys(BANK[m].bab).find(k=>BANK[m].bab[k].judul===judul);
const daftarBab=mo=>{const l=[...mo.l],ex=Object.values(BANK[mo.id].bab).filter(x=>x.l).map(x=>[x.judul,x.l]);l.splice(l.length-1,0,...ex);return l};
const akhirBab=(m,judul)=>{const k=kunciBab(m,judul);if(!k)return '';const c=BANK[m].bab[k],n=Math.min(5,BANK[m].soal.filter(q=>q.b.includes(k)).length);return `<div class="kejadian">${c.i?GK[c.i]:''}<div><h4>Contoh kejadian</h4><p>${c.k}</p><h4>Yang sebaiknya dilakukan</h4><p>${c.b}</p></div></div>${n?`<div class="row"><button data-lat="soalbab:${m}:${k}">Kerjakan ${n} soal bab ini</button></div>`:''}`};
// Mengembalikan 'latihan' atau 'kuis' (pindah halaman), {bidang,judul} (buka bab), atau pemilih untuk fokus. Awalan ^ = gulir ke atas.
function klik(p){const[c,a,b,d]=p.split(':');muatL();
if(c==='mulai'){mulai(a,cari(a,b),d==='1');return 'latihan'}
if(c==='baris'){const x=a+':'+b;buka=buka===x?'':x;return `[data-lat="${p}"]`}
if(c==='soalbab'){mulai(a,{judul:BANK[a].bab[b].judul,ids:acak(BANK[a].soal.filter(q=>q.b.includes(b))).slice(0,5).map(q=>q.id)},false);return 'latihan'}
if(c==='ulang'){const x=salahnya(a);if(!x.length)return null;mulai(a,{judul:T('Ulangi soal salah'),sub:T(modul(a).n),ids:acak(x).slice(0,20)},false);return 'latihan'}
if(c==='buka')return 'latihan';
if(c==='keluar')return 'kuis';
if(c==='bab')return {bidang:a,judul:BANK[a].bab[b].judul};
if(c==='huruf'||c==='furigana'){c==='huruf'?atur.h=a:atur.f=!atur.f;try{localStorage.setItem(ATUR,JSON.stringify(atur))}catch{}return `[data-lat="${p}"]`}
if(!L)return 'kuis';
if(c==='tutup'){L=null;simpanL();return 'kuis'}
if(L.selesai)return '#q';
const n=L.ids.length;
if(c==='aa'){aa=!aa;lembar=false;return '[data-lat=aa]'}
if(c==='lembar'){lembar=!lembar;aa=false;return '[data-lat=lembar]'}
if(c==='pilih'){const k=+a;if(L.uji){L.a[L.i]=k;L.yakin=false}else if(L.a[L.i]==null)L.pil=k;simpanL();return `[data-lat="${p}"]`}
if(c==='jawab'){if(L.pil==null||L.a[L.i]!=null)return null;L.a[L.i]=L.pil;catat(L.ids[L.i],L.pil===0);L.pil=null;simpanSaya();simpanL();return '[data-lat=lanjut]'}
if(c==='ragu'){L.ragu[L.i]?delete L.ragu[L.i]:L.ragu[L.i]=1;simpanL();return '[data-lat=ragu]'}
if(c==='ke'){L.i=Math.min(n-1,Math.max(0,+a));L.yakin=false;L.pil=null;lembar=false;simpanL();return '^#q'}
if(c==='lanjut'){const x=L.a.findIndex((v,k)=>v==null&&k>L.i),y=L.a.indexOf(null);if(y<0)selesaikan();else L.i=x<0?y:x;L.pil=null;simpanL();return '^#q'}
if(c==='selesai'){L.yakin=true;simpanL();return '[data-lat=kumpul]'}
if(c==='batal'){L.yakin=false;simpanL();return '[data-lat=selesai]'}
if(c==='kumpul'){selesaikan();return '^'}
return null}
return {ada,menu,klik,daftarBab,akhirBab,sumber,hariIni:m=>modul(m)?salahnya(m).length:0,bidang:()=>{muatL();return L?.m},
halaman(pilih,m){muatL();return !L?menu(m,pilih):L.selesai?hasil():tanya()}}
})();
