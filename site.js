/* THE POLITICAL RANT — shared helpers */
const PR = (() => {
  const WORKER_URL = 'https://soft-scene-602a.kiyaan-rathod31.workers.dev';
  const LEAN_TIPS = {
    left: "Left-leaning outlet. Tends to scrutinise the ruling government critically and focus on minority rights, civil liberties and inequality.",
    right: "Right-leaning outlet. Tends to be more favourable toward the BJP and frames issues through Hindu nationalist or cultural conservative ideas.",
    center: "Mainstream/centrist outlet. Does not firmly align with either side, though individual journalists within it can vary widely.",
    "state-run": "Government-funded outlet. Its editorial line is directly influenced by whoever is currently in power."
  };
  const ICONS = {
    today:'<path d="M4 5h13v14H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M17 8h3v9.5a1.5 1.5 0 0 1-3 0"/><path d="M7 9h7M7 12h7M7 15h4"/>',
    compare:'<path d="M4 8h14l-3.5-3.5"/><path d="M20 16H6l3.5 3.5"/>',
    learn:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v14H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    trackers:'<path d="M4 4v16h16"/><path d="M7.5 14.5l3.5-4 3 2.5 5-6.5"/>',
    me:'<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c1.3-3.7 4.1-5.6 7.2-5.6s5.9 1.9 7.2 5.6"/>',
    search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'
  };
  // Five main sections. Search is the magnifier in the top bar; everything else lives in the footer.
  const NAV = [
    ['index.html','Today','today'],['lenses.html','Compare','compare'],['tracker.html','Trackers','trackers'],['politics101.html','Learn','learn'],['profile.html','My reading','me']
  ];
  // pages that belong under one of the tabs
  const NAV_PARENT = {'feed.html':'index.html','start.html':'politics101.html'};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const leanLabel = l => ({left:'Left',right:'Right',center:'Center','state-run':'State-run'}[l] || String(l));
  const fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
  const sortedStories = () => [...STORIES].sort((a,b) => new Date(b.date) - new Date(a.date));

  function leanBadge(lean){
    return `<span class="lean-wrap lean-${lean}" data-leantip><span class="lean-badge lean-${lean}">${leanLabel(lean)}</span><span class="lean-tip">${esc(LEAN_TIPS[lean]||'')}</span></span>`;
  }

  function mountNav(active){
    const cur = NAV_PARENT[active] || active;
    const icon = k => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
    const top = NAV.map(([h,t]) => `<a href="${h}"${h===cur?' class="active" aria-current="page"':''}>${t}</a>`).join('');
    const tabs = NAV.map(([h,t,k]) => `<a href="${h}"${h===cur?' class="active" aria-current="page"':''}>${icon(k)}<span>${t}</span></a>`).join('');
    document.body.insertAdjacentHTML('afterbegin',
      `<div class="topbar"><div class="wrap"><a class="logo" href="index.html"><img src="icons/logo-mark.svg" alt="" width="37" height="15">The Political <b>Rant</b></a>
       <div class="topright"><nav class="navlinks" aria-label="Main">${top}</nav>
       <a class="searchbtn${active==='search.html'?' active':''}" href="search.html" aria-label="Search"${active==='search.html'?' aria-current="page"':''}>${icon('search')}</a></div></div></div>`);
    document.body.insertAdjacentHTML('beforeend', `<nav class="tabbar" aria-label="Main">${tabs}</nav>`);
    document.body.classList.add('has-tabbar');
  }

  function mountFooter(){
    const el = document.createElement('footer');
    el.className = 'site';
    el.innerHTML = `<div class="wrap">
      <p class="f-about"><b>The Political Rant.</b> Every story links to its source. We show how each side reports it and leave the verdict to you. No ads, no algorithms.</p>
      <nav class="f-links" aria-label="More"><a href="feed.html">Every story</a><a href="lenses.html#blindspots">Blindspots</a><a href="search.html">Search</a><a href="start.html">Start here</a><a href="new-here.html">New here?</a><a href="about.html">About</a><a href="methodology.html">How we label outlets</a><a href="privacy.html">Privacy</a><a href="mailto:thepoliticalrant1@gmail.com">Contact</a><a href="support.html">Support us</a><span id="installSlot"></span></nav>
    </div>`;
    document.querySelector('.page').appendChild(el);
  }

  // ---- rough outlet -> lean map (our own estimate, see methodology) ----
  const LEAN_MAP = {
    left: ['the wire','national herald','scroll','newslaundry','countercurrents','the caravan','newsclick','article 14','janata ka reporter','people\'s democracy'],
    center: ['the hindu','the tribune','tribune india','deccan herald','theprint','hindustan times','the indian express','indian express','the times of india','times of india','livemint','mint','business standard','outlook','dt next','telangana today','the news minute','hans india','the hans india','siasat','etv bharat','oneindia','the economic times','economic times','ndtv','india today','the statesman','free press journal','business today','the new indian express','deccan chronicle','the telegraph','mid-day','pti','press trust of india','reuters','bbc','bbc news','al jazeera'],
    right: ['organiser','swarajya','opindia','republic world','republic','tfipost','the pioneer'],
    'state-run': ['dd news','doordarshan','all india radio','air news','newsonair','pib','press information bureau','prasar bharati','sansad tv']
  };
  function leanOf(source){
    const s = (source||'').toLowerCase().replace(/\.(com|in|org|co\.in)$/,'').trim();
    for(const k of Object.keys(LEAN_MAP)){ if(LEAN_MAP[k].some(n => s === n)) return k; }
    for(const k of Object.keys(LEAN_MAP)){ if(LEAN_MAP[k].some(n => n.length>5 && (s.startsWith(n+' ')||s.endsWith(' '+n)))) return k; }
    return null;
  }

  // ---- reading diet (stored only in this browser) ----
  const DK = 'pr_diet_v1';
  function getDiet(){
    try { return JSON.parse(localStorage.getItem(DK)) || {left:0,center:0,right:0,'state-run':0}; }
    catch(e){ return {left:0,center:0,right:0,'state-run':0}; }
  }
  // ---- reading log (stored only in this browser) ----
  const LK = 'pr_log_v1', NK = 'pr_name_v1';
  function getLog(){ try{ const l = JSON.parse(localStorage.getItem(LK)); return Array.isArray(l) ? l : []; }catch(e){ return []; } }
  function metaFor(url){
    try{
      if(typeof STORIES !== 'undefined'){ const s = STORIES.find(x => x.url === url); if(s) return {title:s.headline, source:s.source, topic:s.topic||''}; }
      if(typeof LENSES !== 'undefined'){ for(const l of LENSES){ const v = l.voices.find(x => x.url === url); if(v) return {title:(v.source+': '+(v.line||'')).slice(0,140), source:v.source, topic:l.id}; } }
    }catch(e){}
    return null;
  }
  // A story counts once per visit (browser session), whether it was opened or asked about with the AI.
  const SK = 'pr_counted_v1';
  function firstCount(url){
    try{
      const k = new URL(url, location.href).href, l = JSON.parse(sessionStorage.getItem(SK) || '[]');
      if(l.includes(k)) return false;
      l.push(k); sessionStorage.setItem(SK, JSON.stringify(l.slice(-300)));
    }catch(e){}
    return true;
  }
  // Reading a story's summary with the AI counts too: items = [{lean,url,title,source,topic}]
  // With {perLean:true} (compare buttons that summarise many outlets at once) at most one story per lean counts.
  function recordAI(items, opts){
    let n = 0; const got = new Set();
    (Array.isArray(items) ? items : [items]).forEach(it => {
      if(!it || !it.lean || !it.url) return;
      if(opts && opts.perLean){ if(got.has(it.lean)) return; got.add(it.lean); }
      if(!firstCount(it.url)) return;
      try { const d = getDiet(); d[it.lean] = (d[it.lean]||0)+1; localStorage.setItem(DK, JSON.stringify(d)); } catch(e){}
      try {
        const log = getLog(); log.push({t:Date.now(), url:it.url, title:String(it.title||'').slice(0,140), source:it.source||'', topic:it.topic||'', lean:it.lean, via:'ai'});
        localStorage.setItem(LK, JSON.stringify(log.slice(-500)));
      } catch(e){}
      n++;
    });
    return n;
  }
  function recordRead(lean, a){
    if(a && a.href && !firstCount(a.href)) return;
    try { const d = getDiet(); d[lean] = (d[lean]||0)+1; localStorage.setItem(DK, JSON.stringify(d)); } catch(e){}
    try {
      if(!a || !a.href) return;
      const m = metaFor(a.getAttribute('href')) || {title:(a.dataset.title || a.textContent || '').trim().slice(0,140) || a.hostname, source:a.dataset.source || a.hostname.replace(/^www\./,''), topic:a.dataset.topic||''};
      const log = getLog(); log.push({t:Date.now(), url:a.href, title:m.title, source:m.source, topic:m.topic, lean});
      localStorage.setItem(LK, JSON.stringify(log.slice(-500)));
    } catch(e){}
  }
  function clearLog(){ try{ localStorage.removeItem(LK);}catch(e){} }
  function getName(){ try{ return localStorage.getItem(NK) || ''; }catch(e){ return ''; } }
  function setName(n){ try{ n ? localStorage.setItem(NK, n) : localStorage.removeItem(NK); }catch(e){} }
  function resetDiet(){ try{ localStorage.removeItem(DK); localStorage.removeItem(LK);}catch(e){} }
  function dietHTML(){
    const d = getDiet(); const keys = ['left','center','right','state-run'];
    const total = keys.reduce((a,k)=>a+(d[k]||0),0);
    if(!total) return `<p class="eyebrow" style="margin-bottom:6px">Nothing read yet</p><p style="color:var(--ink-dim);font-size:14px">Open a few stories from the feed and this bar fills up with the political spread of what you actually read. It stays on your device, nobody else sees it.</p>`;
    const bar = keys.map(k => `<span class="d-${k}" style="width:${(d[k]||0)/total*100}%"></span>`).join('');
    const leg = keys.map(k => `<span><i class="d-${k}"></i>${leanLabel(k)} ${Math.round((d[k]||0)/total*100)}%</span>`).join('');
    const top = keys.slice().sort((a,b)=>(d[b]||0)-(d[a]||0))[0];
    const share = (d[top]||0)/total;
    const missing = ['left','right','center'].filter(k => (d[k]||0)/total < .15);
    let note;
    if(total < 5) note = `Only ${total} read so far. Keep going, the picture gets honest after about ten.`;
    else if(share > .6) note = `Most of what you read leans <b>${leanLabel(top).toLowerCase()}</b>. Try a ${(missing[0]||'different')} outlet or two from the <a href="lenses.html" style="border-bottom:1px solid var(--red)">Lenses page</a>.`;
    else note = `That's a decent spread. Nice.`;
    return `<div class="diet-bar">${bar}</div><div class="diet-legend">${leg}</div><p style="margin-top:12px;font-size:14px;color:var(--ink-dim)">${note}</p>`;
  }

  // AI replies sometimes contain markdown; show them as clean plain text
  function plain(t){
    return String(t||'').replace(/\*\*([^*]+)\*\*/g,'$1').replace(/__([^_]+)__/g,'$1').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g,'$1$2')
      .replace(/^\s{0,3}#{1,6}\s+/gm,'').replace(/^\s*[-*]\s+/gm,'• ').replace(/`([^`]+)`/g,'$1').replace(/\n{3,}/g,'\n\n').trim();
  }

  async function callWorker(messages, system){
    try{
      const res = await fetch(WORKER_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages,system})});
      const data = await res.json();
      const block = data.content && data.content.find(b => b.type === 'text');
      if(block) return plain(block.text);
      return 'Sorry, something went wrong. Please try again.';
    }catch(e){ return 'Could not reach the AI. Please check your connection and try again.'; }
  }

  const AI_NOTE_TEXT = 'AI-generated. It can be wrong, miss recent events or misdescribe people and outlets. It is not a source. Check the original reporting.';
  function aiNote(el){
    if(!el) return;
    let n = el.nextElementSibling;
    if(!n || !n.classList.contains('ai-note')){ n = document.createElement('p'); n.className = 'ai-note'; el.after(n); }
    n.textContent = AI_NOTE_TEXT;
  }

  function initCommon(){
    try{ if(typeof PR !== 'undefined' && PR.guideInit) PR.guideInit(); }catch(e){}
    document.addEventListener('click', e => {
      const lw = e.target.closest('[data-leantip]');
      document.querySelectorAll('.lean-wrap.active').forEach(w => { if(w!==lw) w.classList.remove('active'); });
      if(lw){ e.preventDefault(); e.stopPropagation(); lw.classList.toggle('active'); }
    }, true);
    if('IntersectionObserver' in window){
      const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target);} }),{threshold:.12});
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));

    // ---- installable app (PWA) ----
    try{ if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('/sw.js'); }catch(e){}
    let deferred = null;
    const slot = () => document.getElementById('installSlot');
    const show = html => { const s = slot(); if(s) s.innerHTML = html; };
    const standalone = window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone);
    if(!standalone){
      window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; show('<a href="#" id="installBtn">Install the app</a>'); });
      if(/iphone|ipad|ipod/i.test(navigator.userAgent)) show('<a href="#" id="installBtn">Install the app</a>');
      document.addEventListener('click', async e => {
        if(!e.target.closest('#installBtn')) return; e.preventDefault();
        if(deferred){ deferred.prompt(); await deferred.userChoice; deferred = null; show(''); }
        else alert('To install: tap the Share button, then "Add to Home Screen".');
      });
    }
  }

  return {WORKER_URL,LEAN_TIPS,esc,leanLabel,fmtDate,sortedStories,leanBadge,mountNav,mountFooter,LEAN_MAP,leanOf,getDiet,getLog,clearLog,getName,setName,recordRead,resetDiet,dietHTML,callWorker,plain,aiNote,AI_NOTE_TEXT,initCommon,recordAI};
})();
