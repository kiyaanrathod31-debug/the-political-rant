// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 13 December 2026
// ============================================================

const STORIES = [
  {
    headline: "PM Modi invokes 'power to empower' mantra with Canadian PM Carney, calls ties force for global stability",
    blurb: "Opening talks with Mark Carney in Ottawa on December 12 (local time), Prime Minister Narendra Modi said a partnership between the two democracies could add stability to an uncertain world, The Tribune reports, citing ANI. A trade pact was expected to be central, and the two sides may announce an end to negotiations. The report did not yet carry an outcome.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/bilateral-partnership/pm-modi-invokes-power-to-empower-mantra-with-canadian-pm-carney-calls-ties-force-for-global-stability",
    category: "world",
    lean: "center",
    date: "2026-12-13",
    topic: "modi-canada"
  },
  {
    headline: "PM Modi in Ottawa: Canadian PM Mark Carney Teases 'Centrepiece Agreements' across trade, defence & Tech",
    blurb: "Carney welcomed Modi at Parliament Hill and pointed to coming agreements in areas including trade, defence, security and technology, Organiser reports. Both sides are still working to finalise a Comprehensive Economic Partnership Agreement and are targeting USD 50 billion in trade by 2030, up from about USD 21.3 billion in 2025.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/13/432197/world/pm-modi-in-ottawa-canadian-pm-mark-carney-teases-centrepiece-agreements-across-trade-defence-tech/",
    category: "world",
    lean: "right",
    date: "2026-12-13",
    topic: "modi-canada"
  },
  {
    headline: "বেআইনি জমায়েত! মমতার বিরুদ্ধে এফআইআর, পুলিশের জালে অভিষেকের গাড়ি চালক, নিরাপত্তারক্ষী",
    blurb: "Bengali daily Sangbad Pratidin reports that New Alipore police registered an FIR against former Chief Minister Mamata Banerjee over an alleged unlawful gathering and road blockade on December 12, also naming Trinamool leaders including Kunal Ghosh and Dola Sen. It says Abhishek Banerjee's car driver and a security guard were arrested over the Joka convoy incident. The allegations have not been tested in court.",
    source: "Sangbad Pratidin",
    url: "https://m.sangbadpratidin.in/article/kolkata/new-alipore-police-file-fir-against-mamata-banerjee-kunal-ghosh/pid/1470950",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "Telangana confirms one more Nipah case, tally rises to seven",
    blurb: "Telangana reported a seventh confirmed Nipah case on December 12, in a patient already in institutional quarantine in Karimnagar, Telangana Today reports. Of 307 people tested so far, seven were positive, and 579 contacts remain under surveillance. No deaths were reported that day.",
    source: "Telangana Today",
    url: "https://telanganatoday.com/nipah-tally-rises-to-seven",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "nipah"
  },
  {
    headline: "India-Bangladesh Ganges water sharing treaty expires without renewal",
    blurb: "The 30-year water-sharing treaty signed on December 12, 1996 has lapsed without a replacement, Business Standard reports, citing ANI. Bangladesh's Water Resources Minister has proposed a joint committee to negotiate a new pact with a guaranteed water allocation. India's foreign ministry has earlier said the Joint Rivers Commission is the platform for such discussions.",
    source: "Business Standard",
    url: "https://www.business-standard.com/amp/external-affairs-defence-security/news/india-bangladesh-ganges-water-sharing-treaty-expires-without-renewal-126121200243_1.html",
    category: "world",
    lean: "center",
    date: "2026-12-12",
    topic: "ganga-treaty"
  },
  {
    headline: "Reliance pays Rs 16,371 crore to close KG-D6 dispute",
    blurb: "Reliance Industries has agreed to pay the government Rs 16,371 crore, in two instalments due in December 2026 and April 2027, to settle a dispute over alleged gas migration from ONGC fields into its KG-D6 block, The Hans India reports. The mediated settlement carries no admission of liability or wrongdoing by Reliance, and the Supreme Court has disposed of the company's petition.",
    source: "Hans India",
    url: "https://www.thehansindia.com/business/reliance-pays-rs-16371-crore-to-close-kg-d6-dispute-1150727",
    category: "economy",
    lean: "center",
    date: "2026-12-12",
    topic: "kg-d6"
  },
  {
    headline: "Two arrested after woman injured in Abhishek Banerjee's convoy; police book 20 unidentified persons",
    blurb: "A driver in the Trinamool MP's convoy and a member of his security team were arrested on December 12 over an accident near Joka that injured a woman, PTI reports via ThePrint. Police also registered a suo motu case against at least 20 unidentified people over the attack on the convoy, according to sources. Banerjee blames the BJP and says the state government did not give him adequate security.",
    source: "ThePrint",
    url: "https://theprint.in/india/two-arrested-after-woman-injured-in-abhishek-banerjees-convoy-police-book-20-unidentified-persons/3125064/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "Govt allows duty-free raw sugar imports without quantity cap under DGFT certificate route until July 31, 2027",
    blurb: "Raw sugar can now be imported duty-free without a quantity limit against DGFT registration certificates until July 31, 2027, ANI reports via The Tribune. A separate tariff rate quota allows up to 10 lakh tonnes duty-free until March 31, 2027. The DGFT has yet to publish the application procedure.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/business/govt-allows-duty-free-raw-sugar-imports-without-quantity-cap-under-dgft-certificate-route-until-july-31-2027",
    category: "economy",
    lean: "center",
    date: "2026-12-12",
    topic: "sugar-imports"
  },
  {
    headline: "‘It Is An Illegal Detention, I Will Go To The Court’: Mamata Banerjee After Police Stop Her Convoy Following Attack On Abhishek Banerjee",
    blurb: "Police stopped former Chief Minister Mamata Banerjee's convoy in New Alipore on December 12, the Free Press Journal reports. She called it illegal detention and alleged the police were acting on Chief Minister Suvendu Adhikari's instructions. Adhikari said a case would be filed against her for blocking the road for more than four hours.",
    source: "Free Press Journal",
    url: "https://www.freepressjournal.in/india/it-is-an-illegal-detention-i-will-go-to-the-court-mamata-banerjee-after-police-stop-her-convoy-following-attack-on-abhishek-banerjee",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "TVK govt runs on astrology, numerology instead of logic, alleges DMK leader Udhayanidhi Stalin",
    blurb: "Udhayanidhi Stalin, the DMK's Leader of the Opposition, alleged on December 12 that the TVK government relies on astrology, numerology and rituals in running Tamil Nadu, PTI reports via Deccan Herald. He also said he expected the government to fall on its own. The report carries no TVK response.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/tamil-nadu/tvk-govt-runs-on-astrology-numerology-instead-of-logic-alleges-dmk-leader-udhayanidhi-stalin-4251873",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "tn-politics"
  },
  {
    headline: "Kolkata: Abhishek Banerjee's convoy attacked in Joka, TMC blames BJP workers; protesters reveal his vehicle hit a woman",
    blurb: "OpIndia reports that the convoy was attacked while Banerjee was travelling to the Diamond Harbour police chief's office, and that he alleged BJP workers were behind it. Protesters alleged a convoy vehicle hit and seriously injured a woman. BJP MP Sudhanshu Trivedi said the Trinamool should introspect rather than blame others.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/kolkata-abhishek-banerjees-convoy-attacked-in-joka/",
    category: "states",
    lean: "right",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "Karnataka CM D K Shivakumar questions Centre over beef exports, says India ranks fourth globally",
    blurb: "Speaking in Belagavi on December 12, Shivakumar asked why the BJP-led Centre has not banned beef exports, PTI reports via Deccan Herald. He alleged that some exporters had donated to the BJP through electoral bonds. The remarks came a day after the state legislature passed a cattle preservation bill that the BJP protested.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/karnataka-cm-d-k-shivakumar-questions-centre-over-beef-exports-says-india-ranks-fourth-globally-4251684",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "karnataka-cattle"
  },
  {
    headline: "From 'Gunda Raj' to Rashtrapati Nishan: Amit Shah cites Bihar's crime decline, credits Nitish and Samrat",
    blurb: "At a ceremony in Patna on December 12 presenting the President's Police Colour to Bihar Police, Home Minister Amit Shah said serious crime had fallen between 2005 and 2025, The Statesman reports. He said the force had grown from 42,000 to 1.42 lakh personnel and that Bihar was now free of Naxalism.",
    source: "The Statesman",
    url: "https://www.thestatesman.com/india/amit-shah-on-bihar-crime-decline-police-reforms-and-presidents-colour-award-1503673704.html",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "bihar-police"
  },
  {
    headline: "Abhishek Banerjee's convoy attacked in Kolkata's Joka; BJP denies role, calls it 'staged drama'",
    blurb: "Trinamool MP Abhishek Banerjee's convoy was hit with bricks, stones and other objects near Joka on December 12 as he headed to a police summons, PTI reports via ThePrint. Banerjee blames BJP workers and calls it an attempt on his life. The BJP denies any role and blames Trinamool infighting. Police had made no arrests at the time of the report.",
    source: "ThePrint",
    url: "https://theprint.in/india/abhishek-banerjees-convoy-attacked-in-kolkatas-joka-bjp-denies-role-calls-it-staged-drama/3124916/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "Abhishek Banerjee's convoy attacked near Kolkata, TMC alleges BJP 'planted hooligans'",
    blurb: "Scroll reports that vehicles in the Trinamool leader's convoy were pelted and struck on December 12, and that Banerjee was not injured. The TMC alleges the BJP placed attackers along his route and that police looked away. Scroll's report, as we read it, did not yet carry a BJP response.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097711/bengal-abhishek-banerjees-convoy-attacked-near-kolkata-tmc-alleges-bjp-planted-hooligans",
    category: "states",
    lean: "left",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "Nagaland Assembly ratifies 132nd Amendment Bill by voice vote",
    blurb: "The Nagaland Assembly ratified the delimitation amendment on December 12 on a resolution moved by Chief Minister Neiphiu Rio, PTI reports via The Hans India. A day earlier the House had sent a matter to a Select Committee over the state's demand for three Lok Sabha seats. Accounts of exactly what was referred on Friday differ.",
    source: "Hans India",
    url: "https://www.thehansindia.com/news/national/nagaland-assembly-ratifies-132nd-amendment-bill-by-voice-vote-1150835",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "Days After Sule's Support For Delimitation Bill, Maharashtra BJP-Led Govt Sanctions Rs 9.22 Crore For Her Constituency",
    blurb: "The Wire, citing a Hindustan Times report, says the Maharashtra government sanctioned Rs 9.22 crore for works in Baramati days after NCP (SP) MPs, including Supriya Sule, voted for the delimitation bill. Sule thanked the government. Rahul Gandhi has said she told him she was threatened into voting for it, which Sule denied in the House.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/after-sules-support-for-delimitation-billbjp-led-govt-sanctions-rs-9-22-crore-for-her-constituency",
    category: "national",
    lean: "left",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "Stalin defends DMK's support to revised Delimitation Bill, says TN welfare foremost",
    blurb: "DMK president MK Stalin said in Chennai on December 12 that Tamil Nadu's interest came first in backing the revised bill, PTI reports via The Hans India. He argued it takes the state from 39 to 59 Lok Sabha seats and keeps its 7.18% share, and said INDIA bloc leaders had offered him no alternative plan.",
    source: "Hans India",
    url: "https://www.thehansindia.com/news/cities/chennai/stalin-defends-dmks-support-to-revised-delimitation-bill-says-tn-welfare-foremost-1150890",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "Rahul Gandhi Holds Massive Roadshow In Jaipur After Congress' Panchayat Poll Victory, Party Eyes 2028 Assembly Elections",
    blurb: "Rahul Gandhi led a roadshow of about two kilometres from Jaipur airport on December 12 and then addressed a training camp for Congress national secretaries, the Free Press Journal reports. State Congress leaders framed the event as building momentum for the 2028 Assembly polls.",
    source: "Free Press Journal",
    url: "https://www.freepressjournal.in/india/rahul-gandhi-holds-massive-roadshow-in-jaipur-after-congress-panchayat-poll-victory-party-eyes-2028-assembly-elections",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "rajasthan-congress"
  },
  {
    headline: "Ahead of polls, UP announces Rs 20,000 aid scheme for three crore women",
    blurb: "The UP government announced the CM-Kamal scheme on December 11, with a first instalment of Rs 10,000 due before December 25 and a further Rs 10,000 for those who go on to take a business loan, Scroll reports. SP chief Akhilesh Yadav called it a debt trap. Scroll puts the estimated cost at Rs 60,000 crore.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097709/ahead-of-polls-up-announces-rs-20000-aid-scheme-for-three-crore-women",
    category: "states",
    lean: "left",
    date: "2026-12-12",
    topic: "up-cm-kamal"
  },
  {
    headline: "Uttar Pradesh Assembly Polls 2027: CM Yogi Adityanath announces CM KAMAL Yojana, Rs 10,000 assistance for 3 crore women",
    blurb: "Chief Minister Yogi Adityanath announced the scheme in the Assembly on December 11, Organiser reports. It offers Rs 10,000 in initial help to three crore women in the first phase and interest-free, collateral-free loans of Rs 5 lakh to Rs 10 lakh for eligible women. Enrolment runs from December 14 to 22.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/12/432088/bharat/uttar-pradesh/uttar-pradesh-assembly-polls-2027-cm-yogi-adityanath-announces-cm-kamal-yojana-rs-10000-assistance-for-3-crore-women/",
    category: "states",
    lean: "right",
    date: "2026-12-12",
    topic: "up-cm-kamal"
  },
  {
    headline: "Eye on 48.4% women voters, Punjab CM Bhagwant Mann plans major pre-poll announcement",
    blurb: "Chief Minister Bhagwant Mann said on December 12 that his government will make a major announcement for women on Monday, The Tribune reports. It did not say what it will be. The paper's sources say another cash transfer is unlikely, and it places the move in the run-up to the 2027 Assembly elections.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/punjab/48-4-of-punjabs-voters-are-women-cm-mann-to-announce-major-initiative-for-daughters-sisters-and-mothers-ahead-of-elections/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "punjab-women"
  },
  {
    headline: "Custodial death of Ex-Punjab Minister Laljit Singh Bhullar: BJP demands CBI probe",
    blurb: "The BJP has asked for a CBI inquiry into the death of former Punjab minister and AAP MLA Laljit Singh Bhullar in Amritsar Central Jail, where he was in judicial custody, Organiser reports. BJP spokesperson Gaurav Bhatia called the circumstances suspicious. The Punjab government has ordered a judicial inquiry by a sitting judge, the report says, citing ANI.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/12/432062/politics/custodial-death-of-ex-punjab-minister-laljit-singh-bhullar-bjp-demands-cbi-probe/",
    category: "states",
    lean: "right",
    date: "2026-12-12",
    topic: "bhullar-death"
  },
  {
    headline: "Social media visibility should not become career ambition, says CJI Surya Kant",
    blurb: "Chief Justice of India Surya Kant, speaking virtually at the NUJS convocation in Kolkata, cautioned young professionals against making online popularity a career goal, PTI reports via ThePrint. He said a large following cannot replace preparation before a court.",
    source: "ThePrint",
    url: "https://theprint.in/india/social-media-visibility-should-not-become-career-ambition-says-cji-surya-kant/3124729/",
    category: "courts",
    lean: "center",
    date: "2026-12-12",
    topic: "cji"
  },
  {
    headline: "President Murmu gives assent to Delimitation Bills linked to women's reservation",
    blurb: "President Droupadi Murmu gave assent on December 12 to the delimitation law and two related bills, and the Centre issued the gazette the same day, IANS reports. Every state and UT gets 50% more Lok Sabha seats, state shares stay fixed until 2051, and the government expects the 33% women's quota to apply at the 2029 Lok Sabha election. A Delimitation Commission is to be notified later this month.",
    source: "IANS",
    url: "https://ianslive.in/president-murmu-clears-womens-quota-laws--20261212180548",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "UP Assembly ratifies the delimitation amendment as SP walks out; one SP MLA votes in favour",
    blurb: "The resolution moved by Chief Minister Yogi Adityanath passed by voice vote on December 12 amid opposition protests, Deccan Herald reports. SP members walked out before the vote, but SP MLA Swami Omvesh defied the party line and backed it. Under the change, UP's Assembly would grow from 403 to 605 seats and its Lok Sabha seats from 80 to 120.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/uttar-pradesh/sp-mla-votes-in-favour-as-uttar-pradesh-assembly-ratifies-delimitation-bill-amid-opposition-protests-4251864",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "BJP youth wing protests outside Congress headquarters over the 'Jinnah' remark",
    blurb: "The Bharatiya Janata Yuva Morcha protested in New Delhi on December 12 and demanded an apology from Rahul Gandhi over Congress leader Rajendra Pal Gautam's reference to Muhammad Ali Jinnah at the Mathura rally, PTI reports via ThePrint. Congress has called the remark 'most unfortunate' and distanced itself, and Gautam has apologised, calling it a slip of the tongue.",
    source: "ThePrint",
    url: "https://theprint.in/india/bjp-youth-wing-stages-protest-outside-congress-headquarters-over-jinnah-remark/3124748",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "mathura"
  },
  {
    headline: "India-Canada CEPA Nears Finalisation: PM Modi sets $70bn trade target as Ottawa signals New Delhi as \"trusted partner\"",
    blurb: "Speaking to the diaspora in Toronto, Prime Minister Narendra Modi said the Comprehensive Economic Partnership Agreement was being given its final shape and set a target of CAD 70 billion in trade by 2030, Organiser reports. It says the Modi-Carney meeting in Ottawa is expected to announce the conclusion of negotiations, and India's High Commissioner said formal signing could come next year.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/12/432110/world/india-canada-cepa-nears-finalisation-pm-modi-sets-70bn-trade-target-as-ottawa-signals-new-delhi-as-trusted-partner/",
    category: "world",
    lean: "right",
    date: "2026-12-12",
    topic: "modi-canada"
  },
  {
    headline: "Karnataka will honour Tamil Nadu water commitment, says Shivakumar amid Mekedatu row",
    blurb: "Chief Minister DK Shivakumar said in Belagavi on December 12 that Karnataka will honour the court-mandated release of 177 TMC of Cauvery water to Tamil Nadu, National Herald reports. He called the proposed Mekedatu project a balancing reservoir and accused Union Minister HD Kumaraswamy of misleading people about it. Kumaraswamy had said the Chief Minister's remarks strengthened Tamil Nadu's case.",
    source: "National Herald",
    url: "https://nationalheraldindia.com/national/karnataka-will-honour-tamil-nadu-water-commitment-says-shivakumar-amid-mekedatu-row",
    category: "states",
    lean: "left",
    date: "2026-12-12",
    topic: "mekedatu"
  },
  {
    headline: "Rupee in Rs 90-92 per dollar range by FY27 end, no more policy hike likely this fiscal: SBI",
    blurb: "A report by SBI's Economic Research Department expects the rupee to be in the Rs 90-92 range by the end of FY27 and the RBI to pause rate hikes until then, IANS reports. It projects average consumer inflation of 5.3% for FY27. These are forecasts by the bank's researchers.",
    source: "IANS",
    url: "https://ianslive.in/rupee-in-rs-90-92-per-dollar-range-by-fy27-end-no-more-policy-hike-likely-this-fiscal-sbi--20261212092003",
    category: "economy",
    lean: "center",
    date: "2026-12-12",
    topic: "rupee"
  },
  {
    headline: "Goa Assembly ratifies the delimitation amendment amid opposition protests",
    blurb: "Goa's Assembly approved the 132nd Amendment late on December 11, ThePrint's Hindi service reports. Chief Minister Pramod Sawant moved the resolution and said it would make women's reservation in Parliament and assemblies possible. Leader of the Opposition Yuri Alemao opposed the planned delimitation, and Goa Forward's Vijay Sardesai said the Centre had pushed the state to approve the bill without enough deliberation.",
    source: "ThePrint Hindi",
    url: "https://hindi.theprint.in/india/goa-assembly-approves-constitution-132nd-amendment-bill/1080324/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "Rahul Gandhi heads to Jaipur for a roadshow and party training camp; Priyanka's visit is called off",
    blurb: "Priyanka Gandhi Vadra's visit on December 12 was cancelled at the last minute with no reason given, leaving Rahul Gandhi to travel alone, IANS reports via The Hans India. He was due to hold an open-jeep roadshow from Jaipur airport and then attend a training camp for Congress national secretaries. Congress general secretary KC Venugopal predicted the party would win the coming Uttar Pradesh and Punjab elections.",
    source: "Hans India",
    url: "https://www.thehansindia.com/news/national/priyankas-jaipur-visit-cancelled-at-last-minute-lop-rahul-gandhi-to-hold-roadshow-alone-1150820",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "rajasthan-congress"
  },
  {
    headline: "Madhya Pradesh Congress MLAs protest outside Lok Bhavan after being stopped from meeting the Governor",
    blurb: "Congress MLAs held a sit-in in Bhopal on December 12, saying barricades stopped them from meeting Governor Mangubhai Patel to seek a special session on their no-confidence motion, PTI reports via Deccan Herald. The motion against the Mohan Yadav government was declared defeated by voice vote on Thursday night. Marshals evicted the MLAs from their protest inside the Assembly on Friday evening.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/madhya-pradesh/congress-mlas-barred-from-meeting-mp-governor-stage-protest-outside-lok-bhavan-4251626",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "mp-noconfidence"
  },
  {
    headline: "DMK to hold statewide public meetings today to explain delimitation vote",
    blurb: "The DMK planned public meetings in district headquarters and major towns on December 12 and 13, News Today reports. Party chief MK Stalin told cadres the DMK backed the amendment only after the Centre accepted a uniform 50% seat increase and kept Tamil Nadu's 7.18% share, taking the state from 39 to 59 Lok Sabha seats. The meetings are meant to answer criticism from Congress and the ruling TVK.",
    source: "News Today",
    url: "https://newstodaynet.com/2026/12/12/dmk-to-hold-statewide-public-meetings-today-to-explain-delimitation-vote/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "Modi and Carney to hold trade talks in Ottawa, with a trade pact on the agenda",
    blurb: "IANS reports that Prime Ministers Narendra Modi and Mark Carney are due to meet in Ottawa at 1:30 am IST on December 13, aiming to conclude a Comprehensive Economic Partnership Agreement and widen cooperation in energy, defence, security and technology. The two sides want to raise trade to C$70 billion by 2030, and foreign interference in Canada is also on the agenda.",
    source: "IANS",
    url: "https://ianslive.in/modi-carney-to-hold-trade-talks-in-ottawa-today--20261212095703",
    category: "world",
    lean: "center",
    date: "2026-12-12",
    topic: "modi-canada"
  },
  {
    headline: "ECI Says It Can Clear Bengal's Excluded Voter Appeals by December 31, 2028. They May Miss Elections Until Then.",
    blurb: "The Wire reports that the Election Commission told the Supreme Court, in a note filed on December 10, that it plans to dispose of appeals by voters left off Bengal's revised rolls by the end of 2028. The note, as The Wire reports it, shows about 22.3 lakh appeals pending and does not say what happens to those voters if elections come first.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/eci-says-it-can-clear-bengals-excluded-voter-appeals-by-december-31-2028-they-may-miss-elections-until-then",
    category: "courts",
    lean: "left",
    date: "2026-12-11",
    topic: "bengal-sir"
  },
  {
    headline: "India, ADB Sign $366.1 Million Loan Agreements For Development Projects In Karnataka, Nagaland And Sikkim",
    blurb: "The Centre and the Asian Development Bank signed three loans on December 11, Swarajya reports: $183.53 million for higher education in Karnataka, $92.1 million for urban infrastructure in Nagaland and $90.47 million for roads and bridges in Sikkim.",
    source: "Swarajya",
    url: "https://swarajyamag.com/economy/india-adb-sign-3661-million-loan-agreements-for-development-projects-in-karnataka-nagaland-and-sikkim",
    category: "economy",
    lean: "right",
    date: "2026-12-11",
    topic: "adb-loans"
  },
  {
    headline: "Activists march for the Noida DM's removal after the Allahabad HC quashes a journalist's NSA detention",
    blurb: "Activists marched in Delhi on December 11 demanding that Noida District Magistrate Medha Roopam resign, National Herald reports. A day earlier the Allahabad High Court had quashed journalist Satyam Verma's detention under the National Security Act, ordered Rs 10 lakh compensation to be recovered from responsible officials, and directed that her NSA powers be withdrawn. In an earlier related case, the Supreme Court has stayed adverse remarks against her.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/noida-protest-medha-roopam-resignation-satyam-verma-akriti-chaudhary-nsa",
    category: "courts",
    lean: "left",
    date: "2026-12-11",
    topic: "noida-nsa"
  },
  {
    headline: "Supreme Court asks the ASI to inspect the dargah on Thiruparankundram Hill, bars animal sacrifice",
    blurb: "A bench of Justices Aravind Kumar and Vipul Pancholi directed the Archaeological Survey of India to inspect the Sikandar Badushah Dargah near Madurai and report in a sealed cover, OpIndia reports. The December 10 order also barred animal sacrifice, non-vegetarian food on the route up the hill and flag hoisting at a disputed spot during the dargah's festival, and said allowing the festivities does not recognise any disputed rights.",
    source: "OpIndia",
    url: "https://www.opindia.com/2026/12/supreme-court-sikandar-badushah-dargah-thiruparankundram-hill-asi-report/",
    category: "courts",
    lean: "right",
    date: "2026-12-11",
    topic: "thiruparankundram"
  },
  {
    headline: "BJP youth wing calls nationwide protest over Congress leader's 'Jinnah' mention at Mathura rally",
    blurb: "The Bharatiya Janata Yuva Morcha announced protests outside Congress offices on December 12 and wants a response from Rahul Gandhi, PTI reports via ThePrint. Congress UP in-charge Rajendra Pal Gautam had named Muhammad Ali Jinnah alongside Mahatma Gandhi and Jawaharlal Nehru. Congress called the remark 'most unfortunate' and distanced itself, and Gautam apologised, calling it a slip of the tongue.",
    source: "ThePrint",
    url: "https://theprint.in/india/bjym-to-wage-nationwide-protest-against-congress-leaders-jinnah-remark/3124384/",
    category: "national",
    lean: "center",
    date: "2026-12-11",
    topic: "mathura"
  }
];
