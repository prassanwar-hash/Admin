// Pilihan bahasa. Teks Indonesia di kode adalah kuncinya, terjemahannya ada di bahasa/<kode>.json.
// Kalimat Jepang (lang="ja") tidak diterjemahkan.
const BAHASA={id:['Bahasa Indonesia','id-ID'],en:['English','en-GB'],vi:['Tiếng Việt','vi-VN'],my:['မြန်မာ','my-MM-u-nu-latn'],th:['ไทย','th-TH-u-ca-gregory-nu-latn'],km:['ខ្មែរ','km-KH-u-nu-latn'],fil:['Filipino','fil-PH'],pt:['Português (Brasil)','pt-BR'],fr:['Français','fr-FR']};
const BHS={kode:'id',kamus:{},luput:new Set()};
const T=(k,...a)=>{const v=BHS.kamus[k];if(v===undefined)BHS.luput.add(k);return (v||k).replace(/\{(\d)\}/g,(_,i)=>a[i])};
// Pemisah ribuan: ¥37.000 di Indonesia, ¥37,000 di Inggris, ¥37 000 di Prancis
const RIBUAN={id:'.',vi:'.',pt:'.',fr:'\u202f'};
const tgl=(x,o)=>x.toLocaleDateString(BAHASA[BHS.kode][1],o);
// Mengganti teks per kalimat utuh. Elemen dengan data-t sudah diterjemahkan lewat T().
const SEBARIS=/^(B|A|SPAN|I|BR|STRONG|SMALL)$/;
function terjemah(el){if(el.nodeType!==1||el.lang==='ja'||el.dataset?.t!==undefined)return;
for(const a of ['aria-label','placeholder'])if(/[a-z]/i.test(el.getAttribute(a)||''))el.setAttribute(a,T(el.getAttribute(a)));
if(/^(svg|TEXTAREA|SCRIPT)$/.test(el.nodeName))return;
if(!el.children.length&&/^¥[\d.–]+$/.test(el.textContent)){el.textContent=el.textContent.replace(/\./g,RIBUAN[BHS.kode]||',');return}
const teks=[...el.childNodes].some(n=>n.nodeType===3&&/[a-z]/i.test(n.data));
if(teks&&[...el.querySelectorAll('*')].every(x=>SEBARIS.test(x.nodeName))){const k=el.innerHTML.trim(),v=T(k);if(v!==k)el.innerHTML=v;return}
[...el.children].forEach(terjemah)}
const ingatBahasa=()=>{try{return localStorage.getItem('ssw-bahasa')}catch{return null}};
// Huruf untuk aksara yang tidak ada di huruf utama
const HURUF={vi:'Nunito',th:'Noto+Sans+Thai',km:'Noto+Sans+Khmer',my:'Noto+Sans+Myanmar'};
function muatHuruf(k){if(!HURUF[k]||document.getElementById('huruf-'+k))return;const l=document.createElement('link');l.id='huruf-'+k;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+HURUF[k]+':wght@500;700;900&display=swap';document.head.append(l)}
async function pakaiBahasa(k,ingat){if(!BAHASA[k])return false;
// Materi yang belum diterjemahkan ditampilkan dalam bahasa Inggris, bukan Indonesia
if(k!==BHS.kode){let d={},asal;if(k!=='id')try{const r=await fetch('bahasa/'+k+'.json');if(!r.ok)throw 0;d=await r.json();if(k!=='en'){asal=d;d={...await(await fetch('bahasa/en.json')).json(),...d}}}catch{return false}
BHS.kode=k;BHS.kamus=d;BHS.asal=asal;BHS.luput.clear()}
muatHuruf(k);document.documentElement.lang=k;if(ingat)try{localStorage.setItem('ssw-bahasa',k)}catch{}return true}
