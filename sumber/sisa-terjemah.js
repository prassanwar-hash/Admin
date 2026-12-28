// Menampilkan teks yang belum diterjemahkan: node sumber/sisa-terjemah.js vi [dari] [sampai]
const fs=require('fs'),D=__dirname+'/bahasa/',[k,a=0,z=1e9]=process.argv.slice(2),no=b=>parseInt(b);
const ada=new Set(fs.readFileSync(D+k+'.txt','utf8').split('\n').map(no));
for(const b of fs.readFileSync(D+'en-materi.txt','utf8').split('\n'))if(b&&!ada.has(no(b))&&no(b)>=+a&&no(b)<=+z)console.log(b.replace(/^(\d+\|)<b>[^<]*<\/b>( \([^)]*\))?/,'$1~'));
