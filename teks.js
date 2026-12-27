const ESC=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Teks selalu di-escape dulu, baru diberi tebal, daftar, dan tautan https.
function teks(s){const inl=x=>ESC(x).split(/(\[[^\]]+\]\(https:\/\/[^\s)]+\)|https:\/\/[^\s<)、。]+)/).map((p,i)=>{if(i%2){const m=p.match(/^\[([^\]]+)\]\((.+)\)$/);return `<a href="${m?m[2]:p}">${m?m[1]:p}</a>`}return p.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}).join('');
let o='',l='';const tutup=()=>{if(l){o+=`</${l}>`;l=''}};
for(const b of s.split('\n')){let m;if(m=b.match(/^\s*(?:([-*•])|(\d+)[.)])\s+(.*)/)){const k=m[1]?'ul':'ol';if(l!==k){tutup();o+=k==='ol'?`<ol start="${+m[2]}">`:'<ul>';l=k}o+=`<li>${inl(m[3])}</li>`}else if(m=b.match(/^#+\s+(.*)/)){tutup();o+=`<h4>${inl(m[1])}</h4>`}else if(b.trim()&&!/^\s*-{3,}\s*$/.test(b)){tutup();o+=`<p>${inl(b)}</p>`}}
tutup();return o}
