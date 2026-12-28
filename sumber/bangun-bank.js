// Membangun bank.js dari sumber/bank/*.txt dan memeriksa mutu soal. Jalankan: node sumber/bangun-bank.js
// Format soal:
//   # id bab[,bab]      id = kode bagian + nomor, jangan diganti karena dipakai data soal salah
//   S situasi, ? pertanyaan, G gambar, + jawaban benar, x pilihan salah (tiga), = alasan
//   {漢字|かな} = furigana
// Format bab: @bab kode Judul, - poin (bab yang hanya ada di bank), K kejadian, B yang sebaiknya dilakukan, G gambar
const fs=require('fs'),D=__dirname+'/bank/',O={};let rusak=0;const salah=p=>{rusak++;console.log('SALAH',p)};
const MODULES=new Function(['gambar.js','data.js','materi.js'].map(f=>fs.readFileSync(__dirname+'/../'+f,'utf8')).join('\n')+';return MODULES')();
const polos=s=>s.replace(/\{([^|}]*)\|[^}]*\}/g,'$1').replace(/<[^>]+>/g,'');
const cekKana=(s,di)=>{const p=s.replace(/\{[^|{}]+\|[ぁ-んー]+\}/g,'');if(/[{}|]/.test(p))salah(di+' furigana rusak');if(/[一-龯]/.test(p))salah(di+' tanpa furigana: '+p.match(/[一-龯]+/g))};
for(const f of fs.readdirSync(D)){const id=f.slice(0,-4),m=MODULES.find(x=>x.id===id),b=O[id]={bagian:{},bab:{},soal:[]};let q,c;
for(const s of fs.readFileSync(D+f,'utf8').split('\n')){if(!s.trim())continue;let r;const v=s.slice(1).trim();
if(r=s.match(/^@bagian (\S+) (\S) (\d+) (.+?) \| (.+)$/))b.bagian[r[1]]={u:r[2],n:+r[3],nama:r[4],j:r[5]};
else if(r=s.match(/^@bab (\S+) (.+)$/)){q=null;c=b.bab[r[1]]={judul:r[2]}}
else if(r=s.match(/^# ([a-z]+)(\d+) (\S+)$/)){c=null;q={id:r[1]+r[2],g:r[1],b:r[3].split(','),p:[]};b.soal.push(q)}
else if(q){if(s[0]==='S')q.s=v;else if(s[0]==='?')q.t=v;else if(s[0]==='G')q.i=v;else if(s[0]==='+')q.p.unshift(v);else if(s[0]==='x')q.p.push(v);else if(s[0]==='=')q.a=v;else salah('baris '+s)}
else if(c){if(s[0]==='-')(c.l??=[]).push(v);else if(s[0]==='K')c.k=v;else if(s[0]==='B')c.b=v;else if(s[0]==='G')c.i=v;else salah('baris '+s)}
else salah('baris '+s)}
for(const [k,x] of Object.entries(b.bab))if(!x.l&&!m.l.some(l=>l[0]===x.judul))salah(id+' bab tidak ada di materi: '+x.judul);
const id2=b.soal.map(x=>x.id);id2.filter((x,i)=>id2.indexOf(x)!==i).forEach(x=>salah('id ganda '+x));
let panjang=0;for(const q of b.soal){if(!b.bagian[q.g])salah(q.id+' bagian tidak dikenal');q.b.forEach(x=>b.bab[x]||salah(q.id+' bab '+x));
if(!q.t||!q.a||q.p.length!==4||new Set(q.p).size!==4)salah(q.id+' harus punya pertanyaan, alasan, dan 4 pilihan berbeda');
if(b.bagian[q.g]?.u==='j')[q.s||'',q.t,...q.p].forEach(x=>cekKana(x,q.id));
if(q.p.some(x=>/semua (di atas )?benar|tidak ada yang benar/i.test(x)))salah(q.id+' pilihan "semua benar"');
const L=q.p.map(x=>polos(x).length),t=Math.max(...L.slice(1));if(L[0]>t)panjang++;if(L[0]>t*1.35&&L[0]>12)console.log('PANJANG',q.id,'jawaban benar terlalu panjang',L.join(' '))}
console.log(id+':',b.soal.length,'soal, jawaban benar terpanjang di',panjang,'('+Math.round(panjang/b.soal.length*100)+'%, wajar sekitar 25%)');
console.log('  bagian',Object.entries(b.bagian).map(([k,x])=>k+' '+b.soal.filter(q=>q.g===k).length+'/'+x.n).join(', '));
console.log('  bab',Object.keys(b.bab).map(k=>k+' '+b.soal.filter(q=>q.b.includes(k)).length).join(', '))}
fs.writeFileSync(__dirname+'/../bank.js','// Dibuat otomatis oleh sumber/bangun-bank.js. Jangan diubah di sini.\nconst BANK='+JSON.stringify(O).replace(/\{"id"/g,'\n{"id"')+';\n');
process.exitCode=rusak?1:0;
