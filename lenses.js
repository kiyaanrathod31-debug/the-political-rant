// ============================================================
// LENSES — one event, many voices. Add a new object to LENSES to add a story.
// kind "outlet" => has a lean (left/center/right/state-run). kind "actor" => a party/government/state.
// Keep "line" descriptive of what the source actually published. Don't put words in anyone's mouth.
// ============================================================
const LENSES = [
 {
  id: "ls-tribal-debate",
  title: "The Lok Sabha debate on tribal rights",
  date: "2026-12-28",
  summary: "On 28 December the Lok Sabha held a debate on tribal rights. Leader of the Opposition Rahul Gandhi's remarks, including on the word 'Vanvasi' and on tribal land, drew protests from the treasury benches. Here is how different outlets described it.",
  agree: [
    "Rahul Gandhi said 'Vanvasi' is a term the RSS popularised and that Adivasis are the original inhabitants.",
    "Parliamentary Affairs Minister Kiren Rijiju objected to his remarks, and treasury-bench MPs protested.",
    "Gandhi's claims about Adani and tribal land are his allegations; none of the reports verifies them."
  ],
  split: [
    {q: "What is the focus?", a: "The Wire leads with Gandhi's question to the government over Adani and tribal land. The Pioneer, citing PTI, leads with Rijiju asking him to authenticate his figures."},
    {q: "What did the Speaker say?", a: "The Wire reports Speaker Om Birla asked Gandhi to stick to the tribal-rights topic; The Pioneer reports the Speaker said claims cannot be made without facts."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"The Wire", line:"Headline: 'Why Are You Saving Adani?' Rahul Gandhi Says in Lok Sabha, Accusing BJP of Handing Over Tribal Land.", url:"https://m.thewire.in/article/politics/why-are-you-saving-adani-rahul-gandhi-says-in-lok-sabha-accusing-bjp-of-handing-over-tribal-land"},
    {kind:"outlet", lean:"center", source:"Deccan Herald", line:"Headline: Rahul Gandhi says Adivasis are India's original inhabitants, objects to calling them 'Vanvasi'.", url:"https://www.deccanherald.com/india/rahul-gandhi-says-adivasis-are-indias-original-inhabitants-objects-to-calling-them-vanvasi-4270075"},
    {kind:"outlet", lean:"right", source:"The Pioneer", line:"Headline: Rijiju challenges Rahul Gandhi over Adani 1.5-lakh-acre tribal land claim in Lok Sabha.", url:"https://dailypioneer.com/india/rahul-gandhi-adani-tribal-land-claim-kiren-rijiju-lok-sabha-row"}
  ]
 },
 {
  id: "india-us-trade",
  title: "The India-US interim trade deal",
  date: "2026-12-15",
  summary: "On 15 December India and the United States announced an interim first phase of a trade deal at the G20 in Miami. The final legal text is still to be signed. Here is how different voices described it.",
  agree: [
    "Talks on an interim first phase were announced as substantially concluded, with a final text still to come.",
    "India says sensitive farm and dairy items are kept out of import concessions.",
    "The announcement refers to $500 billion of Indian purchases or trade over five years or by 2030; reports word this differently."
  ],
  split: [
    {q: "Who gains on farming?", a: "Organiser presents it as a win for farm and marine exporters, citing ministers. Congress, as ThePrint reports, says it is heavily in favour of the US."},
    {q: "How firm is the $500 billion?", a: "PTI's explainer says it is a stated intention, subject to conditions. OpIndia notes the US Trade Representative used the word 'committed'."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"Scroll", line:"Headline: 'India, United States announce trade deal'. Notes that some tariff details were not announced.", url:"https://scroll.in/latest/1097749/india-united-states-sign-trade-deal"},
    {kind:"outlet", lean:"center", source:"ThePrint", line:"Headline: 'India-US interim trade deal: An explainer'. Sets out what takes effect only after signing.", url:"https://theprint.in/economy/india-us-interim-trade-deal-an-explainer/3126743/"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Headline says farmers are protected and calls the deal a big win.", url:"https://organiser.org/2026/12/15/432725/world/india-us-trade-deal-farmers-protected-american-market-opens-for-agriculture-marine-exports-how-india-sealed-big-win/"},
    {kind:"outlet", lean:"right", source:"OpIndia", line:"Argues that Rahul Gandhi's five questions overlook public information.", url:"https://www.opindia.com/2026/12/rahul-gandhi-posts-5-questions-to-modi-govt-over-india-us-trade-deal-fact-check/"},
    {kind:"actor", voice:"Congress", source:"ThePrint", line:"Criticised the deal as opaque in content and heavily tilted towards the US.", url:"https://theprint.in/india/high-on-intent-opaque-in-content-heavily-in-favour-of-us-on-extent-cong-on-trade-deal/3126777/"}
  ]
 },
 {
  id: "rajasthan-ucc",
  title: "Rajasthan's Uniform Civil Code bill",
  date: "2026-12-14",
  summary: "On 14 December the Rajasthan Assembly passed a Uniform Civil Code bill covering marriage, divorce, inheritance and live-in relationships, after Congress walked out. Here is how different voices described it.",
  agree: [
    "The Assembly passed the bill on 14 December and Congress was not present for the vote.",
    "It covers marriage, divorce, inheritance and live-in relationships, which must be registered.",
    "Scheduled Tribes are exempted."
  ],
  split: [
    {q: "A common law, or an intrusion?", a: "Organiser's headline presents it as a push for 'one law for all'. Congress, as ETV Bharat reports, calls it interference with personal freedom that was rushed without enough consultation."},
    {q: "What about privacy and religious practice?", a: "The Rajasthan Muslim Alliance objected to live-in details going to police and to penalties for customary divorce, citing constitutional guarantees."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"Scroll", line:"Headline: 'Rajasthan passes Uniform Civil Code bill'. Reports the main provisions and the Congress walkout over a separate law-and-order demand.", url:"https://scroll.in/latest/1097740/rajasthan-passes-uniform-civil-code-bill"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Headline: 'Rajasthan passes Uniform Civil Code Bill, 2026: CM Bhajanlal Sharma pushes one law for all as UCC momentum gathers pace'.", url:"https://organiser.org/2026/12/14/432538/bharat/rajasthan/rajasthan-passes-uniform-civil-code-bill-2026-cm-bhajanlal-sharma-pushes-one-law-for-all-as-ucc-momentum-gathers-pace/"},
    {kind:"actor", voice:"Congress", source:"ETV Bharat", line:"Boycotted the vote and questioned compulsory live-in registration, the penalties and the exclusion of tribal communities.", url:"https://www.etvbharat.com/en/state/rajasthan-assembly-clears-ucc-bill-amid-opposition-protest-heres-what-the-legislation-proposes-enn26121403315"},
    {kind:"actor", voice:"Rajasthan Muslim Alliance", source:"Siasat", line:"Asked on 13 December for the bill to be sent to a select committee for wider consultation.", url:"https://siasat.com/rajasthan-muslim-alliance-flags-concerns-over-ucc-bill-to-cm-3600407"}
  ]
 },
 {
  id: "delimitation",
  title: "The delimitation and women's reservation amendment",
  date: "2026-12-14",
  summary: "Parliament passed the Constitution (132nd) Amendment, which expands the Lok Sabha, reserves seats for women and freezes each state's share of seats. States ratified it and the President gave assent on 12 December. Here is how different voices describe the same moment.",
  agree: [
    "Parliament passed it: Lok Sabha 363 to 166 on 1 December, Rajya Sabha with 177 votes in favour on 3 December.",
    "The Lok Sabha cap rises to 850 seats, 33% are reserved for women, the 2011 Census is the base, and each state's share is frozen until 2051.",
    "At least 14 of 28 states had to ratify, and the 14th (West Bengal) did so on 10 December.",
    "President Droupadi Murmu gave assent on 12 December."
  ],
  split: [
    {q: "Does the freeze protect the south?", a: "The Home Minister said in April that delimitation would benefit southern states and shared a state-wise seat breakdown. A Hans India opinion piece headlined 'South India remains a minority forever' argues the debate is now about how legislatures expand and how representation is calculated, and says the revised proposal addresses southern concerns."},
    {q: "Was the ratification a rush or an orderly next step?", a: "The National Herald's headline says NDA states 'rush' to ratify. Swarajya's says the amendment 'moves to the next stage as states fast-track' sessions. The Wire's says it happened 'amid opposition protests'."},
    {q: "Where should the states stand?", a: "Kerala rejected it, backed by both the UDF and the LDF. The DMK backed the Bills after two written assurances. Tamil Nadu's TVK government has not announced a stand."},
    {q: "Did the DMK let Tamil Nadu down?", a: "Rahul Gandhi alleges the DMK's support was a betrayal that weakens the state's political voice. DMK president MK Stalin rejects the charge and defends his party's support."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"The Wire", line:"Headline: 'Amid opposition protests, five BJP-ruled states ratify delimitation bill'. It frames the vote as happening over opposition objections.", url:"https://thewire.in/politics/amid-opposition-protests-five-bjp-ruled-states-ratify-delimitation-bill"},
    {kind:"outlet", lean:"left", source:"National Herald", line:"Headline: 'Five NDA states rush to ratify women's quota Bill linked to delimitation'. The word 'rush' and the 'linked to' wording set its tone.", url:"https://www.nationalheraldindia.com/politics/five-nda-states-ratify-womens-reservation-delimitation-bill"},
    {kind:"outlet", lean:"left", source:"Countercurrents", line:"Runs a piece titled 'Delimitation and the Politics of Power: Is South India Being Silenced in Parliament?'", url:"https://countercurrents.org/2026/12/delimitation-and-the-politics-of-power-is-south-india-being-silenced-in-parliament/"},
    {kind:"outlet", lean:"center", source:"The Tribune", line:"Headline: 'Delimitation Bill clears 14-state ratification test'. Reports Kerala as the only state to reject it and Gujarat and Odisha walkouts.", url:"https://www.tribuneindia.com/news/india/delimitation-bill-clears-14-state-ratification-test/"},
    {kind:"outlet", lean:"center", source:"Hans India", line:"Opinion by Dr M Sridhar Acharyulu: says the revised proposal addresses southern concerns after April's failed bill, but that the government must explain its constitutional reasoning and give Parliament time.", url:"https://www.thehansindia.com/hans/opinion/news-analysis/delimitation-south-india-remains-a-minority-forever-1147327"},
    {kind:"outlet", lean:"center", source:"DT Next", line:"Headline: 'NDA states sprint; Tamil Nadu says no word from Centre'. Focuses on the state with no official communication yet.", url:"https://www.dtnext.in/news/tamilnadu/delimitation-bill-nda-states-sprint-tamil-nadu-says-no-word-from-centre"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Opinion headline: 'Delimitation and the Renewal of India's Representative Democracy'. It frames the package as renewal.", url:"https://organiser.org/2026/12/09/431298/bharat/delimitation-and-the-renewal-of-indias-representative-democracy/"},
    {kind:"outlet", lean:"right", source:"Swarajya", line:"Headline: the amendment 'moves to next stage as states fast-track assembly sessions for ratification'. A procedural, forward-moving framing.", url:"https://swarajyamag.com/politics/constitutional-amendment-enabling-delimitation-womens-quota-moves-to-next-stage-as-states-fast-track-assembly-sessions-for-ratification"},
    {kind:"outlet", lean:"left", source:"The Wire", line:"Opinion by Sachin Rao, a self-described Congress worker: argues the amendment is a further step in capturing Indian democracy.", url:"https://m.thewire.in/article/politics/the-delimitation-bill-and-the-domestication-of-democracy"},
    {kind:"outlet", lean:"left", source:"Scroll", line:"Opinion by historian Ramachandra Guha, headlined 'If a regime is deeply unpopular, gerrymandering can't help'. He argues the law threatens democracy but that voters can still defeat it.", url:"https://scroll.in/article/1097717/ramachandra-guha-if-a-regime-is-deeply-unpopular-gerrymandering-cant-help"},
    {kind:"actor", voice:"Rahul Gandhi", source:"Hans India", line:"In a Tamil daily, he alleged that the DMK's support for the delimitation law betrayed Tamil Nadu.", url:"https://www.thehansindia.com/news/national/i-too-am-a-tamilian-rahul-attacks-dmk-calls-support-for-delimitation-betrayal-1151171"},
    {kind:"actor", voice:"DMK president MK Stalin", source:"Hans India", line:"Called Gandhi a 'broken record' for repeating the betrayal charge and asked him to find out where the TVK stands.", url:"https://www.thehansindia.com/tamilnadu/mk-stalin-calls-rahul-gandhi-a-broken-record-over-repeated-betrayal-allegations-against-dmk-1151166"},
    {kind:"actor", voice:"BJP in Kerala", source:"Organiser", line:"State vice president R Sreelekha said the LDF and UDF betrayed women by opposing the bills.", url:"https://organiser.org/2026/12/13/432176/bharat/keralam-ldf-and-udf-betrayed-women-by-opposing-womens-reservation-bill-says-bjp-leader-r-sreelekha/"},
    {kind:"actor", voice:"Congress MP Kalyan Kale", source:"ThePrint", line:"Alleged the BJP offered him inducements to vote for the bill and that he refused. The report carries no BJP response.", url:"https://theprint.in/india/bjp-tried-to-woo-me-on-delimitation-bill-but-i-refused-cong-mp-kalyan-kale/3125127/"},
    {kind:"actor", voice:"Nagaland government", source:"Hans India", line:"Chief Minister Neiphiu Rio moved the resolution and the Assembly ratified it by voice vote on 12 December. A day earlier, members had pressed for three Lok Sabha seats instead of two.", url:"https://www.thehansindia.com/news/national/nagaland-assembly-ratifies-132nd-amendment-bill-by-voice-vote-1150835"},
    {kind:"actor", voice:"Samajwadi Party", source:"Amar Ujala", line:"Shivpal Singh Yadav said the party opposes delimitation as currently framed and wants 50% representation for women.", url:"https://www.amarujala.com/live/lucknow/up-legislature-session-132nd-constitutional-amendment-to-be-ratified-today-cm-yogi-to-move-the-motion-in-sup-2026-12-12"},
    {kind:"actor", voice:"UP government and SP", source:"Deccan Herald", line:"Yogi Adityanath called the Congress and SP 'anti-women'. SP members walked out before the vote, while SP MLA Swami Omvesh backed the resolution.", url:"https://www.deccanherald.com/india/uttar-pradesh/sp-mla-votes-in-favour-as-uttar-pradesh-assembly-ratifies-delimitation-bill-amid-opposition-protests-4251864"},
    {kind:"actor", voice:"Goa government", source:"ThePrint Hindi", line:"Chief Minister Pramod Sawant said the amendment would make women's reservation in Parliament and assemblies possible.", url:"https://hindi.theprint.in/india/goa-assembly-approves-constitution-132nd-amendment-bill/1080324/"},
    {kind:"actor", voice:"The government", source:"India TV, 16 April", line:"Amit Shah said delimitation will benefit southern states and shared a state-wise seat breakdown (the earlier 131st Amendment attempt, which failed 298 to 230).", url:"https://www.indiatvnews.com/news/india/amit-shah-says-delimitation-will-benefit-southern-states-shares-state-wise-seat-breakdown-amid-debate-on-women-reservation-bill-latest-updates-2026-04-16-1037781"},
    {kind:"actor", voice:"Kerala", source:"The Tribune", line:"The Assembly rejected the resolution. The ruling UDF and the opposition LDF both backed rejection.", url:"https://www.tribuneindia.com/news/india/delimitation-bill-clears-14-state-ratification-test/"},
    {kind:"actor", voice:"Opposition in BJP-ruled states", source:"ETV Bharat", line:"In Gujarat AAP opposed and Congress MLAs walked out. In Odisha Congress walked out and the BJD was absent.", url:"https://www.etvbharat.com/en/bharat/10-states-ratify-constitution-amendment-bill-gujarat-holds-special-session-chhattisgarh-passes-it-enn26121001212"},
    {kind:"actor", voice:"Karnataka government", source:"Sahil Online, 12 December", line:"CM DK Shivakumar said the state opposes delimitation because it would hurt southern states but supports women's reservation, and announced a special session.", url:"https://sahilonline.org/karnataka-to-hold-special-legislature-session-on-delimitation-bill-cm-shivakumar"},
    {kind:"actor", voice:"Tamil Nadu parties", source:"DT Next", line:"DMK leader MK Stalin said his party backed the Bills after securing two written assurances. The TVK government has not announced a decision.", url:"https://www.dtnext.in/news/tamilnadu/delimitation-bill-nda-states-sprint-tamil-nadu-says-no-word-from-centre"}
  ]
 },
 {
  id: "up-cm-kamal",
  title: "Uttar Pradesh's CM-Kamal scheme for women",
  date: "2026-12-12",
  summary: "On 11 December the UP government announced a cash and loan scheme for three crore women, ahead of Assembly elections expected early next year. Here is how two outlets on different sides reported it.",
  agree: [
    "Chief Minister Yogi Adityanath announced the scheme on 11 December.",
    "It targets three crore women and starts with Rs 10,000.",
    "Eligible women can get interest-free, collateral-free bank loans of Rs 5 lakh to Rs 10 lakh."
  ],
  split: [
    {q: "How much is on offer?", a: "Scroll's headline says Rs 20,000, counting a second Rs 10,000 for women who go on to receive a business loan. Organiser's headline says Rs 10,000, the first-phase amount."},
    {q: "Help or burden?", a: "Adityanath said the scheme is meant to promote entrepreneurship. SP chief Akhilesh Yadav, as reported by Scroll, called it a debt trap."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"Scroll", line:"Headline: 'Ahead of polls, UP announces Rs 20,000 aid scheme for three crore women'. It leads with the election timing and carries the SP's criticism.", url:"https://scroll.in/latest/1097709/ahead-of-polls-up-announces-rs-20000-aid-scheme-for-three-crore-women"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Sets out the scheme's benefits and the enrolment drive from 14 to 22 December, along with the government's other claims on welfare for women.", url:"https://organiser.org/2026/12/12/432088/bharat/uttar-pradesh/uttar-pradesh-assembly-polls-2027-cm-yogi-adityanath-announces-cm-kamal-yojana-rs-10000-assistance-for-3-crore-women/"},
    {kind:"actor", voice:"Samajwadi Party", source:"Scroll", line:"Akhilesh Yadav called it 'a direct imposition of debt on women'. His party has promised women Rs 40,000 a year.", url:"https://scroll.in/latest/1097709/ahead-of-polls-up-announces-rs-20000-aid-scheme-for-three-crore-women"}
  ]
 },
 {
  id: "mathura",
  title: "Rahul Gandhi's Mathura rally launching Congress's UP campaign",
  date: "2026-12-11",
  summary: "On 11 December Rahul Gandhi launched Congress's campaign for the 2027 UP Assembly elections in Mathura, then visited the Banke Bihari temple in Vrindavan. A Congress leader's mention of Jinnah from the stage then became a row of its own. Here is how different outlets and people described it.",
  agree: [
    "The rally was held in Mathura on 11 December under the banner 'Haq Ki Ladai' and launched Congress's 2027 UP Assembly election campaign.",
    "Gandhi repeated his 'vote chori' charge against the BJP and said he faces 45 defamation cases.",
    "He visited the Banke Bihari temple in Vrindavan after the rally."
  ],
  split: [
    {q: "What was the rally about?", a: "National Herald's headline puts jobs, farmers and electoral reforms first. ETV Bharat's headline puts his claim that the BJP used threats and money against opposition parties first. The Tribune's coverage leads with his claim that elections were manipulated."},
    {q: "Is the Mathura choice about faith or politics?", a: "ThePrint's pre-rally piece describes it as a 'soft Hindutva' move and as leverage in Congress's alliance talks with the SP. The BJP's Gaurav Bhatia, per Deccan Herald's headline, called Gandhi a 'Dhongi Hindu' trying to deceive people of UP."},
    {q: "What did the Jinnah mention mean?", a: "Congress distanced itself from Rajendra Pal Gautam's reference, and Gautam apologised, calling it a slip of the tongue. The BJP's youth wing protested outside Congress headquarters and demanded an apology from Rahul Gandhi. OpIndia stresses that no Congress leader objected at the rally."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"National Herald", line:"Headline: 'Rahul Gandhi turns focus to jobs, farmers & electoral reforms in Mathura'. Reports his charges as his allegations and includes few rebuttals from the government or BJP.", url:"https://www.nationalheraldindia.com/politics/rahul-gandhi-mathura-rally-vote-chori-delimitation-farmers-jobs-uttar-pradesh-elections"},
    {kind:"outlet", lean:"center", source:"The Tribune", line:"Reports his claims that the 2014, 2019 and 2024 elections were manipulated, and notes he did not present evidence for them in the reported part of his speech.", url:"https://www.tribuneindia.com/news/uttar-pradesh/bjp-will-eat-up-all-parties-but-cannot-touch-congress-says-rahul-gandhi-at-mathura-rally/"},
    {kind:"outlet", lean:"center", source:"ETV Bharat", line:"Headline: 'Rahul Gandhi Visits Banke Bihari Temple, Accuses BJP Of Using Threats And Money To Weaken Opposition'. Also reports BJP criticism of the temple visits by Gandhi and Akhilesh Yadav as politically motivated.", url:"https://www.etvbharat.com/en/bharat/only-congress-mps-resisted-bjp-threats-inducements-during-delimitation-vote-rahul-gandhi-at-mathura-rally-enn26121103957"},
    {kind:"outlet", lean:"center", source:"ThePrint", line:"Before the rally: Congress sees Mathura as a way to answer the BJP's religious messaging, revive its western UP unit and press for more seats from the SP.", url:"https://theprint.in/politics/soft-hindutva-hard-politics-why-rahul-gandhi-is-taking-congress-to-krishnas-mathura/3119670/"},
    {kind:"outlet", lean:"right", source:"OpIndia", line:"Reports that Rajendra Pal Gautam paid tribute to 'Jinnah Ji' with Rahul Gandhi on stage, and says no Congress leader objected at the rally.", url:"https://www.opindia.com/news-updates/up-congress-chief-pays-tribute-to-pakistans-founder/"},
    {kind:"actor", voice:"Congress on the Jinnah remark", source:"Deccan Herald", line:"Jairam Ramesh called the reference 'most unfortunate' and said the party distances itself from it. Gautam apologised, calling it a slip of the tongue.", url:"https://www.deccanherald.com/elections/uttar-pradesh/most-unfortunate-congress-distances-itself-from-jinnah-ji-ko-naman-remark-by-party-leader-4250779"},
    {kind:"actor", voice:"BJP youth wing", source:"ThePrint", line:"Protested outside Congress headquarters on 12 December and demanded an apology from Rahul Gandhi.", url:"https://theprint.in/india/bjp-youth-wing-stages-protest-outside-congress-headquarters-over-jinnah-remark/3124748"},
    {kind:"actor", voice:"Rahul Gandhi", source:"ETV Bharat", line:"Alleged that the BJP used threats and inducements during the delimitation vote, said only Congress MPs resisted, and called BJP leaders 'chors' over the Ram temple.", url:"https://www.etvbharat.com/en/bharat/only-congress-mps-resisted-bjp-threats-inducements-during-delimitation-vote-rahul-gandhi-at-mathura-rally-enn26121103957"},
    {kind:"actor", voice:"The BJP", source:"Deccan Herald", line:"Headline: 'Dhongi Hindu' trying to deceive people of UP: BJP's Gaurav Bhatia slams Rahul Gandhi on Congress' Mathura poll rally.", url:"https://www.deccanherald.com/india/dhongi-hindu-trying-to-deceive-people-of-up-bjps-gaurav-bhatia-slams-rahul-gandhi-on-congresss-mathura-poll-rally-4250566"},
    {kind:"actor", voice:"UP BJP", source:"ThePrint", line:"Spokesperson Rakesh Tripathi said the Mathura programme was hastily planned and that Congress would not succeed.", url:"https://theprint.in/politics/soft-hindutva-hard-politics-why-rahul-gandhi-is-taking-congress-to-krishnas-mathura/3119670/"}
  ]
 },
 {
  id: "karnataka",
  title: "Karnataka's bills on anti-conversion law repeal and use of public property",
  date: "2026-12-09",
  summary: "On 9 December Karnataka's Congress government tabled a bill to repeal the 2022 anti-conversion law, alongside another regulating use of government premises and public property.",
  agree: [
    "The 2022 law, passed under the previous BJP government, bars conversion by force, fraud or allurement, and repealing it was in Congress's 2023 manifesto.",
    "The bills were taken up in the Assembly in Belagavi on 9 December.",
    "The BJP opposes the repeal."
  ],
  split: [
    {q: "Is the public-property bill aimed at the RSS?", a: "ThePrint says it is widely seen as targeting the RSS, which the government denies. Outlook traces it to a dispute over an RSS route march in Chittapur, and the government says it applies to all organisations."},
    {q: "Why is the government bringing these bills now?", a: "Congress says it is honouring its 2023 manifesto. BJP state president BY Vijayendra called it a diversion from drought relief, and Leader of the Opposition R Ashoka called the repeal 'anti-Hindu'."}
  ],
  voices: [
    {kind:"outlet", lean:"center", source:"ThePrint", line:"Reports the Repeal Bill 2026 was tabled by Krishna Byre Gowda on behalf of Home Minister Priyank Kharge, and that the second bill is widely seen as targeting the RSS, which the government denies.", url:"https://theprint.in/india/bill-to-repeal-bjp-era-anti-conversion-law-tabled-in-karnataka-legislative-assembly/3122017/"},
    {kind:"outlet", lean:"center", source:"Outlook", line:"Explains the public-space bill, which would formalise a rule that organisations get police and revenue clearance three days before using public property, and traces it to the RSS route march dispute.", url:"https://www.outlookindia.com/national/karnataka-hm-priyank-kharge-to-table-karnataka-bills-on-public-space-use-anti-conversion-law-repeal"},
    {kind:"outlet", lean:"center", source:"Siasat", line:"Reports sources saying the central BNS and BNSS already cover conversion, and that the public-places bill would apply to all organisations and parties. Also carries the BJP's attacks on CM DK Shivakumar.", url:"https://www.siasat.com/karnataka-moves-to-scrap-anti-conversion-cattle-laws-bjp-targets-cm-3596868/"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Headline: 'Karnataka Cabinet clears public premises Bill mandating prior nod for gatherings; BJP alleges move targets RSS'.", url:"https://organiser.org/2026/12/08/431405/politics/karnataka-cabinet-clears-public-premises-bill-mandating-prior-nod-for-gatherings-bjp-alleges-move-targets-rss/"},
    {kind:"actor", voice:"Karnataka BJP", source:"ThePrint", line:"R Ashoka called the repeal 'anti-Hindu' and said the BJP would fight it to the end of the session. BY Vijayendra said it diverts attention from farmers' issues, including unpaid drought relief.", url:"https://theprint.in/india/ktaka-bjp-to-oppose-move-to-repeal-anti-conversion-law-calls-it-anti-hindu/3121653/"},
    {kind:"actor", voice:"Karnataka government", source:"Outlook", line:"Priyank Kharge said on 1 December that 'It is not about any community putting pressure.' The government says the public-space provisions apply to all organisations.", url:"https://www.outlookindia.com/national/karnataka-hm-priyank-kharge-to-table-karnataka-bills-on-public-space-use-anti-conversion-law-repeal"},
    {kind:"actor", voice:"Christian groups", source:"ThePrint", line:"Minority groups, particularly Christians, have long demanded repeal, alleging the law is used to target their community.", url:"https://theprint.in/india/bill-to-repeal-bjp-era-anti-conversion-law-tabled-in-karnataka-legislative-assembly/3122017/"}
  ]
 },
 {
  id: "modi-canada",
  title: "Modi's visit to Canada",
  date: "2026-12-13",
  summary: "Narendra Modi is making the first bilateral visit to Canada by an Indian prime minister since 2015, with a Toronto rally on 11 December followed by talks in Ottawa on 12 December, where the two sides concluded trade pact negotiations. Here is what different reports put up front.",
  agree: [
    "It is the first bilateral visit by an Indian prime minister since 2015.",
    "India and Canada concluded negotiations on a Comprehensive Economic Partnership Agreement in Ottawa; signing is still to come.",
    "The visit comes against the background of allegations over the 2023 killing of Hardeep Singh Nijjar, which India rejects."
  ],
  split: [
    {q: "What is the story of the visit?", a: "IANS leads on the trade pact and wider cooperation. National Post's report centres on the Toronto rally and notes Modi did not mention the assassination allegations. Al Jazeera leads on how the visit is dividing the diaspora. Organiser leads on the trade pact nearing its final shape. The Wire leads on the deal and a security task force, and notes neither prime minister explicitly mentioned the security allegations in public statements."}
  ],
  voices: [
    {kind:"outlet", lean:"center", source:"IANS", line:"Previews the Ottawa talks: trade pact, energy, defence and a C$70 billion trade target for 2030.", url:"https://ianslive.in/modi-carney-to-hold-trade-talks-in-ottawa-today--20261212095703"},
    {kind:"outlet", lean:"center", source:"The Tribune", line:"Headline: 'PM Modi invokes 'power to empower' mantra with Canadian PM Carney, calls ties force for global stability'.", url:"https://www.tribuneindia.com/news/bilateral-partnership/pm-modi-invokes-power-to-empower-mantra-with-canadian-pm-carney-calls-ties-force-for-global-stability"},
    {kind:"outlet", lean:"center", source:"Al Jazeera", line:"Headline: 'Why India's Modi visit to Canada is dividing the diaspora'.", url:"https://www.aljazeera.com/news/2026/12/11/why-indias-modi-visit-to-canada-is-dividing-the-diaspora"},
    {kind:"outlet", lean:"right", source:"National Post", line:"Reports a crowd of about 30,000, Modi's 'new energy' remark, and about 200 protesters across the street.", url:"https://ca.news.yahoo.com/energy-modi-praises-closer-canada-025048360.html"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Headline says the CEPA 'nears finalisation', with a $70bn trade target and Canada calling New Delhi a trusted partner.", url:"https://organiser.org/2026/12/12/432110/world/india-canada-cepa-nears-finalisation-pm-modi-sets-70bn-trade-target-as-ottawa-signals-new-delhi-as-trusted-partner/"},
    {kind:"outlet", lean:"center", source:"ThePrint", line:"Headline: 'India, Canada seal mega trade pact following Modi Carney talks'. Also reports pledges on defence and counter-terrorism.", url:"https://theprint.in/world/india-canada-seal-mega-trade-pact-following-modi-carney-talks/3125104/"},
    {kind:"outlet", lean:"center", source:"Deccan Herald", line:"Headline: 'India, Canada conclude trade pact talks; Ottawa to eliminate duties on almost all imports'. Sets out the tariff terms.", url:"https://www.deccanherald.com/india/india-canada-conclude-trade-pact-talks-ottawa-to-eliminate-duties-on-almost-all-imports-4252298"},
    {kind:"outlet", lean:"left", source:"The Wire", line:"Headline: 'Modi in Ottawa: India, Canada Finalise Trade Deal, Set Up Joint Security Task Force'.", url:"https://m.thewire.in/article/diplomacy/modi-in-ottawa-india-canada-finalise-trade-deal-set-up-joint-security-task-force"},
    {kind:"actor", voice:"Canadian government", source:"Prime Minister of Canada", line:"Announced the conclusion of negotiations, along with a joint security task force and a defence cooperation arrangement.", url:"https://www.pm.gc.ca/en/news/news-releases/2026/12/12/prime-minister-carney-deepens-partnership-india-across-trade-security"},
    {kind:"actor", voice:"Some Sikh groups", source:"Al Jazeera", line:"Groups including the World Sikh Organization of Canada objected to the rally and say the community faces intimidation from Indian agents.", url:"https://www.aljazeera.com/news/2026/12/11/why-indias-modi-visit-to-canada-is-dividing-the-diaspora"},
    {kind:"actor", voice:"Indian government", source:"Al Jazeera", line:"Denies involvement and calls the allegations 'absurd and baseless'.", url:"https://www.aljazeera.com/news/2026/12/11/why-indias-modi-visit-to-canada-is-dividing-the-diaspora"}
  ]
 },
 {
  id: "tmc-convoy",
  title: "The attack on Abhishek Banerjee's convoy",
  date: "2026-12-12",
  summary: "On 12 December Trinamool MP Abhishek Banerjee's convoy was attacked at Joka, near Kolkata, as he travelled to answer a police summons. Police later stopped Mamata Banerjee's convoy on its way there and, Sangbad Pratidin reports, registered a case against her over a road blockade. The facts are still developing.",
  agree: [
    "The convoy was attacked in the Joka area on 12 December.",
    "Banerjee was heading to the Diamond Harbour police superintendent's office in a case about health camps.",
    "A woman was reported injured, with protesters alleging a convoy vehicle hit her."
  ],
  split: [
    {q: "Who was behind it?", a: "Banerjee and the Trinamool blame the BJP. The BJP denies any role, and protesters quoted by OpIndia linked their anger to violence during Trinamool's rule."},
    {q: "What do the headlines put first?", a: "Scroll's carries the Trinamool's allegation that the BJP 'planted hooligans'. ThePrint's later report leads with the two arrests after the woman's injury. OpIndia's pairs the Trinamool's blame with the protesters' account of the woman being hit."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"Scroll", line:"Headline: 'Bengal: Abhishek Banerjee’s convoy attacked near Kolkata, TMC alleges BJP ‘planted hooligans’'.", url:"https://scroll.in/latest/1097711/bengal-abhishek-banerjees-convoy-attacked-near-kolkata-tmc-alleges-bjp-planted-hooligans"},
    {kind:"outlet", lean:"center", source:"ThePrint", line:"Reports the arrest of a convoy driver and a security team member, and a police case against at least 20 unidentified people.", url:"https://theprint.in/india/two-arrested-after-woman-injured-in-abhishek-banerjees-convoy-police-book-20-unidentified-persons/3125064/"},
    {kind:"outlet", lean:"right", source:"OpIndia", line:"Reports Banerjee's allegation against BJP workers alongside protesters' allegation that his convoy hit a woman.", url:"https://www.opindia.com/news-updates/kolkata-abhishek-banerjees-convoy-attacked-in-joka/"},
    {kind:"outlet", lean:"left", source:"National Herald", line:"Headline: 'Mamata alleges police obstruction, slams BJP after attack on nephew Abhishek's convoy'.", url:"https://www.nationalheraldindia.com/politics/mamata-alleges-police-obstruction-slams-bjp-after-attack-on-nephew-abhisheks-convoy"},
    {kind:"actor", voice:"Kolkata Police", source:"Sangbad Pratidin", line:"Registered an FIR at New Alipore police station against Mamata Banerjee and others over an alleged unlawful gathering and road blockade, the Bengali daily reports.", url:"https://m.sangbadpratidin.in/article/kolkata/new-alipore-police-file-fir-against-mamata-banerjee-kunal-ghosh/pid/1470950"},
    {kind:"actor", voice:"Trinamool Congress", source:"ETV Bharat", line:"A party leader's letter to the Calcutta High Court Chief Justice alleges police unlawfully stopped Mamata Banerjee's vehicle.", url:"https://www.etvbharat.com/en/bharat/mamata-banerjee-approaches-calcutta-high-court-over-police-harassment-enn26121206419"},
    {kind:"actor", voice:"Calcutta High Court Chief Justice", source:"Hans India", line:"Declined urgent intervention on 12 December, and his office asked the Trinamool to raise the matter in court on 14 December, a party lawyer said.", url:"https://www.thehansindia.com/kolkata/cal-hc-declines-urgent-intervention-over-mamata-banerjee-remaining-stranded-lawyer-1150915"},
    {kind:"actor", voice:"Mamata Banerjee", source:"Free Press Journal", line:"Called the police stopping her convoy an illegal detention and said she would go to court.", url:"https://www.freepressjournal.in/india/it-is-an-illegal-detention-i-will-go-to-the-court-mamata-banerjee-after-police-stop-her-convoy-following-attack-on-abhishek-banerjee"},
    {kind:"actor", voice:"West Bengal government", source:"Hans India", line:"Chief Minister Suvendu Adhikari rejected Trinamool's allegations and said charges would be filed against Mamata Banerjee for obstructing traffic.", url:"https://www.thehansindia.com/kolkata/bengal-cm-warns-of-legal-action-against-mamata-banerjee-over-diamond-harbour-incident-lead-1150938"}
  ]
 }
];
