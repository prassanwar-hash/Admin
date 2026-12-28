// Data pribadi tiap orang, disimpan di dokumen pengguna/<uid> miliknya sendiri.
const STATUS={magang:'Magang (技能実習)',pelajar:'Pelajar (留学)',ssw1:'Sudah SSW 1',lain:'Status lain'};
const AKHIR={magang:'Magang selesai',pelajar:'Lulus sekolah',ssw1:'Target pindah kerja',lain:'Izin tinggal habis'};
const KOSONG=()=>({nama:'',status:'magang',bidang:'',tujuan:'',akhir:'',kota:'',cek:{},tanya:[],skor:{},bhs:'',t:0});
// tahap: cek, masuk, muat, siap, gagal, kosong (konfig belum diisi)
const SAYA={F:KOSONG(),akun:null,tahap:'cek',info:'',pesan:'',gambar(){}};
// Latihan bank soal: u = soal salah dan tanggal muncul lagi, s = hasil ujian lengkap, k = nilai terakhir per kelompok. Disimpan di dalam skor supaya aturan Firestore tidak berubah.
function pakaiBank(b){if(!b||typeof b!=='object')return {};const u={};for(const[k,v]of Object.entries(b.u||{}).slice(0,1000))if(/^[a-z]+_[a-z]+\d+$/.test(k)&&/^\d{4}-\d\d-\d\d$/.test(v))u[k]=v;
const s=(Array.isArray(b.s)?b.s:[]).filter(x=>x&&typeof x.m==='string'&&typeof x.u==='string'&&Number.isInteger(x.b)&&Number.isInteger(x.n)).slice(-30).map(x=>({m:x.m.slice(0,20),u:x.u.slice(0,2),t:String(x.t).slice(0,10),b:x.b,n:x.n}));const k=Object.fromEntries(Object.entries(b.k||{}).filter(x=>/^[a-z]+_[a-z]+\d+$/.test(x[0])&&Number.isInteger(x[1])).slice(0,400));
return {bank:{u,s,k}}}
function pakai(o){const s=(x,n=80)=>typeof x==='string'?x.slice(0,n):'',peta=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},F=SAYA.F;for(const k of Object.keys(F))delete F[k];
Object.assign(F,KOSONG(),{nama:s(o.nama,40),status:STATUS[o.status]?o.status:'magang',bidang:s(o.bidang),tujuan:FIELDS.some(f=>f[1]===o.tujuan)?o.tujuan:'',akhir:/^\d{4}-\d\d$/.test(o.akhir)?o.akhir:'',kota:s(o.kota),bhs:BAHASA[o.bhs]?o.bhs:'',cek:Object.fromEntries(Object.entries(peta(o.cek)).filter(x=>x[1]===true||x[1]===false).slice(0,200)),skor:{...Object.fromEntries(Object.entries(peta(o.skor)).filter(x=>Number.isInteger(x[1])).slice(0,40)),...pakaiBank(peta(o.skor).bank)},tanya:Array.isArray(o.tanya)?o.tanya.filter(x=>x&&typeof x.t==='string').slice(-300).map(x=>({t:x.t.slice(0,2000),w:s(x.w)})):[],t:Number(o.t)||0});
if(Array.isArray(o.qa)){const l=x=>Array.isArray(x)?x.filter(y=>typeof y==='string').map(y=>y.slice(0,1000)).slice(0,20):[];F.qa=o.qa.slice(0,50).map(x=>({q:s(x?.q,300),a:s(x?.a,1000),i:l(x?.i),s:l(x?.s)}))}}
const kabar=x=>{SAYA.info=x;const e=document.querySelector('#simpan');if(e)e.textContent=x};
let tanpaBhs=false,tunda=null,menulis=0;
function kirimSaya(){if(!tunda)return Promise.resolve();clearTimeout(tunda);tunda=null;menulis++;
const d=JSON.parse(JSON.stringify(SAYA.F)),lama=()=>{const{bhs,...x}=d;return FB.tulis(x)};
return (tanpaBhs?lama():FB.tulis(d).catch(e=>{if(e?.code!=='permission-denied')throw e;return lama().then(()=>{tanpaBhs=true})})).then(()=>{if(menulis===1&&!tunda)kabar(T('Tersimpan.'))},()=>kabar(T('Belum tersimpan. Cek koneksi, lalu coba lagi.'))).finally(()=>menulis--)}
function simpanSaya(){if(SAYA.tahap!=='siap')return false;SAYA.F.t=Date.now();kabar(T(navigator.onLine?'Menyimpan…':'Tidak ada koneksi. Jangan tutup halaman ini dulu.'));clearTimeout(tunda);tunda=setTimeout(kirimSaya,300);return true}
addEventListener('visibilitychange',()=>{if(document.hidden)kirimSaya()});
addEventListener('beforeunload',e=>{if(tunda||menulis)e.preventDefault()});
let stop=null,jam=null;
function muatSaya(){stop?.();clearTimeout(jam);SAYA.tahap='muat';SAYA.gambar();
const gagal=()=>{if(SAYA.tahap==='muat'){SAYA.tahap='gagal';SAYA.gambar()}};jam=setTimeout(gagal,12000);
stop=FB.pantau((d,m)=>{if(m.hasPendingWrites||(!d&&m.fromCache))return;
if(SAYA.tahap==='siap'&&(tunda||menulis||!d||d.t===SAYA.F.t))return;
clearTimeout(jam);pakai(d||{});SAYA.tahap='siap';if(SAYA.F.bhs&&SAYA.F.bhs!==BHS.kode)pakaiBahasa(SAYA.F.bhs,true).then(()=>SAYA.gambar(true));else SAYA.gambar()},gagal)}
function mulaiSaya(){if(!KONFIG.apiKey||!window.FB){SAYA.tahap='kosong';return SAYA.gambar()}
FB.mulai(KONFIG,u=>{stop?.();stop=null;clearTimeout(jam);pakai({});SAYA.akun=u;if(u)return muatSaya();SAYA.tahap='masuk';SAYA.gambar()})}
const GALAT={'auth/popup-closed-by-user':'','auth/cancelled-popup-request':'','auth/popup-blocked':'Jendela Google diblokir browser. Izinkan pop-up untuk web ini, lalu coba lagi.','auth/network-request-failed':'Tidak ada koneksi. Coba lagi.','auth/unauthorized-domain':'Alamat web ini belum didaftarkan di Firebase.'};
const galat=e=>GALAT[e?.code]??'Belum berhasil. Kalau link ini dibuka dari dalam LINE, Instagram, atau Facebook, buka di Safari atau Chrome.';
async function masukSaya(){SAYA.pesan='';try{await FB.masuk()}catch(e){SAYA.pesan=galat(e);SAYA.gambar()}}
async function keluarSaya(){await Promise.race([kirimSaya(),new Promise(r=>setTimeout(r,4000))]);tunda=null;menulis=0;await FB.keluar();location.hash='';location.reload()}
async function hapusAkunSaya(){stop?.();clearTimeout(tunda);tunda=null;try{await FB.hapusAkun();location.hash='';location.reload()}catch(e){muatSaya();SAYA.pesan=galat(e)||'Akun belum dihapus.'}}
// Peta jalan disusun dari status, bidang sekarang, dan tujuan
const namaBidang=j=>FIELDS.find(f=>f[1]===j)?.[0]||j||'';
function tahapSaya(F){const N=T(namaBidang(F.tujuan)).replace(/^./,c=>BHS.kode==='id'?c.toLowerCase():c),mid=FIELDS.find(f=>f[1]===F.tujuan)?.[2],G=F.tujuan==='物流倉庫',m=F.status==='magang',s1=F.status==='ssw1',sama=(m||s1)&&F.bidang===F.tujuan,H=[];
H.push({n:'Kumpulkan data diri',a:-12,z:-11,hasil:'Kamu tahu tanggal pasti dan semua dokumen aman.',
 t:[['kartu','Foto 在留カード dan catat tanggal habisnya'],['tglselesai',m?'Tanya kumiai tanggal pasti magang selesai, lalu pilih bulannya di atas':'Pastikan tanggal targetmu, lalu pilih bulannya di atas'],['simpan','Kumpulkan sertifikat dan hasil ujian dalam satu map'],['pajak','Pastikan pajak, pensiun, dan asuransi tidak menunggak']],
 b:'Kalau ada tunggakan, datang ke balai kota dan tanya cara mencicil. Jangan ditunggu sampai mau ganti status.'});
if(m)H.push({n:'Bicara dengan perusahaan dan kumiai',a:-11,z:-11,hasil:'Jadwal ujian 3級 dan rencana setelah magang sudah jelas.',
 t:[['bicarakumiai','Kumiai: tanya jadwal ujian 3級 dan aturan setelah magang selesai'],['bicarabaru','Kumiai: tanya dampak sistem baru April 2027 untuk magangmu'],...(G?[['izin','Perusahaan: minta izin dan cuti untuk kursus forklift'],['bantuan','Perusahaan: tanya apakah biaya kursus bisa dibantu']]:[])],
 omong:[['Ke kumiai','技能検定3級の試験はいつですか。','Kapan ujian 3級 saya?'],['Ke kumiai','実習が終わったら、日本で特定技能に変更したいです。相談してもいいですか。','Setelah magang selesai, saya ingin ganti ke SSW di Jepang. Boleh saya konsultasi?'],...(G?[['Ke perusahaan','フォークリフトの資格を取りたいです。講習のために休みをいただけますか。','Saya ingin mengambil sertifikat forklift. Boleh saya minta cuti untuk kursus?']]:[])],
 hati:'Kalau ditanya bidang tujuanmu, jawab jujur. Jangan bilang mau berhenti di tengah magang, dan jangan tanda tangan surat yang belum kamu pahami.',
 b:'Kalau perusahaan atau kumiai menolak membantu, tanya langsung ke Imigrasi. Kalau ada masalah serius, hubungi OTIT.'});
else if(s1)H.push({n:'Cek kontrak yang sekarang',a:-11,z:-10,hasil:'Kamu tahu aturan berhenti dan sisa masa SSW 1.',
 t:[['kontraklama','Baca aturan berhenti kerja di kontrakmu'],['sisa','Hitung sisa masa SSW 1, totalnya maksimal 5 tahun']],hati:'Jangan berhenti sebelum punya kontrak baru, dan jangan mulai di tempat baru sebelum izinnya keluar.',b:'Kalau sudah terlanjur berhenti, lapor ke Imigrasi dalam 14 hari dan segera cari perusahaan baru.'});
else H.push({n:'Pastikan statusmu bisa diganti',a:-11,z:-10,hasil:'Tidak ada masalah yang bisa membuat permohonan ditolak.',
 t:[['imigrasi','Tanya Imigrasi (0570-013904) apakah statusmu bisa diganti ke SSW 1'],...(F.status==='pelajar'?[['jam','Pastikan kerja paruh waktu tidak lebih dari 28 jam seminggu'],['hadir','Jaga kehadiran dan minta surat kehadiran serta nilai dari sekolah']]:[['arubaito','Pastikan kerjamu sekarang sesuai izin']])],b:'Kalau kasusmu rumit, konsultasi ke 行政書士 (konsultan imigrasi berizin).'});
if(G)H.push({n:'Ambil SIM forklift',a:-11,z:-7,hasil:'技能講習修了証 untuk 1 ton ke atas di tangan.',
 t:[['tanyakursus','Telepon tempat kursus terdekat: pastikan mereka menerima orang asing'],['daftarkursus','Pilih tanggal yang cocok dengan liburmu, daftar, lalu bayar'],['kursus','Ikuti kursus: 5 hari, atau 4 hari kalau punya SIM mobil Jepang'],['sertifikat','Lulus ujian akhir dan simpan sertifikatnya']],b:'Kalau jadwal penuh, ambil setelah tes atau setelah mulai kerja. SIM ini bukan syarat SSW gudang.'});
if(!sama)H.push({n:T('Lulus tes SSW {0}',N),a:-12,z:-5,hasil:'Bukti lulus tes keterampilan bidang tujuanmu.',
 t:[['clasnk',G?'Tanya ClassNK: boleh ikut dengan statusmu sekarang, dan kapan ujian komputernya':'Cek jadwal, bahasa ujian, dan syarat di situs penyelenggara'],['belajar',mid?T('Selesaikan <a href="#{1}">materi {0}</a> dan buku teks resminya',N,mid):'Cari dan pelajari buku teks resmi bidang ini'],...(mid==='kaigo'&&BHS.kode==='id'?[['kuis','Lulus <a href="#kuis">ujian lengkap kaigo</a> di web ini dua kali berturut-turut']]:mid?[['kuis',T('Dapat nilai penuh di kuis {0}',N)]]:[]),['daftartes','Daftar tes, targetkan percobaan pertama di awal masa ini'],['lulustes','Lulus tes']],b:m?'Kalau gagal, ulang secepat aturannya mengizinkan. Rencana B: SSW 1 di bidang magangmu sekarang, kalau jenis kerjanya sesuai.':'Kalau gagal, ulang secepat aturannya mengizinkan.'});
if(!s1)H.push(m?{n:'Lulus ujian 3級 dan selesaikan magang',a:-8,z:0,akhir:1,hasil:sama?'技能実習2号 selesai dengan baik, jadi bebas tes keterampilan dan bahasa Jepang.':'技能実習2号 selesai dengan baik, jadi bebas tes bahasa Jepang.',
 t:[['latihan3','Minta latihan soal dan praktik 3級 ke perusahaan'],['lulus3','Lulus ujian praktik 3級 sesuai jadwal kumiai'],['surat3','Minta salinan sertifikat dan bukti selesai magang'],['n4','Ambil JFT-Basic atau N4 sebagai cadangan'],...(F.tujuan==='介護'&&!sama?[['kaigojp','Lulus tes bahasa Jepang kaigo']]:[])],omong:[['Ke perusahaan','技能検定3級の練習をお願いできますか。','Bisa minta tolong latihan untuk ujian 3級?']],b:'Kalau gagal 3級, tanya kumiai soal ujian ulang dan 評価調書.'}
:{n:'Lulus tes bahasa Jepang',a:-12,z:-5,hasil:'JFT-Basic 200 poin atau JLPT N4.',t:[['jftbelajar','Pelajari <a href="#bahasa">bahasa Jepang kerja</a> dan <a href="#kosakata">kosakata</a>'],['jft','Lulus JFT-Basic atau JLPT N4'],...(F.tujuan==='介護'?[['kaigojp','Lulus tes bahasa Jepang kaigo']]:[])],b:'JFT-Basic lebih sering diadakan daripada JLPT, jadi lebih mudah diulang.'});
H.push({n:'Matching job',a:-6,z:-4,hasil:'Kontrak kerja dengan perusahaan yang bisa menerima SSW.',
 t:[['cv','Buat 履歴書 dan tulis semua sertifikat serta pengalaman kerjamu'],['cari','Cari lewat Hello Work, agen berizin, dan lamaran langsung'],['syaratpt',G?'Pastikan perusahaannya bisa menerima SSW bidang ini dan mengontrak langsung':'Pastikan perusahaannya bisa menerima SSW bidang ini'],['wawancara','Wawancara, usahakan lebih dari satu perusahaan'],['banding','Bandingkan gaji, potongan, lembur, tempat tinggal, dan shift malam'],['kontrak','Tanda tangan kontrak setelah syarat ujian terpenuhi'],...(m||s1?[['beritahu',m?'Setelah kontrak pasti, beri tahu perusahaan dan kumiai kalau kamu tidak lanjut':'Setelah kontrak pasti, beri tahu perusahaan sekarang sesuai aturan kontrak']]:[])],
 omong:[['Ke perusahaan baru',`${F.tujuan}分野の特定技能で受け入れできますか。`,T('Apakah bisa menerima SSW bidang {0}?',N)],['Ke perusahaan baru','直接雇用ですか。','Apakah dikontrak langsung oleh perusahaan?']],
 hati:'Agen kerja di Jepang pada dasarnya tidak boleh memungut biaya dari pencari kerja. Kalau diminta uang untuk “jaminan diterima”, tinggalkan.',b:'Kalau belum dapat, perluas ke prefektur lain dan pakai lebih dari satu agen.'});
H.push({n:s1?'Ganti izin ke perusahaan baru':'Ganti status ke SSW 1',a:-3,z:-1,hasil:'Izin baru dengan nama perusahaan barumu.',
 t:[['dokpt','Minta perusahaan baru menyiapkan dokumen bagian mereka'],['dokdiri','Siapkan paspor, kartu residen, foto, dan bukti lulus'],['dokpajak','Ambil 課税証明書 dan 納税証明書 di balai kota'],['sehat','Ikuti pemeriksaan kesehatan (健康診断)'],['ajukan','Ajukan ke Imigrasi sebelum izin tinggal habis'],['uang','Siapkan biaya, misalnya ¥33.000 untuk izin 1 tahun di loket']],b:'Kalau dokumen belum lengkap menjelang izin habis, tanya Imigrasi soal 特定活動（6月・就労可）.'});
H.push({n:'Mulai kerja',a:1,z:1,hasil:T('Resmi bekerja sebagai SSW 1 {0}.',N),
 t:[['izinkeluar','Izin baru sudah di tangan sebelum hari pertama kerja'],['pindah','Urus pindah alamat dan asuransi di balai kota'],['pamit','Pamit baik-baik dan minta dokumen terakhir, termasuk 源泉徴収票'],['mulai','Hari pertama kerja']],b:'Kalau izin belum keluar, jangan mulai dulu walaupun kontraknya sudah jadi.'});
return H}
