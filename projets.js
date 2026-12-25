const l=document.getElementById("l"),q=document.getElementById("q"),c=document.getElementById("c"),more=document.getElementById("more");
let max=q?12:6;
function show(){const k=q?q.value.toLowerCase():"",v=c?c.value:"";
const r=d.filter(x=>(!v||x[2]===v)&&(x[1]+x[2]).toLowerCase().includes(k));
l.innerHTML=r.slice(0,max).map(x=>`<li class="pj"><img loading="lazy" alt="${x[1]}" src="https://ez-westafrika.de/img/${IMG[x[3].match(/n° (\d+)/)[1]-1]}.jpg" onerror="this.remove()"><b>${x[0]}</b><span>${x[1]}<small>${x[2]} : ${x[3]}</small></span></li>`).join("")||"<li>Aucune école trouvée.</li>";
if(more)more.hidden=r.length<=max}
if(c)for(const v of [...new Set(d.map(x=>x[2]))].sort((a,b)=>a.localeCompare(b,"fr")))c.add(new Option(v,v));
if(q){q.oninput=c.onchange=()=>{max=12;show()};more.onclick=()=>{max+=12;show()}}
show();
