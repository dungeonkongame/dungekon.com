// Gemeinsam fuer alle Seiten: Sprachen, Leiste oben, Texte. Laedt nur Dateien dieser Seite selbst.
(function(){
const LANGS=[["en","English"],["de","Deutsch"],["es","Español-España"],["fr","Français"],["pl","Polski"],["pt-BR","Português-Brasil"],["ru","Русский"],["tr","Türkçe"],["es-419","Español-Latinoamérica"],["zh-CN","简体中文"],["zh-TW","繁體中文"],["ja","日本語"],["ko","한국어"],["th","ภาษาไทย"],["vi","Tiếng Việt"],["id","Bahasa Indonesia"]];
const LKEY='dkplanner.lang';
const SITE=/^https?:$/.test(location.protocol)&&!/claude|anthropic|usercontent|localhost|127\.0\.0\.1/.test(location.hostname);
function pick(){let l=new URLSearchParams(location.search).get('lang');if(!l){try{l=localStorage.getItem(LKEY)}catch(e){}}return LANGS.some(x=>x[0]===l)?l:'en'}
const page=document.body.dataset.page||'home';
const top=document.getElementById('top');
if(top){top.innerHTML=`<div class="in"><a class="logo" data-nav="" href="./"><img src="art/icon.webp" alt="" width="40" height="40"><b>Dungekon Online</b></a>
<nav><a data-nav="planner/" href="planner/" data-t="planner" ${page==='planner'?'aria-current="page"':''}>Build Planner</a><a data-nav="wiki/" href="wiki/" data-t="wiki" ${page==='wiki'?'aria-current="page"':''}>Wiki</a></nav>
<label class="langsel"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg><select id="lang" aria-label="Language">${LANGS.map(([c,n])=>`<option value="${c}">${n}</option>`).join('')}</select></label></div>`;
  top.querySelector('.logo').setAttribute('aria-label','Home');}
window.DK={LANGS,LKEY,SITE,pick,
  // Links der Leiste bekommen die Sprache mit, damit sie auch ohne Speicher im Browser erhalten bleibt
  setLang(l){document.documentElement.lang=l;try{localStorage.setItem(LKEY,l)}catch(e){}
    const sel=document.getElementById('lang');if(sel)sel.value=l;
    for(const a of document.querySelectorAll('[data-nav]')){a.href=a.dataset.nav+(l==='en'?'':'?lang='+encodeURIComponent(l))}
    if(SITE){const u=new URL(location.href);if(l==='en')u.searchParams.delete('lang');else u.searchParams.set('lang',l);history.replaceState(null,'',u)}},
  esc:v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  async texts(l){const [en,tx]=await Promise.all([fetch('i18n/en.json').then(r=>r.json()),l==='en'?{}:fetch(`i18n/${l}.json`).then(r=>r.ok?r.json():{}).catch(()=>({}))]);return {en,tx}}
};
})();
