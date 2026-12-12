// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 12 December 2026
// ============================================================

const STORIES = [
  {
    headline: "UP Assembly takes up the delimitation resolution amid Samajwadi Party protests",
    blurb: "Chief Minister Yogi Adityanath placed the resolution to ratify the 132nd Amendment before the Assembly on December 12, according to Amar Ujala's live coverage (in Hindi). SP MLAs entered the well, demanding a debate on recruitment exam irregularities first, and SP's Shivpal Singh Yadav said the party opposes delimitation as currently framed and wants 50% representation for women. Adityanath called SP's ideology anti-women. No vote result had been reported as of 12:07 pm IST.",
    source: "Amar Ujala",
    url: "https://www.amarujala.com/live/lucknow/up-legislature-session-132nd-constitutional-amendment-to-be-ratified-today-cm-yogi-to-move-the-motion-in-sup-2026-12-12",
    category: "states",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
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
    headline: "DMK holds meetings across Tamil Nadu to explain why it backed the delimitation amendment",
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
    headline: "BJP youth wing calls nationwide protest over Congress leader's 'Jinnah' mention at Mathura rally",
    blurb: "The Bharatiya Janata Yuva Morcha announced protests outside Congress offices on December 12 and wants a response from Rahul Gandhi, PTI reports via ThePrint. Congress UP in-charge Rajendra Pal Gautam had named Muhammad Ali Jinnah alongside Mahatma Gandhi and Jawaharlal Nehru. Congress called the remark 'most unfortunate' and distanced itself, and Gautam apologised, calling it a slip of the tongue.",
    source: "ThePrint",
    url: "https://theprint.in/india/bjym-to-wage-nationwide-protest-against-congress-leaders-jinnah-remark/3124384/",
    category: "national",
    lean: "center",
    date: "2026-12-11",
    topic: "mathura"
  },
  {
    headline: "OpIndia: Congress UP in-charge paid tribute to Jinnah with Rahul Gandhi on stage",
    blurb: "OpIndia reports that Rajendra Pal Gautam listed 'Jinnah Ji' among leaders to be saluted at the Mathura rally, and says neither Rahul Gandhi nor other Congress leaders objected at the event. Gautam went on to attack the BJP government over closed schools and mills and over delimitation.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/up-congress-chief-pays-tribute-to-pakistans-founder/",
    category: "national",
    lean: "right",
    date: "2026-12-11",
    topic: "mathura"
  },
  {
    headline: "Rupee closes 22 paise stronger at 92.51 a dollar on softer crude",
    blurb: "The rupee ended at 92.51 against the US dollar on December 11, PTI reports via ThePrint. Analysts credited foreign portfolio inflows, Brent crude falling about 4.5% to roughly $86 a barrel and a firmer domestic market. The Sensex rose 765 points to 84,605.19.",
    source: "ThePrint",
    url: "https://theprint.in/economy/rupee-rises-22-paise-to-92-51-against-us-dollar-on-softer-crude-oil-prices/3124270/",
    category: "economy",
    lean: "center",
    date: "2026-12-11",
    topic: "rupee"
  },
  {
    headline: "Nagaland refers the delimitation resolution to a Select Committee instead of voting",
    blurb: "The Nagaland Assembly referred the ratification resolution moved by Chief Minister Neiphiu Rio to a Select Committee, deferring the vote that had been set for December 12, The Morung Express reports. Members wanted more talks with the Centre on the state's demand for three Lok Sabha seats instead of the two proposed; it has one now. Rio welcomed the women's quota and said a Cabinet sub-committee would seek clarity from the Centre.",
    source: "The Morung Express",
    url: "https://www.morungexpress.com/nagaland-assembly-refers-constitution-amendment-ratification-to-select-committee",
    category: "states",
    lean: "center",
    date: "2026-12-11",
    topic: "delimitation"
  },
  {
    headline: "President likely to assent to the delimitation amendment by December 16, sources say",
    blurb: "A PTI report carried by Nagaland Post quotes sources saying President Droupadi Murmu is likely to assent to the Bill by December 16. The government is then expected to set up a Delimitation Commission this month, headed by a Supreme Court judge, with its work likely to begin by March.",
    source: "Nagaland Post",
    url: "https://nagalandpost.com/president-likely-to-assent-to-amendment-bill-in-a-week-sources/",
    category: "national",
    lean: "center",
    date: "2026-12-11",
    topic: "delimitation"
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
    headline: "Modi tells a Toronto stadium rally 'we can feel a new energy' in India-Canada ties",
    blurb: "About 30,000 Indo-Canadians attended the Rogers Centre rally on December 11, according to a National Post report republished by Yahoo. Modi credited Prime Minister Mark Carney, who did not attend, for new trade ties and made no mention of the assassination allegations. About 200 Khalistani protesters organised by Sikhs for Justice gathered across the street.",
    source: "National Post",
    url: "https://ca.news.yahoo.com/energy-modi-praises-closer-canada-025048360.html",
    category: "world",
    lean: "right",
    date: "2026-12-11",
    topic: "modi-canada"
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
    headline: "Reliance settles the KG Basin gas migration dispute with the Centre through mediation",
    blurb: "The Supreme Court was told on December 11 that Reliance Industries and the Centre had reached a full and final settlement, The Statesman reports. The dispute arose from ONGC's 2013 allegation that gas from its fields had migrated into Reliance's KG-D6 block and been extracted. Talks between the Centre and BP's exploration unit are still going on.",
    source: "The Statesman",
    url: "https://www.thestatesman.com/india/reliance-industries-settles-decade-old-kg-basin-gas-dispute-with-centre-through-mediation-1503673289.html",
    category: "courts",
    lean: "center",
    date: "2026-12-11",
    topic: "kg-basin"
  },
  {
    headline: "Supreme Court defers a fresh plea against legal immunity for Election Commissioners",
    blurb: "A bench led by CJI Surya Kant deferred a new challenge to Section 16 of the 2023 law, which gives the Chief Election Commissioner and Election Commissioners immunity for official acts, until the main matter listed for January is decided, LiveLaw reports. The CJI objected to repeated fresh petitions on the same issue.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/supreme-court-section-16-cec-act-legal-immunity-to-cec-election-commissioners-not-to-be-listed-until-decision-in-main-matter-lok-prahari-562210",
    category: "courts",
    lean: "center",
    date: "2026-12-11",
    topic: "cec"
  },
  {
    headline: "Delhi court rejects police plea for day-to-day trial steps in the 2020 riots conspiracy case",
    blurb: "A local court dismissed Delhi Police's application for day-to-day hearings and an early decision on framing charges in the larger conspiracy case, PTI reports via ThePrint. Five of the 18 accused facing charges, including Sharjeel Imam and Devangana Kalita, had opposed the plea. A detailed order is awaited.",
    source: "ThePrint",
    url: "https://theprint.in/india/court-dismisses-polices-plea-seeking-day-to-day-trial-in-delhi-riots-larger-conspiracy-case/3123970/",
    category: "courts",
    lean: "center",
    date: "2026-12-11",
    topic: "delhi-riots"
  },
  {
    headline: "Forex reserves slip $802 million to $698.59 billion in the week to December 4",
    blurb: "India's foreign exchange reserves fell by $802 million to $698.59 billion, UNI reports, citing RBI data. Foreign currency assets dropped by $5.46 billion to $579.59 billion.",
    source: "UNI",
    url: "https://www.uniindia.com/business-economy/economy-forex-reserves/274177",
    category: "economy",
    lean: "center",
    date: "2026-12-11",
    topic: "forex"
  },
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
    blurb: "Haryana's Assembly ratified the Constitution (132nd) Amendment Bill 49 to 38, with Congress and INLD's Arjun Chautala voting against, according to The Tribune. Rajasthan ratified by voice vote after more than nine hours of debate, Sikkim adopted the resolution unanimously, and Tripura took it up on a motion by CM Manik Saha. Delhi passed a resolution by voice vote, with AAP calling the special session unconstitutional, but as a Union Territory it does not count towards the 14 states needed. By our count at least 18 states have now ratified, and the bill can go to President Droupadi Murmu for assent, after which a Delimitation Commission will be set up.",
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
    blurb: "ThePrint reported before the rally that Congress sees Mathura as a way to answer the BJP's religious messaging, revive its weak western UP unit and press for more seats in its alliance with the Samajwadi Party. UP BJP spokesperson Rakesh Tripathi said the Mathura programme was hastily planned and that Congress would not succeed.",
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
