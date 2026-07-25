// ============================================================
// THE POLITICAL RANT — STORY FEED
// ============================================================
// HOW TO EDIT ON YOUR PHONE:
//   Download the GitHub app → open repo → tap stories.js
//   → tap pencil icon → edit → Commit changes
//
// HOW TO ADD A STORY:
//   Copy one block, paste at the TOP of the STORIES array.
//   Write your own headline and blurb. Paste the direct article URL.
//   Commit. Site updates in ~30 seconds.
// ============================================================

const STORIES = [

  // ── 25 JULY 2026 — TODAY ─────────────────────────────────

  {
    headline: "MEA asked about CJP foreign funding — says it has 'no information to share', neither confirms nor denies",
    blurb: "At the Ministry of External Affairs' weekly briefing, spokesperson Randhir Jaiswal declined to either confirm or deny allegations that CJP founder Abhijeet Dipke's outfit received foreign funding, saying only that the ministry had 'no information to share'. The MEA did not say whether any investigation was underway or whether any other government agency had shared anything with them on the matter.",
    source: "Dynamite News",
    url: "https://www.dynamitenews.com/national/mea-breaks-silence-on-foreign-funding-claims-against-abhijeet-dipkes-cjp-says-no-information-to-share",
    category: "national",
    lean: "center",
    date: "2026-07-25"
  },
  {
    headline: "Who is actually funding the CJP? The questions go in every direction — including back at the BJP",
    blurb: "NewsMeter raised early questions about BJP sympathisers in CJP's social media leadership, while RSS affiliate Ratan Sharda publicly blamed the BJP's own IT cell for failing to counter CJP's narrative — forcing PM Modi to personally intervene. Sharda said the BJP's response relied on 'memes and whataboutery' while the CJP built a 'well-crafted narrative'. The foreign funding allegation is one strand; the question of why the BJP government gave Jantar Mantar protest permission in the first place is another.",
    source: "ThePrint",
    url: "https://theprint.in/india/cjp-protest-wangchuk-dipke-modi-paper-leaks-live-updates/2995115/",
    category: "opinion",
    lean: "center",
    date: "2026-07-25"
  },
  {
    headline: "Parliament adjourned for the fifth consecutive day — Lok Sabha has transacted zero business since Monsoon Session opened",
    blurb: "Five days into the Monsoon Session, the government has not passed a single bill or conducted any substantive business. The opposition continued pressing for Dharmendra Pradhan's resignation; the government argued that disrupting Parliament rather than debating the issue sends the wrong message. The paper leak bill remains unintroduced.",
    source: "Onmanorama",
    url: "https://www.onmanorama.com/news/india/2026/07/24/cjp-delegation-meeting-union-ministers-protest-over-neet-row-live.html",
    category: "national",
    lean: "center",
    date: "2026-07-25"
  },

  // ── 24 JULY 2026 ─────────────────────────────────────────

  {
    headline: "Centre-CJP talks end without resolution — government seeks time until Saturday on Dharmendra Pradhan's resignation",
    blurb: "CJP representatives met JP Nadda and Jitendra Singh at the Constitution Club of India on Friday. The government gave in-principle agreement to two demands — compensation for families of NEET aspirants who died by suicide, and withdrawal of FIRs against students who protested. On Pradhan's resignation, the government asked for more time. Parliament was adjourned for a fifth consecutive day.",
    source: "PTC News",
    url: "https://www.ptcnews.tv/amp/nation/live-centre-cjp-talks-sonam-wangchuk-hunger-strike-delhi-protest-updates-livenews-4427264",
    category: "national",
    lean: "center",
    date: "2026-07-24"
  },
  {
    headline: "Delhi HC refuses PIL seeking NIA investigation into July 20 protest march — says transferring probe to NIA is government's call, not courts'",
    blurb: "The Delhi High Court dismissed a PIL asking it to order an NIA investigation into the CJP's July 20 Parliament march, observing that directing an investigation to the National Investigation Agency is the prerogative of the Central Government and not a decision courts can make. The court did not comment on whether the government should or should not initiate such a transfer.",
    source: "PTC News",
    url: "https://www.ptcnews.tv/amp/nation/live-centre-cjp-talks-sonam-wangchuk-hunger-strike-delhi-protest-updates-livenews-4427264",
    category: "courts",
    lean: "center",
    date: "2026-07-24"
  },
  {
    headline: "CJP launches evidence website for injured protesters — will file court complaints if police refuse to register FIRs",
    blurb: "CJP spokesperson Saurav Das announced a dedicated portal where students injured during the July 20 march can upload photographs and evidence of their injuries. He said if Delhi Police refuses to register FIRs against the officers who beat protesters, the CJP will file formal complaints against the police and move court for legal action.",
    source: "PTC News",
    url: "https://www.ptcnews.tv/amp/nation/live-centre-cjp-talks-sonam-wangchuk-hunger-strike-delhi-protest-updates-livenews-4427264",
    category: "national",
    lean: "center",
    date: "2026-07-24"
  },
  {
    headline: "Sonam Wangchuk ends 26-day hunger strike after midnight — breaks fast with JP Nadda and Jitendra Singh at Medanta Hospital",
    blurb: "Wangchuk broke his fast in the early hours of Friday after extended negotiations with the two Union ministers. He said the fast ended after conditions were met that he would explain in detail later, and warned supporters to remain vigilant against violence. Sixty-five MPs across party lines had signed letters urging him to break the fast before he finally did.",
    source: "Northlines",
    url: "https://thenorthlines.com/sonam-wangchuk-ends-26-day-hunger-strike-after-centre-assures-action-on-paper-leaks/",
    category: "national",
    lean: "center",
    date: "2026-07-24"
  },
  {
    headline: "CJP calls Modi's paper leak bill a 'band-aid on a fracture' — delegation meets ministers, protest continues at Jantar Mantar",
    blurb: "CJP spokesperson Ashutosh Ranka rejected PM Modi's promised fast-track courts and stricter punishment bill as insufficient, saying it addresses prosecution after a leak rather than how leaks happen in the first place. CJP's protest at Jantar Mantar entered its fifth day with students continuing their sit-in despite Wangchuk ending his fast.",
    source: "Onmanorama",
    url: "https://www.onmanorama.com/news/india/2026/07/24/cjp-delegation-meeting-union-ministers-protest-over-neet-row-live.html",
    category: "national",
    lean: "center",
    date: "2026-07-24"
  },

  // ── 23 JULY 2026 ─────────────────────────────────────────

  {
    headline: "All 25 bodies recovered from Sikkim tunnel — four-day rescue operation ends, victims came from 10 states",
    blurb: "NHPC officials confirmed all 25 workers trapped in the Teesta Stage VI tunnel collapse in Namchi have been recovered after 72 hours of continuous search. The victims included workers from West Bengal, Jharkhand, J&K, Uttarakhand, Kerala, UP, Bihar, Sikkim, Punjab and Assam. A high-level state government committee has been constituted to investigate what caused the methane explosion.",
    source: "Tribune India",
    url: "https://www.tribuneindia.com/news/india/all-25-workers-killed-in-sikkim-tunnel-collapse-recovered-rescue-operation-ends",
    category: "states",
    lean: "center",
    date: "2026-07-23"
  },
  {
    headline: "Modi announces paper leak bill — fast-track courts and stricter punishment to be introduced in Parliament next week",
    blurb: "PM Modi released a video message saying the Cabinet will finalise a comprehensive paper leak bill with fast-track courts and harsher penalties. He noted that NEET-UG 2026 re-test results for 22 lakh students had been declared on July 19. Congress dismissed the announcement as an 'eyewash' and reiterated its demand for the education minister's resignation.",
    source: "Social News XYZ",
    url: "https://www.socialnews.xyz/2026/07/23/sonam-wangchuk-ends-26-day-hunger-strike-after-govt-intervention/",
    category: "national",
    lean: "center",
    date: "2026-07-23"
  },
  {
    headline: "Government shuts mobile internet in central Delhi and closes 17 metro stations as CJP calls for nationwide protests on July 24",
    blurb: "The government suspended mobile internet in parts of central Delhi on Thursday and kept 17 metro stations closed as the CJP announced it was expanding the agitation nationally. Reuters described the measures as the most extensive civil restrictions applied in the capital since the anti-CAA protests of 2019-20.",
    source: "Reuters",
    url: "https://www.usnews.com/news/world/articles/2026-07-22/fresh-violence-at-delhi-youth-protest-demanding-ministers-resignation",
    category: "national",
    lean: "center",
    date: "2026-07-23"
  },
  {
    headline: "NDA and opposition hold rival protests at Parliament's Makar Dwar — 'sharam karo' vs 'isteefa do'",
    blurb: "MPs from both sides demonstrated outside Parliament on Thursday. NDA MPs chanted 'sharam karo' and 'Vande Mataram', accusing the opposition of politicising the issue. INDIA bloc MPs held banners demanding Pradhan's resignation, with Sonia Gandhi, Rahul Gandhi, Priyanka Gandhi and Akhilesh Yadav present. The same Parliament that couldn't debate NEET became the backdrop for both sides' photo opportunities.",
    source: "ETV Bharat",
    url: "https://www.etvbharat.com/en/bharat/live-blog--cjp-delhi-protest-live-updates-july-23-cockroach-janta-party-jantar-mantar-rahul-gandhi-sonam-wangchuk-health-dharmendra-pradhan-resignation-neet-paper-leak-abhijeet-dipke-congress-bjp-parliament-monsoon-session-enn26072300624",
    category: "national",
    lean: "center",
    date: "2026-07-23"
  },

  // ── 22 JULY 2026 ─────────────────────────────────────────

  {
    headline: "Delhi HC watches the CJP protest videos — calls incidents 'not isolated', orders police to preserve all footage",
    blurb: "A bench of Chief Justice Devendra Kumar Upadhyaya and Justice Tejas Karia viewed videos submitted by petitioners in two PILs, issued notice to the Centre and Delhi Police, and directed the police to preserve all video evidence. The description of the incidents as 'not isolated' was a direct rebuke of the police's own framing of the lathi charge as a proportionate response to stone-throwing.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/07/22/why-delhi-hc-asked-police-to-keep-video-evidence-of-cjp-protest-not-isolated-incidents.html",
    category: "courts",
    lean: "center",
    date: "2026-07-22"
  },
  {
    headline: "CJI Surya Kant: 'Don't waste our time. We don't want to watch any videos' — Supreme Court declines urgent hearing on police excesses",
    blurb: "When a lawyer cited video evidence of students being beaten and asked for urgent listing of the CJP police action petition, CJI Surya Kant declined: 'We are not interested in videos, we don't have time to watch. Don't waste our time.' The CJP movement was directly named after the CJI's own May 2026 'cockroach' remark — making his refusal to engage with evidence of violence against the protesters he named one of the most striking moments of the entire crisis.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/dont-waste-our-time-cji-surya-kant-refuses-urgent-hearing-in-plea-over-police-excesses-against-cjp-protestors",
    category: "courts",
    lean: "center",
    date: "2026-07-22"
  },
  {
    headline: "Parliament adjourned for the third day running — five bills ready but zero business transacted since Monsoon Session opened",
    blurb: "Both Houses were disrupted on Wednesday for the third consecutive day. The government has the Supreme Court (Number of Judges) Amendment Bill and the paper leak bill lined up but neither has moved. The CJP protest continues outside and inside Parliament simultaneously.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/parliament-monsoon-session-live-updates-breaking-cjp-vande-mataram-sc-judges-bill-amit-shah-live-news-2026-07-21-132960",
    category: "national",
    lean: "right",
    date: "2026-07-22"
  },

  // ── 21 JULY 2026 ─────────────────────────────────────────

  {
    headline: "Rahul Gandhi, Priyanka Gandhi and Akhilesh Yadav detained outside PM's residence — released hours later",
    blurb: "Delhi Police forcibly removed the Leader of Opposition, his sister and the SP chief from a sit-in outside 7 Lok Kalyan Marg on Tuesday where they had marched to demand accountability for the police violence on students the day before. Rahul said PM and Home Minister must resign for destroying the future of India's youth. The BJP called it a security breach attempt.",
    source: "Tribune India",
    url: "https://www.tribuneindia.com/liveblog/delhi/cjp-parliament-march-live-updates-protests-to-continue-says-cjp-after-meeting-with-jp-nadda/",
    category: "national",
    lean: "center",
    date: "2026-07-21"
  },
  {
    headline: "Can police detain an MP while Parliament is in session? Rahul Gandhi's detention has reopened a constitutional question",
    blurb: "The answer is yes — an MP can be legally detained during session if police have valid grounds. Parliamentary privilege does not place MPs above the law when they are not inside Parliament. The question being debated is whether a peaceful sit-in by the Leader of Opposition outside the PM's residence met the legal threshold for detention at all.",
    source: "India.com",
    url: "https://www.india.com/news/india/rahul-gandhi-detention-row-during-cjp-protest-can-police-arrest-an-mp-while-parliament-is-in-session-is-speakers-permission-required-explained-8480628/",
    category: "courts",
    lean: "center",
    date: "2026-07-21"
  },
  {
    headline: "CJP fires its own spokesperson for eating a burger during the protest — the movement turns its anger inward",
    blurb: "Vijeta Dahiya was removed as CJP spokesperson after a video circulated appearing to show him eating a burger while students were fasting and protesting nearby. The episode gave BJP supporters ammunition to question the movement's sincerity, while CJP founder Abhijeet Dipke simultaneously accused the government of negotiating in bad faith — engaging in dialogue while continuing the crackdown.",
    source: "Tribune India",
    url: "https://www.tribuneindia.com/news/delhi/deeply-insensitive-cjp-removes-spokesperson-vijeta-dahiya-over-burger-video",
    category: "national",
    lean: "center",
    date: "2026-07-21"
  },
  {
    headline: "Andy Burnham sworn in as UK's 59th Prime Minister — what it means for India-UK ties",
    blurb: "The former Manchester mayor and Labour leader won with more than 85% of MPs' support after Keir Starmer's resignation. Burnham has a long history of engagement with India and Indian diaspora communities in northern England. Modi congratulated him within hours of his swearing-in ceremony.",
    source: "DNA India",
    url: "https://www.dnaindia.com/world/report-who-is-andy-burnham-how-uk-s-new-pm-and-the-labour-leader-s-long-standing-india-connection-3216657",
    category: "world",
    lean: "center",
    date: "2026-07-21"
  },

  // ── 20 JULY 2026 ─────────────────────────────────────────

  {
    headline: "10,000 students march to Parliament — lathi charge, tear gas, 150 hospitalised, plainclothes police caught beating protesters on camera",
    blurb: "The CJP's Sansad Chalo march on Parliament's opening day descended into violence when police blocked and charged the crowd. Around 150 protesters were hospitalised. Videos of men in civilian clothes beating students with lathis went massively viral. Delhi Police confirmed those men were plainclothes officers deployed 'lawfully'. Delhi Police claimed 118 of their personnel were also hurt. RML Hospital alone logged 65 medico-legal cases.",
    source: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/2026_Delhi_Jantar_Mantar_protests",
    category: "national",
    lean: "center",
    date: "2026-07-20"
  },
  {
    headline: "Plainclothes police beating students with lathis — viral videos trigger a row over who these men even were",
    blurb: "A protester was filmed confronting a man in civilian clothes who was hitting students: 'Who are you and why are you not wearing a uniform or a name badge?' The man responded by resuming the assault. Multiple similar videos surfaced at Connaught Place. Delhi Police confirmed the men were undercover officers deployed by order, calling the deployment 'lawful'.",
    source: "ThePrint",
    url: "https://theprint.in/politics/lathi-wielding-plainclothes-cops-in-delhi-protest-crackdown-spark-row-police-say-deployment-lawful/2992528/",
    category: "national",
    lean: "center",
    date: "2026-07-20"
  },
  {
    headline: "Parliament opens and immediately collapses — Day One adjourned with zero business as students march outside the gates",
    blurb: "The Monsoon Session opened July 20 with 19 sittings planned through August 13, but both Houses adjourned on Day One without transacting any business. Opposition MPs raised NEET, Wangchuk's hospitalisation and the Ram Mandir donation scandal simultaneously as thousands of CJP protesters attempted to march to Parliament from Jantar Mantar.",
    source: "India TV News",
    url: "https://www.indiatvnews.com/news/india/parliament-monsoon-session-2026-live-updates-pm-narendra-modi-nda-opposition-sonam-wangchuk-hunger-strike-cjp-protest-march-1048775",
    category: "national",
    lean: "center",
    date: "2026-07-20"
  },
  {
    headline: "CNN covers the CJP protests: 'One of the biggest demonstrations India has seen in years' — Gen Z says it's a fight against a government that crushes dissent",
    blurb: "CNN frames the CJP protests as part of a broader pattern of civil society mobilisation being met with state force under the Modi government. Protesters told CNN a change of education minister alone is no longer enough — they want a structural overhaul of India's entire examination system.",
    source: "CNN",
    url: "https://www.cnn.com/2026/07/22/india/india-cockroach-party-protest-anger-intl-hnk",
    category: "opinion",
    lean: "left",
    date: "2026-07-20"
  },
  {
    headline: "The protesters are right that NEET is broken — but abolishing it will hand power back to state systems that were far more corrupt: OpIndia",
    blurb: "OpIndia argues that the paper leak was a law and order failure, not a reason to abandon the national exam. It says the pre-NEET era admission systems in most states were far more corrupt and caste-biased than the current one, and that the left and opposition are exploiting a genuine scandal to undo an exam that actually levelled the playing field for rural and low-income students.",
    source: "OpIndia",
    url: "https://www.opindia.com",
    category: "opinion",
    lean: "right",
    date: "2026-07-20"
  },

  // ── 18-19 JULY 2026 ──────────────────────────────────────

  {
    headline: "Delhi Police forcibly hospitalised Sonam Wangchuk on Day 21 — he appealed from his hospital bed for the march to go ahead",
    blurb: "Police carried Wangchuk out of Jantar Mantar on Saturday as his condition deteriorated, taking him to Safdarjung Hospital. The Delhi High Court upheld the move. Wangchuk's wife condemned it; Sharad Pawar called the government's handling 'irresponsible'. From hospital, Wangchuk posted asking supporters to continue with the July 20 march regardless.",
    source: "India TV News",
    url: "https://www.indiatvnews.com/news/india/sonam-wangchuk-hunger-strike-live-updates-wangchuk-taken-to-hospital-protesters-removed-from-jantar-mantar-delhi-police-2026-07-18-1048629",
    category: "national",
    lean: "center",
    date: "2026-07-18"
  },
  {
    headline: "The CJP was named after a CJI insult — how a Supreme Court judge's 'cockroach' remark became the engine of a national protest movement",
    blurb: "On May 15, 2026, CJI Surya Kant remarked in open court that unemployed youth who drift toward RTI activism and social media had become 'cockroaches' and 'parasites' in society. Abhijeet Dipke announced the Cockroach Janta Party the next day as a platform for 'all the cockroaches out there'. Within 78 hours the Instagram account had 3 million followers; within five days it crossed 10 million.",
    source: "Outlook India",
    url: "https://www.outlookindia.com/national/cjp-protest-in-delhi-live-jantar-mantar-abhijeet-sonam-wangchuk-strike-demand-dharmendra-pradhan-resign-pm-modi-news",
    category: "national",
    lean: "center",
    date: "2026-07-18"
  },

  // ── 14-17 JULY 2026 ──────────────────────────────────────

  {
    headline: "JPC replaces the 130th Amendment's automatic removal clause with temporary suspension — a concession before Monsoon Session",
    blurb: "The Joint Parliamentary Committee softened the most controversial clause in the 130th Constitutional Amendment Bill: instead of automatically removing a PM, CM or minister after 30 days in judicial custody, the revised bill proposes a temporary suspension. Critics say the core constitutional problem remains; the government calls it a reasonable compromise.",
    source: "Barristery",
    url: "https://www.barristery.in/2026/07/current-affairs-daily-india-13-july-2026.html",
    category: "national",
    lean: "center",
    date: "2026-07-14"
  },
  {
    headline: "Opinion — The NEET crisis is not just a paper leak. It is a systemic failure of centralised examination policy",
    blurb: "Scroll argues that framing NEET as a corruption story misses the deeper problem: concentrating the fate of 1.8 million students in a single exam administered by a single body creates fragility no managerial reform will fix. The real question is whether India should have a single national medical entrance exam at all.",
    source: "Scroll",
    url: "https://scroll.in",
    category: "opinion",
    lean: "left",
    date: "2026-07-15"
  },
  {
    headline: "Opinion — Abolishing NEET will not fix what is broken — it will just hand power back to states whose old admission systems were worse",
    blurb: "Swarajya argues the paper leak was a law and order failure, not a reason to scrap the national exam, and that the political push to abolish NEET is being driven by state governments who opposed it from the start for their own reasons. The pre-NEET era was, in Swarajya's analysis, far more corrupt and caste-biased.",
    source: "Swarajya",
    url: "https://swarajyamag.com/topic/india",
    category: "opinion",
    lean: "right",
    date: "2026-07-16"
  },

  // ── COURTS ───────────────────────────────────────────────

  {
    headline: "Supreme Court sets aside 27 Assam foreigner declarations — citizenship cannot be stripped without a fair hearing",
    blurb: "A bench of Justices Vikram Nath and Sandeep Mehta remanded 27 Foreigners Tribunal cases for fresh hearings, ruling that citizenship carries constitutional significance that demands a lawful, fair and fully heard determination before it can be taken away. All 27 were previously declared foreigners through processes the court found fundamentally inadequate.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/supreme-court/citizenship-status-through-fair-process-supreme-court-sets-aside-foreigner-declarations-by-assam-tribunals-540909",
    category: "courts",
    lean: "center",
    date: "2026-07-13"
  },

  // ── WORLD ────────────────────────────────────────────────

  {
    headline: "Modi ends three-nation Indo-Pacific tour with 18 outcomes from New Zealand — Strategic Partnership signed, trade target NZD 7 billion by 2030",
    blurb: "The final stop of Modi's Indonesia-Australia-NZ tour produced a Strategic Partnership, agreements on maritime security and counter-terrorism, and a Joint Working Group on Kiwifruit. It was the first Indian PM visit to New Zealand in four decades.",
    source: "ANI",
    url: "https://aninews.in/news/world/asia/great-year-for-the-india-new-zealand-partnership-pm-modis-new-zealand-visit-bears-18-outcomes20260711100939/",
    category: "world",
    lean: "center",
    date: "2026-07-11"
  }

];
