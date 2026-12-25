
(()=>{const $=i=>document.getElementById(i),say=t=>{if($("msg"))$("msg").textContent=t};
if(!window.supabase){say("Espace membre indisponible ici.");return}
const db=supabase.createClient("https://hiqodxcnvzbgljcgabdx.supabase.co","sb_publishable_HxwZrLF43T5yicK172-cFQ_WHJO_jVE");let me=null;
function el(t,x){const e=document.createElement(t);e.textContent=x;return e}
async function load(){const {data,error}=await db.from("publications").select("*").order("cree_le",{ascending:false}).limit(20);if(error||!data)return;
$("pubs").replaceChildren(...(data.length?data.map(p=>{const a=el("article",p.contenu);a.prepend(el("h3",p.titre));if(me&&p.auteur===me){const b=el("button","Supprimer");b.className="btn alt";b.onclick=async()=>{await db.from("publications").delete().eq("id",p.id);load()};a.append(document.createElement("br"),b)}return a}):[el("p","Aucune actualité pour le moment.")]))}
async function state(){const {data:{session}}=await db.auth.getSession();me=null;let m=null;
if(session){m=(await db.from("membres").select("nom,fonction").eq("id",session.user.id).maybeSingle()).data;if(m)me=session.user.id;else{say("Ce compte n'est pas autorisé.");await db.auth.signOut()}}
if($("login")){$("login").hidden=!!me;$("dash").hidden=!me;if(me)$("who").textContent="Connecté : "+m.nom+(m.fonction?" ("+m.fonction+")":"")}load()}
if($("go")){$("go").onclick=async()=>{say("Connexion…");const {error}=await db.auth.signInWithPassword({email:$("em").value.trim(),password:$("pw").value});if(error){say("E-mail ou mot de passe incorrect.");return}say("");$("pw").value="";state()};
$("pub").onclick=async()=>{const titre=$("ti").value.trim(),contenu=$("tx").value.trim();if(!titre||!contenu){say("Remplissez le titre et le texte.");return}const {error}=await db.from("publications").insert({titre,contenu});if(error){say("La publication a échoué.");return}$("ti").value=$("tx").value="";say("Publié.");load()};
$("out").onclick=async()=>{await db.auth.signOut();say("");state()}}state()})();
