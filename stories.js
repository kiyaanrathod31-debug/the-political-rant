// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 12 December 2026
// ============================================================

const STORIES = [
  {
    headline: "UP Assembly's winter session opens; Yogi Adityanath asks opposition to 'rectify' its vote against the women's quota bill, ratification vote due December 12",
    blurb: "According to a PTI report carried by ThePrint, Uttar Pradesh's special winter session began on December 11 with condolences for deceased MLAs and was then adjourned. Chief Minister Yogi Adityanath urged opposition parties to rectify what he called their error of voting against the bill in Parliament, saying it would raise Parliament and assembly seats by 50% and provide 33% reservation for women. Speaker Satish Mahana said the bills would be discussed on the second day, followed by voting. The House will not meet December 13 to 16, and will reconvene on December 17 and 18 for a vote on account and a supplementary budget.",
    source: "ThePrint",
    url: "https://theprint.in/india/rectify-error-of-opposing-womens-quota-in-up-assembly-adityanath-to-opposition-parties/3123821/",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "delimitation"
  },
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
    headline: "PM Modi visits Canada on December 11-12, his first bilateral visit there since 2015",
    blurb: "Prime Minister Narendra Modi is on a visit to Canada on December 11 and 12, the first bilateral visit since 2015.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/pm-modi-to-visit-canada-on-december-11-12-first-bilateral-visit-since-2015-4242574",
    category: "world",
    lean: "center",
    date: "2026-12-11",
    topic: "modi-canada"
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
    headline: "Karnataka tables bills to repeal the 2022 anti-conversion law and regulate use of public property; BJP calls the repeal 'anti-Hindu'",
    blurb: "On December 9 the Congress government tabled the Karnataka Protection of Right to Freedom of Religion (Repeal) Bill, 2026, which would repeal the 2022 law passed under the previous BJP government, a promise from Congress's 2023 manifesto. A second bill would require organisations to seek permission to use public property; it is widely seen as aimed at the RSS, and the government says it applies to all organisations. Leader of the Opposition R Ashoka called the repeal 'anti-Hindu' and said the BJP would fight it through the session. BJP state president BY Vijayendra said the bills divert attention from drought relief.",
    source: "ThePrint",
    url: "https://theprint.in/india/bill-to-repeal-bjp-era-anti-conversion-law-tabled-in-karnataka-legislative-assembly/3122017/",
    category: "states",
    lean: "center",
    date: "2026-12-09",
    topic: "karnataka-rss"
  },
  {
    headline: "West Bengal Assembly takes up resolution to rename the state 'Paschim Banga' in English",
    blurb: "Chief Minister Suvendu Adhikari's government planned to table a resolution in the Assembly on December 9 to use 'Paschim Banga' in English-language official documents. Outlook notes that a formal change needs Parliament to pass a law under Article 3. Congress asked for an all-party committee, the CPM pointed out that the TMC had opposed the idea earlier, and a TMC MP accused the Centre of stalling the state's earlier proposals.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/west-bengal-name-change-2026-suvendu-adhikari-paschim-banga-renaming-proposal-history",
    category: "states",
    lean: "center",
    date: "2026-12-09",
    topic: "wb-rename"
  },
  {
    headline: "Pavan Kapoor named next Foreign Secretary, to replace Vikram Misri on December 30",
    blurb: "Deputy National Security Adviser Pavan Kapoor has been appointed the next Foreign Secretary, succeeding Vikram Misri. He takes over on December 30.",
    source: "Business Today",
    url: "https://www.businesstoday.in/india/story/deputy-nsa-pavan-kapoor-appointed-next-foreign-secretary-to-succeed-vikram-misri-572240-2026-12-09",
    category: "world",
    lean: "center",
    date: "2026-12-09",
    topic: "foreign-secy"
  },
  {
    headline: "Opinion: Delimitation and the Renewal of India's Representative Democracy",
    blurb: "Organiser, the RSS-linked weekly, carries an opinion piece titled 'Delimitation and the Renewal of India's Representative Democracy', framing the package as a renewal of representative democracy.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/09/431298/bharat/delimitation-and-the-renewal-of-indias-representative-democracy/",
    category: "opinion",
    lean: "right",
    date: "2026-12-09",
    topic: "delimitation"
  },
  {
    headline: "Winter Session of Parliament set for December 21 to 30",
    blurb: "Parliament's Winter Session will run from December 21 to 30, Parliamentary Affairs Minister Kiren Rijiju said, with the Christmas holiday taken care of.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/parliament-winter-session-from-dec-21-to-dec-30-christmas-holiday-to-be-taken-care-of-rijiju-2",
    category: "national",
    lean: "center",
    date: "2026-12-09",
    topic: "winter-session"
  },
  {
    headline: "Why Congress is taking its UP campaign to Krishna's Mathura: a 'soft Hindutva' push, and leverage in its alliance with the SP",
    blurb: "ThePrint reported before the rally that Congress sees Mathura as a way to answer the BJP's religious messaging, revive its weak western UP unit and press for more seats in its alliance with the Samajwadi Party. It also noted the rally comes a day before Akhilesh Yadav's Ayodhya visit. UP BJP spokesperson Rakesh Tripathi said the Mathura programme was hastily planned and that Congress would not succeed.",
    source: "ThePrint",
    url: "https://theprint.in/politics/soft-hindutva-hard-politics-why-rahul-gandhi-is-taking-congress-to-krishnas-mathura/3119670/",
    category: "national",
    lean: "center",
    date: "2026-12-08",
    topic: "mathura"
  },
  {
    headline: "Supreme Court constitution bench to hear challenges to the 2023 CEC and EC appointments law on January 19",
    blurb: "A five-judge Constitution bench has posted the pleas challenging the 2023 law on appointing the Chief Election Commissioner and Election Commissioners for hearing on January 19, 2027. The Act excludes the Chief Justice of India from the selection panel. The court asked for written submissions within two weeks and appointed nodal counsels.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/national/sc-posts-for-hearing-on-january-19-pleas-challenging-2023-law-on-cec-ec-appointments",
    category: "courts",
    lean: "center",
    date: "2026-12-08",
    topic: "cec"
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
    headline: "Odisha hooch toll reaches 37 in Balasore; judicial inquiry ordered, BJD and Congress want Excise Minister out",
    blurb: "The death toll from the Simulia (Balasore) illicit liquor tragedy had reached 37 as of December 6. Chief Minister Mohan Majhi ordered a judicial inquiry by a retired High Court judge, after an earlier CID-CB probe. The BJD and Congress both demand that Excise Minister Prithviraj Harichandan be removed.",
    source: "Hans India",
    url: "https://www.thehansindia.com/odisha/odisha-hooch-toll-touches-37-1148854",
    category: "states",
    lean: "center",
    date: "2026-12-06",
    topic: "hooch"
  },
  {
    headline: "Opinion: Countercurrents asks 'Is South India being silenced in Parliament?'",
    blurb: "Countercurrents carries a piece titled 'Delimitation and the Politics of Power: Is South India Being Silenced in Parliament?'. Read the original for its arguments.",
    source: "Countercurrents",
    url: "https://countercurrents.org/2026/12/delimitation-and-the-politics-of-power-is-south-india-being-silenced-in-parliament/",
    category: "opinion",
    lean: "left",
    date: "2026-12-05",
    topic: "delimitation"
  },
  {
    headline: "RBI hikes repo rate by 50 bps to 6%, its first 50 bps hike since September 2022",
    blurb: "The Reserve Bank of India raised the repo rate by 50 basis points from 5.5% to 6% on December 4. The previous hike, in October, was 25 bps. Deccan Herald reports that inflation is above the 6% upper tolerance band, that the RBI kept a 'calibrated tightening' stance, and that it projects 7.5% GDP growth for FY27.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/business/rbi-mpc-meeting-live-updtaes-repo-rate-hiked-by-50-bps-to-6-4241534",
    category: "economy",
    lean: "center",
    date: "2026-12-04",
    topic: "rbi"
  },
  {
    headline: "Ladakh hill council polls: Congress ends BJP's two-term rule in Leh, winning 50 of 97 seats decided across eight councils",
    blurb: "Of the 97 seats decided, Congress won 50, Independents 23 (10 of them Congress-backed), the BJP 20 and the National Conference 4. Polling was on December 4 with 71.85% turnout. In the Leh hill council Congress won 19 of 22 seats. Deccan Herald quotes Rahul Gandhi's post on X welcoming the result.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/congress-ends-bjps-two-term-rule-in-leh-hill-council-independents-lead-in-lahdc-kargil-4244154",
    category: "states",
    lean: "center",
    date: "2026-12-04",
    topic: "ladakh"
  },
  {
    headline: "Parliament passes the Constitution (132nd Amendment) Bill: Lok Sabha cap raised to 850, 33% women's reservation, states' seat shares frozen till 2051",
    blurb: "The Lok Sabha passed the amendment 363-166 on December 1 and the Rajya Sabha cleared it on December 3 with 177 votes in favour. It raises the Lok Sabha cap to 850, reserves 33% of seats for women, uses the 2011 Census as the base and freezes each state's share of seats until 2051. Deccan Herald reports that NDA-ruled states are 20 of the total, more than the 14 states needed to ratify, and that a Delimitation Commission follows assent. An earlier version had failed in April by 298-230, short of the 352 votes needed.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/delimitation-bill-centre-fulfils-constitutional-requirement-to-be-sent-to-president-for-assent-4249782",
    category: "national",
    lean: "center",
    date: "2026-12-03",
    topic: "delimitation"
  },
  {
    headline: "Rohit Pawar quits NCP (SP) posts, calls party's support for the delimitation bill a 'betrayal'",
    blurb: "NCP (SP) MLA Rohit Pawar resigned from all organisational posts of the party and described its support for the delimitation bill as a betrayal, according to National Herald.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/rohit-pawar-quits-ncp-sp-posts-calls-partys-support-for-delimitation-bill-a-betrayal",
    category: "national",
    lean: "left",
    date: "2026-12-02",
    topic: "delimitation"
  },
  {
    headline: "Opinion: Delimitation: South India remains a minority forever",
    blurb: "In Hans India, Dr Madabhushi Sridhar Acharyulu, a former registrar of NALSAR, writes that the debate is no longer only North versus South but about how legislatures expand and how representation is calculated. He says the revised proposal addresses southern concerns after the April bill failed, and that the government must explain its constitutional reasoning and give Parliament time instead of making it a political transaction.",
    source: "Hans India",
    url: "https://www.thehansindia.com/hans/opinion/news-analysis/delimitation-south-india-remains-a-minority-forever-1147327",
    category: "opinion",
    lean: "center",
    date: "2026-12-01",
    topic: "delimitation"
  }
];
