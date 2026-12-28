// Membangun materi.js dari sumber/materi/*.txt. Jalankan ini dulu, lalu bangun-bahasa.js.
// Tiap baris: teks Indonesia ¦ teks Inggris. Tanda di awal baris:
//   @id warna tinta = bidang baru, @+id = tambahan untuk bidang di data.js
//   n nama, j nama Jepang, d ringkasan, e kotak ujian (judul = isi), note pengantar, # judul bagian
//   *漢字/romaji: arti = istilah Jepang, L url | teks = tautan, v = kosakata, selain itu = poin biasa
//   ? soal, + jawaban benar, x jawaban salah (dua), = penjelasan
const fs=require('fs'),D=__dirname+'/',K=JSON.parse(fs.readFileSync(D+'bahasa/kunci.json','utf8'));
const lama=new Set(fs.readFileSync(D+'bahasa/en.txt','utf8').split('\n').filter(Boolean).map(b=>K[+b.slice(0,b.indexOf('|'))]));
const en=new Map(),M=[];let rusak=0;const salah=p=>{rusak++;console.log(p)};
const dua=(s,awal='')=>{const [a,b=a]=s.split('¦').map(x=>x.trim()),k=awal+a,v=awal+b;
if(/[a-z]{3,}/i.test(k.replace(/<[^>]+>/g,''))&&!lama.has(k)){if(en.has(k)&&en.get(k)!==v)salah('beda terjemahan: '+k+' => '+en.get(k)+' / '+v);en.set(k,v)}return k};
for(const f of fs.readdirSync(D+'materi').sort()){let m,q;
for(const b of fs.readFileSync(D+'materi/'+f,'utf8').split('\n')){if(!b.trim())continue;const c=b[0],s=b.slice(1).trim();let r;
if(c==='@'){const [id,...w]=s.replace(/^\+/,'').split(' ');M.push(m={id,...(s[0]==='+'?{tambah:1}:{warna:w}),l:[],v:[],q:[]})}
else if(c==='#')m.l.push([dua(s),[]]);
else if(r=b.match(/^\*(.+?)\/(.+?): (.*)$/))m.l.at(-1)[1].push(dua(r[3],`<b>${r[1]}</b> (${r[2]}): `));
else if(r=b.match(/^L (\S+) \| (.*)$/))m.l.at(-1)[1].push(`<a href="${r[1]}">${dua(r[2])}</a>`)
else if(r=b.match(/^v (.+?\|.+?\|.+?)\|(.*)$/))m.v.push(r[1]+'|'+dua(r[2]));
else if(r=b.match(/^e (.*?) = (.*)$/))(m.exam??=[]).push([dua(r[1]),dua(r[2])]);
else if(r=b.match(/^(n|j|d|note) (.*)$/))m[r[1]]=r[1]==='j'?r[2]:dua(r[2]);
else if(c==='?')m.q.push(q=[dua(s)]);
else if('+x='.includes(c)&&/^. /.test(b))q.push(dua(s));
else m.l.at(-1)[1].push(dua(b))}}
const dasar=new Function(fs.readFileSync(D+'../data.js','utf8')+';return MODULES')();
for(const m of M){const d=dasar.find(x=>x.id===m.id);if(!!d!==!!m.tambah)salah(m.id+': bidang ada/tidak ada di data.js');
const v=[...(d?d.v.split('\n'):[]),...m.v].map(x=>x.split('|')[0]);v.filter((x,i)=>v.indexOf(x)!==i).forEach(x=>salah(m.id+': kosakata ganda '+x));
m.q.forEach(q=>{if(q.length!==5||new Set(q.slice(1,4)).size!==3)salah(m.id+': soal rusak '+q[0])});
m.l.forEach(l=>{if(!l[1].length)salah(m.id+': bagian kosong '+l[0])});m.v=m.v.join('\n')}
// Teks yang sudah diubah atau dihapus dikosongkan supaya nomor lainnya tidak bergeser
if(fs.existsSync(D+'bahasa/en-materi.txt'))for(const b of fs.readFileSync(D+'bahasa/en-materi.txt','utf8').split('\n')){const i=parseInt(b);if(K[i]&&!en.has(K[i]))K[i]=''}
for(const k of en.keys())if(!K.includes(k))K.push(k);
fs.writeFileSync(D+'bahasa/kunci.json','[\n'+K.map(k=>JSON.stringify(k)).join(',\n')+'\n]');
fs.writeFileSync(D+'bahasa/en-materi.txt',[...en].map(([k,v])=>K.indexOf(k)+'|'+v).join('\n')+'\n');
fs.writeFileSync(D+'../materi.js',`// Dibuat otomatis oleh sumber/bangun-materi.js. Jangan diubah di sini.
const MATERI=${JSON.stringify(M).replace(/\},\{"id"/g,'},\n{"id"')};
for(const {warna,tambah,...m} of MATERI){const d=MODULES.find(x=>x.id===m.id);
if(d)Object.assign(d,m,{l:[...d.l,...m.l],v:d.v+'\\n'+m.v,q:[...d.q,...m.q]});else{MODULES.push(m);WARNA[m.id]=warna}}
`);
console.log(M.length,'bidang,',en.size,'teks,',M.reduce((a,m)=>a+m.q.length,0),'soal,',M.reduce((a,m)=>a+m.v.split('\n').length,0),'kata');process.exitCode=rusak?1:0;
