// Membangun bahasa/<kode>.json dari sumber/bahasa/<kode>.txt. Jalankan: node sumber/bangun-bahasa.js
// Format baris: nomor|terjemahan. "~" di awal = istilah Jepang dari teks asli, <a> = tautan asli sesuai urutan.
const fs=require('fs'),D=__dirname+'/bahasa/',K=JSON.parse(fs.readFileSync(D+'kunci.json','utf8'));
const JP={en:'英語',vi:'ベトナム語',my:'ミャンマー語',th:'タイ語',km:'クメール語',fil:'フィリピン語',pt:'ポルトガル語',fr:'フランス語'};
const SAMA=/^(SSW [12]( \(.*\))?|HACCP|Online|Linen supply|Menu)$/;
const hitung=(s,r)=>(s.match(r)||[]).length;let rusak=0;
const MAT=fs.readFileSync(D+'en-materi.txt','utf8'),BARU=new Set(MAT.split('\n').map(b=>parseInt(b)));
for(const k of Object.keys(JP)){if(!fs.existsSync(D+k+'.txt'))continue;const o={},ada=new Set(),lapor=(n,p)=>{rusak++;console.log(k,n,p)};
for(const b of (fs.readFileSync(D+k+'.txt','utf8')+(k==='en'?'\n'+MAT:'')).split('\n')){if(!b.trim())continue;const n=+b.slice(0,b.indexOf('|')),s=K[n];let v=b.slice(b.indexOf('|')+1).trim();if(!s){lapor(n,'nomor tidak ada');continue}
if(v[0]==='~'){const m=s.match(/^<b>[^<]*<\/b>( \([^)]*\))?/);if(!m){lapor(n,'~ tidak cocok');continue}v=m[0]+v.slice(1)}
const a=s.match(/<a [^>]*>/g)||[];let i=0;v=v.replace(/<a>/g,()=>a[i++]||'<RUSAK>');
const jp=s.match(/^<b lang="ja">.*?<\/b><br>/);if(jp)v=jp[0].replace('インドネシア語',JP[k])+v;
if(k!=='id')v=v.replace('jft-basic/id/about/','jft-basic/');
// Angka Myanmar disamakan ke 0-9, sama seperti di soal dan dokumen Jepang
if(k==='my')v=v.replace(/[၀-၉]/g,c=>c.charCodeAt(0)-0x1040);
for(const r of [/<a /g,/<b[ >]/g,/<\/b>/g,/<\/a>/g,/\{0\}/g,/\{1\}/g,/\{2\}/g])if(hitung(s,r)!==hitung(v,r))lapor(n,'beda '+r);
o[s]=v;ada.add(n)}
let inggris=0;K.forEach((s,n)=>{if(k!=='en'&&BARU.has(n)&&!ada.has(n)){inggris++;return}if(s&&!ada.has(n)&&/[a-z]{3,}/i.test(s.replace(/<[^>]+>/g,''))&&!SAMA.test(s))lapor(n,'belum ada: '+s.slice(0,70))});
fs.mkdirSync(__dirname+'/../bahasa',{recursive:true});fs.writeFileSync(__dirname+'/../bahasa/'+k+'.json',JSON.stringify(o));console.log(k,ada.size,'kalimat',inggris?'dan '+inggris+' masih bahasa Inggris':'')}
process.exitCode=rusak?1:0;
