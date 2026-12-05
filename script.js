const supported=['fr','ht','en','es'];let current='fr';let t={};const $=id=>document.getElementById(id);
const navKeys=['home','about','areas','initiatives','news','resources','partners','support','contact'];
async function load(lang){current=lang;document.documentElement.lang=lang;const [tr,contact,items]=await Promise.all([fetch(`data/${lang}.json`).then(r=>r.json()),fetch('data/contact.json').then(r=>r.json()),fetch('content/initiatives/index.json').then(r=>r.json()).catch(()=>[]) ]);t=tr;
$('nav').innerHTML=navKeys.map(k=>`<a href="#${k}">${tr.nav[k]}</a>`).join('');
for(const id of ['heroEyebrow','heroTitle','heroText','ctaPrimary','ctaSecondary','aboutTitle','aboutText','missionTitle','missionText','areasTitle','areasIntro','initiativesTitle','initiativesIntro','newsTitle','newsIntro','resourcesTitle','resourcesIntro','partnersTitle','partnersText','supportTitle','supportText','contactTitle','contactText','footerText'])$(id).textContent=tr[id];
$('areaGrid').innerHTML=tr.areas.map((a,i)=>`<div class="area-card"><span>0${i+1}</span>${a}</div>`).join('');
const init=await Promise.all([1,2,3,4,5,6].map(async n=>fetch(`content/initiatives/initiative-${String(n).padStart(2,'0')}.json`).then(r=>r.json()).catch(()=>null)));
$('initiativeGrid').innerHTML=init.filter(Boolean).map(x=>`<article class="initiative-card"><div class="card-top"></div><div class="card-body"><div class="card-category">${x.category}</div><h3>${x.title}</h3><p>${x.summary}</p><span class="card-status">${x.status}</span>${x.url?`<br><a class="card-link" href="${x.url}" target="_blank" rel="noopener">Voir le contenu ↗</a>`:''}</div></article>`).join('');
$('emailLink').href=`mailto:${contact.email}`;$('emailLink').textContent=contact.email;$('instagramLink').href=contact.instagram;$('facebookLink').href=contact.facebook;$('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));document.querySelector('.nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>load(b.dataset.lang)));
document.querySelector('.menu-toggle').addEventListener('click',()=>{const n=document.querySelector('.nav');n.classList.toggle('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded',n.classList.contains('open'))});
load('fr');
