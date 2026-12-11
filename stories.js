// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 12 December 2026
// ============================================================

const STORIES = [

  // ── DELIMITATION & WOMEN'S RESERVATION ───────────────────

  {
    headline: "Parliament passes Constitution (132nd Amendment) Bill: Lok Sabha cap raised to 850, 33% women's reservation, seats frozen by state share till 2051",
    blurb: "The Lok Sabha passed the amendment 363-166 on December 1 along with the Delimitation (Second) Bill, and the Rajya Sabha cleared it on December 3 with 177 votes in favour. It raises the Lok Sabha cap to 850 (815 for states, 35 for Union Territories) through a uniform 50% increase, reserves 33% of seats for women, uses the 2011 Census as the base and freezes each state's share of seats until 2051. An earlier version, the 131st Amendment, had failed in April by 298-230, short of the 352 votes needed.",
    source: "Hans India",
    url: "https://www.thehansindia.com",
    category: "national",
    lean: "center",
    date: "2026-12-03",
    topic: "delimitation"
  },
  // ── 11 DECEMBER ──────────────────────────────────────────

  {
    headline: "Rajasthan, Haryana, Sikkim and Tripura ratify the delimitation amendment on December 11; Delhi's Assembly also votes, though it does not count",
    blurb: "Haryana's Assembly ratified the Constitution (132nd) Amendment Bill 49 to 38, with Congress and INLD's Arjun Chautala voting against, according to The Tribune. Rajasthan ratified by voice vote after more than nine hours of debate, Sikkim adopted the resolution unanimously, and Tripura took it up on a motion by CM Manik Saha. Delhi passed a resolution by voice vote, with AAP calling the special session unconstitutional, but as a Union Territory it does not count towards the 14 states needed. Nagaland's Assembly was to discuss it on December 12. By our count at least 18 states have now ratified, and the bill can go to President Droupadi Murmu for assent, after which a Delimitation Commission will be set up.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/haryana/haryana-assembly-ratifies-womens-reservation-delimitation-bills-49-mlas-vote-in-favour-38-against/",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "delimitation"
  },
  {
    headline: "Rahul Gandhi launches Congress's UP campaign in Mathura: 'not just your votes, your future is being stolen'",
    blurb: "At the 'Haq Ki Ladai' rally, Rahul Gandhi said the 2014, 2019 and 2024 Lok Sabha elections were manipulated and alleged that opposition MPs were threatened and offered inducements during the delimitation vote, which only Congress resisted. He criticised Chief Election Commissioner Gyanesh Kumar and named Adani and Ambani while saying the BJP was taking people's money and future. The Tribune notes he did not present evidence for the manipulation claims in the reported portion of his speech.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/uttar-pradesh/bjp-will-eat-up-all-parties-but-cannot-touch-congress-says-rahul-gandhi-at-mathura-rally/",
    category: "national",
    lean: "center",
    date: "2026-12-11",
    topic: "mathura"
  },
  {
    headline: "Why Congress is taking its UP campaign to Krishna's Mathura: a 'soft Hindutva' push, and leverage in its alliance with the SP",
    blurb: "ThePrint reported before the rally that Congress sees Mathura as a way to answer the BJP's religious messaging, revive its weak western UP unit and press for more seats in its alliance with the Samajwadi Party. It also noted the rally comes a day before Akhilesh Yadav's Ayodhya visit. UP BJP spokesperson Rakesh Tripathi said the Mathura programme was hastily planned and that Congress would not succeed.",
    source: "ThePrint",
    url: "https://theprint.in/politics/soft-hindutva-hard-politics-why-rahul-gandhi-is-taking-congress-to-krishnas-mathura/3119670/",
    category: "national",
    lean: "right",
    date: "2026-12-08",
    topic: "mathura"
  },

  {
    headline: "Delimitation amendment clears the 14-state ratification test: West Bengal is the 14th on December 10",
    blurb: "Bihar, Andhra Pradesh, Madhya Pradesh, Maharashtra, Manipur and Assam ratified the 132nd Amendment on December 7, Meghalaya, Arunachal Pradesh and Mizoram on December 9, and Odisha, Gujarat, Chhattisgarh, Uttarakhand and West Bengal on December 10, meeting the requirement of at least 14 of 28 states. The Tribune reports sources saying as many as 21 states could ratify by December 12, with the bill going to President Droupadi Murmu for assent around December 13. In Gujarat AAP opposed the motion and Congress MLAs walked out, and in Odisha Congress walked out while the BJD held a sit-in.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/delimitation-bill-clears-14-state-ratification-test/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "delimitation"
  },
  {
    headline: "Kerala Assembly rejects the delimitation amendment, the only state to do so so far",
    blurb: "The Kerala Assembly rejected the resolution to ratify the amendment. The Tribune reports that both the ruling Congress-led UDF and the opposition LDF backed rejection, with Chief Minister VD Satheesan calling it historic, and that three BJP legislators voted in favour.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/delimitation-bill-clears-14-state-ratification-test/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "delimitation"
  },
  {
    headline: "Tamil Nadu still undecided on delimitation: TVK government silent, DMK says it backed the Bills after two written assurances",
    blurb: "As NDA-ruled states moved to ratify, Tamil Nadu said it had received no official word from the Centre and no special Assembly session was proposed. The state government and the ruling TVK, which recently joined the INDIA bloc, had taken no official decision, though second-rung TVK leaders say the party opposes the bill and Chief Minister C Joseph Vijay has not said so. DMK leader MK Stalin said his party backed the Bills after getting two written assurances.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/tamilnadu/delimitation-bill-nda-states-sprint-tamil-nadu-says-no-word-from-centre",
    category: "states",
    lean: "center",
    date: "2026-12-06",
    topic: "delimitation"
  },
  {
    headline: "Karnataka: BJP MLAs and MLCs protest overnight inside Vidhana Soudha against Congress bills on RSS activities and repeal of anti-conversion law",
    blurb: "BJP legislators held an overnight protest inside the Suvarna Vidhana Soudha against two bills brought by the Congress state government, one on RSS activities and one repealing the anti-conversion law.",
    source: "The News Insight",
    url: "https://enewsinsight.com/tni-morning-news-headlines-december-11-2026/",
    category: "states",
    lean: "right",
    date: "2026-12-11",
    topic: "karnataka-rss"
  },
  {
    headline: "West Bengal Assembly unanimously passes resolution to rename the state 'Paschim Banga' in all languages",
    blurb: "The West Bengal Assembly passed a resolution proposing the name Paschim Banga across all languages. It is a proposal; a formal name change needs action at the Centre.",
    source: "The News Insight",
    url: "https://enewsinsight.com/tni-morning-news-headlines-december-11-2026/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "wb-rename"
  },
  {
    headline: "Maharashtra Assembly unanimously passes exam malpractice bill: up to 10 years in jail, fines up to Rs 10 crore for organised fraud",
    blurb: "The amendment passed on December 10 proposes jail terms of up to 10 years and fines up to Rs 10 crore for organised exam fraud, with a Special Task Force and fast-track courts.",
    source: "Indian Opinion",
    url: "https://indianopinion.org/today-in-india-11-december-2026",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "maha-exam"
  },
  {
    headline: "NCP (SP) split over the delimitation bill: Rohit Pawar opposes party's support, resigns from organisational posts",
    blurb: "NCP (SP) MLA Rohit Pawar skipped the faction's dinner meeting in Nagpur on December 9 and opposed its support for the bill. He questioned senior leader Jayant Patil's claim that the party remained with the Opposition, and resigned from all organisational posts.",
    source: "Indian Opinion",
    url: "https://indianopinion.org/today-in-india-11-december-2026",
    category: "national",
    lean: "center",
    date: "2026-12-10",
    topic: "delimitation"
  },

  // ── DEFENCE & WORLD ──────────────────────────────────────

  {
    headline: "Pavan Kapoor named next Foreign Secretary, to replace Vikram Misri on December 30",
    blurb: "Pavan Kapoor has been named India's next Foreign Secretary and will take over from Vikram Misri on December 30.",
    source: "Dainik Jagran English",
    url: "https://english.dainikjagranmpcg.com/top-stories/december-11-2026-top-national-and-international-news/article-50386",
    category: "world",
    lean: "center",
    date: "2026-12-10",
    topic: "foreign-secy"
  },
  {
    headline: "PM Modi in Canada Dec 11-12, first bilateral visit since 2015; India-Czech ties upgraded to strategic partnership",
    blurb: "Modi's Canada visit includes talks with PM Mark Carney in Ottawa on December 12 on trade, energy, critical minerals and defence, plus a meeting with the diaspora in Toronto. Earlier, in Prague, India and the Czech Republic upgraded ties to a strategic partnership and set a five-year goal to triple bilateral trade after talks with Czech PM Andrej Babis.",
    source: "Dainik Jagran English",
    url: "https://english.dainikjagranmpcg.com/top-stories/december-11-2026-top-national-and-international-news/article-50386",
    category: "world",
    lean: "center",
    date: "2026-12-11",
    topic: "modi-canada"
  },
  {
    headline: "Gujarat ATS arrests three in alleged terror conspiracy and online radicalisation case; 49 arrested across 8 states over fake government apps",
    blurb: "Gujarat ATS arrested three people in an alleged terror conspiracy and online radicalisation case, and 49 arrests were made across eight states over fake government apps, with Home Minister Amit Shah urging cyber safety.",
    source: "Dainik Jagran English",
    url: "https://english.dainikjagranmpcg.com/top-stories/december-11-2026-top-national-and-international-news/article-50386",
    category: "defence",
    lean: "center",
    date: "2026-12-10",
    topic: "gujarat-ats"
  },
  {
    headline: "Special NIA court in Ahmedabad rejects Lawrence Bishnoi's plea for interim bail to attend his father's last rites",
    blurb: "A special NIA court in Ahmedabad rejected Lawrence Bishnoi's plea for 15 days' interim bail to attend his father's funeral rites, with the funeral delayed for a third day.",
    source: "The News Insight",
    url: "https://enewsinsight.com/tni-morning-news-headlines-december-11-2026/",
    category: "courts",
    lean: "center",
    date: "2026-12-10",
    topic: "bishnoi"
  },

  {
    headline: "Opinion: Delimitation: South India remains a minority forever",
    blurb: "Hans India carries a piece arguing that even with the freeze on each state's share until 2051, southern states stay a permanent minority in the Lok Sabha because the bigger northern states keep the larger bloc of seats.",
    source: "Hans India",
    url: "https://www.thehansindia.com",
    category: "opinion",
    lean: "center",
    date: "2026-12-08",
    topic: "delimitation"
  },
  {
    headline: "Opinion: Delimitation and the Renewal of India's Representative Democracy",
    blurb: "Organiser, the RSS-linked weekly, argues the delimitation package renews representative democracy by expanding the House and bringing women's reservation into effect, and presents the freeze as a way to protect the shares of all states.",
    source: "Organiser",
    url: "https://organiser.org",
    category: "opinion",
    lean: "right",
    date: "2026-12-09",
    topic: "delimitation"
  },
  {
    headline: "Opinion: Newslaundry's Shivasundar on what the delimitation law really means",
    blurb: "Newslaundry runs a critical column on the delimitation package and the way it was pushed through Parliament within days, questioning whether a 2011 Census base and a 2051 freeze really answer the concerns of states worried about losing political weight.",
    source: "Newslaundry",
    url: "https://www.newslaundry.com",
    category: "opinion",
    lean: "left",
    date: "2026-12-06",
    topic: "delimitation"
  },
  {
    headline: "Opinion: Free Press Journal's Ali Chougule weighs the delimitation deal",
    blurb: "Free Press Journal's Ali Chougule looks at the delimitation and women's reservation package, weighing its promise of more women in the House against the federal anxieties around seat distribution.",
    source: "Free Press Journal",
    url: "https://www.freepressjournal.in",
    category: "opinion",
    lean: "center",
    date: "2026-12-07",
    topic: "delimitation"
  },
  {
    headline: "Opinion: Countercurrents and the left critique of the 850-seat Lok Sabha",
    blurb: "Left-leaning Countercurrents is critical of the amendment, questioning the speed of passage and what an enlarged House means for states that fear losing voice in national decisions.",
    source: "Countercurrents",
    url: "https://countercurrents.org/2026/12/delimitation-and-the-politics-of-power-is-south-india-being-silenced-in-parliament/",
    category: "opinion",
    lean: "left",
    date: "2026-12-05",
    topic: "delimitation"
  },
  {
    headline: "Opinion: ThePrint's R Jagannathan on the politics of the delimitation deal",
    blurb: "R Jagannathan, writing in ThePrint, examines the politics behind the delimitation package and why it cleared Parliament this time after the April attempt failed.",
    source: "ThePrint",
    url: "https://theprint.in",
    category: "opinion",
    lean: "right",
    date: "2026-12-04",
    topic: "delimitation"
  },

  // ── ECONOMY ──────────────────────────────────────────────

  {
    headline: "RBI hikes repo rate by 50 bps to 6.00% as October inflation hits 6.1%",
    blurb: "The Reserve Bank of India raised its policy repo rate by 50 basis points to 6.00% on December 4. Retail inflation for October was 6.1%. A hike of this size means loans linked to the repo rate, including home loans, are likely to get costlier.",
    source: "Hans India",
    url: "https://www.thehansindia.com",
    category: "economy",
    lean: "center",
    date: "2026-12-04",
    topic: "rbi"
  },

  // ── COURTS ───────────────────────────────────────────────

  {
    headline: "Supreme Court five-judge bench hears challenge to 2023 law on appointing the Chief Election Commissioner and ECs",
    blurb: "A five-judge bench is hearing the challenge to the 2023 law governing appointments of the CEC and Election Commissioners. The next hearing is on January 19. Notice has also been issued on a plea against the appointment of CEC Gyanesh Kumar.",
    source: "LiveLaw",
    url: "https://www.livelaw.in",
    category: "courts",
    lean: "center",
    date: "2026-12-08",
    topic: "cec"
  },

  // ── STATES ───────────────────────────────────────────────

  {
    headline: "Ladakh hill council polls: Congress wins 50 seats, BJP 20, NC 4, Independents 21-23",
    blurb: "Results of the Ladakh hill council elections on December 6 gave Congress 50 seats, the BJP 20 and the National Conference 4, while Independents won between 21 and 23. Congress claims it as a strong showing in a region that has been at the centre of political debate.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com",
    category: "states",
    lean: "left",
    date: "2026-12-07",
    topic: "ladakh"
  },
  {
    headline: "Odisha: Balasore hooch tragedy toll reaches about 42; opposition demands Excise Minister's resignation",
    blurb: "About 42 people have died in the Balasore illicit liquor tragedy, and officials count roughly 150 deaths across nine incidents in Odisha this year. On December 10 the opposition demanded Excise Minister Prithiviraj Harichandan's resignation over the Simulia hooch tragedy.",
    source: "Hans India",
    url: "https://www.thehansindia.com",
    category: "states",
    lean: "center",
    date: "2026-12-05",
    topic: "hooch"
  },
  {
    headline: "Winter Session of Parliament set for December 21 to 30",
    blurb: "Parliament's Winter Session will run from December 21 to 30, with the delimitation package's ratification by states, inflation and the Supreme Court's election-commission hearing expected to dominate the political conversation.",
    source: "Hans India",
    url: "https://www.thehansindia.com",
    category: "national",
    lean: "center",
    date: "2026-12-09",
    topic: "winter-session"
  }

];
