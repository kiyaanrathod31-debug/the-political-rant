/* THE POLITICAL RANT — reader guidance: jargon tooltips and the first-visit tour.
   Loaded after site.js on every page. Nothing here is sent anywhere; the only thing
   remembered is whether the tour has been seen (localStorage key pr_tour_v1). */
(() => {
  // ---------------------------------------------------------------
  // Glossary. Plain, neutral, short. "re" is a regex source for matching in text;
  // cs = case-sensitive (used for acronyms); more = a page that teaches the idea.
  // ---------------------------------------------------------------
  const G = [
    {k:'delimitation', name:'Delimitation', re:'delimitation', def:"Redrawing constituency boundaries and deciding how many seats each state gets, so seats roughly match population. Seat numbers per state have been frozen at old census figures for decades, so changing them is politically sensitive: some states whose populations grew more slowly worry they would lose out.", more:['tracker.html','See the tracker']},
    {k:'lok-sabha', name:'Lok Sabha', re:'Lok Sabha', def:"The lower house of Parliament. Its 543 elected members (MPs) are chosen directly by voters. The party or alliance with a majority here forms the Union government.", more:['politics101.html#parliament','What Parliament does']},
    {k:'rajya-sabha', name:'Rajya Sabha', re:'Rajya Sabha', def:"The upper house of Parliament. Its members are mostly chosen by state legislators, not directly by voters. It is never dissolved as a whole: about a third of members retire every two years.", more:['politics101.html#parliament','What Parliament does']},
    {k:'mp', name:'MP', re:'MPs?', cs:1, def:"Member of Parliament: someone elected to the Lok Sabha by voters, or chosen for the Rajya Sabha.", more:['politics101.html#parliament','What Parliament does']},
    {k:'mla', name:'MLA', re:'MLAs?', cs:1, def:"Member of the Legislative Assembly: someone elected by voters in a constituency to sit in a state assembly.", more:['politics101.html#centre-state','Centre and states']},
    {k:'chief-minister', name:'Chief Minister', re:'Chief Ministers?', def:"The head of a state government, usually the leader of the party or alliance with a majority in the state assembly.", more:['politics101.html#system','How government is structured']},
    {k:'the-centre', name:'The Centre', re:'the Centre', cs:1, def:"In Indian news, “the Centre” means the Union (central) government in Delhi, as opposed to state governments.", more:['politics101.html#centre-state','Centre and states']},
    {k:'union-territory', name:'Union Territory', re:'Union Territor(?:y|ies)', def:"An area governed directly by the Centre, or with only limited self-government, rather than being a full state. Ladakh and Chandigarh are examples.", more:['politics101.html#centre-state','Centre and states']},
    {k:'governor', name:'Governor', re:'Governors?', cs:1, def:"The head of a state, appointed by the President on the Centre's advice. The Governor works with the elected state government, and disputes between governors and state governments are often in the news.", more:['politics101.html#centre-state','Centre and states']},
    {k:'speaker', name:'Speaker', re:'the Speaker', cs:1, def:"The presiding officer of the Lok Sabha or a state assembly. The Speaker runs debates, keeps order and decides who gets to speak.", more:['politics101.html#parliament','What Parliament does']},
    {k:'ordinance', name:'Ordinance', re:'ordinances?', def:"A temporary law the President (or a Governor, in a state) can issue on the government's advice while the legislature is not in session. It lapses unless the legislature approves it within six weeks of meeting again."},
    {k:'constitutional-amendment', name:'Constitutional amendment', re:'(?:constitution(?:al)?|Constitution) \\(?\\d+(?:st|nd|rd|th)? Amendment\\)?|constitutional amendments?', def:"A change to the Constitution. It needs a special majority in each house of Parliament (more than half of all members and two-thirds of those voting). Changes that affect the states' powers also need at least half of the state legislatures to approve them.", more:['politics101.html#system','How government is structured']},
    {k:'ratification', name:'Ratification', re:'ratif(?:y|ies|ied|ying|ication|ications)', def:"When state legislatures formally approve a constitutional amendment that Parliament has already passed. For amendments that affect states' powers, at least half of the states must do this before the President signs it.", more:['tracker.html','See the tracker']},
    {k:'assent', name:'Presidential assent', re:'(?:the President[\'’]s )?assent', def:"The President's signature that turns a bill passed by Parliament into law. For a constitutional amendment, the President cannot refuse it.", more:['tracker.html','See the tracker']},
    {k:'no-confidence', name:'No-confidence motion', re:'no[- ]confidence (?:motion|vote)s?', def:"A vote in the Lok Sabha to test whether the government still has a majority. If the government loses, it has to resign."},
    {k:'floor-test', name:'Floor test', re:'floor tests?', def:"A vote in a state assembly to prove that the government has a majority. It is often ordered when a government's support is in doubt."},
    {k:'whip', name:'Whip', re:'whips?', def:"An instruction from a party to its legislators on how to vote in the House. It also means the member who issues it. Defying it can invite party discipline."},
    {k:'anti-defection', name:'Anti-defection law', re:'anti-defection(?: law)?', def:"The Tenth Schedule of the Constitution. Legislators who switch parties, or defy their party's whip in certain votes, can be disqualified. There are exceptions, such as when two-thirds of a party's legislators merge with another party."},
    {k:'presidents-rule', name:"President's Rule", re:'President[\'’]s Rule', def:"The Centre taking over a state government under Article 356 when the state's constitutional machinery is said to have failed. Parliament has to approve it within two months."},
    {k:'coalition', name:'Coalition', re:'coalitions?', def:"A government formed by several parties that together have a majority because no single party does."},
    {k:'hung', name:'Hung House', re:'hung (?:parliament|assembly|house)', def:"An election result in which no party or alliance wins a majority on its own."},
    {k:'bypoll', name:'By-election', re:'by-?elections?|bypolls?', def:"An election to fill one seat that has fallen vacant between general elections, for example after a death or resignation."},
    {k:'exit-poll', name:'Exit poll', re:'exit polls?', def:"A survey of voters as they leave polling stations, released after voting ends to predict the result. Exit polls can be wrong."},
    {k:'eci', name:'Election Commission', re:'Election Commission(?: of India)?|ECI', cs:1, def:"The independent body that runs elections to Parliament, state assemblies and the offices of President and Vice-President. It also keeps the voter lists.", more:['politics101.html#elections','How elections work']},
    {k:'mcc', name:'Model Code of Conduct', re:'Model Code of Conduct|MCC', cs:1, def:"Rules of behaviour for parties and governments from the day elections are announced until the results, for example no new schemes that could sway voters. The Election Commission enforces it, but it is not a law passed by Parliament.", more:['politics101.html#elections','How elections work']},
    {k:'evm', name:'EVM and VVPAT', re:'EVMs?|VVPATs?', cs:1, def:"EVM is the Electronic Voting Machine used to cast votes. VVPAT is a printer attached to it that shows the voter a paper slip of their choice, which can be counted to check the machine.", more:['politics101.html#elections','How elections work']},
    {k:'census', name:'Census', re:'Census|census', cs:1, def:"The official count of the population, normally held every ten years in India. The last full one was in 2011. It is used to plan seats, schemes and benefits."},
    {k:'reservation', name:'Reservation', re:'reservations?', def:"Quotas that set aside a share of seats in legislatures, government jobs or college places for particular groups, such as Scheduled Castes, Scheduled Tribes and Other Backward Classes, or women in legislatures."},
    {k:'nda', name:'NDA', re:'NDA', cs:1, def:"National Democratic Alliance: the alliance of parties led by the BJP that forms the Union government.", more:['politics101.html#parties','The major parties']},
    {k:'india-bloc', name:'INDIA bloc', re:'INDIA (?:bloc|alliance)|I\\.N\\.D\\.I\\.A', cs:1, def:"The opposition alliance formed in 2023, bringing together the Congress and many regional parties. INDIA stands for Indian National Developmental Inclusive Alliance.", more:['politics101.html#parties','The major parties']},
    {k:'upa', name:'UPA', re:'UPA', cs:1, def:"United Progressive Alliance: the Congress-led alliance that ran the Union government from 2004 to 2014.", more:['politics101.html#parties','The major parties']},
    {k:'fir', name:'FIR', re:'FIRs?', cs:1, def:"First Information Report: the written record police make when they first register a complaint about a crime. It starts an investigation, but it is not proof that anyone is guilty."},
    {k:'bns', name:'BNS', re:'BNS', cs:1, def:"Bharatiya Nyaya Sanhita: the criminal code that replaced the Indian Penal Code in July 2024."},
    {k:'uapa', name:'UAPA', re:'UAPA', cs:1, def:"Unlawful Activities (Prevention) Act: India's main anti-terror law. It makes bail harder to get than under ordinary laws, which is why it is often debated."},
    {k:'ed', name:'Enforcement Directorate', re:'Enforcement Directorate|ED', cs:1, def:"A central agency that investigates money laundering and some foreign-exchange offences. Often called the ED."},
    {k:'cbi', name:'CBI', re:'CBI|Central Bureau of Investigation', cs:1, def:"Central Bureau of Investigation: the Centre's main agency for investigating corruption and serious crimes, usually at a court's order or a government's request."},
    {k:'pil', name:'PIL', re:'PILs?|[Pp]ublic [Ii]nterest [Ll]itigation', cs:1, def:"Public Interest Litigation: a case that anyone can bring to a High Court or the Supreme Court on behalf of the public, rather than for their own injury."},
    {k:'high-court', name:'High Court', re:'High Courts?', cs:1, def:"The top court of a state (a few cover more than one state). Appeals from a High Court go to the Supreme Court."},
    {k:'ucc', name:'Uniform Civil Code', re:'Uniform Civil Code|UCC', cs:1, def:"A proposal for one common set of personal laws on marriage, divorce, inheritance and adoption for every citizen, instead of separate laws by religion. Supporters say it brings equality under one law; critics worry about religious freedom and India's diversity."},
    {k:'cag', name:'CAG', re:'CAG|Comptroller and Auditor General', cs:1, def:"Comptroller and Auditor General: the independent auditor of government spending, which reports to Parliament."}
  ];
  const BYK = {}; G.forEach(e => {
    BYK[e.k] = e;
    e.rx = new RegExp('(^|[^\\w-])(' + e.re + ')(?![\\w-])', e.cs ? '' : 'i');
  });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // ---------------------------------------------------------------
  // Tooltips: first mention of each term on a page becomes a dotted-underline button.
  // Text inside links, headings, buttons, the nav/footer, chat boxes and AI notes is left alone.
  // ---------------------------------------------------------------
  const SKIP = 'a,button,input,textarea,select,script,style,noscript,h1,h2,h3,h4,h5,h6,summary,label,code,pre,svg,option,.gl,.ai-note,.chat-box,.topbar,footer,.ticker,.lean-wrap,.tour-ov,[data-nogloss],[contenteditable]';
  const pageRoot = () => document.querySelector('.page') || document.body;

  function findMatches(text, used){
    const found = [];
    for(const e of G){
      if(used.has(e.k)) continue;
      const m = e.rx.exec(text);
      if(m){ const s = m.index + m[1].length; found.push({s, e:s + m[2].length, k:e.k}); }
    }
    found.sort((a,b) => a.s - b.s);
    const keep = []; let end = -1;
    for(const m of found){ if(m.s >= end){ keep.push(m); end = m.e; } }
    return keep;
  }
  function glBtn(label, k){
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'gl'; b.dataset.k = k; b.textContent = label;
    return b;
  }
  function glossify(root){
    root = root || pageRoot();
    const used = new Set([...pageRoot().querySelectorAll('.gl[data-k]')].map(x => x.dataset.k));
    if(used.size >= G.length) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(n){
      if(n.nodeValue.length < 4 || !/\S/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      return (!p || p.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }});
    const nodes = []; let n; while((n = tw.nextNode())) nodes.push(n);
    for(const node of nodes){
      const text = node.nodeValue, ms = findMatches(text, used);
      if(!ms.length) continue;
      const frag = document.createDocumentFragment(); let pos = 0;
      for(const m of ms){
        if(m.s > pos) frag.append(text.slice(pos, m.s));
        frag.append(glBtn(text.slice(m.s, m.e), m.k)); used.add(m.k); pos = m.e;
      }
      if(pos < text.length) frag.append(text.slice(pos));
      node.replaceWith(frag);
    }
  }

  let tip = null, cur = null, pinned = false;
  function ensureTip(){
    if(tip) return tip;
    tip = document.createElement('div'); tip.id = 'glTip'; tip.className = 'gl-tip'; tip.setAttribute('role','tooltip'); tip.hidden = true;
    document.body.appendChild(tip); return tip;
  }
  function placeTip(btn){
    const r = btn.getClientRects()[0] || btn.getBoundingClientRect();
    tip.style.maxWidth = Math.min(320, innerWidth - 24) + 'px';
    tip.style.left = '0px'; tip.style.top = '0px';
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 12));
    let top = r.top - h - 10, below = false;
    if(top < 8){ top = r.bottom + 10; below = true; }
    tip.style.left = left + 'px'; tip.style.top = top + 'px'; tip.classList.toggle('below', below);
  }
  function showTip(btn){
    const e = BYK[btn.dataset.k]; if(!e) return;
    ensureTip();
    if(cur && cur !== btn) cur.removeAttribute('aria-describedby');
    tip.innerHTML = '<b>' + esc(e.name) + '</b>' + esc(e.def);
    tip.hidden = false; cur = btn; btn.setAttribute('aria-describedby','glTip'); placeTip(btn);
  }
  function hideTip(){
    if(tip && !tip.hidden) tip.hidden = true;
    if(cur) cur.removeAttribute('aria-describedby');
    cur = null; pinned = false;
  }
  function bindTips(){
    document.addEventListener('mouseover', e => { const b = e.target.closest && e.target.closest('.gl'); if(b && !pinned) showTip(b); });
    document.addEventListener('mouseout', e => { const b = e.target.closest && e.target.closest('.gl'); if(b && !pinned) hideTip(); });
    document.addEventListener('focusin', e => { const b = e.target.closest && e.target.closest('.gl'); if(b && !pinned) showTip(b); });
    document.addEventListener('focusout', e => { const b = e.target.closest && e.target.closest('.gl'); if(b && !pinned) hideTip(); });
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('.gl');
      if(!b){ hideTip(); return; }
      e.preventDefault();
      if(cur === b && pinned){ hideTip(); return; }
      showTip(b); pinned = true;
    });
    document.addEventListener('keydown', e => { if(e.key === 'Escape') hideTip(); });
    window.addEventListener('scroll', hideTip, true);
    window.addEventListener('resize', hideTip);
  }
  function watchPage(){
    if(!('MutationObserver' in window)) return;
    const root = pageRoot(); let t = null;
    const mo = new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => { mo.disconnect(); try{ glossify(); }catch(e){} mo.observe(root, {childList:true, subtree:true}); }, 150);
    });
    mo.observe(root, {childList:true, subtree:true});
  }

  // ---------------------------------------------------------------
  // First-visit tour. Four short steps, skippable, shown once on the home page.
  // ---------------------------------------------------------------
  const SEEN = 'pr_tour_v1';
  const seen = () => { try{ return localStorage.getItem(SEEN) === '1'; }catch(e){ return false; } };
  const markSeen = () => { try{ localStorage.setItem(SEEN, '1'); }catch(e){} };

  function steps(){
    const onStart = /start\.html$/.test(location.pathname);
    return [
      {t:'One story, many tellings',
       h:'<p>Different outlets report the same event in different ways. We don’t pick a winner. We show you the spread, with a link to every original, so you can judge the framing yourself.</p><p class="tour-note">No ads, no algorithms, no login.</p>'},
      {t:'Every outlet has a lean tag',
       h:'<p>Each story shows which way its outlet generally leans:</p><div class="tour-leans">' +
         '<div><span class="lean-badge lean-left">LEFT</span> Tends to scrutinise the government and stress civil liberties and inequality.</div>' +
         '<div><span class="lean-badge lean-center">CENTER</span> Mainstream, not firmly on either side.</div>' +
         '<div><span class="lean-badge lean-right">RIGHT</span> Tends to favour the BJP and frame issues through cultural conservatism.</div>' +
         '<div><span class="lean-badge lean-state-run">STATE-RUN</span> Government-funded, so shaped by whoever is in power.</div></div>' +
         '<p class="tour-note">These tags are our editorial opinion about an outlet’s general tendency. They are not a fact-check of any one story.</p>'},
      {t:'Compare, don’t just read',
       h:'<p><b>Compare</b> puts one event side by side across outlets, and <b>Blindspots</b> on the same page shows stories one side covers and the other barely mentions. <b>Trackers</b> follows big stories state by state, and <b>My reading</b> shows where your own reading leans. Both are in the menu.</p><p class="tour-note">Your reading profile stays on your device.</p>'},
      {t:'Stuck on a word?',
       h:'<p>Words with a dotted underline explain themselves. Try it on <button type="button" class="gl" data-k="delimitation">delimitation</button>: hover, or tap on a phone.</p><p><b>Politics 101</b> teaches the basics from scratch, and the AI explainers can answer questions. The AI can be wrong, so check the original reporting.</p>' +
         (onStart ? '' : '<p><a class="tour-cta" href="start.html">Open the Start here guide →</a></p>')}
    ];
  }

  function startTour(){
    if(document.querySelector('.tour-ov')) return;
    const S = steps(), prev = document.activeElement; let i = 0;
    const ov = document.createElement('div'); ov.className = 'tour-ov';
    ov.innerHTML = '<div class="tour" role="dialog" aria-modal="true" aria-labelledby="tourT">' +
      '<button type="button" class="tour-x" aria-label="Close the tour">×</button>' +
      '<div class="tour-body"></div>' +
      '<div class="tour-nav"><span class="tour-dots" aria-hidden="true"></span><span class="tour-btns"><button type="button" class="tour-skip">Skip</button><button type="button" class="tour-back">Back</button><button type="button" class="tour-next">Next</button></span></div></div>';
    document.body.appendChild(ov); document.body.classList.add('tour-open');
    const body = ov.querySelector('.tour-body'), dots = ov.querySelector('.tour-dots');
    const back = ov.querySelector('.tour-back'), next = ov.querySelector('.tour-next'), skip = ov.querySelector('.tour-skip');
    function render(){
      const s = S[i];
      body.innerHTML = '<p class="tour-step">Step ' + (i + 1) + ' of ' + S.length + '</p><h2 id="tourT">' + s.t + '</h2>' + s.h;
      dots.innerHTML = S.map((_, j) => '<i' + (j === i ? ' class="on"' : '') + '></i>').join('');
      back.hidden = i === 0; skip.hidden = i === S.length - 1;
      next.textContent = i === S.length - 1 ? 'Done' : 'Next';
      next.focus();
    }
    function close(){
      markSeen(); hideTip();
      document.removeEventListener('keydown', onKey, true);
      ov.remove(); document.body.classList.remove('tour-open');
      if(prev && prev.focus) try{ prev.focus(); }catch(e){}
    }
    function onKey(e){
      if(e.key === 'Escape'){ if(tip && !tip.hidden){ hideTip(); } else close(); e.stopPropagation(); return; }
      if(e.key !== 'Tab') return;
      const f = [...ov.querySelectorAll('button,a[href]')].filter(x => !x.hidden && x.offsetParent !== null);
      if(!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
    next.onclick = () => { if(i < S.length - 1){ i++; render(); } else close(); };
    back.onclick = () => { if(i > 0){ i--; render(); } };
    skip.onclick = close; ov.querySelector('.tour-x').onclick = close;
    ov.addEventListener('click', e => { if(e.target === ov) close(); });
    ov.addEventListener('click', e => { if(e.target.closest('.tour-cta')) markSeen(); });
    document.addEventListener('keydown', onKey, true);
    render();
  }

  function init(){
    bindTips(); glossify(); watchPage();
    document.addEventListener('click', e => {
      if(e.target.closest && e.target.closest('[data-tour]')){ e.preventDefault(); startTour(); }
    });
    const home = /^\/(index\.html)?$/.test(location.pathname);
    let returning = false; try{ returning = PR.getLog().length > 0; }catch(e){}
    // The tour opens only when someone asks for it (links with data-tour), never on its own.
  }

  PR.GLOSSARY = G; PR.glossify = glossify; PR.startTour = startTour; PR.guideInit = init;
})();
