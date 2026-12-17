// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 17 December 2026
// ============================================================

const STORIES = [
  {
    headline: "Madras HC Warns Tamil Nadu of President's Rule, CRPF Deployment Over Delayed Land Eviction",
    blurb: "The Wire reports that Justice V. Lakshminarayanan warned on 17 December that he could look to Article 356 and order in the CRPF if police do not enforce a decades-old decree on about 6.5 acres in Kolathur, Chennai. The state said it had demolished six houses, that 250 to 300 stand on the land, and asked for more time, which the judge refused.",
    source: "The Wire",
    url: "https://m.thewire.in/article/law/madras-hc-warns-tamil-nadu-of-presidents-rule-crpf-deployment-over-delayed-land-eviction",
    category: "states",
    lean: "left",
    date: "2026-12-17",
    topic: "madras-hc-eviction"
  },
  {
    headline: "Madras High Court warns Tamil Nadu of President’s Rule, threatens CRPF deployment over failure to enforce court order",
    blurb: "The Pioneer adds that the judge cited Articles 256 and 356, and summoned a city civil court judge because a stay order shown on the eCourts portal was missing from the physical file. The decree holder's counsel said only 4,400 square feet had been recovered. The matter was listed again for 18 December.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/law-justice/madras-high-court-warns-tamil-nadu-of-presidents-rule-threatens-crpf-deployment-over-failure-to-enforce-court-order",
    category: "states",
    lean: "right",
    date: "2026-12-17",
    topic: "madras-hc-eviction"
  },
  {
    headline: "Supreme Court bans construction across Ganga floodplains, tells states to remove illegal structures",
    blurb: "Business Today reports that the court barred construction in the active, 25-year and 100-year floodplain zones of the Ganga and its tributaries. The 11 basin states must identify and remove unauthorised buildings, using satellite monitoring, and report on compliance.",
    source: "Business Today",
    url: "https://www.businesstoday.in/india/story/supreme-court-bans-construction-across-ganga-floodplains-tells-states-to-remove-illegal-structures-574117-2026-12-17",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "ganga-floodplain"
  },
  {
    headline: "Maharashtra SIR Deadlines Extended, ECI Tells Supreme Court",
    blurb: "LiveLaw reports that the Election Commission moved Maharashtra's enumeration form deadline to 31 December, with the final roll due on 31 January. A petitioner said about 2.07 crore names had been dropped as absent, shifted, dead or duplicate and only about 71,000 had applied to return. The court said it would consider further extensions if needed.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/supreme-court-maharashtra-sir-time-to-file-enumeration-forms-extended-logical-discrepancy-asdd-voters-further-extension-sought-563028",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "maharashtra-sir"
  },
  {
    headline: "Is Raising Tribal Issues ‘Naxalism’, Ask Protesters After Chhattisgarh CM’s ‘Dimagi Naxal’ Remark",
    blurb: "The Wire reports protest organisers' answer to the Chief Minister: a Sarv Adivasi Samaj leader asked how raising community problems makes them Naxals, condemned the vandalism and blamed outsiders for it. He said the group will give a government committee one month before the next phase of its agitation.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/is-raising-tribal-issues-naxalism-ask-protesters-after-chhattisgarh-cms-dimagi-naxal-remark",
    category: "states",
    lean: "left",
    date: "2026-12-17",
    topic: "chhattisgarh-assembly-breach"
  },
  {
    headline: "\"Keen to have alliance with Samajwadi to defeat BJP in UP\": Venugopal on seat-sharing talks with SP",
    blurb: "An ANI report on India Gazette quotes Congress general secretary K C Venugopal saying the party wants the alliance, and UP in-charge Rajendra Pal Gautam saying talks between top leaders are under way. The Congress is also inviting ticket applications for all 403 seats from 18 to 24 December. No seat deal had been announced.",
    source: "India Gazette",
    url: "https://www.indiagazette.com/news/279509448/keen-to-have-alliance-with-samajwadi-to-defeat-bjp-in-up-venugopal-on-seat-sharing-talks-with-sp",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "sp-congress-up"
  },
  {
    headline: "Sanjay Nishad withdraws agitation after UP govt's decision to form panel to review demands",
    blurb: "An IANS report on TenNews says Nishad called off the protest on 17 December after a BJP MLA and a state minister met him and the government promised a committee to examine the community's demands, including legal questions. Nishad says the withdrawal is temporary and his campaign for reservation will continue.",
    source: "TenNews",
    url: "https://tennews.in/sanjay-nishad-withdraws-agitation-after-up-govts-decision-to-form-panel-to-review-demands/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "up-nishad-protest"
  },
  {
    headline: "Maharashtra: Congress Leaders Seek Sharad Pawar's NCP (SP) Expulsion From MVA Over Delimitation Bill Stand",
    blurb: "Free Press Journal reports that a Congress committee meeting in Nagpur unanimously resolved on 17 December to seek NCP (SP)'s removal from the Maha Vikas Aghadi for backing the delimitation amendment. The resolution goes to the AICC, and no final decision has been taken. The report carries no response from NCP (SP) to the resolution.",
    source: "Free Press Journal",
    url: "https://www.freepressjournal.in/mumbai/maharashtra-congress-leaders-seek-sharad-pawars-ncp-sp-expulsion-from-mva-over-delimitation-bill-stand",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "mva-ncp-split"
  },
  {
    headline: "Mohali Congress Chief's Murder Revives Militancy Era Fears, Puts AAP, BJP in the Dock Ahead of Polls",
    blurb: "The Wire looks at the political fallout of Kamal Kishore Sharma's killing. The Congress and Akali Dal blame the state government, AAP points at the BJP-run Centre, and analysts quoted by the outlet link it to worries about gang violence before the Punjab election. No motive has been established.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/mohali-congress-chiefs-murder-revives-militancy-era-fears-puts-aap-bjp-in-the-dock-ahead-of-polls",
    category: "states",
    lean: "left",
    date: "2026-12-17",
    topic: "kamal-kishore-killing"
  },
  {
    headline: "Shooters in Punjab Congress leader's murder identified: SSP",
    blurb: "Daijiworld reports that the Mohali police chief says those involved have been identified and will be caught soon. He rejected the Congress allegation that earlier threats were ignored, saying police had received no official threat information from any state or central agency.",
    source: "Daijiworld",
    url: "https://daijiworld.com/news/newsDisplay?newsID=1338212",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "kamal-kishore-killing"
  },
  {
    headline: "Rupee slides further despite India-EU trade deal optimism",
    blurb: "National Herald reports that the rupee closed at 92.2925 to the dollar on 17 December, down about 20 paise, its second straight fall. It cites higher crude oil prices, a stronger dollar and company demand for dollars.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/business/rupee-falls-against-dollar-crude-oil-prices-december-17-2026",
    category: "economy",
    lean: "left",
    date: "2026-12-17",
    topic: "rupee"
  },
  {
    headline: "‘Honest govt or govt of thieves?’: Priyanka asks UP voters to choose",
    blurb: "National Herald reports on Priyanka Gandhi Vadra's speech at the Saharanpur rally. She criticised the Centre over prices and the proposed US trade deal, and made allegations about exam paper leaks, adulterated fertiliser and voter list deletions.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/priyanka-gandhi-saharanpur-rally-bjp-rahul-gandhi-uttar-pradesh-assembly-election",
    category: "states",
    lean: "left",
    date: "2026-12-17",
    topic: "congress-saharanpur"
  },
  {
    headline: "SC offers interim protection to journalists booked under SC/ST Act on Delhi Police ACP’s complaint",
    blurb: "Newslaundry reports that the Supreme Court on 17 December barred coercive action until 4 January and asked the Delhi High Court to hear the plea for interim relief. One of the journalists calls the FIR retaliation for her own complaint against the officer; a police report disputes her account. The court has not ruled on either claim.",
    source: "Newslaundry",
    url: "https://newslaundry.com/2026/12/17/sc-offers-interim-protection-to-journalists-booked-under-scst-act-on-delhi-police-acps-complaint",
    category: "courts",
    lean: "left",
    date: "2026-12-17",
    topic: "journalists-scst-fir"
  },
  {
    headline: "Yogi Under Pressure? Sanjay Nishad Reminds Adityanath Of His Unfulfilled 'Nishad Reservation' Promise",
    blurb: "Outlook reports that UP Fisheries Minister and Nishad Party chief Sanjay Nishad skipped the 17 December Cabinet meeting, citing health, as community members marched for Scheduled Caste status. Police barricaded the route to the Assembly and detained several supporters. Nishad had said a day earlier, after meeting the Chief Minister, that his party remains in the NDA.",
    source: "Outlook",
    url: "https://www.outlookindia.com/elections/up-assembly-elections-sanjay-nishad-sc-statusprotest-march-akhilesh-yadav-nda",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "up-nishad-protest"
  },
  {
    headline: "UP minister leads protests against own government demanding SC reservation for Nishad community",
    blurb: "Scroll reports that protesters clashed with police while trying to cross barricades towards the Assembly. Nishad and his son accused police of stopping them from raising the issue, and the son said several party workers were put under house arrest beforehand. Officials asked for two days to study the party's documents, and SP chief Akhilesh Yadav backed the protesters.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097814/up-minister-leads-protests-against-own-government-demanding-sc-reservation-for-nishad-community",
    category: "states",
    lean: "left",
    date: "2026-12-17",
    topic: "up-nishad-protest"
  },
  {
    headline: "UP govt presents 2nd supplementary budget; special focus on women's welfare, farmers (Lead)",
    blurb: "IANS reports that Finance Minister Suresh Khanna tabled a second supplementary budget of Rs 80,446.96 crore on 17 December. The largest share, Rs 60,325 crore, is for the CM Kamal Yojana, and Rs 12,500 crore goes to the Kisan Kalyan Yojana.",
    source: "Social News XYZ",
    url: "https://www.socialnews.xyz/2026/12/17/up-govt-presents-second-supplementary-budget-special-focus-on-womens-welfare-farmers-lead",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "up-supplementary-budget"
  },
  {
    headline: "BSP Candidate List: Mayawati's Party Releases Second List For UP Elections 2027",
    blurb: "Oneindia reports that the BSP named a second batch of 25 candidates for the 2027 Uttar Pradesh election on 17 December, taking its declared seats to 50. Mayawati says the party will contest on its own, without an alliance.",
    source: "Oneindia",
    url: "https://www.oneindia.com/india/bsp-candidate-list-mayawatis-party-releases-second-list-for-up-elections-2027-8291921.html",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "up-bsp-candidates"
  },
  {
    headline: "BJP stages protest on first day of Jharkhand Assembly's Winter Session; raises jobs, recruitment issues",
    blurb: "IANS reports that BJP legislators protested outside the Assembly as the winter session opened on 17 December. They accused the Hemant Soren government of breaking promises to job aspirants and demanded a CBI inquiry into recruitment matters, and also raised paddy payments and law and order.",
    source: "Social News XYZ",
    url: "https://www.socialnews.xyz/2026/12/17/bjp-stages-protest-on-first-day-of-jharkhand-assemblys-winter-session-raises-jobs-recruitment-issues/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "jharkhand-winter-session"
  },
  {
    headline: "Post-Assembly unrest, Chhattisgarh govt grants district collectors NSA detention powers for 3 months",
    blurb: "PTI's report in Deccan Herald says district magistrates in all 33 districts have been authorised to order preventive detention under the National Security Act from 1 January to 31 March 2027. The Home Department notification cites reports of possible threats to communal harmony and law and order.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/chhattisgarh/post-assembly-unrest-chhattisgarh-govt-grants-district-collectors-nsa-detention-powers-for-3-months-4257212",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "chhattisgarh-assembly-breach"
  },
  {
    headline: "India-US trade deal negotiated in an absolutely friendly, cordial atmosphere: Goyal",
    blurb: "Speaking in Brussels, Commerce Minister Piyush Goyal rejected reports that the India-US talks had come close to collapse, PTI reports via ThePrint. He said GM crops and dairy were protected, and that farm goods India already imports were given quotas or a margin of preference.",
    source: "ThePrint",
    url: "https://theprint.in/economy/india-us-trade-deal-negotiated-in-an-absolutely-friendly-cordial-atmosphere-goyal/3129398/",
    category: "economy",
    lean: "center",
    date: "2026-12-17",
    topic: "india-us-trade"
  },
  {
    headline: "West Bengal says will review security threat to Abhishek Banerjee; Supreme Court asks Calcutta HC to reconsider Banerjee's plea",
    blurb: "Bar and Bench reports that the Supreme Court revived Banerjee's petition in the Calcutta High Court, to be listed on 21 December, after the state said it would reassess the threat to him within two days. The top court did not decide the merits of the cut in his security.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/litigation/west-bengal-says-will-review-security-threat-to-abhishek-banerjee-supreme-court-asks-calcutta-hc-to-reconsider-banerjees-plea",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "tmc-convoy"
  },
  {
    headline: "Darjeeling Bandh: Calcutta High Court Directs State To Ensure Uninterrupted Movement Of Tourists, Functioning Of Essential Services",
    blurb: "LiveLaw reports that a division bench told the West Bengal government to see that a declared indefinite shutdown in Darjeeling did not disrupt tourists, residents, transport or essential services. The case is a public interest petition, returnable on 21 December.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/high-court/calcutta-high-court/darjeeling-bandh-calcutta-high-court-directs-state-to-ensure-uninterrupted-movement-of-tourists-functioning-of-essential-services-562979",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "darjeeling-bandh"
  },
  {
    headline: "Bikramaditya Rai lifts indefinite bandh in Darj, admitted to hosp",
    blurb: "Millennium Post reports that Bikramaditya Rai, on hunger strike for Gorkhaland, called off the indefinite bandh on the evening of its first day, 16 December. He cited the High Court's direction and requests to spare the tourist season, and said the call had been meant to make the MP and MLAs accountable.",
    source: "Millennium Post",
    url: "https://www.millenniumpost.in/bengal/bikramaditya-rai-lifts-indefinite-bandh-in-darj-admitted-to-hosp-687220",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "darjeeling-bandh"
  },
  {
    headline: "SC Collegium recommends appointment of advocates, judicial officers as judges of 8 HCs",
    blurb: "PTI reports via ThePrint that the Collegium headed by Chief Justice Surya Kant recommended new judges for eight High Courts, including 15 advocates for Allahabad, seven for Delhi, and seven advocates and three judicial officers for Punjab and Haryana. These are recommendations, not yet appointments.",
    source: "ThePrint",
    url: "https://theprint.in/india/sc-collegium-recommends-appointment-of-advocates-judicial-officers-as-judges-of-8-hcs/3129484/",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "hc-judge-appointments"
  },
  {
    headline: "Raj local polls: Cong sweeps Kota District Council, secures 17 of 22 seats",
    blurb: "IANS reports that in Kota district, Congress had won 17 of the 22 district council wards declared and the BJP five, out of 25 wards in all. Congress was also ahead of the BJP in the Khairabad and Chechat panchayat samitis.",
    source: "Social News XYZ",
    url: "https://www.socialnews.xyz/2026/12/17/raj-local-polls-cong-sweeps-kota-district-council-secures-17-of-22-seats/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "rajasthan-panchayat-polls"
  },
  {
    headline: "One killed as fire breaks out in Kolkata building housing Bengal CEO's office; 5 rescued (Lead)",
    blurb: "A fire on the morning of 17 December hit the 12-storey Shipping Corporation building on Strand Road, which also houses the state's Chief Electoral Officer. IANS reports one death, confirmed by hospital officials, and five people rescued. Officials said no EVMs are kept there but important documents are. The fire minister said a short circuit was possible and a forensic inquiry would establish the cause.",
    source: "Social News XYZ",
    url: "https://www.socialnews.xyz/2026/12/17/one-killed-as-fire-breaks-out-in-kolkata-building-housing-bengal-ceos-office-5-rescued-lead",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "kolkata-ceo-office-fire"
  },
  {
    headline: "TMC MP Alleges Evidence Destruction Following Kolkata Office Fire",
    blurb: "Trinamool MP Abhishek Banerjee alleged that the fire reportedly destroyed electoral records and digital evidence, and called it an administrative failure of the state government. An Additional Chief Electoral Officer said officials were awaiting fire brigade clearance before assessing the damage.",
    source: "Asianet Newsable",
    url: "https://newsable.asianetnews.com/india/tmc-mp-alleges-evidence-destruction-following-kolkata-office-fire-articleshow-i6ckfgc",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "kolkata-ceo-office-fire"
  },
  {
    headline: "ED raids nine locations in Kerala over alleged fraud linked to proposed Messi visit",
    blurb: "The Enforcement Directorate searched nine places on 17 December in a money laundering case over the plan to bring Lionel Messi to Kerala, National Herald reports. They included the office of Reporter Broadcasting Corporation and the home of former sports minister V Abdurahiman. The agency is examining sponsorship money, foreign remittances and the handover of a Kochi stadium; none of the allegations has been proved.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/enforcement-directorate-raids-nine-locations-in-kerala-over-alleged-fraud-linked-to-proposed-messi-visit",
    category: "states",
    lean: "left",
    date: "2026-12-17",
    topic: "messi-kerala-ed"
  },
  {
    headline: "CPI(M) in Keralam opposes ED search at locations linked to Abdurahiman",
    blurb: "CPI(M) state secretary M V Govindan called the allegation over the cancelled football event politically motivated and said the party would oppose the Enforcement Directorate's move legally and politically, PTI reports.",
    source: "ThePrint",
    url: "https://theprint.in/india/cpim-in-keralam-opposes-ed-search-at-locations-linked-to-abdurahiman/3129142",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "messi-kerala-ed"
  },
  {
    headline: "\"Deeply worrisome\": India condemns attack on Chinese bulk carrier in Gulf of Aden; two Indians feared missing",
    blurb: "The foreign ministry condemned a 16 December strike by an unidentified projectile on the Chinese-flagged carrier off Djibouti, which sank. Shipping Minister Sarbananda Sonowal said 19 of 23 crew were rescued and four, including two Indians, were missing. The Indian Navy and the embassy are helping with the search.",
    source: "The Tribune",
    url: "https://tribuneindia.com/news/commercial-shipping-attacks/deeply-worrisome-india-condemns-attack-on-chinese-bulk-carrier-in-gulf-of-aden-two-indians-feared-missing",
    category: "defence",
    lean: "center",
    date: "2026-12-17",
    topic: "gulf-of-aden-attack"
  },
  {
    headline: "Rahul says Trump has Modi’s ‘janampatri’, claims US trade deal signed under pressure",
    blurb: "At the Congress rally in Saharanpur, Rahul Gandhi alleged that Prime Minister Modi accepted the trade deal under pressure from US President Donald Trump and is holding back details until after elections. He claimed the deal would hurt farmers and small traders.",
    source: "The Federal",
    url: "https://thefederal.com/elections-2027/rahul-says-trump-has-modis-janampatri-claims-us-fta-signed-under-pressure-266495",
    category: "national",
    lean: "center",
    date: "2026-12-17",
    topic: "congress-saharanpur"
  },
  {
    headline: "Kamal Kishore murder: Gangwar angle emerges; Spain-based gangster claims responsibility, Nayagaon house under scanner",
    blurb: "Social media posts in the names of foreign-based associates of the Lawrence Bishnoi gang claim the killing, and police are verifying whether they are genuine, The Tribune reports. A police official called a separate post by a Spain-based man vague and dubious. Sources link the shooting to a gang rivalry, which is not confirmed.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/chandigarh/kamal-kishore-murder-gangwar-angle-emerges-spain-based-gangster-claims-responsibility-nayagaon-house-under-scanner/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "kamal-kishore-killing"
  },
  {
    headline: "Raj Panchayat election results: Cong leads in Karauli with 77 seats; results declared for 177 of 194 wards",
    blurb: "Counting on 17 December covered the four districts that voted separately. In a partial Karauli count of panchayat samiti wards, IANS put Congress on 77, independents on 68, BJP on 24 and BSP on 7. These are not final figures.",
    source: "Punjab Kesari",
    url: "https://english.punjabkesari.com/india/karauli-panchayat-election-results-2026-congress-leads-with-77-seats-results-declared-for-177-of-194-wards",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "rajasthan-panchayat-polls"
  },
  {
    headline: "Supreme Court issues notices to Tamil Nadu Speaker, six MLAs on plea challenging acceptance of their resignations",
    blurb: "An AIADMK petition challenges a Madras High Court ruling that upheld the Speaker's acceptance of six resignations. The legislators were elected on AIADMK tickets and later joined the TVK. A bench led by the Chief Justice sought replies within three weeks.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/supreme-court-issues-notices-to-tamil-nadu-speaker-six-mlas-on-plea-challenging-acceptance-of-their-resignations-4257666",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "tn-mla-resignations"
  },
  {
    headline: "Supreme Court Clarifies Powers Of State Human Rights Commissions : Can't Entertain Private Disputes; Recommendations Not Binding",
    blurb: "A two-judge bench held that the commissions may inquire into rights violations by private persons in some circumstances but cannot take up private disputes. Their recommendations do not bind, though they can approach a constitutional court if one is ignored.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/supreme-court-clarifies-powers-of-state-human-rights-commissions-cant-entertain-private-disputes-recommendations-not-binding-563011",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "shrc-powers"
  },
  {
    headline: "Defence Ministry Revises Financial Powers to Expedite Procurement",
    blurb: "Defence Minister Rajnath Singh released revised financial delegation rules that take effect on 21 December. The Secretary of Military Affairs can clear up to Rs 1,000 crore in areas such as ammunition and fuel.",
    source: "Asianet Newsable",
    url: "https://newsable.asianetnews.com/india/defence-ministry-revises-financial-powers-to-expedite-procurement-articleshow-17x1uz1",
    category: "defence",
    lean: "center",
    date: "2026-12-17",
    topic: "defence-financial-powers"
  },
  {
    headline: "Bengal Coal Mine Blast: Death Toll Rises to 33, Third Accused Arrested",
    blurb: "Citing PTI, Deccan Chronicle reports that more bodies have been located in the Chinakuri mine but retrieving them will take time, and officials put those still feared trapped at about 29. Other reports earlier on 17 December gave a toll of 18. Police arrested a third person named in the FIR, Rakesh Garai; others named in it are reported to be absconding.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/nation/current-affairs/bengal-coal-mine-blast-death-toll-rises-to-33-third-accused-arrested-2014756",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "asansol-mine-blast"
  },
  {
    headline: "Kamal Kishore murder: Police close in on shooters; had warned Congress leader, son of threat days before killing",
    blurb: "The Tribune reports that police have detained a person they describe as a close aide of the suspected attackers and are treating personal rivalry as the main suspected motive, while checking other theories. Police say Sharma and his son were warned days earlier. Congress leader K C Venugopal alleges police already knew he was being followed.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/chandigarh/kamal-kishore-murder-police-close-in-on-shooters-had-warned-congress-leader-son-of-threat-days-before-killing/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "kamal-kishore-killing"
  },
  {
    headline: "Tamil Nadu CM Vijay hands over SUVs to MLAs; DMK and Left decline",
    blurb: "The News Mill reports that Chief Minister C Joseph Vijay began handing official vehicles to the legislators willing to take them on 17 December. The government says they help MLAs reach rural areas; DMK and Left members declined, citing the state's debt, and Opposition Leader Udhayanidhi Stalin accused the government of hypocrisy.",
    source: "The News Mill",
    url: "https://thenewsmill.com/2026/12/tamil-nadu-cm-vijay-hands-over-suvs-to-mlas-dmk-and-left-decline/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "tn-mla-cars"
  },
  {
    headline: "SC declines AAP plea to bind rebels to party whip",
    blurb: "PTI's report in The Tribune says the Supreme Court would not order seven Rajya Sabha members who moved from AAP to the BJP to follow AAP's whip while their disqualification is pending. It asked the Rajya Sabha secretariat to reply to Sanjay Singh's plea and will take the matter up after that.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/punjab/sc-declines-aap-plea-to-bind-rebels-to-party-whip/",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "aap-rs-rebels"
  },
  {
    headline: "Rahul, Priyanka Gandhi to address joint Congress rally in UP today",
    blurb: "An IANS report in Siasat says Rahul Gandhi and Priyanka Gandhi Vadra are due to hold a rally in Saharanpur on 17 December as Congress prepares for the 2027 Assembly elections. State party chief Aradhna Misra Mona predicted a large turnout.",
    source: "Siasat",
    url: "https://www.siasat.com/rahul-priyanka-gandhi-to-address-joint-congress-rally-in-up-today-3602778/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "congress-saharanpur"
  },
  {
    headline: "Suvendu Adhikari Announces Rs 97 Lakh Compensation For Chinakuri Mine Blast Victims",
    blurb: "Outlook reports the package for each bereaved family combines Rs 77 lakh from Coal India and Rs 20 lakh from the state. With 18 bodies recovered and nearly 40 workers still feared trapped, the Chief Minister said the state would not object to a CBI probe.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/suvendu-adhikari-announces-rs-97-lakh-compensation-for-chinakuri-mine-blast-victims",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "asansol-mine-blast"
  },
  {
    headline: "CM Suvendu Adhikari rejects Akhilesh Yadav’s OBC quota claim",
    blurb: "The News Mill reports that the West Bengal Chief Minister's Office called Akhilesh Yadav's post \"fabricated and malicious\" and said a legal notice is being sent. It said the change follows the Calcutta High Court striking down classes added to the OBC list after 2010, and that a new OBC survey will run from 7 January to 31 March 2027.",
    source: "The News Mill",
    url: "https://thenewsmill.com/2026/12/cm-suvendu-adhikari-rejects-akhilesh-yadavs-obc-quota-claim/",
    category: "states",
    lean: "center",
    date: "2026-12-17",
    topic: "bengal-obc-quota"
  },
  {
    headline: "India, EU Sign Free Trade Deal",
    blurb: "The Wire reports that the pact signed in Brussels is not yet in force: it needs the European Parliament's approval and clearance from India's Union cabinet. It says India has kept dairy and cereals out of the concessions while cutting car tariffs under an annual quota, and notes that the two sides' headline percentages measure different things.",
    source: "The Wire",
    url: "https://m.thewire.in/article/trade/india-eu-sign-free-trade-deal",
    category: "world",
    lean: "left",
    date: "2026-12-17",
    topic: "india-eu-fta"
  },
  {
    headline: "India, Belgium elevate relations to strategic partnership; ink pacts on counter-terrorism, mobility",
    blurb: "PTI's report on ThePrint says Modi and Belgian Prime Minister Bart De Wever met in Brussels and that eight agreements followed, including a letter of intent for a joint working group on counter-terrorism. Talks on a migration and mobility pact were concluded, and Belgium joined the India-led Indo-Pacific Oceans Initiative.",
    source: "ThePrint",
    url: "https://theprint.in/world/india-belgium-elevate-relations-to-strategic-partnership-ink-pacts-on-counter-terrorism-mobility/3128864/",
    category: "world",
    lean: "center",
    date: "2026-12-17",
    topic: "india-belgium"
  },
  {
    headline: "TMC's Derek O'Brien Says FCRA Bill Won't Be Passed In Winter Session, Links It To Goa Polls",
    blurb: "A PTI report in ETV Bharat quotes the TMC MP predicting the foreign funding amendment will not pass in the session starting 21 December, which he links to BJP concern about Goa's elections. Opposition parties and Christian groups object to letting an authority take over assets of organisations that lose FCRA registration.",
    source: "ETV Bharat",
    url: "https://www.etvbharat.com/en/state/tmc-derek-o-brien-says-fcra-bill-wont-be-passed-in-winter-session-links-it-to-goa-polls-enn26121605500",
    category: "national",
    lean: "center",
    date: "2026-12-16",
    topic: "fcra-bill"
  },
  {
    headline: "Bengal speaker’s conduct is ‘unfortunate’, says HC in fresh challenge to LoP appointment",
    blurb: "Scroll reports that the Calcutta High Court made the remark on 15 December while hearing an MLA from Mamata Banerjee's TMC faction, who challenges Speaker Rathindra Bose's re-appointment of Ritabrata Banerjee as Leader of the Opposition. The court issued notice and has not decided the case.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097783/bengal-speakers-conduct-is-unfortunate-says-hc-in-fresh-challenge-to-lop-appointment",
    category: "courts",
    lean: "left",
    date: "2026-12-16",
    topic: "bengal-lop"
  },
  {
    headline: "Suvendu announces education reforms, says students will get tabs instead of mobiles",
    blurb: "West Bengal Chief Minister Suvendu Adhikari said students will be given tablets in place of mobile phones, at an added cost of Rs 400 crore, and announced bicycles from class 8. He also alleged irregularities under the previous Trinamool government.",
    source: "ThePrint",
    url: "https://theprint.in/india/suvendu-announces-education-reforms-says-students-will-get-tabs-instead-of-mobiles/3128392/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "bengal-education-reforms"
  },
  {
    headline: "Amit Shah, SAD chief Sukhbir Badal discuss seat-sharing for Punjab Assembly polls",
    blurb: "The Tribune reports that the two met for nearly two hours in New Delhi on 16 December about the 2027 Punjab election. It says the BJP may settle for 40 to 50 seats, against the 23 it traditionally contested with the Akalis, with a formal announcement likely only after the BJP National Executive meets on 19 and 20 December.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/amit-shah-sad-chief-sukhbir-badal-discuss-seat-sharing-for-punjab-assembly-polls/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "punjab-bjp-sad"
  },
  {
    headline: "‘Blueprint to re-colonise India’: Samyukt Kisan Morcha sees threat to farmers in India-US trade deal",
    blurb: "PTI's report on ThePrint says the farmers' umbrella group rejected the interim deal, alleging the government gave in to US pressure and that cheaper American cotton, apples and animal-feed grain could depress domestic prices. It also wants a legal guarantee of minimum support price and will decide its agitation plan on 20 December.",
    source: "ThePrint",
    url: "https://theprint.in/india/blueprint-to-re-colonise-india-samyukt-kisan-morcha-sees-threat-to-farmers-in-india-us-trade-deal/3128734/",
    category: "economy",
    lean: "center",
    date: "2026-12-16",
    topic: "india-us-trade"
  },
  {
    headline: "Plea In Supreme Court Seeks Verification Of 80 Lakh Suspected Duplicate Entries In Uttar Pradesh Draft Voter List",
    blurb: "LiveLaw reports that activist Sandeep Pandey's petition cites a study claiming about 80 lakh entries in the draft roll fall into groups with similar details, and asks for confirmed duplicates to be removed before the final roll on 4 January. It notes the state's Chief Electoral Officer has said far fewer may prove to be actual duplicates. These are claims yet to be tested in court.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/plea-in-supreme-court-seeks-verification-of-80-lakh-suspected-duplicate-entries-in-uttar-pradesh-draft-voter-list-562763",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "up-voter-rolls"
  },
  {
    headline: "SC says RCI qualified special educators don't need to clear general TET for appointment",
    blurb: "PTI's report on ThePrint says a bench of Justices Dipankar Datta and Sheel Nagu held that qualifications prescribed by the Rehabilitation Council of India are enough to appoint special educators for children with disabilities, and that the general Teacher Eligibility Test cannot be added as a requirement. The directions apply to all states and Union Territories, though those with a different legal framework may ask for clarification.",
    source: "ThePrint",
    url: "https://theprint.in/india/sc-says-rci-qualified-special-educators-dont-need-to-clear-general-tet-for-appointment/3128008/",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "special-educators-tet"
  },
  {
    headline: "Madras HC grants bail to TVK MLA Arul Vignesh in sexual harassment case",
    blurb: "The News Minute reports that the High Court gave conditional bail to the ruling party's Kallakurichi MLA, who was arrested on November 27 on a complaint by a woman IAS officer. He must stay in Tiruppur district for eight weeks and not contact her, and a special investigation team is to file its final report by December 22. These are accusations; no court has ruled on them.",
    source: "The News Minute",
    url: "https://www.thenewsminute.com/tamil-nadu/madras-hc-grants-bail-to-tvk-mla-arul-vignesh-in-sexual-harassment-case",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "tvk-mla-bail"
  },
  {
    headline: "Bill to regulate clinical establishments passed in Maharashtra assembly",
    blurb: "PTI's report on ThePrint says the Assembly passed a bill on registering and regulating nursing homes, maternity homes and day care centres, which Health Minister Prakash Abitkar said protects patients' rights. Congress MLA Amin Patel and the Samajwadi Party's Raees Shaikh argued it has gaps, including on treatment rates and grievance redress.",
    source: "ThePrint",
    url: "https://theprint.in/india/bill-to-regulate-clinical-establishments-passed-in-maharashtra-assembly/3128656/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "maharashtra-clinical-bill"
  },
  {
    headline: "Maharashtra Introduces Bill To Curb Harassment By Microfinance Firms, Proposes Up To 10 Years' Jail",
    blurb: "ETV Bharat reports that a bill introduced in the Assembly would bar lenders and recovery agents from threats, assault, entering homes or seizing livelihood assets, and require lenders to register. Illegal recovery could draw up to 10 years in jail. It has been introduced, not passed.",
    source: "ETV Bharat",
    url: "https://www.etvbharat.com/en/state/maharashtra-introduces-bill-to-curb-harassment-by-microfinance-firms-proposes-up-to-10-years-jail-enn26121609116",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "maharashtra-microfinance-bill"
  },
  {
    headline: "Kerala Cabinet approves comprehensive development package for Attappady",
    blurb: "UNI reports that Chief Minister V D Satheesan said the Cabinet cleared a package for the tribal region of Attappady aimed at infant mortality and malnutrition among mothers and children, also covering healthcare, roads, electricity, land under the Forest Rights Act and schooling.",
    source: "UNI India",
    url: "https://www.uniindia.com/south-india/cabinet-kerala-decisions-16ms39/279536",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "kerala-attappady"
  },
  {
    headline: "India-US deal: Oppn accuses Modi of 'surrender' after Trump's tariff claim",
    blurb: "Business Standard reports that opposition parties alleged the government had given up the interests of farmers and small industry, and that the INDIA bloc wants the concessions placed before Parliament in the Winter Session. BJP spokesperson Sambit Patra called the deal a \"win-win\" on India's terms.",
    source: "Business Standard",
    url: "https://www.business-standard.com/politics/india-us-deal-oppn-accuses-modi-of-surrender-after-trump-s-tariff-claim-126121601429_1.html",
    category: "economy",
    lean: "center",
    date: "2026-12-16",
    topic: "india-us-trade"
  },
  {
    headline: "Jharkhand Assembly Speaker chairs all-party meeting ahead of winter session",
    blurb: "PTI's report on ThePrint says the session runs from December 17 to 23 and that a two-hour debate on the delimitation law, covering what it could mean for Jharkhand, is set for December 22. Opposition leader Babulal Marandi said the Business Advisory Committee would take the final call, and that his party would join if the debate goes ahead.",
    source: "ThePrint",
    url: "https://theprint.in/india/jharkhand-assembly-speaker-chairs-all-party-meeting-ahead-of-winter-session/3128221/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "delimitation"
  },
  {
    headline: "Plea In Supreme Court Challenges Constitution 107th Amendment, Delimitation Acts; Alleges Bills Passed Through 'Defections & Coercion'",
    blurb: "LiveLaw reports a petition by advocate Shailendra Mani Tripathi, who alleges the package passed with the help of defections and pressure on opposition MPs, and that the Speaker did not first decide pending disqualification pleas. He seeks an interim stay and a bar on forming the Delimitation Commission. These are the petitioner's claims; the court has not ruled on them.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/plea-in-supreme-court-challenges-constitution-107th-amendment-delimitation-acts-alleges-bills-passed-through-defections-coercion-562859",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "delimitation"
  },
  {
    headline: "Assembly winter session from Dec 21",
    blurb: "The Hans India reports that Telangana's Assembly is likely to meet from 21 to 24 December and to adopt a resolution opposing delimitation, over concerns about the southern states' share of seats. The government had not announced the agenda when the report appeared.",
    source: "Hans India",
    url: "https://www.thehansindia.com/news/cities/hyderabad/assembly-winter-session-from-dec-21-1152027",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "delimitation"
  },
  {
    headline: "Hindu-Sikh or Gujarat-Punjab? OpIndia’s ground investigation uncovers 3 major revelations behind Visnagar controversy",
    blurb: "OpIndia says residents it spoke to described the demolished structure as a Sikh family's makeshift place of worship on encroached land, not a public gurdwara, and said it had been removed before without controversy. The outlet links the current attention to Punjab's coming election. This is OpIndia's account and relies largely on unnamed residents.",
    source: "OpIndia",
    url: "https://www.opindia.com/2026/12/hindu-sikh-or-gujarat-punjab-opindias-ground-investigation-uncovers-3-major-revelations-behind-visnagar-controversy/",
    category: "states",
    lean: "right",
    date: "2026-12-16",
    topic: "visnagar-gurdwara"
  },
  {
    headline: "Punjab Cong leader's murder: BJP, SAD demand CM Mann's resignation; AAP says Chandigarh under central govt control",
    blurb: "PTI's report on ThePrint says the BJP and the Akali Dal blame the state government and want Bhagwant Mann to quit. AAP minister Harpal Singh Cheema replied that law and order in Chandigarh falls under the Union Home Ministry. The Congress is asking why Mohali Congress president Kamal Kishore Sharma had no security despite threats it says were known.",
    source: "ThePrint",
    url: "https://theprint.in/india/punjab-cong-leaders-murder-bjp-sad-demand-cm-manns-resignation-aap-says-chandigarh-under-central-govt-control/3128650/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "kamal-kishore-killing"
  },
  {
    headline: "Punjab: Congress leader Kamal Kishore Sharma shot dead outside party office in Chandigarh",
    blurb: "OpIndia reports that the Chandigarh SSP said the vehicle used in the attack had been identified and was being traced. Sharma's son had reportedly been warned by police days earlier about a possible threat. The motive and the attackers' identities had not been established.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/punjab-congress-leader-kamal-kishore-sharma-shot-dead-outside-party-office-in-chandigarh/",
    category: "states",
    lean: "right",
    date: "2026-12-16",
    topic: "kamal-kishore-killing"
  },
  {
    headline: "Mother of all deals: India, EU sign landmark Free Trade Agreement",
    blurb: "Siasat reports that the agreement was signed in Brussels with Prime Minister Modi, European Council President Antonio Costa and Commission President Ursula von der Leyen present. Earlier in the day India and Belgium upgraded ties to a strategic partnership, according to the Ministry of External Affairs.",
    source: "Siasat",
    url: "https://www.siasat.com/mother-of-all-deals-india-eu-sign-landmark-free-trade-agreement-3602710/",
    category: "world",
    lean: "center",
    date: "2026-12-16",
    topic: "india-eu-fta"
  },
  {
    headline: "Supreme Court Collegium Recommends P&H CJ Justice Ashwani Kumar Mishra As Judge Of Supreme Court",
    blurb: "LiveLaw reports that the Collegium has recommended the Punjab and Haryana High Court Chief Justice, whose parent court is Allahabad, for elevation. It follows the recent law raising the Supreme Court's sanctioned strength from 34 to 38 judges.",
    source: "LiveLaw",
    url: "https://livelaw.in/top-stories/supreme-court-collegium-recommends-ph-cj-justice-ashwani-kumar-mishra-as-judge-of-supreme-court-562885",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "collegium-recommendation"
  },
  {
    headline: "TMC moves to disqualify 21 MPs, including Kirti Azad, for backing delimitation bill",
    blurb: "Scroll reports that the Mamata Banerjee-led faction filed the petitions with Speaker Om Birla against 20 rebel MPs and Kirti Azad for defying the party whip. The 20 had announced a merger with the Nationalist Citizens Party of India, which Mahua Moitra says the Speaker has not recognised.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097790/tmc-moves-to-disqualify-21-mps-including-kirti-azad-for-backing-delimitation-bill",
    category: "national",
    lean: "left",
    date: "2026-12-16",
    topic: "tmc-disqualification"
  },
  {
    headline: "Trinamool submits petitions seeking disqualification of 20 rebel MPs, Kirti Azad for defying whip on delimitation Bills",
    blurb: "Deccan Herald adds that the new petitions invoke the Tenth Schedule clause on voting against party instructions, while an earlier petition accusing the 20 of voluntarily leaving the party is still pending. The report carries no response from the rebel MPs or the Speaker.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/trinamool-submits-petitions-seeking-disqualification-of-20-rebel-mps-kirti-azad-for-defying-whip-on-delimitation-bills-4256429",
    category: "national",
    lean: "center",
    date: "2026-12-16",
    topic: "tmc-disqualification"
  },
  {
    headline: "Punjab Assembly passes resolution on Gujarat gurdwara demolition amid stormy exchanges",
    blurb: "The Tribune reports that the House unanimously condemned the demolition of the Visnagar gurdwara and the alleged sacrilege of the Guru Granth Sahib, sought a high-level inquiry and asked for the Gujarat Chief Minister's dismissal. BJP and Akali Dal MLAs were absent at the time of passage; two BJP MLAs and one Akali MLA had been taken into preventive custody outside.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/live-blog/punjab/punjab-assembly-special-session-live-gujarat-gurdwara-demolition-sacrilege-issue-to-dominate-proceedings/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "visnagar-gurdwara"
  },
  {
    headline: "SC declines interim bail to Umar Khalid, Sharjeel Imam; hearing shifted to January 11",
    blurb: "Deccan Herald reports that the bench first fixed 8 January 2027 and then moved the hearing to 11 January because one judge would be unavailable. It will decide the pleas on merits without waiting for a larger-bench reference. Kapil Sibal said Khalid has been in custody over six years without charges being framed; the Solicitor General opposed interim relief.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/sc-declines-interim-bail-to-umar-khalid-sharjeel-imam-hearing-shifted-to-january-11-4256568",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "delhi-riots-bail"
  },
  {
    headline: "Delhi SIR: Supreme Court extends enumeration deadline for left-out voters to December 31",
    blurb: "Bar and Bench reports that left-out Delhi voters now have until 31 December to submit forms under the electoral roll revision, with claims decided by 15 January and the final roll due on 31 January 2027. The Election Commission agreed to the timeline.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/delhi-sir-supreme-court-extends-enumeration-deadline-for-left-out-voters-to-december-31",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "delhi-sir"
  },
  {
    headline: "Jharkhand SIR deadline extended, final electoral roll to be published on 29 Dec",
    blurb: "National Herald reports that the Election Commission gave Jharkhand seven more days at the request of the state's Chief Electoral Officer. Claims and objections must now be settled by 22 December, and 1,11,194 cases were still pending on 7 December.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/jharkhand-sir-deadline-extended-final-electoral-roll-to-be-published-on-29-december",
    category: "states",
    lean: "left",
    date: "2026-12-16",
    topic: "jharkhand-sir"
  },
  {
    headline: "Supreme Court extends deadline for Maharashtra local body elections to April 30, 2027 due to drought, SIR, board exams",
    blurb: "Bar and Bench reports that the court called this the final extension for the pending polls. The state had sought time until June, citing drought, the electoral roll revision, the census and board exams.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/litigation/supreme-court-extends-deadline-for-maharashtra-local-body-elections-to-april-30-2027-due-to-drought-sir-board-exams",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "maharashtra-local-polls"
  },
  {
    headline: "Supreme Court Refuses To Stay Azam Khan's Conviction In Dual PAN Card Case",
    blurb: "LiveLaw reports that the court declined to stay the Samajwadi Party leader's conviction, and asked the Allahabad High Court to take up his revision plea in early January and try to decide it by the third week. Khan's concern is losing the chance to contest the coming Assembly elections.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/supreme-court-refuses-to-stay-azam-khans-conviction-in-dual-pan-card-case-562838",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "azam-khan-pan"
  },
  {
    headline: "DMK lodges DVAC complaint against CM Vijay, minister P Venkataramanan over 'illegal' NOC for land",
    blurb: "Deccan Herald (PTI) reports that the DMK has asked the state vigilance agency to register an FIR, alleging misuse of office in a Housing Board no-objection certificate for plots in Porur issued 22 days after Vijay took office. These are the party's allegations, not findings.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/tamil-nadu/dmk-lodges-dvac-complaint-against-cm-vijay-minister-p-venkataramanan-over-illegal-noc-for-land-4256316",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "vijay-land-noc"
  },
  {
    headline: "TVK rejects DMK's irregularity charge over NOC for CM Vijay's property",
    blurb: "DT Next reports that ministers from the ruling TVK denied any irregularity, saying the certificate was granted in February 2021 by the competent authorities after a court order, and invited the DMK to go to court. The DMK's account puts the grant this year; the two versions differ.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/tamilnadu/tvk-rejects-dmks-irregularity-charge-over-noc-for-cm-vijays-property",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "vijay-land-noc"
  },
  {
    headline: "Bengal Mine Blast: Warnings of Severe Methane Levels Were Repeatedly Ignored, Say Workers",
    blurb: "The Wire reports that workers say they warned managers about gas levels before the Chinakuri blast and no action was taken. It notes that headcounts given by the Coal Ministry and Eastern Coalfields do not match, and that the private operator and ECL had not responded.",
    source: "The Wire",
    url: "https://m.thewire.in/article/labour/asansol-kulti-bengal-mine-blast-methane-workers-warnings-death-toll",
    category: "states",
    lean: "left",
    date: "2026-12-16",
    topic: "asansol-mine-blast"
  },
  {
    headline: "J&K LG Manoj Sinha's MLA Nominations Raise Serious Questions over Democracy, Constitutional Propriety",
    blurb: "The Wire reports the National Conference's view that the nominations bypass the elected government and could shift the Assembly's numbers while a court challenge is pending. It also carries criticism from PDP leaders and Mirwaiz Umar Farooq over the absence of Muslim and Sikh nominees, and the BJP's defence.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/jk-lg-manoj-sinhas-mla-nominations-raise-serious-questions-over-democracy-constitutional-propriety",
    category: "states",
    lean: "left",
    date: "2026-12-16",
    topic: "jk-nominated-mlas"
  },
  {
    headline: "CRPF withdraws order seeking caste details of Republic Day medal nominees",
    blurb: "DT Next (PTI) reports that the force cancelled its 12 December message asking for the caste of personnel nominated for Republic Day medals, after criticism online and from Congress leader Adhir Ranjan Chowdhury.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/national/crpf-withdraws-order-seeking-caste-details-of-republic-day-medal-nominees",
    category: "defence",
    lean: "center",
    date: "2026-12-16",
    topic: "crpf-caste-medals"
  },
  {
    headline: "India should not legalise crypto yet, says finance panel chief Bhartruhari Mahtab",
    blurb: "ThePrint (PTI) reports that the chairman of Parliament's finance committee, a BJP MP, argued against legalising virtual digital assets for now. The committee has approved a draft report that it hopes to table in the Winter Session.",
    source: "ThePrint",
    url: "https://theprint.in/india/india-should-not-legalise-crypto-yet-says-finance-panel-chief-bhartruhari-mahtab/3128199/",
    category: "economy",
    lean: "center",
    date: "2026-12-16",
    topic: "crypto-regulation"
  },
  {
    headline: "'How To Deal With Sexual Assault By Man On Man?': Supreme Court Asks Centre On Plea For Gender-Neutral Rape Law",
    blurb: "LiveLaw reports that the Supreme Court sent a plea on the rape provision of the Bharatiya Nyaya Sanhita, which covers acts by a man against a woman, to the Solicitor General's office. The Chief Justice observed that a clear statute would be better than case-by-case interpretation, and that the call rests with Parliament.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/how-to-deal-with-sexual-assault-by-man-on-man-supreme-court-asks-centre-on-plea-for-gender-neutral-rape-law-562836",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "gender-neutral-rape-law"
  },
  {
    headline: "ED Searches Against Subhash Chandra, Essel Group In Money Laundering Case",
    blurb: "Outlook Business reports that the Enforcement Directorate searched 17 premises on 16 December, including Subhash Chandra's Delhi home, in a case arising from LIC Housing Finance's complaint of a Rs 1,322 crore loss. The agency alleges he submitted certificates inflating his net worth to secure loans. A company spokesperson said it was studying the matter.",
    source: "Outlook Business",
    url: "https://www.outlookbusiness.com/corporate/ed-searches-against-subhash-chandra-essel-group-in-money-laundering-case",
    category: "economy",
    lean: "center",
    date: "2026-12-16",
    topic: "essel-ed-searches"
  },
  {
    headline: "UP: Akhilesh hits back at Shah, alleges voter roll rigging",
    blurb: "Millennium Post reports that Akhilesh Yadav alleged the BJP and the Election Commission added about 50 lakh new voters in Uttar Pradesh without proper verification, and launched a website on the claim. He was also answering Amit Shah's remark that the SP and Congress were already out of the 2027 race.",
    source: "Millennium Post",
    url: "https://www.millenniumpost.in/nation/up-akhilesh-hits-back-at-shah-alleges-voter-roll-rigging-687057",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "up-voter-rolls"
  },
  {
    headline: "Puducherry Assembly ratifies delimitation amendment bill",
    blurb: "News Today reports that a special sitting of the Union Territory's Assembly ratified the 132nd Amendment on 16 December and passed a supporting resolution. It says the House would grow from 30 seats to 45. A Union Territory's vote does not count towards the state ratification threshold.",
    source: "News Today",
    url: "https://newstodaynet.com/2026/12/16/puducherry-assembly-ratifies-delimitation-amendment-bill/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "delimitation"
  },
  {
    headline: "SP chief Akhilesh Yadav hits out at 'anti-reservation BJP govt' over reduction in OBC quota in Bengal",
    blurb: "IANS, carried by Social News XYZ, reports that Akhilesh Yadav criticised West Bengal's BJP government for cutting OBC reservation in higher education admissions from 17% to 7%. The government says the change keeps total reservation within the 50% ceiling and follows a 2024 Calcutta High Court ruling on OBC certificates.",
    source: "Social News XYZ",
    url: "https://www.socialnews.xyz/2026/12/16/sp-chief-akhilesh-yadav-hits-out-at-anti-reservation-bjp-govt-over-reduction-in-obc-quota-in-bengal/",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "bengal-obc-quota"
  },
  {
    headline: "\"When you don't want to act, you cite a judgment\": Court pulls up Delhi Police in Sonia Gandhi electoral roll case",
    blurb: "Organiser reports that a Rouse Avenue magistrate questioned why no FIR had been registered when police themselves said a cognisable offence was prima facie made out. The complaint alleges Sonia Gandhi was on the rolls before she became a citizen. She denies it, and the court has reserved its order.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/16/432873/law/when-you-dont-want-to-act-you-cite-a-judgment-court-pulls-up-delhi-police-in-sonia-gandhi-electoral-roll-case/",
    category: "courts",
    lean: "right",
    date: "2026-12-16",
    topic: "sonia-voter-roll"
  },
  {
    headline: "Manipur CM Convoy Ambush: NIA chargesheets five accused including three KNF-MC cadres",
    blurb: "Organiser reports that the NIA has chargesheeted five people over the June 2024 ambush on the advance convoy of then Chief Minister N Biren Singh in Kangpokpi district, including three alleged Kuki National Front-Military Council cadres and two Assam Rifles personnel. The agency says its investigation is continuing.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/16/432866/bharat/manipur/manipur-cm-convoy-ambush-nia-chargesheets-five-accused-including-three-knf-mc-cadres/",
    category: "defence",
    lean: "right",
    date: "2026-12-16",
    topic: "manipur-convoy-ambush"
  },
  {
    headline: "'Dimagi Naxals' won't succeed: CM Sai after tribals vandalise Chhattisgarh Assembly",
    blurb: "Deccan Herald reports that Chief Minister Vishnu Deo Sai condemned the violence on 16 December and police banned rallies on four main Raipur roads for two months. Deputy CM Vijay Sharma alleged the Congress instigated the protesters. Leader of the Opposition Charan Das Mahant said the government failed to open talks in time.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/chhattisgarh/dimagi-naxals-wont-succeed-cm-sai-after-tribals-vandalise-chhattisgarh-assembly-4256024",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "chhattisgarh-assembly-breach"
  },
  {
    headline: "Supreme Court Dismisses Fresh Challenge To 42nd Amendment Inserting 'Secular' & 'Socialist' In Constitution's Preamble",
    blurb: "A three-judge bench led by Chief Justice Surya Kant declined to entertain a petition against adding \"socialist\" and \"secular\" to the Preamble in 1976, LiveLaw reports. The bench noted that an identical challenge was dismissed in November 2024.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/supreme-court-dismisses-fresh-challenge-to-42nd-amendment-inserting-secular-socialist-in-constitutions-preamble-562779",
    category: "courts",
    lean: "center",
    date: "2026-12-16",
    topic: "preamble-challenge"
  },
  {
    headline: "Tripura Begins Special Intensive Electoral Roll Revision After 21 Years, Final List Due April 7",
    blurb: "The Sentinel reports that the revision of rolls for all 60 Assembly seats began on 15 December, the first intensive one since 2005. House-to-house visits start on 26 December, draft rolls are due on 1 February 2027 and final rolls on 7 April. The state has about 28.99 lakh electors.",
    source: "The Sentinel",
    url: "https://www.sentinelassam.com/north-east-india-news/tripura-news/tripura-begins-special-intensive-electoral-roll-revision-after-21-years-final-list-due-april-7",
    category: "states",
    lean: "center",
    date: "2026-12-16",
    topic: "tripura-sir"
  },
  {
    headline: "ECI announces 7 January polling for 12 UP Legislative Council seats",
    blurb: "National Herald reports that the Election Commission has set 7 January 2027 for the biennial election to 12 seats in the Uttar Pradesh Legislative Council, with nominations closing on 28 December. MLAs elect these members, so Assembly strength decides the result.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/election-commission-of-india-announces-7-january-polling-for-12-up-legislative-council-seats",
    category: "states",
    lean: "left",
    date: "2026-12-16",
    topic: "up-mlc-polls"
  },
  {
    headline: "UP moves SC against order quashing journalist Satyam Verma's detention",
    blurb: "National Herald reports that the Uttar Pradesh government filed an appeal in the Supreme Court on 15 December against the Allahabad High Court ruling that set aside Verma's detention under the National Security Act and ordered Rs 10 lakh compensation. The appeal had not yet been listed for hearing.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/up-moves-supreme-court-against-order-quashing-journalist-satyam-vermas-detention",
    category: "courts",
    lean: "left",
    date: "2026-12-16",
    topic: "noida-nsa"
  },
  {
    headline: "Trump claims India agreed to reduce, eliminate tariffs on all US industrial goods",
    blurb: "Scroll reports that President Trump said after the G20 summit that India would cut or remove tariffs on all US industrial goods, including cars, spend at least $500 billion on American products and buy almost all its coal from the US. These are his claims, and the deal's final text is not yet signed. Scroll notes that Commerce Minister Piyush Goyal has said the $500 billion purchase plan is not legally binding.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097780/trump-claims-india-agreed-to-reduce-eliminate-tariffs-on-all-us-industrial-goods",
    category: "economy",
    lean: "left",
    date: "2026-12-16",
    topic: "india-us-trade"
  },
  {
    headline: "HC slams diversion of HRTC buses for Cong govt's anniversary event, questions presence of bureaucrats",
    blurb: "PTI's report on ThePrint says the Himachal Pradesh High Court on 15 December ordered the immediate return of 1,220 state transport buses, about a third of the fleet, that had been requisitioned for the Congress government's fourth-anniversary event in Hamirpur. The Bench questioned why the Chief Secretary, DGP and other senior officials attended what it called a political gathering, and put the commuters affected at about 60,000. The matter was listed again on 16 December.",
    source: "ThePrint",
    url: "https://theprint.in/india/hc-slams-diversion-of-hrtc-buses-for-cong-govts-anniversary-event-questions-presence-of-bureaucrats/3127640/",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "himachal-hrtc-buses"
  },
  {
    headline: "Call for early elections if you are confident of your popularity: BJP to Sukhu govt",
    blurb: "PTI reports via ThePrint that on the Himachal Congress government's fourth anniversary, state BJP president Rajiv Bindal challenged Chief Minister Sukhvinder Singh Sukhu to seek a fresh mandate. Bindal alleged financial mismanagement and unfulfilled poll promises, and demanded details of advertising spend. Leader of Opposition Jai Ram Thakur said senior Congress leaders skipped the event. The report carries no response from the government.",
    source: "ThePrint",
    url: "https://theprint.in/india/call-for-early-elections-if-you-are-confident-of-your-popularity-bjp-to-sukhu-govt/3127468/",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "himachal-four-years"
  },
  {
    headline: "High-level meeting on Mahanadi water dispute scheduled for December 16 postponed",
    blurb: "KalingaTV reports that the meeting Union Home Minister Amit Shah was to chair with the Odisha and Chhattisgarh chief ministers has been put off, reportedly after Chhattisgarh's Vishnu Deo Sai cancelled his Delhi visit following the security breach at the state Assembly. The report gives no new date.",
    source: "KalingaTV",
    url: "https://kalingatv.com/odisha/high-level-meeting-on-mahanadi-water-dispute-scheduled-for-december-16-postponed/",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "mahanadi-dispute"
  },
  {
    headline: "'If he runs again, I endorse him': Trump backs fourth term for Modi",
    blurb: "Scroll reports that US President Donald Trump said in Miami on 14 December that he would endorse Narendra Modi if Modi sought another term. Modi did not say whether he would run. The remarks came soon after the two sides announced an interim trade deal.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097750/if-he-runs-again-i-endorse-him-trump-backs-fourth-term-for-modi",
    category: "world",
    lean: "left",
    date: "2026-12-15",
    topic: "g20-miami"
  },
  {
    headline: "Telangana gives in principle nod to Godavari-Cauvery link project, demands 50% water share",
    blurb: "Deccan Herald (PTI) reports that Telangana accepted the Centre's river-linking proposal in principle while asking for half the allocated water. Chief Minister Revanth Reddy also objected to Karnataka's plan to raise the Almatti dam.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/telangana/telangana-gives-in-principle-nod-to-godavari-cauvery-link-project-demands-50-water-share-4254577",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "godavari-cauvery-link"
  },
  {
    headline: "'Why Was No FIR Registered?' Court Questions Police Over Sonia Gandhi's 1980 Voter Enrolment",
    blurb: "Outlook reports that police confirmed her name appears in the 1980 and 1983 rolls, but the original enrolment forms have not been traced. Gandhi has called the complaint frivolous and politically motivated.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/sonia-gandhi-voter-list-case-1980-electoral-roll-fir-forgery-citizenship-delhi-court-police",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "sonia-voter-roll"
  },
  {
    headline: "Code word 'Virat Kohli 657': CBI arrests 3 ED officials for demanding Rs 1 crore bribe from Delhi-based businessman",
    blurb: "PTI, via Deccan Herald, reports that the CBI arrested three Enforcement Directorate officers posted in Visakhapatnam. They are accused of demanding a bribe by threatening to implicate the businessman and attach his property.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/delhi/code-word-virat-kohli-657-cbi-arrests-3-ed-officials-for-demanding-rs-1-crore-bribe-from-delhi-based-businessman-4255302",
    category: "national",
    lean: "center",
    date: "2026-12-15",
    topic: "ed-officers-bribe"
  },
  {
    headline: "Kulti mine blast: Congress claims up to 200 trapped underground, alleges massive cover-up",
    blurb: "National Herald reports that West Bengal Congress president Shubhankar Sarkar claimed up to 200 people could be missing, far above the government's figure of 57, and alleged that authorities were concealing bodies. The claim is not confirmed. The report also says workers alleged safety violations by the private operator.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/kulti-mine-blast-congress-claims-up-to-200-trapped-underground-alleges-massive-cover-up",
    category: "states",
    lean: "left",
    date: "2026-12-15",
    topic: "asansol-mine-blast"
  },
  {
    headline: "Chhattisgarh govt removes Intelligence chief, Raipur collector, rural SP after Assembly vandalism",
    blurb: "Deccan Herald reports that the state government moved out its Intelligence chief, the Raipur Collector and the Raipur Rural SP on the night of 15 December, hours after protesters broke into the Assembly complex.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/chhattisgarh/chhattisgarh-govt-removes-intelligence-chief-raipur-collector-rural-sp-after-assembly-vandalism-4255580",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "chhattisgarh-assembly-breach"
  },
  {
    headline: "Chhattisgarh: Police fire tear gas as Adivasi protesters vandalise Assembly",
    blurb: "Scroll reports that thousands of protesters under the Sarva Adivasi Samaj banner entered the Assembly premises on 15 December and that police used water cannons and tear gas. Their 15-point charter includes restoring 32% Scheduled Tribe reservation, enforcing the PESA and Forest Rights Acts, a separate Census religion code for Adivasis and opposition to a proposed Uniform Civil Code.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097776/chhattisgarh-police-fire-tear-gas-as-adivasi-protesters-vandalise-assembly",
    category: "states",
    lean: "left",
    date: "2026-12-15",
    topic: "chhattisgarh-assembly-breach"
  },
  {
    headline: "Tribal protesters breach Chhattisgarh Assembly, vandalise CM and Speaker offices in Raipur",
    blurb: "The Pioneer reports that protesters broke through barricades while the winter session was on, and that both police and protesters were reportedly injured. It quotes organiser Lalit Nareti acknowledging that organisers struggled to control the crowd.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/tribal-protesters-breach-chhattisgarh-assembly-vandalise-cm-and-speaker-offices-in-raipur",
    category: "states",
    lean: "right",
    date: "2026-12-15",
    topic: "chhattisgarh-assembly-breach"
  },
  {
    headline: "Karthigai Deepam row: SC raps Tamil Nadu govt, says stone silence can't be tolerated",
    blurb: "At the 15 December hearing, the Supreme Court bench said officials passing the buck would not be tolerated and criticised the state government's silence on its earlier directive, PTI reports via ThePrint. It asked what action was taken against the Madurai district collector and listed the matter for 11 January.",
    source: "ThePrint",
    url: "https://theprint.in/india/karthigai-deepam-row-sc-raps-tamil-nadu-govt-says-stone-silence-cant-be-tolerated/3127200/",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "deepam-contempt"
  },
  {
    headline: "Maharashtra CM Devendra Fadnavis announces ₹57,557 crore drought relief package",
    blurb: "News On AIR reports that the Chief Minister announced the package in the Assembly in Nagpur. It includes ₹2,000 a month for farmers in drought-hit areas from January to May and a waiver of ₹69,450 crore in power dues for farm pumps of up to 7.5 HP.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/maharashtra-cm-devendra-fadnavis-announces-%E2%82%B957557-crore-drought-relief-package/",
    category: "states",
    lean: "state-run",
    date: "2026-12-15",
    topic: "maharashtra-farmers"
  },
  {
    headline: "Fadnavis Announces Rs 57,557-Crore Drought Relief Package",
    blurb: "Deccan Chronicle adds that 316 talukas have been declared drought-hit, and carries the opposition response: state Congress chief Harshwardhan Sapkal called the ₹2,000 monthly aid inadequate and demanded ₹1 lakh per hectare for crop losses.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/nation/fadnavis-announces-rs-57557-crore-drought-relief-package-2014287",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "maharashtra-farmers"
  },
  {
    headline: "LG nominates 5 members to J-K Assembly; 4 of them children of terror attack victims",
    blurb: "PTI, via ThePrint, reports that Lt Governor Manoj Sinha nominated five members with voting rights: four relatives of Kashmiri Pandits killed by terrorists and one representative of people displaced from PoJK. Congress, the National Conference and the PDP objected, saying a challenge to the nomination power is pending in the High Court.",
    source: "ThePrint",
    url: "https://theprint.in/india/lg-nominates-5-members-to-j-k-assembly-4-of-them-children-of-terror-attack-victims/3127727/",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "jk-nominated-mlas"
  },
  {
    headline: "J&K LG nominates five Assembly members",
    blurb: "The Pioneer reports that the nominations were made under Sections 15, 15A and 15B of the J&K Reorganisation Act and published in the official gazette. It reports that the ruling National Conference called them unconstitutional, objected that the elected Council of Ministers was not involved, and is examining legal options.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/jk-lg-nominates-five-assembly-members",
    category: "states",
    lean: "right",
    date: "2026-12-15",
    topic: "jk-nominated-mlas"
  },
  {
    headline: "West Bengal assembly passes bill to amend SC/ST certificate law; govt sets 28-day issuance target",
    blurb: "A PTI report in Deccan Herald says the amendment drops the need for documents dating back to 1950 and aims to issue certificates within 28 days. The minister in charge said 441 fake certificates had been cancelled under the current government and blamed the previous one; that is his claim.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/west-bengal/west-bengal-assembly-passes-bill-to-amend-scst-certificate-law-govt-sets-28-day-issuance-target-4255577",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "bengal-scst-bill"
  },
  {
    headline: "Supreme Court questions legal basis of plea against Speaker's recognition of 6 UBT MPs' merger with Sena Shinde",
    blurb: "Deccan Herald reports that the bench asked how the Tenth Schedule applies when no disqualification petition has been filed against the six MPs. Shiv Sena (UBT) argued the Speaker could not accept the merger without such proceedings; the Solicitor General called it an internal, housekeeping matter.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/supreme-court-questions-legal-basis-of-plea-against-speakers-recognition-of-6-ubt-mps-merger-with-sena-shinde-4255223",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "shivsena-ubt-merger"
  },
  {
    headline: "‘Will deal with iron fist’: Supreme Court dissatisfied with KPCC apology for post against CJI",
    blurb: "Onmanorama reports that the Supreme Court was not satisfied with the Kerala Congress committee's apology over an October post calling for the Chief Justice to resign, and asked for a further affidavit naming who was responsible. The KPCC says a party worker posted it without approval.",
    source: "Onmanorama",
    url: "https://www.onmanorama.com/news/kerala/2026/12/15/will-deal-with-iron-fist-supreme-court-dissatisfied-with-kpcc-apology-for-post-against-cji.html",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "kpcc-cji-contempt"
  },
  {
    headline: "'Remorse Not From Heart': SC's 'Iron Fist' Warning To Kerala Congress Over Post Targeting CJI",
    blurb: "Republic World reports the bench doubted the sincerity of the party's affidavits and asked what action had been taken against the person who posted. It notes the court issued contempt notices to KPCC office-bearers on 6 November and has given the party another chance to explain.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/remorse-not-from-heart-sc-s-iron-fist-warning-to-kerala-congress-over-post-targeting-cji-2026-12-15-143366",
    category: "courts",
    lean: "right",
    date: "2026-12-15",
    topic: "kpcc-cji-contempt"
  },
  {
    headline: "Uniform Civil Code under active consideration of Haryana govt: CM in Assembly",
    blurb: "PTI, via ThePrint, reports that Chief Minister Nayab Singh Saini told the Assembly a Haryana Uniform Civil Code is under active consideration, in reply to a BJP MLA's question on live-in relationships and marriages without parental consent. No bill has been introduced according to the report.",
    source: "ThePrint",
    url: "https://theprint.in/india/uniform-civil-code-under-active-consideration-of-haryana-govt-cm-in-assembly/3127657/",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "haryana-ucc"
  },
  {
    headline: "Sikh community takes out protest rally in Jammu over Gurudwara demolition in Gujarat",
    blurb: "PTI, via ThePrint, reports that Sikh organisations marched in Jammu over the Visnagar gurdwara demolition, demanding an FIR, arrests, apologies from top leaders and a time-bound investigation.",
    source: "ThePrint",
    url: "https://theprint.in/india/sikh-community-takes-out-protest-rally-in-jammu-over-gurudwara-demolition-in-gujarat/3127612",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "visnagar-gurdwara"
  },
  {
    headline: "‘Anti-Conversion’ policy, Uttarakhand: 8,000 persons perform ‘Ghar Wapsi’",
    blurb: "SabrangIndia reports that Chief Minister Pushkar Singh Dhami told a VHP gathering in Khatima that more than 8,000 people had returned to Hinduism, which he credited to the state's anti-conversion law. A VHP functionary told The Hindu the figure covers two years; it has not been independently verified.",
    source: "SabrangIndia",
    url: "https://sabrangindia.in/anti-conversion-policy-uttarakhand-8000-persons-perform-ghar-wapsi/",
    category: "states",
    lean: "left",
    date: "2026-12-15",
    topic: "uttarakhand-conversions"
  },
  {
    headline: "Bihar Congress 'unanimously resolves' to snap ties with RJD over support for delimitation bill",
    blurb: "PTI, via ThePrint, reports that the Bihar Congress resolved to end its nearly three-decade alliance with the RJD because the RJD backed the delimitation bill in the Lok Sabha. State chief Rajesh Kumar Ram said the recommendation now goes to the party high command, so it is not yet final. Three of the RJD's four Lok Sabha MPs backed the bill. The report carries no response from the RJD.",
    source: "ThePrint",
    url: "https://theprint.in/india/bihar-congress-unanimously-resolves-to-snap-ties-with-rjd-over-support-for-delimitation-bill/3127448/",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "bihar-congress-rjd"
  },
  {
    headline: "'How can a man who stays drunk rid Punjab of drugs?': Rahul targets Bhagwant Mann",
    blurb: "National Herald reports that at Congress's rally in Phagwara, Rahul Gandhi made personal allegations about Chief Minister Bhagwant Mann's drinking and alleged that Arvind Kejriwal runs the Punjab government by remote control. He also criticised AAP on jobs and financial aid for women. These are Gandhi's allegations, and the report carries no reply from AAP or Mann.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/rahul-targets-bhagwant-mann-over-drugs-alleges-kejriwal-runs-punjab-govt-remotely",
    category: "states",
    lean: "left",
    date: "2026-12-15",
    topic: "punjab-rahul-rally"
  },
  {
    headline: "PM Modi Going To Open Doors For American Farmers: Rahul On India-US Trade Deal",
    blurb: "A PTI report in ETV Bharat focuses on the national issues in Gandhi's Phagwara speech: he claimed the trade deal would open the door to American farmers, described the delimitation law as redrawing India's political map, and said no Congress MP had backed it while some from other opposition parties did.",
    source: "ETV Bharat",
    url: "https://www.etvbharat.com/en/bharat/rahul-gandhi-addressing-at-the-congress-insaaf-rally-at-punjab-phagwara-enn26121505108",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "punjab-rahul-rally"
  },
  {
    headline: "Rahul Gandhi's Phagwara Rally 'Complete Flop', Says BJP; Hits Out At Congress Over 1984 Anti-Sikh Riots",
    blurb: "Ommcom News reports BJP leader Tarun Chugh's response: he called the rally a \"complete flop\" and attacked Congress over the 1984 anti-Sikh violence and Operation Blue Star, alleging that party workers had used voter lists to identify Sikh families. These are Chugh's claims.",
    source: "Ommcom News",
    url: "https://ommcomnews.com/india-news/rahul-gandhis-phagwara-rally-complete-flop-says-bjp-hits-out-at-congress-over-1984-anti-sikh-riots/",
    category: "states",
    lean: "center",
    date: "2026-12-15",
    topic: "punjab-rahul-rally"
  },
  {
    headline: "India-US Trade Deal: Farmers protected, American market opens for agriculture, marine exports—How India sealed big win!",
    blurb: "Organiser presents the interim deal as a gain for Indian farm and seafood exporters, listing dairy, poultry, cereals, GM foods and fuel ethanol among items kept out of import concessions and basmati rice, spices and marine products among those gaining access. It relies mainly on statements by ministers Piyush Goyal and Shivraj Singh Chouhan, who say farmers' interests are protected.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/15/432725/world/india-us-trade-deal-farmers-protected-american-market-opens-for-agriculture-marine-exports-how-india-sealed-big-win/",
    category: "economy",
    lean: "right",
    date: "2026-12-15",
    topic: "india-us-trade"
  },
  {
    headline: "No Coercive Action Against Gender-Affirming Care Doctors: SC, Sets Two-Day Hearing on 2026 Trans Law",
    blurb: "The Wire reports that a bench led by CJI Surya Kant gave interim protection from coercive action to medical practitioners providing consensual gender-affirming care while challenges to the 2026 amendment on transgender persons are pending. Petitioners argue its penalties are vague and have led hospitals to turn patients away. A two-day final hearing will follow.",
    source: "The Wire",
    url: "https://m.thewire.in/article/law/sc-shields-doctors-gender-affirming-care-two-day-hearing-2026-trans-law",
    category: "courts",
    lean: "left",
    date: "2026-12-15",
    topic: "trans-amendment-case"
  },
  {
    headline: "Transgender Amendment Act challenge: Supreme Court protects doctors offering consensual gender-affirming care",
    blurb: "Bar and Bench adds that the court also flagged non-compliance with its August 17 order on benefits linked to transgender identity cards, with the card portal reportedly still down, and that the CJI warned this could lead to contempt petitions. The Union has three weeks to file its counter-affidavits.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/litigation/transgender-amendment-act-challenge-supreme-court-protects-doctors-offering-consensual-gender-affirming-care",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "trans-amendment-case"
  },
  {
    headline: "Air India crash: Supreme Court directs Centre to submit probe report in sealed cover",
    blurb: "Bar and Bench reports that the court wants the investigation report on the June 2025 Ahmedabad crash filed in a sealed cover, and will read it before deciding whether it should be made public. Solicitor General Tushar Mehta said the probe is at its final stage. Petitioners seeking an independent inquiry complained of delay, and the Centre opposes a parallel investigation.",
    source: "Bar and Bench",
    url: "https://www.barandbench.com/news/air-india-crash-supreme-court-directs-centre-to-submit-probe-report-in-sealed-cover",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "air-india-171-probe"
  },
  {
    headline: "Supreme Court asks Centre to submit Air India crash probe report in sealed cover",
    blurb: "The Pioneer reports that the request for confidentiality came from the counsel for the late pilot's father, who cited earlier leaks, and that the Solicitor General sought three more weeks. It notes the preliminary report found the fuel-control switches moved to cutoff after take-off but did not establish why.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/law-justice/supreme-court-asks-centre-to-submit-air-india-crash-probe-report-in-sealed-cover",
    category: "courts",
    lean: "right",
    date: "2026-12-15",
    topic: "air-india-171-probe"
  },
  {
    headline: "SpiceJet Extends Flight Suspension Until December 31 Amid Deepening Liquidity Crisis And Regulatory Setbacks",
    blurb: "Free Press Journal reports the airline's third extension of its halt on scheduled flights. It says fewer than six aircraft are available, the Securities Appellate Tribunal dismissed SpiceJet's challenge to a share-trading suspension, and, according to sources, staff have not been paid for six months.",
    source: "Free Press Journal",
    url: "https://freepressjournal.in/business/spicejet-extends-flight-suspension-until-december-31-amid-deepening-liquidity-crisis-and-regulatory-setbacks",
    category: "economy",
    lean: "center",
    date: "2026-12-15",
    topic: "spicejet-halt"
  },
  {
    headline: "Supreme Court to hear challenge to 50 pc Lok Sabha seat hike on Jan 6",
    blurb: "Siasat reports that senior advocate Vikas Singh mentioned the petition against the 107th Constitutional Amendment and Section 10 of the Delimitation Act on December 15 and sought an early hearing. Justice Joymalya Bagchi is quoted as saying the court is \"not the third chamber of the Parliament\" and that judicial review of a constitutional amendment is \"very limited\". CJI Surya Kant said the matter could be listed after the winter break, on January 6, 2027. The petitioner is advocate Priyanka Dwivedi, who says she does not oppose women's reservation but objects to linking it with the seat increase.",
    source: "Siasat",
    url: "https://www.siasat.com/supreme-court-to-hear-challenge-to-50-pc-lok-sabha-seat-hike-on-jan-6-3601642/",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "delimitation"
  },
  {
    headline: "Karnataka Congress Govt faces BJP fire: Ashoka moves Governor to block 4 controversial bills, warns of statewide revolt",
    blurb: "Organiser reports that Leader of Opposition R. Ashoka led a BJP delegation to Governor Sudha Yadav on December 15 and asked her to withhold assent from four bills passed in the Belagavi session: the anti-conversion repeal, cattle-law amendments, the government premises bill and the societies registration amendment. The BJP alleges constitutional violations and says two of the bills target the RSS, and it announced a statewide agitation. The article carries no response from the state government or the Governor.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/15/432680/bharat/karnataka/karnataka-congress-govt-faces-bjp-fire-ashoka-moves-governor-to-block-4-controversial-bills-warns-of-statewide-revolt/",
    category: "states",
    lean: "right",
    date: "2026-12-15",
    topic: "karnataka-bills"
  },
  {
    headline: "SC registers contempt case against TN DGP, 13 officials over Tiruparankundram Deepam row",
    blurb: "DT Next, citing LiveLaw, reports that the Supreme Court registered a suo motu civil contempt case on December 12 against Tamil Nadu DGP Mahesh Kumar Aggarwal and 13 other officials over the November 20 order on lighting the lamp at the Deepathoon. Chief Secretary Sai Kumar is not among those named. The lamp was lit on November 28 under two retired judges acting as receivers; a bench was to hear the matter on December 15. The report carries no response from the state.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/tamilnadu/sc-registers-contempt-case-against-tn-dgp-13-officials-over-tiruparankundram-deepam-row",
    category: "courts",
    lean: "center",
    date: "2026-12-15",
    topic: "deepam-contempt"
  },
  {
    headline: "Deepam row: SC cracks down on Tamil Nadu DGP, other officials",
    blurb: "OpIndia reports that the Supreme Court began suo motu contempt proceedings against the DGP and 13 officials. It says the TVK-led state government was ordered to allow the lighting at the Deepathoon but that the lamp was lit at a customary mandapam, that an undertaking given to the Madras High Court was not honoured, and that the court found the state's status report blaming temple administration insufficient. Other reports say the lamp was later lit at the Deepathoon on November 28, so accounts of the sequence differ.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/sc-registers-suo-motu-contempt-case-tamil-nadu-dgp/",
    category: "courts",
    lean: "right",
    date: "2026-12-15",
    topic: "deepam-contempt"
  },
  {
    headline: "India-US interim trade deal: An explainer",
    blurb: "PTI, via ThePrint, says Goyal and Greer signed a joint statement announcing the substantial conclusion of talks on an interim first phase. It takes effect only after the final text is signed and legal steps are done, which an official said could take two to three months. A proposed 25% US duty could fall to 17%, though rates are not final. India is giving no duty benefits on sensitive farm and dairy goods, and states an intention to buy $500 billion of US products over five years, subject to conditions.",
    source: "ThePrint",
    url: "https://theprint.in/economy/india-us-interim-trade-deal-an-explainer/3126743/",
    category: "economy",
    lean: "center",
    date: "2026-12-15",
    topic: "india-us-trade"
  },
  {
    headline: "PM Modi Proposes DEEP, FAIR, FAST Initiatives at G20, Calls for ‘Growth That Delivers for People’",
    blurb: "At the Miami summit, Modi proposed a platform to share deregulation reforms, a push for more transparent international credit ratings and a plan for cheaper, faster cross-border remittances, DD India reports. The summit ends on December 15, when the G20 presidency passes to the UK.",
    source: "DD India",
    url: "https://ddindia.co.in/2026/12/pm-modi-proposes-deep-fair-fast-initiatives-at-g20-calls-for-growth-that-delivers-for-people",
    category: "world",
    lean: "state-run",
    date: "2026-12-15",
    topic: "g20-miami"
  },
  {
    headline: "AAP Loses Ninth MLA In Six Weeks As Dalbir Singh Tong Joins SAD Ahead Of Punjab Polls",
    blurb: "Outlook reports that the Baba Bakala MLA, who was denied an AAP ticket last month, joined the Akali Dal on 14 December. It counts him as the ninth legislator to leave AAP in about six weeks, with others having gone to the BJP or SAD.",
    source: "Outlook",
    url: "https://www.outlookindia.com/elections/punjab-assembly-elections-2027-aap-mla-dalbir-singh-tong-joins-sad-ninth-mla-defection",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "punjab-aap-exits"
  },
  {
    headline: "Assam Cabinet Clears Farm Loan Settlement Scheme, Over 3.5 lakh Farmers Set To Benefit",
    blurb: "Deccan Chronicle reports that farmers with Kisan Credit Card dues of up to ₹1 lakh could settle by paying 20%, with the state and banks each covering 40%. About 3.5 lakh farmers are expected to benefit; a detailed notification is still awaited.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/news/politics/assam-cabinet-clears-farm-loan-settlement-scheme-over-35-lakh-farmers-set-to-benefit-2013781",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "assam-kcc-settlement"
  },
  {
    headline: "Maharashtra govt positive on farmers' demands after tractor march: Rohit Pawar",
    blurb: "NCP (SP) MLA Rohit Pawar said the state government responded positively to several demands, including on drought relief, after a tractor march from Shegaon to Nagpur, PTI reports via ThePrint. He said the deadline to register for a Rs 5,000 advance was extended to December 30, and he expects the Chief Minister's response before the session ends.",
    source: "ThePrint",
    url: "https://theprint.in/india/maharashtra-govt-positive-on-farmers-demands-after-tractor-march-rohit-pawar/3126487/",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "maharashtra-farmers"
  },
  {
    headline: "'Stop delaying Bengaluru civic polls': Supreme Court seeks undertaking from Karnataka SEC to conduct polls by February",
    blurb: "The Supreme Court set February 15, 2027 as the outer limit for elections to Bengaluru's five city corporations and asked the State Election Commission to file a schedule by December 16, Deccan Herald reports. The commission had sought more time, citing problems with electoral rolls after the SIR exercise.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/bengaluru/stop-delaying-bengaluru-civic-polls-supreme-court-seeks-undertaking-from-karnataka-sec-to-conduct-polls-by-february-4253468",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "bengaluru-civic-polls"
  },
  {
    headline: "India’s latest coal tragedy: Why do its miners keep getting trapped?",
    blurb: "An explainer setting the Chinakuri blast against India's mine safety record. Al Jazeera reports 54 coal mine deaths last year, the most since 2016, and says contract workers, who face inadequate safety training, made up 53% of coal mine deaths in 2025. Officials' preliminary view is that methane had built up.",
    source: "Al Jazeera",
    url: "https://www.aljazeera.com/news/2026/12/14/indias-latest-coal-tragedy-why-do-its-miners-keep-getting-trapped",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "asansol-mine-blast"
  },
  {
    headline: "Supreme Court seeks to regulate acid sales like those of guns and controlled drugs",
    blurb: "A bench led by the Chief Justice proposed that acid sales be taken out of private hands or licensed and recorded, much like arms and restricted drugs, Deccan Herald reports. These were suggestions rather than a binding order on sales; the Centre said it would file an affidavit next week on its measures.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/supreme-court-seeks-to-regulate-acid-sales-like-those-of-guns-and-controlled-drugs-4254155",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "acid-sales"
  },
  {
    headline: "'Useless People, Reeks Of Corruption' : Supreme Court Slams TN Pollution Control Board Over Failure To Regulate Tanneries",
    blurb: "The Supreme Court ordered the state pollution board to issue closure notices to 198 tanneries in Vellore district until they meet environmental norms, after a report that the Palar river is still polluted, LiveLaw reports. The headline quotes the bench's remarks at the hearing, which are not a finding of corruption against anyone.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/useless-people-reeks-of-corruption-supreme-court-slams-tn-pollution-control-board-over-failure-to-regulate-tanneries-562528",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "tn-tanneries"
  },
  {
    headline: "Census 2027 : Supreme Court Seeks Centre's Response On Plea Seeking Drop-Down Menu For OBC Enumeration",
    blurb: "The court issued notice, returnable in four weeks, on a petition asking that census enumerators get a list of recognised OBCs to choose from, as they do for Scheduled Castes and Scheduled Tribes, LiveLaw reports.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/census-2027-supreme-court-seeks-centres-response-on-plea-seeking-drop-down-menu-for-obc-enumeration-562524",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "census-obc"
  },
  {
    headline: "Delhi Congress seeks end to construction ban, Rs 10,000 aid for workers hit by restrictions",
    blurb: "Delhi's Congress unit wants the construction ban under the Winter Action Plan lifted and financial help for affected workers. The Tribune reports the notified restriction runs until January 20, 2027.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/delhi/delhi-congress-seeks-end-to-construction-ban-10000-aid-for-workers-hit-by-restrictions",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "delhi-construction-ban"
  },
  {
    headline: "Rajasthan passes Uniform Civil Code bill",
    blurb: "The Assembly passed the bill on December 14, Scroll reports. It bans polygamy, requires registration of marriages, divorces and live-in relationships, and gives sons and daughters equal property rights. Scheduled Tribes and communities with constitutionally protected customs are left out.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097740/rajasthan-passes-uniform-civil-code-bill",
    category: "states",
    lean: "left",
    date: "2026-12-14",
    topic: "rajasthan-ucc"
  },
  {
    headline: "Rajasthan passes Uniform Civil Code Bill, 2026: CM Bhajanlal Sharma pushes one law for all as UCC momentum gathers pace",
    blurb: "Organiser reports that Chief Minister Bhajanlal Sharma welcomed the passage and credited Prime Minister Modi's leadership. It counts Rajasthan as the fifth state with such legislation, after Gujarat, Assam and Madhya Pradesh among others, and notes West Bengal has opened a public consultation on a proposed code.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/14/432538/bharat/rajasthan/rajasthan-passes-uniform-civil-code-bill-2026-cm-bhajanlal-sharma-pushes-one-law-for-all-as-ucc-momentum-gathers-pace/",
    category: "states",
    lean: "right",
    date: "2026-12-14",
    topic: "rajasthan-ucc"
  },
  {
    headline: "Rajasthan Assembly Clears UCC Bill Amid Opposition Protest; Here's What The Legislation Proposes",
    blurb: "The bill passed with Congress absent after its walkout, ETV Bharat reports. Congress said it was rushed without enough consultation and intrudes on personal freedom, questioning the penalties, compulsory live-in registration and the tribal exemption. Some Independent MLAs also raised concerns.",
    source: "ETV Bharat",
    url: "https://www.etvbharat.com/en/state/rajasthan-assembly-clears-ucc-bill-amid-opposition-protest-heres-what-the-legislation-proposes-enn26121403315",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "rajasthan-ucc"
  },
  {
    headline: "EC gives both TMC factions 14 days each to exchange documents in party name, symbol dispute",
    blurb: "At the December 14 hearing, the rebel faction was given 14 days to share its documents and the Mamata Banerjee-led side another 14 to reply, PTI reports via ThePrint. The rebels alleged forged signatures on affidavits; Trinamool sources rejected the allegations. The claims to the party's name and symbol remain undecided.",
    source: "ThePrint",
    url: "https://theprint.in/india/ec-gives-both-tmc-factions-14-days-each-to-exchange-documents-in-party-name-symbol-dispute/3126476/",
    category: "national",
    lean: "center",
    date: "2026-12-14",
    topic: "tmc-symbol"
  },
  {
    headline: "Karnataka to hold two-day special Legislature session on December 21, 22",
    blurb: "The government has asked for a special session on December 21 and 22 to adopt a resolution on delimitation and the women's reservation law, Vartha Bharati reports. Two bills on state emblems and Karnataka identity, pending from the Belagavi session, will also be taken up.",
    source: "Vartha Bharati",
    url: "https://english.varthabharati.in/karnataka/karnataka-to-hold-two-day-special-legislature-session-on-december-21-22-2298585",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "delimitation"
  },
  {
    headline: "Vijay’s Norway trip gets frosty reception at home as TN Oppn demands answers on public spending, deals",
    blurb: "Leader of the Opposition Udhayanidhi Stalin asked why details of the Chief Minister's five-day visit had not been disclosed, and a state BJP leader said it achieved nothing, ThePrint reports. Official sources said talks covered renewable energy, maritime industries and waste management.",
    source: "ThePrint",
    url: "https://theprint.in/politics/vijays-norway-trip-gets-frosty-reception-at-home-as-tn-oppn-demands-answers-on-public-spending-deals/3126148/",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "vijay-norway"
  },
  {
    headline: "Congress steps up campaign against delimitation; to launch nationwide stir",
    blurb: "Congress announced a task force to track how the Delimitation Act is implemented and press conferences in 56 cities, National Herald reports. Jairam Ramesh alleged the coming Delimitation Commission would be a \"rubber-stamp\" body; the party argues the exercise should have followed the 2031 Census.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/congress-nationwide-campaign-against-delimitation-act",
    category: "national",
    lean: "left",
    date: "2026-12-14",
    topic: "delimitation"
  },
  {
    headline: "Shah, Yogi set the tone for UP assembly polls; target Congress-SP over appeasement politics, delimitation",
    blurb: "Opening a two-day election-strategy visit, Home Minister Amit Shah told a rally in Agra that \"Jinnah will never again be glorified in Uttar Pradesh\" and accused the Congress and SP of opposing the delimitation amendment, The Week reports. Chief Minister Yogi Adityanath also addressed BJP events.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/12/14/shah-yogi-set-the-tone-for-up-assembly-polls-target-congress-sp-over-appeasement-politics-delimitation.html",
    category: "national",
    lean: "center",
    date: "2026-12-14",
    topic: "jinnah-remark"
  },
  {
    headline: "SP-Congress alliance to contest all 403 UP Assembly seats together: Shivpal Yadav",
    blurb: "Samajwadi Party leader Shivpal Singh Yadav said the two parties will fight all 403 seats as an alliance, with their national leaderships still discussing how to divide them, ThePrint reports, carrying PTI.",
    source: "ThePrint",
    url: "https://theprint.in/india/sp-congress-alliance-to-contest-all-403-up-assembly-seats-together-shivpal-yadav/3126315",
    category: "national",
    lean: "center",
    date: "2026-12-14",
    topic: "sp-congress-up"
  },
  {
    headline: "Take down websites hosting materials on suicide methods, SC orders Centre",
    blurb: "The Supreme Court asked the Centre to ensure that five websites allegedly facilitating discussions on suicide methods are taken down within two days, The Tribune reports. The matter arose from concerns raised by a national task force on student suicides.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/take-down-websites-hosting-materials-on-suicide-methods-sc-orders-centre/",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "suicide-websites"
  },
  {
    headline: "Haryana: All 16 Nipah test reports negative in Sirsa; one patient's report awaited",
    blurb: "Sirsa's Chief Medical Officer said all 16 samples sent to the National Institute of Virology tested negative for Nipah, according to an ANI report carried by WebIndia123. A post-mortem report for one person who died is still pending.",
    source: "WebIndia123",
    url: "https://news.webindia123.com/news/Articles/Health/20261214/4532505.html",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "nipah"
  },
  {
    headline: "Rupee closes at 9-month high, emerges as best-performing Asian currency",
    blurb: "The rupee closed at 92.19 to the dollar, its strongest since March, Business Standard reports. Analysts it cites credit softer commodity prices, expected dollar inflows and the RBI's recent rate hike, though the record November trade deficit trimmed the day's gains.",
    source: "Business Standard",
    url: "https://www.business-standard.com/finance/news/rupee-closes-at-9-month-high-emerges-as-best-performing-asian-currency-126121401211_1.html",
    category: "economy",
    lean: "center",
    date: "2026-12-14",
    topic: "rupee"
  },
  {
    headline: "India's retail inflation at 6.17%, breaches RBI’s upper limit for second straight month in November",
    blurb: "Official data put November retail inflation at 6.17%, above the Reserve Bank's 6% upper tolerance limit for a second month, The Tribune reports, carrying ANI. Rural inflation, at 6.74%, ran well ahead of urban inflation at 5.46%.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/business/indias-retail-inflation-at-6-17-breaches-rbis-upper-limit-for-second-straight-month-in-november",
    category: "economy",
    lean: "center",
    date: "2026-12-14",
    topic: "cpi-inflation"
  },
  {
    headline: "India's retail inflation rises to 6.17% in November, food inflation at 9.04%",
    blurb: "Food inflation edged up to 9.04% from 8.94% in October, DD News reports from Statistics Ministry data. Onion prices were up about 118% on a year earlier, garlic about 66% and sugar about 33%, while tomatoes and potatoes were cheaper.",
    source: "DD News",
    url: "https://ddnews.gov.in/en/indias-retail-inflation-rises-to-6-17-in-november-food-inflation-at-9-04/",
    category: "economy",
    lean: "state-run",
    date: "2026-12-14",
    topic: "cpi-inflation"
  },
  {
    headline: "India's exports up 11 percent to USD 42.08 billion in November",
    blurb: "Goods exports rose 11.2% from a year earlier, but imports jumped 45.64% to $91.71 billion, widening the trade deficit to $49.63 billion, DD News reports. The Commerce Secretary attributed the import rise to more crude oil, gold and electronics.",
    source: "DD News",
    url: "https://ddnews.gov.in/en/indias-exports-up-11-percent-to-usd-42-08-billion-in-november/",
    category: "economy",
    lean: "state-run",
    date: "2026-12-14",
    topic: "trade-deficit"
  },
  {
    headline: "'Show restraint, maturity': Calcutta HC tells Abhishek Banerjee over judiciary remarks",
    blurb: "Hearing a suo motu contempt case over the Trinamool MP's alleged derogatory remarks about the judiciary, a bench led by Chief Justice Ravindra V Ghuge asked him to show restraint, The Tribune reports, carrying PTI. It will examine material submitted by the state government; the next hearing is on January 18.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/show-restraint-maturity-calcutta-hc-tells-abhishek-banerjee-over-judiciary-remarks/",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "abhishek-contempt"
  },
  {
    headline: "Calcutta HC asks Abhishek Banerjee to show restraint in remarks on judiciary",
    blurb: "National Herald reports that the bench asked how Banerjee could criticise the court while seeking relief from it. His lawyers said he had not received the show-cause notice and that the exact remarks should be heard before contempt proceedings go further.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/calcutta-high-court-asks-abhishek-banerjee-to-show-restraint-in-remarks-on-judiciary",
    category: "courts",
    lean: "left",
    date: "2026-12-14",
    topic: "abhishek-contempt"
  },
  {
    headline: "Families spend sleepless night outside Bengal colliery as 48 workers remain trapped underground",
    blurb: "In an early Monday report, The Pioneer, with PTI inputs, said 82 workers were on duty when the blast hit and relatives waited overnight for word of those below. A damaged ventilation fan had limited how far rescuers could go on Sunday night.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/chinakuri-colliery-48-workers-trapped-rescue-operation",
    category: "states",
    lean: "right",
    date: "2026-12-14",
    topic: "asansol-mine-blast"
  },
  {
    headline: "SC asks Centre, states to set up more exclusive courts for NDPS, NIA cases",
    blurb: "A bench led by Chief Justice Surya Kant asked the Centre and states to step up work on special courts and file a fresh status report, ThePrint reports, carrying PTI. The court noted 188 dedicated NDPS courts against a stated need for 468.",
    source: "ThePrint",
    url: "https://theprint.in/india/sc-asks-centre-states-to-set-up-more-exclusive-courts-for-ndps-nia-cases/3126077/",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "special-courts"
  },
  {
    headline: "PSU Bank Stocks Fall Up To 5 Per Cent After Supreme Court Pension Ruling Raises Liability Concerns",
    blurb: "The Supreme Court has ruled that banks covered by a 1993 settlement must revise eligible retirees' pensions to match the RBI scheme, with arrears from March 2019, Outlook Money reports. Banks have three months to calculate and pay, and public-sector bank shares fell on December 14.",
    source: "Outlook Money",
    url: "https://www.outlookmoney.com/invest/psu-bank-stocks-fall-upto-5-per-cent-after-supreme-court-pension-ruling-raises-liability-concerns",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "bank-pension"
  },
  {
    headline: "FM Sitharaman chairs pre-Budget consultations with states, UTs for Union Budget 2027-28",
    blurb: "Chief Ministers of nine states and UTs and three Deputy Chief Ministers joined finance ministers in New Delhi to put their fiscal priorities to Nirmala Sitharaman before the 2027-28 Budget is drafted, The Tribune reports, carrying ANI.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/budget-preparation/fm-sitharaman-chairs-pre-budget-consultations-with-states-uts-for-union-budget-2027-28",
    category: "economy",
    lean: "center",
    date: "2026-12-14",
    topic: "pre-budget"
  },
  {
    headline: "DGCA asks airlines to prepare for IT system outages",
    blurb: "After the disruption to flights, the aviation regulator told airlines to keep manual or offline fallbacks for check-in and boarding, The Hans India reports. Significant IT outages affecting flights must be reported to the DGCA within two hours, with a root-cause report within seven days.",
    source: "Hans India",
    url: "https://www.thehansindia.com/news/cities/new-delhi/dgca-asks-airlines-to-prepare-for-it-system-outages-1151289",
    category: "national",
    lean: "center",
    date: "2026-12-14",
    topic: "indigo-outage"
  },
  {
    headline: "India's wholesale inflation eases to 11.92% in November: Why fuel and power remain a concern",
    blurb: "Wholesale price inflation eased to 11.92% in November from 12.29% in October, according to Commerce Ministry data reported by Business Today. Fuel and power inflation slowed but stayed high at 31.22%. The figures are provisional.",
    source: "Business Today",
    url: "https://www.businesstoday.in/india/story/indias-wholesale-inflation-eases-to-11-92-in-november-why-fuel-and-power-remain-a-concern-573067-2026-12-14",
    category: "economy",
    lean: "center",
    date: "2026-12-14",
    topic: "wpi-inflation"
  },
  {
    headline: "Effigies of Udhayanidhi found hanging in Chennai, DMK-Congress tensions escalate",
    blurb: "The Pioneer reports that over 118 DMK workers were detained during protests after the effigies appeared. Congress rejected allegations against its workers, and Tamil Nadu minister P Viswanathan alleged that DMK cadres staged the incident. MP Manickam Tagore alleged that Udhayanidhi Stalin's supporters attacked his effigy in Pollachi.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/effigies-of-udhayanidhi-found-hanging-in-chennai-dmk-congress-tensions-escalate",
    category: "states",
    lean: "right",
    date: "2026-12-14",
    topic: "dmk-effigy-row"
  },
  {
    headline: "Udhayanidhi effigies found hanging across Chennai, DMK cadres protest",
    blurb: "Effigies of Leader of the Opposition Udhayanidhi Stalin appeared at several Chennai spots on 13 December, The News Minute reports. The DMK filed a complaint and cases were registered at three police stations, with no one named at the time of the report. Udhayanidhi asked cadres to stop protesting against Congress, saying its workers were unlikely to be responsible.",
    source: "The News Minute",
    url: "https://www.thenewsminute.com/tamil-nadu/udhayanidhi-effigies-found-hanging-across-chennai-dmk-cadres-protest",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "dmk-effigy-row"
  },
  {
    headline: "Amritsar: Farmers allege use of force, say were stopped, detained",
    blurb: "Police barricaded roads in the Majha region and stopped groups of farmers heading to Chandigarh for a 15 December protest, The Tribune reports. Farmer leader Sarwan Singh Pandher alleges that hundreds were detained and villages raided. The demands include a legal MSP guarantee for five crops and debt relief.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/amritsar/amritsar-farmers-allege-use-of-force-say-were-stopped-detained/",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "punjab-farmers"
  },
  {
    headline: "SC sets aside order denying bail to suspended Punjab DIG Bhullar, asks HC to reconsider plea",
    blurb: "The Supreme Court sent suspended DIG Harcharan Singh Bhullar's bail plea back to the Punjab and Haryana High Court, noting that four key prosecution witnesses have now been examined, ThePrint reports, carrying PTI. The court expressed no view on the merits of the CBI's bribery case against him.",
    source: "ThePrint",
    url: "https://theprint.in/india/sc-sets-aside-order-denying-bail-to-suspended-punjab-dig-bhullar-asks-hc-to-reconsider-plea/3125916/",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "dig-bhullar-bail"
  },
  {
    headline: "SC refuses ex-MP Anand Mohan’s plea seeking more time to surrender, asks him to return to jail first",
    blurb: "Former Bihar MP Anand Mohan sought eight more weeks, citing his mother's health, and the Supreme Court told him to surrender first, ThePrint reports, carrying PTI. The court had on 26 November quashed the Bihar government's remission of his life sentence in the 1994 killing of IAS officer G Krishnaiah.",
    source: "ThePrint",
    url: "https://theprint.in/india/sc-refuses-ex-mp-anand-mohans-plea-seeking-more-time-to-surrender-asks-him-to-return-to-jail-first/3125908/",
    category: "courts",
    lean: "center",
    date: "2026-12-14",
    topic: "anand-mohan"
  },
  {
    headline: "IndiGo cancels over 280 flights amid global Microsoft outage, says services stabilising",
    blurb: "Cancellations crossed 280 on Monday, Deccan Herald reports, though it was unclear how many were due to the outage alone. IndiGo said affected passengers can take a full refund or rebook on the same route at no extra charge, and the Civil Aviation Ministry said it was monitoring the situation.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/indigo-cancels-over-280-flights-amid-global-microsoft-outage-4253179",
    category: "national",
    lean: "center",
    date: "2026-12-14",
    topic: "indigo-outage"
  },
  {
    headline: "PM Modi begins G20 engagements with meetings with global counterparts, tech CEOs",
    blurb: "Hours after landing in Miami, Modi met German Chancellor Friedrich Merz, British Prime Minister Andy Burnham, Google's Sundar Pichai and Apple's Tim Cook, ThePrint reports, carrying PTI. Talks covered the India-EU trade agreement, the India-UK Vision 2035 and technology, AI and manufacturing ties.",
    source: "ThePrint",
    url: "https://theprint.in/world/pm-modi-begins-g20-engagements-with-meetings-with-global-counterparts-tech-ceos/3125736/",
    category: "world",
    lean: "center",
    date: "2026-12-14",
    topic: "g20-miami"
  },
  {
    headline: "Situation in Udaipur under control day after violence over youth's murder",
    blurb: "Police said Udaipur was under control on Monday morning, ThePrint reports, carrying PTI. All four adult accused have been arrested and a minor detained; police say one of the accused was shot in the leg after snatching a policeman's pistol. Mobile internet in 12 police station areas was suspended until 5 pm on Monday.",
    source: "ThePrint",
    url: "https://theprint.in/india/situation-in-udaipur-under-control-day-after-violence-over-youths-murder/3125744/",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "udaipur-violence"
  },
  {
    headline: "Assam Assembly Resumes Winter Session with Heavy Legislative Agenda",
    blurb: "The Assam Assembly resumed its winter session on 14 December, due to run until 18 December, The Sentinel reports. More than a dozen bills are on the agenda, including a green cess on polluting industries, flood-zone construction curbs and changes affecting autonomous councils, along with a supplementary budget. The opposition is expected to question recent land revenue increases.",
    source: "The Sentinel",
    url: "https://www.sentinelassam.com/north-east-india-news/assam-news/assam-assembly-resumes-winter-session-with-heavy-legislative-agenda",
    category: "states",
    lean: "center",
    date: "2026-12-14",
    topic: "assam-winter-session"
  },
  {
    headline: "Over 160 IndiGo flights cancelled as Microsoft outage disrupts airline systems",
    blurb: "A Microsoft Azure outage disrupted IndiGo's booking and check-in systems, and the airline's website listed 166 cancelled flights as of 7.40 am on Monday, Scroll reports. IndiGo said by 7 am that its systems were running and services were stabilising. The Civil Aviation Ministry asked passengers to check flight status before leaving for the airport.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097726/over-160-indigo-flights-cancelled-as-microsoft-outage-disrupts-airline-systems",
    category: "national",
    lean: "left",
    date: "2026-12-14",
    topic: "indigo-outage"
  },
  {
    headline: "Supriya Sule's 'Third Front' Hint Triggers Congress Attack, Cautious BJP Response",
    blurb: "Outlook reports that NCP (SP) working president Supriya Sule floated the idea of parties between the Congress and BJP staying together. The state Congress chief mocked it as the BJP's 'B team', a BJP minister rejected that charge, and an NCP (SP) MP said the party's top leaders would decide its direction.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/supriya-sule-hints-at-third-front-in-maharashtra-sparks-congress-and-bjp-reaction",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "mva-ncp-split"
  },
  {
    headline: "'Deadlines Are Always Pushed': Akhilesh Yadav Responds To Congress's 17 December Ultimatum",
    blurb: "Oneindia reports that Akhilesh Yadav brushed aside the Congress's 17 December deadline for a UP seat-sharing deal and denied any disagreement. It reports the Congress is seeking 181 of the 403 seats, while SP leader Ram Gopal Yadav said the party had offered 26.",
    source: "Oneindia",
    url: "https://www.oneindia.com/india/deadlines-are-always-pushed-akhilesh-yadav-responds-to-congress-17-december-ultimatum-8288227.html",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "sp-congress-up"
  },
  {
    headline: "Rajasthan Muslim Alliance flags concerns over UCC Bill to CM",
    blurb: "A day before the vote, the alliance asked for the bill to go to a select committee, PTI reports via Siasat. It objected to the inheritance provisions, penalties for customary divorce and police being sent live-in couples' details, citing privacy and religious-freedom guarantees.",
    source: "Siasat",
    url: "https://siasat.com/rajasthan-muslim-alliance-flags-concerns-over-ucc-bill-to-cm-3600407",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "rajasthan-ucc"
  },
  {
    headline: "Upendra Kushwaha's RLM Split: 3 Of 4 MLAs Move EC, Claim Party Name & Symbol",
    blurb: "Three of the Rashtriya Lok Morcha's four Bihar MLAs have asked the Election Commission to recognise their claim to the party, and they accuse its chief Upendra Kushwaha of nepotism, Outlook reports. Kushwaha says the trouble began when he rejected their proposal to merge the party.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/upendra-kushwaha-rlm-split-rebel-mlas-election-commission-party-symbol",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "rlm-split"
  },
  {
    headline: "'Annapurna Bhandar' aid to reach women from Dec 14, 'Bharosa' scheme to start in Jan: Suvendu",
    blurb: "Chief Minister Suvendu Adhikari said on 13 December that Annapurna payments would reach accounts from Monday and that a Bharosa scheme for unemployed youth would start in January, with Rs 2,000 for graduates and Rs 1,500 for non-graduates, ThePrint reports, carrying PTI.",
    source: "ThePrint",
    url: "https://theprint.in/india/annapurna-bhandar-aid-to-reach-women-from-dec-14-bharosa-scheme-to-start-in-jan-suvendu/3125545/",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "bengal-bharosa"
  },
  {
    headline: "Road rage death sparks protests, market closure in Udaipur city",
    blurb: "A murder case has been registered over the death of 20-year-old Rahul Gayari, with four people arrested and a minor detained, The Pioneer reports. According to the family's complaint, he was attacked after his autorickshaw allegedly brushed a motorcycle. Protests on 13 December brought shop closures, stone-pelting between two groups and police action.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/page1/road-rage-death-sparks-protests-market-closure-in-udaipur-city",
    category: "states",
    lean: "right",
    date: "2026-12-13",
    topic: "udaipur-violence"
  },
  {
    headline: "40 arrested, 46 detained over attack on officials in Assam's Nellie",
    blurb: "Police have arrested 40 people and detained 46 others over the 8 December attack on officials discussing land acquisition for a proposed defence park at Nellie in Morigaon district, ThePrint reports, carrying PTI. Several police personnel were injured. The state Cabinet had approved about 6,000 bighas for the park in November.",
    source: "ThePrint",
    url: "https://theprint.in/india/40-arrested-46-detained-over-attack-on-officials-in-assams-nellie/3125665/",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "nellie-defence-park"
  },
  {
    headline: "Udaipur tense after youth's road rage murder, prohibitory orders imposed",
    blurb: "Alongside the curbs on gatherings, National Herald reports that shops linked to the Waqf Board were reportedly set on fire and that there were reports of a Muslim man being assaulted and an elderly man attacked during the protests, in which Hindu organisations took part. The victim's family had refused to accept the body, seeking demolition of the accused's houses, compensation and a government job.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/udaipur-violence-youth-murder-road-rage-protests",
    category: "states",
    lean: "left",
    date: "2026-12-13",
    topic: "udaipur-violence"
  },
  {
    headline: "Sri Lanka President Dissanayake to be Republic Day 2027 chief guest",
    blurb: "Sri Lankan President Anura Kumara Dissanayake has accepted an invitation to be chief guest at India's Republic Day on 26 January 2027, The Week reports, citing a Sunday Times (Sri Lanka) report that relied on sources. It would be the first time since 2014 that a leader from India's immediate neighbourhood has been invited for the role, the report says.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/12/13/sri-lanka-president-dissanayake-to-be-republic-day-2027-chief-guest.html",
    category: "world",
    lean: "center",
    date: "2026-12-13",
    topic: "republic-day-guest"
  },
  {
    headline: "CEC Gyanesh Kumar holds first media interaction since SIR, announces postal ballots for displaced voters in Manipur",
    blurb: "Organiser reports that Chief Election Commissioner Gyanesh Kumar said displaced electors can vote by postal ballot from relief camps in the coming Manipur Assembly election. No schedule or number of phases has been announced; he said parties' request for single-phase polling would be considered. The Assembly's term ends on March 13, 2027.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/13/432257/bharat/cec-gyanesh-kumar-holds-first-media-interaction-since-sir-announces-postal-ballots-for-displaced-voters-in-manipur",
    category: "states",
    lean: "right",
    date: "2026-12-13",
    topic: "manipur-polls"
  },
  {
    headline: "BSF foils infiltration bid, unearths 150-metre cross-border tunnel in Samba",
    blurb: "A search on December 13 found a 150-metre tunnel along the International Border in Jammu's Samba district, a day after the BSF stopped a suspected infiltration attempt, The Federal reports, carrying PTI and citing officials. Officials said three to four infiltrators were believed involved and their fate was not known. The BSF had not yet issued an official statement.",
    source: "The Federal",
    url: "https://thefederal.com/category/states/north/jammu-and-kashmir/bsf-foils-infiltration-bid-unearths-150-metre-cross-border-tunnel-in-samba-266084",
    category: "defence",
    lean: "center",
    date: "2026-12-13",
    topic: "samba-tunnel"
  },
  {
    headline: "Rajnath Singh, Adityanath inaugurate military drone technology facility at IIT-Kanpur",
    blurb: "Defence Minister Rajnath Singh and Chief Minister Yogi Adityanath opened the National Military Drone Technology Hub at IIT-Kanpur on December 13, PTI reports via ThePrint. It carries a proposed investment of Rs 500 crore, with the Army Design Bureau as nodal agency, to develop, test and certify military drones and counter-drone systems.",
    source: "ThePrint",
    url: "https://theprint.in/india/rajnath-singh-adityanath-inaugurate-military-drone-technology-facility-at-iit-kanpur/3125318/",
    category: "defence",
    lean: "center",
    date: "2026-12-13",
    topic: "drone-hub"
  },
  {
    headline: "MK Stalin Calls Rahul Gandhi A ‘Broken Record’ Over Repeated ‘Betrayal’ Allegations Against DMK",
    blurb: "DMK president MK Stalin called Rahul Gandhi a \"broken record\" on December 13 for accusing his party of betrayal over the delimitation law, The Hans India reports. Stalin defended the DMK's support and asked Gandhi to find out where the TVK stands. The report says Congress had not immediately responded.",
    source: "Hans India",
    url: "https://www.thehansindia.com/tamilnadu/mk-stalin-calls-rahul-gandhi-a-broken-record-over-repeated-betrayal-allegations-against-dmk-1151166",
    category: "national",
    lean: "center",
    date: "2026-12-13",
    topic: "delimitation"
  },
  {
    headline: "BJP reconstitutes National Executive Committee ahead of 2027 Assembly polls, PM Modi, Advani and Raghav Chadha among members",
    blurb: "BJP president Nitin Nabin has reconstituted the party's National Executive with 95 members and 35 special invitees, OpIndia reports. Raghav Chadha, who left the Aam Aadmi Party, is among the new entrants. The body is due to meet in Delhi on December 19 and 20.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/bjp-national-executive-committee-2027-assembly-elections-modi-advani-chadha/",
    category: "national",
    lean: "right",
    date: "2026-12-13",
    topic: "bjp-executive"
  },
  {
    headline: "Sanjay Kumar Jha new JD(U) national president",
    blurb: "Rajya Sabha MP Sanjay Kumar Jha took over as JD(U) national president on December 13, succeeding Nitish Kumar, at a party meeting in Patna, ANI reports via ThePrint. Bihar Deputy Chief Minister Vijay Kumar Choudhary said Nitish Kumar alone would decide what post his son Nishant Kumar gets.",
    source: "ThePrint",
    url: "https://theprint.in/politics/sanjay-kumar-jha-new-jdu-national-president/3125405/",
    category: "national",
    lean: "center",
    date: "2026-12-13",
    topic: "jdu-president"
  },
  {
    headline: "Tanker carrying 19 Indian sailors hit by projectile in Strait of Hormuz",
    blurb: "The Marshall Islands-flagged tanker MT Captain Leon was hit by an unidentified projectile in the Strait of Hormuz on December 11, ThePrint reports. Shipping Minister Sarbananda Sonowal said all 19 Indian crew were safe and uninjured. It is not clear who fired it.",
    source: "ThePrint",
    url: "https://theprint.in/india/tanker-carrying-19-indian-sailors-hit-by-projectile-in-strait-of-hormuz/3125358/",
    category: "world",
    lean: "center",
    date: "2026-12-13",
    topic: "hormuz-tanker"
  },
  {
    headline: "Govt proposes JJ Act overhaul, seeks to replace 'juvenile' with 'child'; proposes stricter penalties",
    blurb: "The Union government has released a draft bill to replace the juvenile justice law, open for public comments until December 21, PTI reports via DT Next. It would use \"child\" in place of \"juvenile\", rename bodies including the Juvenile Justice Board, and raise penalties for several offences.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/national/govt-proposes-jj-act-overhaul-seeks-to-replace-juvenile-with-child-proposes-stricter-penalties",
    category: "national",
    lean: "center",
    date: "2026-12-13",
    topic: "jj-act-draft"
  },
  {
    headline: "India's New Assault Rifle: Sher in Name, Russian by Design",
    blurb: "In an analysis for The Wire, Rahul Bedi argues that the AK-203 made near Amethi is an achievement in local manufacturing but not an Indian design. He notes that the government puts indigenous content at 100%, and that Army user trials are still required before series production.",
    source: "The Wire",
    url: "https://m.thewire.in/article/security/indias-new-assault-rifle-sher-in-name-russian-by-design",
    category: "defence",
    lean: "left",
    date: "2026-12-13",
    topic: "ak203-rifle"
  },
  {
    headline: "Keralam CM Satheesan distances govt from Nalanda Dialogue, seeks explanation from GIFT, organisers",
    blurb: "Chief Minister V D Satheesan said on December 13 that his government did not organise the Keralam Nalanda Dialogue and had not permitted its name, or his, to be used, PTI reports via ThePrint. Explanations will be sought from the organisers. Congress MP Shashi Tharoor defended archaeologist K K Muhammed's participation.",
    source: "ThePrint",
    url: "https://theprint.in/india/keralam-cm-satheesan-distances-govt-from-nalanda-dialogue-seeks-explanation-from-gift-organisers/3125457/",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "nalanda-dialogue"
  },
  {
    headline: "Delhi HC permits Vinesh Phogat to participate in Haryana state trials",
    blurb: "The Delhi High Court on December 13 allowed Vinesh Phogat to take part in the weigh-in for the Haryana state trials on December 14, DT Next reports. The interim relief came while she challenges her six-month suspension by the Wrestling Federation of India. A copy of the order was awaited.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/national/delhi-hc-permits-vinesh-phogat-to-participate-in-haryana-state-trials",
    category: "courts",
    lean: "center",
    date: "2026-12-13",
    topic: "vinesh-wfi"
  },
  {
    headline: "Delhi HC Says Vinesh Phogat's Suspension Is In Abeyance, Paves Way For Participation In Trials",
    blurb: "The Wire reports the reasoning behind the December 13 interim order: Justice Neena Bansal Krishna held the wrestling federation's suspension in abeyance, citing an earlier court order of October 29, and observed that Phogat had not been given a hearing. She may take part in the December 14 state trials if otherwise qualified. The case is next listed on December 14.",
    source: "The Wire",
    url: "https://m.thewire.in/article/law/delhi-hc-vinesh-phogat-suspension-in-abeyance-haryana-selection-trials",
    category: "courts",
    lean: "left",
    date: "2026-12-13",
    topic: "vinesh-wfi"
  },
  {
    headline: "Mamata dismisses CM's claim that her house's on port land, shows documents to media",
    blurb: "Former Chief Minister Mamata Banerjee rejected Chief Minister Suvendu Adhikari's claim that her Kalighat home stands on Port Trust land and showed documents to reporters, PTI reports via ThePrint. Adhikari had on December 12 asked for the property papers to be examined. The dispute is unresolved.",
    source: "ThePrint",
    url: "https://theprint.in/india/mamata-dismisses-cms-claim-that-her-houses-on-port-land-shows-documents-to-media/3125319/",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "kalighat-land"
  },
  {
    headline: "‘Jinnah glorifiers must be punished’: Amit Shah targets Rahul Gandhi over remark by Congress leader in UP rally",
    blurb: "At a rally in Darbhanga on December 12, Home Minister Amit Shah attacked Rahul Gandhi and the Congress over a UP Congress leader's reference to Muhammad Ali Jinnah, Organiser reports. The leader, Rajendra Pal Gautam, has apologised, calling it a slip of the tongue, and the Congress has disowned the remark.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/13/432216/bharat/jinnah-glorifiers-must-be-punished-amit-shah-targets-rahul-gandhi-over-remark-by-congress-leader-in-up-rally/",
    category: "national",
    lean: "right",
    date: "2026-12-13",
    topic: "jinnah-remark"
  },
  {
    headline: "Rahul Gandhi and Akhilesh Yadav to meet: Congress-SP alliance talks reach crucial stage over seat-sharing",
    blurb: "Seat-sharing for the 2027 Uttar Pradesh election is still open between the Congress and the Samajwadi Party, The Week reports. It says the Congress has lowered its ask from 181 to about 120 seats, against an SP offer it puts at 26, though figures differ. Akhilesh Yadav has told party leaders the two will contest together.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/12/13/rahul-gandhi-and-akhilesh-yadav-to-meet-congress-sp-alliance-talks-reach-crucial-stage-over-seat-sharing.html",
    category: "national",
    lean: "center",
    date: "2026-12-13",
    topic: "sp-congress-up"
  },
  {
    headline: "Bangladesh Minister claims Ganges Treaty valid until Dec 31, despite crossing 30 years",
    blurb: "Bangladesh's junior water resources minister, Forhad Hossain Azad, claims the 1996 treaty stays in effect until December 31 although its 30-year term ended on December 12, ANI reports via The Tribune. Other reports describe it as lapsed. India has said the Joint Rivers Commission is the platform for talks.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/world/bangladesh-minister-claims-ganges-treaty-valid-until-dec-31-despite-crossing-30-years",
    category: "world",
    lean: "center",
    date: "2026-12-13",
    topic: "ganga-treaty"
  },
  {
    headline: "Ganga water treaty lapses without renewal, Bangladesh begs for talk with India: Here is what happened",
    blurb: "OpIndia reports that the 30-year treaty lapsed on December 12 without a successor. It quotes Bangladesh's water resources minister as saying there had been no new development since a December 4 letter from India, and former diplomat Veena Sikri as saying India will not be rushed into negotiations.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/ganga-water-treaty-lapses-without-renewal-bangladesh-begs-for-talk-with-india-here-is-what-happened/",
    category: "world",
    lean: "right",
    date: "2026-12-13",
    topic: "ganga-treaty"
  },
  {
    headline: "Modi in Ottawa: India, Canada Finalise Trade Deal, Set Up Joint Security Task Force",
    blurb: "The Wire reports that India and Canada concluded trade pact talks, set a C$70 billion trade target for 2030 and created a joint task force on transnational crime and terrorism. It notes that neither prime minister explicitly mentioned the security allegations, including the Nijjar case, in public statements.",
    source: "The Wire",
    url: "https://m.thewire.in/article/diplomacy/modi-in-ottawa-india-canada-finalise-trade-deal-set-up-joint-security-task-force",
    category: "world",
    lean: "left",
    date: "2026-12-13",
    topic: "modi-canada"
  },
  {
    headline: "People Against SIR Condemns Delhi Police For Summoning Three Activists a Day After Reassuring Them",
    blurb: "The group People Against SIR-Delhi says police sent fresh notices to three activists on December 12, less than a day after telling them they would not be summoned again, The Wire reports. The notices relate to a December 10 protest against the voter roll revision. The group calls the move arbitrary.",
    source: "The Wire",
    url: "https://m.thewire.in/article/rights/people-against-sir-condemns-delhi-police-for-summoning-three-activists-a-day-after-reassuring-them",
    category: "national",
    lean: "left",
    date: "2026-12-13",
    topic: "sir-protest"
  },
  {
    headline: "Over 1,000 rescued from snowbound J&K’s Zojila Pass",
    blurb: "Police, the Border Roads Organisation, disaster responders and the CRPF, with army support, spent about 10 hours moving more than 1,000 stranded people off the Zojila Pass, National Herald reports. Police counted 377 vehicles. An avalanche hit a police vehicle during the operation, and the four people in it escaped.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/over-1000-rescued-from-snowbound-jammu-and-kashmirs-zojila-pass",
    category: "states",
    lean: "left",
    date: "2026-12-13",
    topic: "zojila-rescue"
  },
  {
    headline: "TN: 603 mills suspend paddy procurement, seek govt help over mounting losses",
    blurb: "About 603 rice mills in Tamil Nadu have stopped accepting paddy for milling for 10 days, National Herald reports. The millers' association says high-moisture, poor-quality paddy is causing losses. The report says the halt raises fears of raw rice shortages at ration shops, and it carries no government response.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/tamil-nadu-603-mills-suspend-paddy-procurement-seek-govt-help-over-mounting-losses",
    category: "states",
    lean: "left",
    date: "2026-12-13",
    topic: "tn-paddy"
  },
  {
    headline: "Telangana reports seventh Nipah case; surveillance intensified in Haryana",
    blurb: "Haryana has stepped up contact tracing after people travelling from Telangana fell ill and died, The News Minute reports. All 19 samples from Haryana tested negative for Nipah, and post-mortems on three of the dead cited a severe lung infection and cardiac arrest. Telangana's confirmed cases stood at seven on December 12.",
    source: "The News Minute",
    url: "https://www.thenewsminute.com/telangana/telangana-reports-seventh-nipah-case-surveillance-intensified-in-haryana",
    category: "states",
    lean: "center",
    date: "2026-12-13",
    topic: "nipah"
  },
  {
    headline: "India and Canada conclude CEPA negotiations: What India gains, which sectors benefit and how farmers' interests are protected",
    blurb: "OpIndia's explainer says Canada will scrap duties on about 98% of tariff lines, helping textiles, leather and jewellery exports, while India keeps dairy and other sensitive farm items out of its concessions. The text still needs legal scrutiny and approvals, and both sides aim to sign in 2027.",
    source: "OpIndia",
    url: "https://opindia.com/2026/12/india-canada-cepa-trade-deal-tariff-benefits",
    category: "economy",
    lean: "right",
    date: "2026-12-13",
    topic: "modi-canada"
  },
  {
    headline: "India, Canada sign four agreements to deepen defence, skills cooperation",
    blurb: "India and Canada signed four documents in Ottawa on December 12, covering protection of classified information, defence cooperation, skill development and talent and innovation, PTI reports via ThePrint. External Affairs Minister S Jaishankar announced them after meeting his Canadian counterpart and the Canadian defence minister.",
    source: "ThePrint",
    url: "https://theprint.in/world/india-canada-sign-four-agreements-to-deepen-defence-skills-cooperation/3125110/",
    category: "world",
    lean: "center",
    date: "2026-12-13",
    topic: "modi-canada"
  },
  {
    headline: "Ramachandra Guha: If a regime is deeply unpopular, gerrymandering can't help",
    blurb: "In an opinion column for Scroll, historian Ramachandra Guha argues that the new delimitation law threatens Indian democracy because it could enable gerrymandering. He also argues that public discontent can still defeat it, and that opposition parties should plan for 2027 and 2029 on that basis.",
    source: "Scroll",
    url: "https://scroll.in/article/1097717/ramachandra-guha-if-a-regime-is-deeply-unpopular-gerrymandering-cant-help",
    category: "opinion",
    lean: "left",
    date: "2026-12-13",
    topic: "delimitation"
  },
  {
    headline: "Keralam: LDF and UDF betrayed women by opposing Women's Reservation Bill, says BJP leader R Sreelekha",
    blurb: "BJP state vice president R Sreelekha, speaking in Thiruvananthapuram on December 11, said both the LDF and the UDF had betrayed women through the Kerala Assembly's resolution against the bills, Organiser reports. She also called the Congress's gerrymandering charge hypocritical.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/13/432176/bharat/keralam-ldf-and-udf-betrayed-women-by-opposing-womens-reservation-bill-says-bjp-leader-r-sreelekha/",
    category: "states",
    lean: "right",
    date: "2026-12-13",
    topic: "delimitation"
  },
  {
    headline: "Judge says speech rights not selective, bars DMK MLA Markandayan's arrest before Dec 15",
    blurb: "The Madras High Court on December 12 barred police from arresting DMK MLA G V Markandayan before December 15 while it hears his anticipatory bail plea, DT Next reports. The case concerns remarks he is alleged to have made about MDMK leader Durai Vaiko. Markandayan says he meant no threat.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/tamilnadu/judge-says-speech-rights-not-selective-bars-dmk-mla-markandayans-arrest-before-dec-15",
    category: "courts",
    lean: "center",
    date: "2026-12-13",
    topic: "dmk-markandayan"
  },
  {
    headline: "Tamil Nadu: Madras HC orders removal of encroachments from sacred Thiruvannamalai hill and Girivalam path",
    blurb: "A Madras High Court Division Bench has directed authorities to remove encroachments from Arunachala Hill and the Girivalam path, Organiser reports. Eligible homeless poor families are to be given house sites or tenements before removal. The order is dated November 30, and compliance is to be reported on January 6, 2027.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/13/432193/bharat/tamil-nadu-madras-hc-orders-removal-of-encroachments-from-sacred-thiruvannamalai-hill-and-girivalam-path/",
    category: "courts",
    lean: "right",
    date: "2026-12-13",
    topic: "thiruvannamalai"
  },
  {
    headline: "Nagaland constitutes 13-member interim council for Frontier Nagaland Territorial Authority",
    blurb: "A PTI report carried by ThePrint says the Nagaland government notified a 13-member interim council on December 12 to oversee the Frontier Nagaland Territorial Authority until it is formally constituted under the FNTA Act, 2026. Members were nominated on the recommendation of the Eastern Nagaland People's Organisation after consulting tribal councils, and the council can run for at most a year. The report names no chairperson and carries no reactions.",
    source: "ThePrint",
    url: "https://theprint.in/india/nagaland-constitutes-13-member-interim-council-for-frontier-nagaland-territorial-authority/3124984/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "nagaland-fnta"
  },
  {
    headline: "Cong sends Surjewala to Bihar, alliance with RJD under review",
    blurb: "The Congress has named Randeep Surjewala as observer for Bihar, with a state unit meeting on December 15 to discuss the future of the RJD alliance, The Tribune reports, citing sources. The strain follows votes by three RJD Lok Sabha MPs for the delimitation-linked amendment.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/cong-sends-surjewala-to-bihar-alliance-with-rjd-under-review",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "bihar-congress-rjd"
  },
  {
    headline: "EU, India to Sign Free Trade Agreement Next Week, Von der Leyen Confirms",
    blurb: "European Commission President Ursula von der Leyen confirmed the pact will be signed when she meets Prime Minister Modi, expected on 16 December in Brussels, DD India reports, citing ANI. It aims to cut or remove tariffs on more than 90% of goods.",
    source: "DD India",
    url: "https://ddindia.co.in/2026/12/eu-india-to-sign-free-trade-agreement-next-week-von-der-leyen-confirms/",
    category: "world",
    lean: "state-run",
    date: "2026-12-12",
    topic: "india-eu-fta"
  },
  {
    headline: "Rajendra Pal Gautam clarifies Jinnah remark, expresses regret for slip",
    blurb: "Uttar Pradesh Congress in-charge Rajendra Pal Gautam has apologised for naming Muhammad Ali Jinnah at a Mathura rally, saying he had meant Abdul Ghaffar Khan, The News Mill reports, with ANI inputs. Congress distanced itself from the remark, which Jairam Ramesh called \"most unfortunate\".",
    source: "The News Mill",
    url: "https://thenewsmill.com/2026/12/rajendra-pal-gautam-clarifies-jinnah-remark-expresses-regret-for-slip/",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "jinnah-remark"
  },
  {
    headline: "BJP, Congress workers clash in Thane over Jinnah remark; police personnel injured",
    blurb: "BJP and Congress workers clashed outside the Congress office in Thane on 12 December during a BJP protest over the Jinnah remark, The Pioneer reports, with stone-pelting that left several police personnel injured. Police detained workers from both parties; no case had been registered when the report was published.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/bjp-congress-workers-clash-in-thane-over-jinnah-remark-police-personnel-injured",
    category: "states",
    lean: "right",
    date: "2026-12-12",
    topic: "jinnah-remark"
  },
  {
    headline: "Akhilesh Yadav Has Visited the Ram Temple, But Can he Hold the Muslim-Dalit-OBC Coalition together?",
    blurb: "An analysis in The Wire argues that Akhilesh Yadav's first Ram temple visit blunts a BJP line of attack, but that his harder task before the 2027 Uttar Pradesh election is to reassure Muslim voters and widen support among Dalits and non-Yadav OBCs through candidate selection and party posts.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/akhilesh-yadav-has-visited-the-ram-temple-but-can-he-hold-the-muslim-dalit-obc-coalition-together",
    category: "opinion",
    lean: "left",
    date: "2026-12-12",
    topic: "akhilesh-ayodhya"
  },
  {
    headline: "Prashant Kishor says he is open to forming an alliance with Congress in Bihar",
    blurb: "Jan Suraaj founder Prashant Kishor said on December 11 that he is open to an alliance with the Congress in Bihar if it first ends ties with the RJD, Scroll reports. He alleged that the RJD has harmed the state. The Congress central leadership had not yet commented on the state unit's break with the RJD.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097716/prashant-kishor-says-he-is-open-to-forming-an-alliance-with-congress-in-bihar",
    category: "states",
    lean: "left",
    date: "2026-12-12",
    topic: "bihar-congress-rjd"
  },
  {
    headline: "Building 2 nuclear attack subs; not hard to target ports if they aid China in conflict: Navy chief",
    blurb: "Navy chief Admiral Krishna Swaminathan said the government has approved two nuclear-powered attack submarines, which the Navy is building, ThePrint reports. Speaking at a Delhi think-tank event, he said a country that lets a warring party's forces use its seaports would itself become a belligerent.",
    source: "ThePrint",
    url: "https://theprint.in/defence/building-2-nuclear-attack-subs-not-hard-to-target-ports-if-they-aid-china-in-conflict-navy-chief/3124621/",
    category: "defence",
    lean: "center",
    date: "2026-12-12",
    topic: "navy-submarines"
  },
  {
    headline: "Nagaland Assembly withdraws report on compulsory singing of Vande Mataram",
    blurb: "The Nagaland Assembly on December 12 withdrew a committee report and its recommendations on the singing or playing of Vande Mataram, citing “prevailing circumstances”, PTI reports via ThePrint. The Naga Students' Federation had protested a day earlier. In March the House had opposed compulsory singing and sent the matter to a committee.",
    source: "ThePrint",
    url: "https://theprint.in/india/nagaland-assembly-withdraws-report-on-compulsory-singing-of-vande-mataram/3124582/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "nagaland-vande-mataram"
  },
  {
    headline: "Former NITI Aayog member VK Paul to head 8-member panel reviewing UGC equity rules",
    blurb: "The University Grants Commission has set up an eight-member committee under V K Paul to review its 2026 equity regulations, The Tribune reports, carrying PTI. It will look at the definition of caste-based discrimination, segregation and the omission of ragging. The Supreme Court stayed the rules in January and wants the panel's report within eight weeks.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/former-niti-aayog-member-vk-paul-to-head-panel-reviewing-ugc-equity-regulations/",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "ugc-equity"
  },
  {
    headline: "Delimitation and women's quota laws cross final Constitutional hurdle",
    blurb: "President Droupadi Murmu gave assent on December 12 to the constitutional amendment, the Delimitation Act and a Union Territories law, The Federal reports. The government is next expected to set up a Delimitation Commission to redraw constituencies, with public objections invited before its report.",
    source: "The Federal",
    url: "https://thefederal.com/category/news/delimitation-and-womens-quota-laws-cross-final-constitutional-hurdle-265987",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
  },
  {
    headline: "Gujarat Deputy CM speaks to Akal Takht Jathedar, offers apology over gurdwara demolition",
    blurb: "Gujarat Deputy Chief Minister Harsh Sanghavi expressed regret for the government over the demolition of a gurdwara in Visnagar and acknowledged a serious administrative mistake, The Tribune reports. The acting Akal Takht Jathedar sought strict action against the officials responsible. Land has been allotted for a new gurdwara.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/punjab/gujarat-deputy-cm-speaks-to-akal-takht-jathedar-offers-apology-over-gurdwara-demolition/",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "visnagar-gurdwara"
  },
  {
    headline: "Gujarat suspends officer, allots land for gurdwara as demolition sparks outrage",
    blurb: "National Herald reports that the Visnagar municipality razed the gurdwara on December 8 during an anti-encroachment drive. AAP and the Akali Dal (Waris Punjab De) allege the Guru Granth Sahib was inside at the time; the BJP says the scripture was safe and denies sacrilege.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/gujarat-gurdwara-demolition-row-visnagar-officer-suspended",
    category: "states",
    lean: "left",
    date: "2026-12-12",
    topic: "visnagar-gurdwara"
  },
  {
    headline: "Reliance pays Rs 16,371 crore to close KG-D6 dispute",
    blurb: "Reliance Industries has agreed to pay the government Rs 16,371 crore, in two instalments due in December 2026 and April 2027, to settle a dispute over alleged gas migration from ONGC fields into its KG-D6 block, The Hans India reports. The mediated settlement carries no admission of liability or wrongdoing by Reliance, and the Supreme Court has disposed of the company's petition.",
    source: "Hans India",
    url: "https://www.thehansindia.com/business/reliance-pays-rs-16371-crore-to-close-kg-d6-dispute-1150727",
    category: "economy",
    lean: "center",
    date: "2026-12-12",
    topic: "kg-basin"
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
    headline: "SP MLA votes in favour as Uttar Pradesh Assembly ratifies delimitation bill amid Opposition protests",
    blurb: "The resolution moved by Chief Minister Yogi Adityanath passed by voice vote on December 12 amid opposition protests, Deccan Herald reports. SP members walked out before the vote, but SP MLA Swami Omvesh defied the party line and backed it. Under the change, UP's Assembly would grow from 403 to 605 seats and its Lok Sabha seats from 80 to 120.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/uttar-pradesh/sp-mla-votes-in-favour-as-uttar-pradesh-assembly-ratifies-delimitation-bill-amid-opposition-protests-4251864",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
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
    headline: "MP UCC Bill Receives Presidential Nod, May Come Into Force On Jan 1",
    blurb: "President Droupadi Murmu has assented to Madhya Pradesh's Uniform Civil Code Bill, Chief Minister Mohan Yadav announced, Deccan Chronicle reports. An official says it may take effect on January 1, 2027, after notification. The bill bans polygamy and requires marriages, divorces and live-in relationships to be registered.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/nation/mp-ucc-bill-receives-presidential-nod-may-come-into-force-on-jan-1-2013314",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "mp-ucc"
  },
  {
    headline: "When the mountain spoke up, said no",
    blurb: "In a National Herald opinion piece on the first elections to Ladakh's eight new Hill Development Councils, the writer notes that the Congress won 50 seats and the BJP 20, and argues that changes to voter rolls and ward boundaries did not save the BJP. The piece calls for local consent rather than central control.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/ladakh-hill-council-elections-congress-victory-delimitation-gerrymandering",
    category: "opinion",
    lean: "left",
    date: "2026-12-12",
    topic: "ladakh-councils"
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
    headline: "Bengal CM warns of legal action against Mamata Banerjee over Diamond Harbour incident (Lead)",
    blurb: "Chief Minister Suvendu Adhikari rejected Trinamool's allegations over the attack on Abhishek Banerjee's convoy on December 12, IANS reports via The Hans India. He said charges would be filed against Mamata Banerjee for obstructing traffic, and that Abhishek Banerjee is entitled only to X-category security.",
    source: "Hans India",
    url: "https://www.thehansindia.com/kolkata/bengal-cm-warns-of-legal-action-against-mamata-banerjee-over-diamond-harbour-incident-lead-1150938",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "West Bengal Assembly Passes Reservation Amendment Bill, Introduces 10% EWS Quota in Higher Education",
    blurb: "Republic World, carrying ANI, reports that the Assembly passed the amendment on 11 December. It adds up to 10% of seats for Economically Weaker Sections, ties the OBC definition to the 1993 Backward Classes Commission law, and takes effect from 18 May 2026 once enacted.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/west-bengal-assembly-passes-reservation-amendment-bill-introduces-10-ews-quota-in-higher-education-2026-12-11-143067",
    category: "states",
    lean: "right",
    date: "2026-12-11",
    topic: "bengal-obc-quota"
  },
  {
    headline: "Congress backs Nellie eviction; demands compensation for affected Indian citizens",
    blurb: "A Congress delegation that visited Nellie said it does not object to removing encroachments from government land but wants fair compensation and rehabilitation for affected Indian citizens, The Assam Tribune reports. A delegation member alleged a possible third-party role in the violence and sought an inquiry. Residents have said ancestral farmland is being taken without adequate consultation.",
    source: "The Assam Tribune",
    url: "https://assamtribune.com/assam/congress-backs-nellie-eviction-demands-compensation-for-affected-indian-citizens-1623836",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "nellie-defence-park"
  },
  {
    headline: "India, Czech Republic elevate ties to strategic partnership, set 5-year goal to triple bilateral trade",
    blurb: "Prime Minister Narendra Modi and Czech Prime Minister Andrej Babis raised ties to a strategic partnership in Prague and set a goal of tripling annual trade, now over $4 billion, in five years, Deccan Herald reports. Seven agreements were signed, covering areas including nuclear energy and defence.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/india-czech-republic-elevate-ties-to-strategic-partnership-set-5-year-goal-to-triple-bilateral-trade-4250036",
    category: "world",
    lean: "center",
    date: "2026-12-11",
    topic: "modi-czech"
  },
  {
    headline: "Centre to decide on online NEET format in 10 days, says Pralhad Joshi",
    blurb: "Education Minister Pralhad Joshi said the Centre will decide within seven to 10 days whether NEET moves online or stays pen-and-paper, Business Standard reports. NEET-UG 2026 was cancelled in May after a paper leak and held again in June. A task force led by Nandan Nilekani is studying exam reforms.",
    source: "Business Standard",
    url: "https://www.business-standard.com/india-news/centre-to-decide-on-online-neet-format-in-10-days-says-pralhad-joshi-126121101266_1.html",
    category: "national",
    lean: "center",
    date: "2026-12-11",
    topic: "neet-format"
  },
  {
    headline: "Modi Cabinet Approves UN High Seas Treaty Ratification, Giving India A Greater Say In Governance Of Nearly 65 Per Cent Of World's Oceans",
    blurb: "Swarajya reports that a UN notification records India's ratification on December 4 and that the treaty takes effect for India on January 3, 2027. It says India's position is that the agreement does not affect its sovereignty or maritime jurisdiction.",
    source: "Swarajya",
    url: "https://swarajyamag.com/politics/modi-cabinet-approves-un-high-seas-treaty-ratification-giving-india-a-greater-say-in-governance-of-nearly-65-per-cent-of-worlds-oceans",
    category: "world",
    lean: "right",
    date: "2026-12-11",
    topic: "high-seas-treaty"
  },
  {
    headline: "Manipur: Persons displaced by ethnic violence can cast votes via postal ballots",
    blurb: "Scroll reports the postal ballot decision against the background of the conflict: these will be Manipur's first state polls since violence began in May 2023, and about 24,000 displaced people remain in relief camps, according to figures given to the Assembly. Final electoral rolls are due on January 4.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097697/manipur-voters-displaced-by-ethnic-violence-can-cast-votes-through-postal-ballots-ec",
    category: "states",
    lean: "left",
    date: "2026-12-11",
    topic: "manipur-polls"
  },
  {
    headline: "Internally displaced persons in Manipur to get postal ballot option in assembly polls: CEC",
    blurb: "Speaking in Imphal, Chief Election Commissioner Gyanesh Kumar said no displaced voter would be left behind, PTI reports via ThePrint. He said police and district officials had assured the Commission that polling would be free of violence.",
    source: "ThePrint",
    url: "https://theprint.in/india/internally-displaced-persons-in-manipur-to-get-postal-ballot-option-in-assembly-polls-cec/3123810/",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "manipur-polls"
  },
  {
    headline: "Draft paper on AI regulation: Govt body may gather ‘intel’, firms can’t blame AI’s ‘probabilistic nature’",
    blurb: "A MeitY consultation paper reviewed by ThePrint proposes that the IndiaAI Safety Institute could gather information on AI risks and seek access to systems and logs, and that companies should not escape liability because AI output is probabilistic. It stops short of committing to a new law. The IT Secretary said the paper is being reworked before release.",
    source: "ThePrint",
    url: "https://theprint.in/india/governance/draft-paper-on-ai-regulation-govt-body-may-gather-intel-firms-cant-blame-ais-probabilistic-nature/3124298/",
    category: "national",
    lean: "center",
    date: "2026-12-11",
    topic: "ai-regulation"
  },
  {
    headline: "Twist in AAP MLA’s death: After accusing CM Mann of murder, Bhullar’s wife seeks his intervention",
    blurb: "ThePrint reports that Surinderpal Kaur, widow of AAP MLA Laljit Singh Bhullar, appealed to Chief Minister Bhagwant Mann for justice on December 11, a day after blaming him. She maintains her husband was murdered and sought an FIR against former Congress MLA Harminder Singh Gill and others, over alleged threats. Gill denied any role. Police have said it was suicide.",
    source: "ThePrint",
    url: "https://theprint.in/politics/twist-in-aap-mlas-death-after-accusing-mann-of-murder-bhullars-wife-seeks-his-intervention/3124360/",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "bhullar-death"
  },
  {
    headline: "Karnataka passes bill to repeal BJP’s anti-conversion law",
    blurb: "The Karnataka Legislative Council passed the bill to repeal the 2022 anti-conversion law on December 11, a day after the Assembly, amid opposition protests, Scroll reports. Repeal was a Congress promise in its 2023 manifesto.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097702/karnataka-passes-bill-to-repeal-bjps-anti-conversion-law",
    category: "states",
    lean: "left",
    date: "2026-12-11",
    topic: "karnataka-bills"
  },
  {
    headline: "No-Confidence Motion Against Mohan Yadav Govt Defeated By Voice Vote Amid Uproar In MP Assembly",
    blurb: "The Congress motion against the Mohan Yadav government was defeated by voice vote, IANS reports via Ommcom News. The opposition alleged irregularities in several areas and said a full debate was avoided; the Chief Minister said the government had nothing to hide and asked for documentary evidence.",
    source: "Ommcom News",
    url: "https://ommcomnews.com/india-news/no-confidence-motion-against-mohan-yadav-govt-defeated-by-voice-vote-amid-uproar-in-mp-assembly/",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "mp-noconfidence"
  },
  {
    headline: "Rahul Gandhi launches UP election campaign from Mathura; accuses BJP of ‘loot’ and ‘vote chori’",
    blurb: "Opening Congress's Uttar Pradesh campaign, Rahul Gandhi alleged that elections are being stolen and that the BJP was trying to steal seats through delimitation, National Herald reports. These are his allegations; the report does not independently verify them.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/rahul-gandhi-launches-up-election-campaign-from-mathura-accuses-bjp-of-loot-and-vote-chori",
    category: "national",
    lean: "left",
    date: "2026-12-11",
    topic: "mathura"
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
    headline: "Opinion: The Delimitation Bill and the Domestication of Democracy",
    blurb: "In The Wire, Sachin Rao, who identifies himself as a Congress Party worker, argues that the amendment is the latest step in an effort to capture Indian democracy. He says he expects the BJP to use the redrawing of seats and the women's quota to its electoral advantage, and calls for resistance through local organising.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/the-delimitation-bill-and-the-domestication-of-democracy",
    category: "opinion",
    lean: "left",
    date: "2026-12-11",
    topic: "delimitation"
  },
  {
    headline: "Why Modi's Canada visit is dividing the diaspora",
    blurb: "Al Jazeera reports that some Sikh groups, including the World Sikh Organization of Canada, objected to the Toronto rally and say the community faces intimidation from Indian agents, citing the 2023 killing of Hardeep Singh Nijjar. India denies involvement and calls the allegations 'absurd and baseless'. Carney said he would skip the rally as it was 'more of a personal event' for Modi.",
    source: "Al Jazeera",
    url: "https://www.aljazeera.com/news/2026/12/11/why-indias-modi-visit-to-canada-is-dividing-the-diaspora",
    category: "world",
    lean: "center",
    date: "2026-12-11",
    topic: "modi-canada"
  },
  {
    headline: "Sohrabuddin case: Supreme Court questions CBI over 92 witnesses turning hostile, reserves order",
    blurb: "Hearing a challenge by Sohrabuddin Shaikh's brother to the acquittal of 22 accused, most of them police personnel, a bench led by CJI Surya Kant asked the CBI what it had done to protect witnesses, LiveLaw reports. Of 210 witnesses, 92 turned hostile. Justice Bagchi said a retrial might be futile, and the CJI said the matter needed introspection about the justice system's credibility. The court reserved its order.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/sohrabuddin-encounter-case-supreme-court-questions-cbi-over-92-witnesses-turning-hostile-says-credibility-of-justice-system-at-stake-562119",
    category: "courts",
    lean: "center",
    date: "2026-12-11",
    topic: "sohrabuddin"
  },
  {
    headline: "FCRA unlikely in Parliament's winter session; SC ex-judge terms rules ‘harsh’",
    blurb: "The Tribune cites official sources saying there is no rush to bring the bill, which a joint parliamentary committee is still examining. Former Supreme Court judge Madan Lokur called some provisions extremely harsh. Earlier PTI reporting had said it might be taken up this session.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/fcra-unlikely-in-parliaments-winter-session-sc-ex-judge-terms-rules-harsh/",
    category: "national",
    lean: "center",
    date: "2026-12-10",
    topic: "fcra-bill"
  },
  {
    headline: "Government is working to ensure that SpiceJet resumes its operations: Civil Aviation Minister Ram Mohan Naidu",
    blurb: "News On AIR reports the minister saying the government wants SpiceJet flying again and is drafting a plan meant to treat affected stakeholders fairly. He said the DGCA had given the airline time to overhaul operations and the government was awaiting its plan to restore services.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/government-is-working-to-ensure-that-spicejet-resumes-its-operations-civil-aviation-minister-ram-mohan-naidu/",
    category: "economy",
    lean: "state-run",
    date: "2026-12-10",
    topic: "spicejet-halt"
  },
  {
    headline: "BSE halts SpiceJet share trading after delayed results, airline moves tribunal",
    blurb: "National Herald reports that the BSE suspended trading in SpiceJet shares over delayed financial results and that the airline appealed. It puts the loss for the year to March 2026 at about Rs 1,810 crore and describes a cash squeeze, grounded aircraft and delayed payments to employees, vendors and lessors.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/business/bse-halts-spicejet-share-trading-after-delayed-results-airline-moves-tribunal",
    category: "economy",
    lean: "left",
    date: "2026-12-10",
    topic: "spicejet-halt"
  },
  {
    headline: "Maharashtra to approve data centres only after addressing public, environmental concerns: Minister",
    blurb: "Industries Minister Uday Samant told the Legislative Council that Amazon's and Lodha's proposed projects will be cleared only after an expert committee under Anil Kakodkar reports, PTI reports via ThePrint. Thane residents have protested the Amazon project over noise, water and power use; the company says it follows all environmental laws.",
    source: "ThePrint",
    url: "https://theprint.in/india/maharashtra-to-approve-data-centres-only-after-addressing-public-environmental-concerns-minister/3122580/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "maharashtra-data-centres"
  },
  {
    headline: "European Union Council Clears India-EU Free Trade Agreement For Signing On 16 December Ahead Of PM Modi's Brussels Visit",
    blurb: "Citing India's Commerce Ministry, Swarajya reports that the pact gives preferential access to over 99% of Indian exports by value, while India cuts tariffs on some European goods such as cars and medicines and shields sensitive farm sectors. It still needs the European Parliament's consent after signing.",
    source: "Swarajya",
    url: "https://swarajyamag.com/world/european-union-council-clears-india-eu-free-trade-agreement-for-signing-on-16-december-ahead-of-pm-modis-brussels-visit",
    category: "world",
    lean: "right",
    date: "2026-12-10",
    topic: "india-eu-fta"
  },
  {
    headline: "Delhi Cabinet Clears New Excise Policy: How Much More Will You Pay For Liquor?",
    blurb: "The policy, effective 1 April 2027, could raise liquor prices by up to 20-25% and bring in an estimated Rs 1,000-1,200 crore more a year, Outlook reports. It also sets higher duties on Indian-made spirits and requires billing and barcode scanning for every sale.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/delhi-cabinet-clears-new-excise-policy-how-much-more-will-you-pay-for-liquor",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "delhi-excise"
  },
  {
    headline: "Union cabinet approves ratification of UN high seas treaty for conservation of marine biodiversity in international waters",
    blurb: "The Union Cabinet approved ratification of the High Seas Treaty, known as the BBNJ Agreement, which covers marine life in waters beyond national jurisdiction, Newsonair reports. The Ministry of Earth Sciences will coordinate implementation in India.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/union-cabinet-approves-ratification-of-bbnj-agreement/",
    category: "world",
    lean: "state-run",
    date: "2026-12-10",
    topic: "high-seas-treaty"
  },
  {
    headline: "Delimitation vote has opened new doors for Congress in Maharashtra & Bihar, Rahul says at CWC meet",
    blurb: "ThePrint reports that the committee's resolution named no parties. KC Venugopal said the INDIA alliance should go ahead, with its door open to parties strongly opposed to the BJP, and the Congress will set up task forces to monitor the Delimitation Commission.",
    source: "ThePrint",
    url: "https://theprint.in/politics/delimitation-vote-has-opened-new-doors-for-congress-in-maharashtra-bihar-rahul-says-at-cwc-meet/3123230/",
    category: "national",
    lean: "center",
    date: "2026-12-10",
    topic: "india-bloc"
  },
  {
    headline: "CWC censures INDIA bloc allies; Rahul pushes for Congress to go it alone",
    blurb: "The Congress Working Committee censured opposition MPs who backed the delimitation Bills, and Rahul Gandhi urged the party to build its own strength and partner with parties that share its ideology, National Herald reports. The meeting did not formally end ties with any INDIA bloc partner.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/rahul-gandhi-rethink-india-bloc-alliances-cwc-meeting-delimitation-bills",
    category: "national",
    lean: "left",
    date: "2026-12-10",
    topic: "india-bloc"
  },
  {
    headline: "Punjab: AAP MLA dies allegedly by suicide in prison",
    blurb: "Scroll, citing Hindustan Times, reports that former minister Laljit Singh Bhullar was found dead on December 10 in an Amritsar prison. He had been held since March in a case over the death of a warehousing corporation official who had accused him of harassment. The charges had not been decided by a court.",
    source: "Scroll",
    url: "https://scroll.in/latest/1097663/punjab-aap-mla-dies-allegedly-by-suicide-in-prison",
    category: "states",
    lean: "left",
    date: "2026-12-10",
    topic: "bhullar-death"
  },
  {
    headline: "Laljit Bhullar’s death: Punjab govt orders judicial inquiry by sitting judge",
    blurb: "The Punjab government ordered a judicial inquiry under an Amritsar judge into Bhullar's death in custody, PTI reports via ThePrint. A senior police officer said the circumstances point to suicide; the family alleges murder. The BJP and the Leader of the Opposition sought other probes, and AAP asked parties not to politicise the death.",
    source: "ThePrint",
    url: "https://theprint.in/india/laljit-bhullars-death-punjab-govt-orders-judicial-inquiry-by-sitting-judge/3123321/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "bhullar-death"
  },
  {
    headline: "UGC invites public feedback on 2026 equity regulations amid controversy; December 15 deadline announced",
    blurb: "Organiser reports that the UGC is taking comments on the stayed equity regulations until December 15 through its feedback portal. It notes that the December 8 notice did not name the review committee's members or terms of reference, and that the 2012 regulations remain in force meanwhile.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/10/431773/bharat/ugc-invites-public-feedback-on-2026-equity-regulations-amid-controversy-december-15-deadline-announced/",
    category: "national",
    lean: "right",
    date: "2026-12-10",
    topic: "ugc-equity"
  },
  {
    headline: "K’taka Assembly passes bills to repeal anti-conversion law, regulate govt premises, societies amid BJP protest",
    blurb: "The Karnataka Assembly passed three bills on December 10, PTI reports via ThePrint: repeal of the anti-conversion law, prior permission for larger gatherings on government property, and new rules for societies. Opposition members alleged the premises bill targets RSS route marches, which the government denied.",
    source: "ThePrint",
    url: "https://theprint.in/india/ktaka-assembly-passes-bills-to-repeal-anti-conversion-law-regulate-govt-premises-societies-amid-bjp-protest/3123407/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "karnataka-bills"
  },
  {
    headline: "Allahabad HC quashes preventive detention of journalist Satyam Verma under NSA",
    blurb: "The Allahabad High Court quashed journalist Satyam Verma's detention under the National Security Act and ordered Rs 10 lakh in compensation, to be recovered from the officials responsible, PTI reports via ThePrint. The bench sharply criticised the role of the Noida District Magistrate, who was the detaining authority.",
    source: "ThePrint",
    url: "https://theprint.in/india/allahabad-hc-quashes-preventive-detention-of-journalist-satyam-verma-under-nsa/3123117/",
    category: "courts",
    lean: "center",
    date: "2026-12-10",
    topic: "noida-nsa"
  },
  {
    headline: "Maharashtra passes bill to enhance punishment for paper leaks in competitive exams",
    blurb: "The Maharashtra Assembly unanimously passed an amendment on December 10 raising the maximum jail term for exam paper leaks to 10 years and the maximum fine to Rs 10 crore, The Pioneer reports. It still needs the Legislative Council's approval.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/maharashtra-passes-bill-to-enhance-punishment-for-paper-leaks-in-competitive-exams",
    category: "states",
    lean: "right",
    date: "2026-12-10",
    topic: "maha-exam"
  },
  {
    headline: "PM-DevINE 2.0: Union Cabinet approves Rs 30,000 crore package for Northeast development",
    blurb: "The Union Cabinet approved continuing Northeast development schemes for 2026-27 to 2030-31, Organiser reports: Rs 20,000 crore initially, with about Rs 10,000 crore more that may be sanctioned later depending on spending.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/10/431688/bharat/pm-devine-2-0-union-cabinet-approves-rs-30000-crore-package-for-northeast-development/",
    category: "national",
    lean: "right",
    date: "2026-12-10",
    topic: "cabinet-dec9"
  },
  {
    headline: "Supreme Court Reiterates EWS Quota Must Be Carved Out Of Unreserved Category, Cannot Extend To SC/ST/OBC Beneficiaries",
    blurb: "Swarajya reports that the court said groups already covered by SC, ST and OBC reservations cannot also draw on the EWS quota, and returned the matter to the Patna High Court for fresh consideration.",
    source: "Swarajya",
    url: "https://swarajyamag.com/legal/supreme-court-reiterates-ews-quota-must-be-carved-out-of-unreserved-category-cannot-extend-to-scstobc-beneficiaries",
    category: "courts",
    lean: "right",
    date: "2026-12-10",
    topic: "ews-quota"
  },
  {
    headline: "West Bengal assembly passes resolution to rename state to Paschimbanga",
    blurb: "The Week reports that the Mamata Banerjee faction of the TMC backed the December 10 resolution, a change from its earlier preference for \"Bangla\" or \"Bengal\", proposals the Centre did not approve. During the debate TMC MLA Kunal Ghosh raised \"Joy Bangla\" slogans while BJP members chanted \"Jai Paschim Banga\". Chief Minister Suvendu Adhikari recounted the 1947 Partition in his speech. The resolution now goes to the central government for final approval under the Constitution.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/12/10/west-bengal-name-change-resolution-paschim-banga.html",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "paschim-banga"
  },
  {
    headline: "West Bengal Assembly unanimously adopts resolution to rename state as ‘Paschim Banga’ in all languages",
    blurb: "Newsonair reports the Assembly unanimously adopted the resolution on December 10, moved by Parliamentary Affairs Minister Shankar Ghosh. Chief Minister Suvendu Adhikari said the unanimous support reflected the sentiments of the people and that the name represents the state's history, culture and identity. He also highlighted the role of Dr Syama Prasad Mookerjee in the formation of West Bengal. The resolution will be sent to the Centre for necessary legal action.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/west-bengal-assembly-unanimously-adopts-resolution-to-rename-state-as-paschim-banga-in-all-languages/",
    category: "states",
    lean: "state-run",
    date: "2026-12-10",
    topic: "paschim-banga"
  }
];
