// ============================================================
// THE POLITICAL RANT — STORY FEED
// ============================================================
// HOW TO EDIT ON YOUR PHONE:
//   Download the GitHub app → open repo → tap stories.js
//   → tap pencil icon → edit → Commit changes
// ============================================================

const STORIES = [

  // ── 27 JULY 2026 — TODAY ─────────────────────────────────

  {
    headline: "Dharmendra Pradhan resigns as Education Minister — students got what they came for after 37 days",
    blurb: "The Education Minister formally stepped down on July 25, the day the CJP called off its agitation at Jantar Mantar. PM Modi accepted the resignation and handed the additional charge of the Education Ministry to Union Minister Pralhad Joshi. The government framed the move as a sign it listens; the opposition said it was long overdue and extracted only by sustained street pressure.",
    source: "ANI",
    url: "https://www.deccanherald.com/india/cjp-jantar-mantar-protests-live-updates-cockroach-janta-party-founder-abhijeet-dipke-sonam-wangchuk-ends-hunger-strike-delhi-students-strike-demand-dharmendra-pradhan-resignation-opposition-mps-police-brutality-breaking-news-jp-nadda-jitendra-singh-cjp-meet-saurav-das-ashutosh-ranka-neet-exam-paper-leak-rahul-gandhi-congress-4085420",
    category: "national",
    lean: "center",
    date: "2026-07-27"
  },
  {
    headline: "CJP calls off 37-day protest — Dipke says 'this is just a trailer, the picture is still to come'",
    blurb: "Cockroach Janta Party founder Abhijeet Dipke thanked supporters across India in a video on X after the movement wound up its sit-in at Jantar Mantar. He called the protest a 'huge victory of the youth' but was clear the movement would continue raising issues around education and governance. CJP spokesperson Saurav Das said: 'The youth of this country have awakened and will solve all its problems.'",
    source: "Tribune India",
    url: "https://www.tribuneindia.com/news/india/this-is-just-the-beginning-cjps-abhijeet-dipke-after-37-day-protest-over-neet-ug-paper-leak/",
    category: "national",
    lean: "center",
    date: "2026-07-27"
  },
  {
    headline: "Pralhad Joshi takes additional charge of Education Ministry — who is he and what does his appointment signal?",
    blurb: "The Union Minister from Karnataka, known for hardline BJP positions and a sharply combative style in Parliament, has been handed the education portfolio at a moment when the government's credibility on exam administration is at its lowest ebb. Whether he continues the previous minister's approach or pivots to structural reform will be watched closely.",
    source: "NDTV",
    url: "https://www.ndtv.com/india-news/on-being-given-the-additional-charge-of-the-education-ministry-union-minister-pralhad-joshi-says-i-accept-this-responsibility-with-a-sense-of-duty-and-humility",
    category: "national",
    lean: "center",
    date: "2026-07-27"
  },
  {
    headline: "Tamil Nadu says NEET should be scrapped entirely and put under the State List — Pradhan's resignation alone is not enough",
    blurb: "State Minister Rajmohan said on behalf of the Tamil Nadu government that the Education Minister's departure is only a partial victory and that a ministerial change does not address the root problem. The DMK-led government has consistently argued that medical admissions should be controlled by states, not the Centre, and that a single national exam for medicine is itself the structural flaw.",
    source: "PTI",
    url: "https://www.deccanherald.com/india/cjp-jantar-mantar-protests-live-updates-cockroach-janta-party-founder-abhijeet-dipke-sonam-wangchuk-ends-hunger-strike-delhi-students-strike-demand-dharmendra-pradhan-resignation-opposition-mps-police-brutality-breaking-news-jp-nadda-jitendra-singh-cjp-meet-saurav-das-ashutosh-ranka-neet-exam-paper-leak-rahul-gandhi-congress-4085420",
    category: "states",
    lean: "left",
    date: "2026-07-27"
  },
  {
    headline: "Parliament's Monsoon Session ends its second week having passed zero bills — government has 11 sittings left",
    blurb: "Both Houses adjourned again on Saturday, the final day of the second week of a session that has transacted no legislative business since it opened on July 20. The government's three major bills — the 130th Amendment, the Delimitation Bill and One Nation One Election — have not even been introduced. With Pradhan's resignation, the immediate political pressure may ease enough to allow business to resume next week.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/cjp-jantar-mantar-protests-live-updates-cockroach-janta-party-founder-abhijeet-dipke-sonam-wangchuk-ends-hunger-strike-delhi-students-strike-demand-dharmendra-pradhan-resignation-opposition-mps-police-brutality-breaking-news-jp-nadda-jitendra-singh-cjp-meet-saurav-das-ashutosh-ranka-neet-exam-paper-leak-rahul-gandhi-congress-4085420",
    category: "national",
    lean: "center",
    date: "2026-07-27"
  },

  // ── OPINION ──────────────────────────────────────────────

  {
    headline: "Opinion — The government showed it can respond to democratic pressure. That is not a weakness, it is how the system is supposed to work: Swarajya",
    blurb: "Swarajya argues that critics who say the government capitulated miss the point — a sitting minister resigning in response to sustained peaceful protest is a feature of democracy, not a bug. It frames the outcome as a sign that India's institutions, including street politics, are functioning. The editorial warns the CJP not to mistake the beginning for the end.",
    source: "Swarajya",
    url: "https://swarajyamag.com/topic/india",
    category: "opinion",
    lean: "right",
    date: "2026-07-27"
  },
  {
    headline: "Opinion — A minister's head is not structural reform. The system that leaked the NEET paper is still intact: The Wire",
    blurb: "The Wire argues that the resignation of Dharmendra Pradhan, while symbolically significant, does not change a single procedure, institution or accountability mechanism within NTA or the examination system. It warns that satisfied protesters and a relieved political class will allow the actual structural problems to continue unreformed until the next crisis.",
    source: "The Wire",
    url: "https://thewire.in",
    category: "opinion",
    lean: "left",
    date: "2026-07-27"
  },
  {
    headline: "Opinion — The CJP protest is what a leaderless, non-partisan Gen Z movement looks like when it works. And it terrifies the political class",
    blurb: "An analysis argues that the most significant thing about the CJP is not that it got a minister to resign, but that it organised without a party, a charismatic figurehead who could be discredited, or an ideological label that could be used to dismiss it. That combination is what made it so difficult for the government to contain — and what will make future movements easier to replicate.",
    source: "Scroll",
    url: "https://scroll.in",
    category: "opinion",
    lean: "left",
    date: "2026-07-26"
  },

  // ── 25 JULY 2026 ─────────────────────────────────────────

  {
    headline: "MEA asked about foreign funding claims against CJP — says it has 'no information to share'",
    blurb: "The Ministry of External Affairs declined to confirm or deny whether any investigation into foreign funding of the CJP was underway, with spokesperson Randhir Jaiswal saying only that the ministry had 'no information to share'. The response satisfied no one — neither those demanding the government prove the allegation nor those demanding it retract it.",
    source: "Dynamite News",
    url: "https://www.dynamitenews.com/national/mea-breaks-silence-on-foreign-funding-claims-against-abhijeet-dipkes-cjp-says-no-information-to-share",
    category: "national",
    lean: "center",
    date: "2026-07-25"
  },
  {
    headline: "Parliament fifth day: zero bills passed, zero debates held. The Monsoon Session is already a deadlock on record",
    blurb: "Five consecutive days of adjournment in the Monsoon Session is extremely rare. The government has not been able to introduce a single bill or table a single statement. Former parliamentarians say no session in the past two decades has opened in such a complete standstill.",
    source: "Onmanorama",
    url: "https://www.onmanorama.com/news/india/2026/07/24/cjp-delegation-meeting-union-ministers-protest-over-neet-row-live.html",
    category: "national",
    lean: "center",
    date: "2026-07-25"
  },

  // ── 22-24 JULY 2026 ──────────────────────────────────────

  {
    headline: "Delhi HC watches protest videos and calls police violence 'not isolated incidents' — orders evidence preserved",
    blurb: "A bench of Chief Justice Devendra Kumar Upadhyaya and Justice Tejas Karia watched footage submitted by petitioners and issued notice to the Centre and Delhi Police, directing them to preserve all video evidence. The description of the incidents as 'not isolated' directly contradicted the police's framing of the July 20 lathi charge as a proportionate response to provocation.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/07/22/why-delhi-hc-asked-police-to-keep-video-evidence-of-cjp-protest-not-isolated-incidents.html",
    category: "courts",
    lean: "center",
    date: "2026-07-22"
  },
  {
    headline: "CJI Surya Kant refuses to watch protest videos: 'Don't waste our time' — the Supreme Court declines urgent hearing",
    blurb: "When a lawyer asked for an urgent listing citing video evidence of students being beaten, CJI Surya Kant said: 'We are not interested in videos, we don't have time to watch. Don't waste our time.' The Supreme Court's refusal is particularly striking because the CJP movement took its very name from a remark the same CJI made in May 2026.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/dont-waste-our-time-cji-surya-kant-refuses-urgent-hearing-in-plea-over-police-excesses-against-cjp-protestors",
    category: "courts",
    lean: "center",
    date: "2026-07-22"
  },
  {
    headline: "Rahul Gandhi, Priyanka Gandhi and Akhilesh Yadav detained outside PM's residence — released hours later",
    blurb: "Delhi Police forcibly removed the Leader of Opposition, his sister and the SP chief from a sit-in outside 7 Lok Kalyan Marg where they had gone to demand accountability for the police violence on students. Rahul said the PM and Home Minister must resign for 'destroying the future of India's youth'. The BJP said it was an attempt to breach security.",
    source: "Tribune India",
    url: "https://www.tribuneindia.com/liveblog/delhi/cjp-parliament-march-live-updates-protests-to-continue-says-cjp-after-meeting-with-jp-nadda/",
    category: "national",
    lean: "center",
    date: "2026-07-21"
  },
  {
    headline: "10,000 students march to Parliament — lathi charge, tear gas, 150 hospitalised, plainclothes police caught on camera",
    blurb: "The CJP's Sansad Chalo march on the opening day of the Monsoon Session resulted in a police crackdown. Around 150 protesters were hospitalised. Videos of men in civilian clothes beating students with lathis went massively viral. Delhi Police confirmed those men were undercover officers, describing the deployment as 'lawful'.",
    source: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/2026_Delhi_Jantar_Mantar_protests",
    category: "national",
    lean: "center",
    date: "2026-07-20"
  },
  {
    headline: "How a CJI's 'cockroach' remark created India's biggest youth protest in years — the full origin of the CJP",
    blurb: "On May 15, 2026, CJI Surya Kant compared unemployed youth who turn to social media and RTI activism to 'cockroaches' and 'parasites'. Abhijeet Dipke announced the Cockroach Janta Party the next day as a platform for 'all the cockroaches out there'. Within 78 hours the Instagram account had 3 million followers. Within five days it crossed 10 million. The protest ran for 37 days.",
    source: "Wikipedia",
    url: "https://en.wikipedia.org/wiki/Cockroach_Janta_Party",
    category: "national",
    lean: "center",
    date: "2026-07-18"
  },

  // ── WORLD ────────────────────────────────────────────────

  {
    headline: "Andy Burnham sworn in as UK's 59th Prime Minister — Modi congratulates him on day one",
    blurb: "The former Manchester mayor won the Labour leadership with more than 85% of MPs' support after Keir Starmer's resignation. Burnham has a long history of engagement with India and the Indian diaspora in northern England. Modi congratulated him within hours of his swearing-in and signalled an early call.",
    source: "DNA India",
    url: "https://www.dnaindia.com/world/report-who-is-andy-burnham-how-uk-s-new-pm-and-the-labour-leader-s-long-standing-india-connection-3216657",
    category: "world",
    lean: "center",
    date: "2026-07-21"
  },
  {
    headline: "Modi ends three-nation tour with 18 outcomes from New Zealand — Strategic Partnership signed, uranium deal with Australia",
    blurb: "India and New Zealand elevated ties to a Strategic Partnership and set a trade target of NZD 7 billion by 2030. In Australia, Modi and Albanese signed a uranium supply agreement and held a joint program at the Melbourne Cricket Ground in front of 30,000 diaspora members.",
    source: "ANI",
    url: "https://aninews.in/news/world/asia/great-year-for-the-india-new-zealand-partnership-pm-modis-new-zealand-visit-bears-18-outcomes20260711100939/",
    category: "world",
    lean: "center",
    date: "2026-07-11"
  },

  // ── COURTS ───────────────────────────────────────────────

  {
    headline: "Supreme Court sets aside 27 Assam foreigner declarations — citizenship cannot be stripped without a fair hearing",
    blurb: "A bench of Justices Vikram Nath and Sandeep Mehta remanded 27 Foreigners Tribunal cases back for fresh hearings, ruling that the process had been fundamentally unfair. The court held that citizenship carries constitutional significance that demands a lawful determination before it can be taken away.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/supreme-court/citizenship-status-through-fair-process-supreme-court-sets-aside-foreigner-declarations-by-assam-tribunals-540909",
    category: "courts",
    lean: "center",
    date: "2026-07-13"
  }

];
