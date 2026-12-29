// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 29 December 2026
// ============================================================

const STORIES = [

  {
    headline: "Kharge accuses Centre of weakening tribal rights, undermining Adivasi identity",
    blurb: "This IANS report, carried by Telangana Today, covers the Rajya Sabha leg of the tribal-rights debate on 29 December. Leader of the Opposition Mallikarjun Kharge objected to the government's use of the term 'Vanvasi' and said it dilutes the identity that 'Adivasi' carries, which is his argument. He also claimed that safeguards on water, forest and land have eroded over the past 12 years and that weakening PESA, the Land Acquisition Act and the Forest Rights Act sparked protests. The article reports no government response.",
    source: "Telangana Today",
    url: "https://telanganatoday.com/kharge-accuses-centre-of-weakening-tribal-rights-undermining-adivasi-identity",
    category: "national",
    lean: "center",
    date: "2026-12-29",
    topic: "ls-tribal-debate"
  },
  {
    headline: "Manipur: 7 Nagas killed as suspected Kuki militants ambush and open fire at vehicles near Indo-Myanmar border",
    blurb: "OpIndia's headline names suspected Kuki militants; the article itself calls them only 'suspected' and says no official confirmation of who carried out the attack has been given. It reports that seven people were killed on the evening of 28 December near Chahong Khunou junction in Kamjong, and that the Tangkhul Naga Long (TNL) blamed Kuki militants and said the attack raises questions about the Assam Rifles, which is TNL's claim. It adds that police say 109 check posts have been set up and have asked the public not to believe rumours or unverified videos.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/manipur-7-nagas-dead-kuki-militants/",
    category: "states",
    lean: "right",
    date: "2026-12-29",
    topic: "manipur-kamjong-killings"
  },
  {
    headline: "Deadly Manipur Ambush Kills 7 Naga Members, Including Civil Society Leaders And Village Guards In Kamjong",
    blurb: "This Free Press Journal copy of an ANI feed says seven Tangkhul Naga people, part of a nine-member team of civil society and village guard representatives, were killed in Kamjong district. A Manipur Police Control Room note describes them as on a surveillance mission and puts the gunfire at around 5.25 pm near Phangel village; two survivors have hand injuries. The TNL Working Committee blames Kuki militants and says attackers could not have operated near an Assam Rifles camp without help, which is its allegation. The report names no suspects.",
    source: "Free Press Journal",
    url: "https://www.freepressjournal.in/india/deadly-manipur-ambush-kills-7-naga-members-including-civil-society-leaders-and-village-guards-in-kamjong",
    category: "states",
    lean: "center",
    date: "2026-12-29",
    topic: "manipur-kamjong-killings"
  },
  {
    headline: "'Condemnation not enough': Manipur MLA seeks action on death of 7 Nagas",
    blurb: "National Herald reports that Ukhrul MLA Ram Muivah (NPF) urged the Union and state governments to take concrete action, saying the violence is more than a law-and-order matter. Former Chief Minister N Biren Singh condemned the killings on X and called for a crackdown. The report says the attackers are described only as suspected militants, that the injured count differs between sources (DGP Mukesh Singh told the Indian Express two were hurt), and that a Kuki man was shot dead in the same district on 24 December.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/seven-naga-men-killed-suspected-militant-ambush-manipur-kamjong-district",
    category: "states",
    lean: "left",
    date: "2026-12-29",
    topic: "manipur-kamjong-killings"
  },
  {
    headline: "Indian seafarer killed in drone strike on Antigua & Barbuda-flagged vessel",
    blurb: "Business Standard, carrying a PTI report, says Shipping Minister Sarbananda Sonowal announced on X that an Indian seafarer, Tudar Bellarmine Fernando, died after a drone attack on 28 December on MV Ocean Freedom, which carried 17 Indian seafarers. The vessel was diverted to Khor Fakkan in the UAE and arrangements are under way to bring his remains home. The report does not say where the ship was hit or who carried out the attack.",
    source: "Business Standard",
    url: "https://www.business-standard.com/amp/india-news/indian-seafarer-killed-in-drone-strike-on-antigua-barbuda-flagged-vessel-126122900202_1.html",
    category: "defence",
    lean: "center",
    date: "2026-12-29",
    topic: "mv-ocean-freedom-drone-strike"
  },
  {
    headline: "Indian sailor dies after drone strike hits vessel carrying 17 Indians",
    blurb: "The Pioneer's copy of the PTI report adds the minister's description of the government's response: Sarbananda Sonowal said the Centre is monitoring the situation and coordinating with local authorities and the ship's management company to speed repatriation of the seafarer's remains and ensure the crew's safety. Like the other report on the site, it does not identify who launched the drone.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/indian-seafarer-killed-drone-attack-mv-ocean-freedom",
    category: "defence",
    lean: "right",
    date: "2026-12-29",
    topic: "mv-ocean-freedom-drone-strike"
  },
  {
    headline: "Hasina vows another return bid as Dhaka insists on extradition process",
    blurb: "Business Standard (PTI) reports that Sheikh Hasina reached the Petrapole crossing in West Bengal on 28 December and was stopped from entering Bangladesh; she told reporters she will try again. A political assistant to Bangladesh PM Tarique Rahman said she will never return, and unnamed Bangladesh government sources said she would be accepted only under the extradition treaty. Unnamed Indian government sources said Dhaka had made an extradition request but she chose to return of her own free will, that she wrote to the Foreign Secretary on 24 December and entered India legally, and that India places no curbs on her because it is a democracy.",
    source: "Business Standard",
    url: "https://www.business-standard.com/politics/hasina-vows-another-return-bid-as-dhaka-insists-on-extradition-process-126122801204_1.html",
    category: "world",
    lean: "center",
    date: "2026-12-28",
    topic: "hasina-return"
  },
  {
    headline: "Rajya Sabha passes Railways Amendment Bill, paving way for HSR framework",
    blurb: "Business Standard reports that the Rajya Sabha passed the Railways (Amendment) Bill, 2026 on 28 December. According to the report, the Bill provides a separate framework for high-speed rail, including a separate safety commissioner for bullet-train operations, fines for minor offences and jail terms for major ones, and a role for the NIA in the gravest cases of attempted train-wrecking. It also lets the Centre designate 'Notified Railways' exempt from the Railways Act and allows public-private partnerships and land pooling. Minister Ashwini Vaishnaw cited 15,771 stone-pelting cases against trains over 11 years. The report says opposition members wanted a parliamentary committee review and argued the exemptions open the way to privatisation; that is their claim.",
    source: "Business Standard",
    url: "https://www.business-standard.com/india-news/rajya-sabha-passes-railways-amendment-bill-paving-way-for-hsr-framework-126122801273_1.html",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "railways-amendment-bill"
  },
  {
    headline: "Demands For Parliamentary Committee Review, Flags of No Time Allotted in BAC Ignored as Rajya Sabha Passes Railways Bill",
    blurb: "The Wire reports that the Rajya Sabha passed the Railways (Amendment) Bill by voice vote after about two hours of debate on 28 December, with Congress walking out at the start. It says Mallikarjun Kharge had written to the Chairman seeking referral to the Standing Committee, DMK's Tiruchi Siva objected that the Business Advisory Committee had allotted no time, and CPI(M)'s John Brittas said the Bill 'paves way for privatisation'; Jairam Ramesh noted it was not among the eight Bills announced at the all-party meeting. The report says Chairman C P Radhakrishnan cited precedents for taking up Bills without BAC time and said no committee referral was needed. Ashwini Vaishnaw said there would be no privatisation of the high-speed corridor and that farmers' land would not be taken; he called the opposition's claims misleading.",
    source: "The Wire",
    url: "https://m.thewire.in/article/government/rajya-sabha-passes-railways-bill-demands-of-opposition-ignored",
    category: "national",
    lean: "left",
    date: "2026-12-28",
    topic: "railways-amendment-bill"
  },
  {
    headline: "Kharge says Congress is 'bearer of India's intellectual heritage'; Rahul vows resistance against BJP-RSS",
    blurb: "Deccan Herald reports that at the party's 142nd Foundation Day event at Indira Bhawan in Delhi on 28 December, Congress president Mallikarjun Kharge described a 'battle of ideologies', said the BJP and RSS were attacking democracy and the Constitution, and opposed delimitation. Those are his claims; the report carries no BJP reply. Rahul Gandhi said on X that Congress was born as a movement of resistance and would not bow to the RSS, in power or out of it. The report notes the remarks came as Congress criticised allies RJD and NCP(SP) for voting with the government on the delimitation bills.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/kharge-calls-congress-indias-intellectual-heritage-rahul-vows-resistance-against-bjp-rss-4269935",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "congress-foundation-day"
  },
  {
    headline: "We cannot release water for agriculture, priority will be strictly for drinking water: CM Shivakumar",
    blurb: "Deccan Herald reports that Karnataka Chief Minister D K Shivakumar, speaking in Mysuru on 28 December, ruled out releasing water for agriculture this season 'under prevailing circumstances', saying drinking water comes first. He said 50 to 60 borewells have dried up in every taluk, that no new borewells will be allowed this year except for drinking water, and that farmers in Belagavi and Raichur have voluntarily paused irrigation pumps for two hours a day. He also said he has written to the Prime Minister 11 times seeking an appointment to lead an all-party delegation on drought relief; the report carries no Union government response.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/we-cannot-release-water-for-agriculture-priority-will-be-strictly-for-drinking-water-cm-shivakumar-4270060",
    category: "states",
    lean: "center",
    date: "2026-12-28",
    topic: "karnataka-drinking-water-priority"
  },
  {
    headline: "SIR, differences within EC, preparations for seven Assembly polls to shape 2027",
    blurb: "Deccan Herald, carrying a PTI year-ender dated 26 December, says the third phase of the Special Intensive Revision covered 16 states and 3 Union territories, and that draft rolls showed about 29.93 crore electors against about 35.5 crore at the 2024 Lok Sabha polls; the Election Commission attributes deletions to deaths, shifting and duplicates. It says a news report claimed two Election Commissioners objected at least 14 times to decisions taken without their approval; the commission acknowledged differing views but said its decisions were unanimous. Political parties have raised concerns about documentation and excluded voters.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/sir-differences-within-ec-preparations-for-seven-assembly-polls-to-shape-2027-4267986",
    category: "national",
    lean: "center",
    date: "2026-12-26",
    topic: "ec-sir-differences"
  },
  {
    headline: "SC stays Madras HC order on removal of encroachments in Kolathur",
    blurb: "DT Next carries a PTI report that the Supreme Court on 24 December put an interim stay on a Madras High Court order to vacate over 200 houses on a disputed parcel in Kolathur, Chennai, by 4 January. A bench of Justices PS Narasimha and N Kotiswar Singh said no coercive steps will be taken against the petitioners until the next hearing on 6 January. The High Court had warned the Tamil Nadu government that it could consider President's rule over non-compliance with an earlier order. The land, about 6.7 acres, is claimed by a private litigant; the report says around 248 families have lived there for decades.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/chennai/sc-stays-madras-hc-order-on-removal-of-encroachments-in-kolathur",
    category: "courts",
    lean: "center",
    date: "2026-12-24",
    topic: "kolathur-sc-stay"
  },
  {
    headline: "As Rajasthan BJP completes three years in power, Cong calls its govt a 'failure'",
    blurb: "The Hans India (PTI) reports that Rajasthan Congress chief Govind Singh Dotasra, speaking on 28 December, called the BJP government's three years 'a failure' and asked Chief Minister Bhajanlal Sharma to apologise for unfulfilled promises. Dotasra alleged corruption and neglect of public grievances, and said the government was misleading people through advertisements; these are his claims, and the report carries no government reply. Leader of Opposition Tikaram Jully raised concern that delimitation could reduce reserved assembly seats for SC and ST communities. The report also covers a Congress dispute in Karauli, where Dotasra said a suspended party leader had worked with the BJP in the zila pramukh election; the leader's side is not given.",
    source: "The Hans India",
    url: "https://www.thehansindia.com/news/national/as-rajasthan-bjp-completes-three-years-in-power-cong-calls-its-govt-a-failure-1156842",
    category: "states",
    lean: "center",
    date: "2026-12-28",
    topic: "rajasthan-bjp-three-years"
  },
  {
    headline: "Congress Accuses BJP Of 'Topic Theft' Over Tribal Rights Discussion In Lok Sabha",
    blurb: "Outlook covers the procedural row behind the 28 December debate. Congress general secretary K C Venugopal said the government refused the opposition's adjournment motion on tribal issues and then changed the subject of the agreed Rule 193 discussion. Deputy Leader Gaurav Gogoi said the day's list carried a 'Viksit Bharat' discussion proposed by a BJP MP in place of the opposition's motions, and called it 'topic theft'. He also alleged tribal activists face NSA and UAPA cases. These are Congress claims, and the report carries no BJP response.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/parliament-congress-topic-theft-tribal-rights-debate-lok-sabha-viksit-bharat",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "ls-tribal-debate"
  },
  {
    headline: "Stalin taunts Tamil Nadu CM Vijay Over 'three files'; flags Cauvery rights",
    blurb: "Deccan Herald (PTI inputs) reports that DMK president M K Stalin, in an X video on 25 December, said Chief Minister Vijay should open three policy files: reservation for converted Christians after a High Court ruling, the Governor's push on vice-chancellor search panels, and Cauvery water rights, where he pointed to the Centre's approval of a survey for Karnataka's proposed Mekedatu dam. Stalin said Vijay has stayed silent and accused the TVK government of failing to argue the reservation case well. Those are his claims; the report carries no response from the Tamil Nadu government.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/tamil-nadu/stalin-taunts-tamil-nadu-cm-vijay-over-three-files-flags-cauvery-rights-4267299",
    category: "states",
    lean: "center",
    date: "2026-12-25",
    topic: "stalin-three-files"
  },
  {
    headline: "The statement herein is not targeted at any group: Delhi court rejects Harsh Mander's FIR plea against Nishikant Dubey",
    blurb: "Organiser's account of the Rouse Avenue court's 24 December order, reported four days later. It says Additional Chief Judicial Magistrate Vinod Joshi found that Dubey's April 2025 social-media reply to former CEC SY Quraishi did not make out the offences cited under the BNS. Organiser reports the court noted that the complaint left out part of Dubey's post, and that it relied on the Supreme Court's Imran Pratapgarhi ruling in treating the remarks as aimed at one person rather than a community. Mander had alleged the remarks were a 'coded message' promoting hostility towards Muslims; that is his claim, and the report says Delhi Police told the court the remarks were part of political discourse. The report is based on the article and the order it links, which we have not read separately.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/28/434972/law/the-statement-herein-is-not-targeted-at-any-group-delhi-court-rejects-harsh-manders-fir-plea-against-nishikant-dubey/",
    category: "courts",
    lean: "right",
    date: "2026-12-28",
    topic: "mander-dubey-fir"
  },
  {
    headline: "Rahul Gandhi says Adivasis are India's original inhabitants, objects to calling them 'Vanvasi'",
    blurb: "Deccan Herald (PTI) reports that in the Lok Sabha's debate on tribal rights on 28 December, Leader of the Opposition Rahul Gandhi said 'Vanvasi' is a category created by the RSS and that Adivasis see themselves as owners of forest, water and land. He also said about 1.5 lakh acres of Adivasi land had been given to one businessman, and described the recent tribal protest in Chhattisgarh as 'just the beginning'; these are his claims, and the report carries no response to the land figure. Parliamentary Affairs Minister Kiren Rijiju accused him of making false statements and insulting the tribal community, and treasury-bench MPs protested during the speech.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/rahul-gandhi-says-adivasis-are-indias-original-inhabitants-objects-to-calling-them-vanvasi-4270075",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "ls-tribal-debate"
  },
  {
    headline: "'Why Are You Saving Adani?' Rahul Gandhi Says in Lok Sabha, Accusing BJP of Handing Over Tribal Land",
    blurb: "The Wire's account centres on Rahul Gandhi's allegations: that the government gave tribal land to the Adani group, which he said earns outsized profits that are then used for political purposes, and that the Adivasi belt is under attack. He named the Hasdeo Arand coal area in Chhattisgarh and the Great Nicobar project. The report presents these as his claims and does not verify them or carry a specific rebuttal. It adds that Rijiju said the BJP's tribal MPs are original Adivasis, treasury benches demanded an apology, and Speaker Om Birla asked him to stick to the tribal-rights topic.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/why-are-you-saving-adani-rahul-gandhi-says-in-lok-sabha-accusing-bjp-of-handing-over-tribal-land",
    category: "national",
    lean: "left",
    date: "2026-12-28",
    topic: "ls-tribal-debate"
  },
  {
    headline: "Rijiju challenges Rahul Gandhi over Adani 1.5-lakh-acre tribal land claim in Lok Sabha",
    blurb: "The Pioneer, carrying a PTI report, focuses on the government's reply. Kiren Rijiju asked Rahul Gandhi to authenticate his figures and place a verified list before the House, and said he should not hand out 'certificates' to tribal MPs. BJP MP Anurag Thakur objected, and Speaker Om Birla said claims cannot be made without facts. Gandhi had alleged that Adani's money was laundered through Dubai and used against opposition parties, and said 'this is a fact'; those remain his allegations. The report notes MPs must authenticate quoted documents in writing under House rules and does not say whether he did.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/rahul-gandhi-adani-tribal-land-claim-kiren-rijiju-lok-sabha-row",
    category: "national",
    lean: "right",
    date: "2026-12-28",
    topic: "ls-tribal-debate"
  },
  {
    headline: "India's industrial production growth slips to 2.8% in November, Govt data shows",
    blurb: "Deccan Herald (PTI) reports National Statistics Office data showing industrial output grew 2.8% in November 2026, against 14.2% in October, with mining and manufacturing weaker. Mining and quarrying fell 4.7% while electricity and gas supply grew 9.8%; 13 of 23 manufacturing groups expanded. April to November growth was 7.1%, up from 4.1% a year earlier. Consumer durables and non-durables both contracted. It is the eighth monthly reading under the new 2022-23 base series.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/business/indias-industrial-production-growth-slips-to-28-in-november-govt-data-shows-4270018",
    category: "economy",
    lean: "center",
    date: "2026-12-28",
    topic: "iip-november"
  },
  {
    headline: "Govt asks Meta to fix its automated content takedowns from Facebook, Instagram: Report",
    blurb: "New development on the MeitY-Meta row: Deccan Herald (PTI) reports, citing unnamed IT Ministry sources, that after meeting Meta representatives the ministry formally asked the company to fix its automated removal systems and that Meta will be given a time frame. The sources say the government objects to the volume of takedowns; Meta's transparency report says it restricted over 5.4 million items in India in January to June 2026 and that most were required under local law. The report is based on sources and carries no on-record statement from either side.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/govt-asks-meta-to-fix-its-automated-content-takedowns-from-facebook-instagram-report-4269976",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "meity-meta-takedowns"
  },
  {
    headline: "'It has hurt the sentiments of Sanatanis': Bengal CM Suvendu reacts to 'King' row; opposes protests in cinemas",
    blurb: "Deccan Herald (PTI) reports West Bengal Chief Minister Suvendu Adhikari said on 27 December that a Durga-themed fight scene in the film King hurt the sentiments of Sanatanis, but that he does not support protests inside cinema halls. Bajrang Dal members reportedly tore posters at multiplexes, and police said a Kolkata screening was halted and later resumed under protection. The report says Shah Rukh Khan and director Siddharth Anand stated on 26 December that the sequence had been removed.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/it-has-hurt-the-sentiments-of-sanatanis-bengal-cm-suvendu-reacts-to-king-row-opposes-protests-in-cinemas-4269032",
    category: "states",
    lean: "center",
    date: "2026-12-27",
    topic: "bengal-king-film-row"
  },
  {
    headline: "Sing More Than Two Stanzas At Govt Events, Face Case: Tangadagi",
    blurb: "Deccan Chronicle reports that Karnataka minister Shivaraj Tangadagi, speaking to reporters in Koppal, said anyone singing more than the first two stanzas of Vande Mataram at state government programmes would face a case, and that officials who sang the full version at a Koppal event had been given one chance after being told the state's position. N. Ravikumar of the BJP said the party's members would sing the full version and dared the government to arrest them, while Council Opposition leader Chalavadi Narayanaswamy called the state order an administrative decision, not a law. The Centre favours the six-stanza version; the state's order limits official programmes to two.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/southern-states/karnataka/sing-more-than-two-stanzas-at-govt-events-face-case-tangadagi-2017823",
    category: "states",
    lean: "center",
    date: "2026-12-27",
    topic: "karnataka-vande-mataram"
  },
  {
    headline: "Criminal cases for singing Vande Mataram beyond two stanzas: Karnataka Minister",
    blurb: "The Pioneer's report adds the political backdrop: Leader of the Opposition R. Ashoka asked whether Karnataka had an elected government or an 'East India Company regime' and accused it of authoritarianism, which is his claim. It notes the state's September order, which exempts events attended by the President, Vice-President, Prime Minister or Governor, and the Union Home Ministry's January direction for all six stanzas. Tangadagi is quoted saying a recent event where the full song was sung was not an official government function. A left-leaning outlet's account of this development was not found.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/page1/criminal-cases-for-singing-vande-mataram-beyond-two-stanzas-karnataka-minister",
    category: "states",
    lean: "right",
    date: "2026-12-27",
    topic: "karnataka-vande-mataram"
  },
  {
    headline: "Sheikh Hasina Return LIVE: Ousted PM Heads To Kolkata As Awami League Announces 48-Hour Bangladesh Shutdown",
    blurb: "Republic World's 28 December live blog reports that Sheikh Hasina went to the Petrapole immigration centre and was stopped from entering Bangladesh, then headed back towards Kolkata; the party then called a 48-hour shutdown. The blog quotes her as saying she will try again next month and calling the Bangladesh government illegal, which are her claims. It says a Bangladesh state minister maintained she can return only through extradition and would face arrest. It reports tighter border security, suspended trade at Benapole and an army deployment in Jashore, and says five explosions near a Benapole checkpoint had unclear causes. Reports of violence are attributed to its sources and the Awami League's claim that border guards fired on civilians is described as unverified. The blog says Indian authorities had not confirmed that she reached Kolkata.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/sheikh-hasina-bangladesh-return-live-ex-pm-s-homecoming-plan-border-security-awami-league-mobilisation-and-latest-updates-live-news-2026-12-28-144227",
    category: "world",
    lean: "right",
    date: "2026-12-28",
    topic: "hasina-return"
  },
  {
    headline: "Parliament Winter Session LIVE: Lok Sabha To Take Up Discussion On Tribal Rights Today; Vaishnaw To Move Railways Amendment Bill In RS",
    blurb: "ETV Bharat's 28 December live blog says both Houses resumed after the Christmas break, with the Lok Sabha scheduled to open the tribal-rights discussion under Rule 193 and the Rajya Sabha due to take it up on 29 December. It reports Priyanka Gandhi saying the government takes tribal land for industrialists, and BJP's Nishikant Dubey linking tribal population decline in Santhal Pargana to delimitation; the blog says the figures were not verified. It also reports opposition slogans over an alleged anti-reservation remark by a former BJP MLA, which led to an adjournment, and Law Minister Arjun Ram Meghwal accusing the opposition of disruption. Nitin Gadkari introduced the National Highways (Amendment) Bill, 2026, and Congress's Manish Tewari objected to it. The blog does not report whether the Railways (Amendment) Bill was moved.",
    source: "ETV Bharat",
    url: "https://www.etvbharat.com/en/bharat/live-blog--parliament-winter-session-live-updates-december-28-lok-sabha-rajya-sabha-tribal-rights-railways-amendment-bill-debate-bjp-congress-nda-india-alliance-enn26122801155",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "parliament-winter-session"
  },
  {
    headline: "Congress mantra is 'to oppose everything', people won't bring them to power for 30 years: Amit Shah",
    blurb: "Deccan Herald reports that Union Home Minister Amit Shah, speaking at Sanand near Ahmedabad on 27 December while inaugurating and laying foundation stones for projects, said Congress 'operates on a mantra of opposing everything' and that voters will not return it to power for the next 30 years. Shah also said no part of India's agriculture has been opened to foreign traders and praised the trade deals signed on the Prime Minister's recent foreign tour, which he said give access to 29 countries; he also said Rahul Gandhi objects even to reservation for women in legislatures. These are Shah's claims. The report carries no response from Congress or Rahul Gandhi.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/congress-mantra-is-to-oppose-everything-people-wont-bring-them-to-power-for-30-years-amit-shah-4269095",
    category: "national",
    lean: "center",
    date: "2026-12-27",
    topic: "shah-congress-30-years"
  },
  {
    headline: "Indian pacer Mohammed Shami joins Rashtriya Lok Dal",
    blurb: "The Tribune, carrying an ANI report datelined Amroha, says the Rashtriya Lok Dal announced on 27 December on X that the cricketer had joined the party. RLD chief and Union Minister Jayant Chaudhary said the two had been in talks for several days. Shami said the party will decide which seat he contests and that he will share details later. The report says no contest is confirmed and mentions no reaction from other parties.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/sports/indian-pacer-mohammed-shami-joins-rashtriya-lok-dal",
    category: "states",
    lean: "center",
    date: "2026-12-27",
    topic: "shami-joins-rld"
  },
  {
    headline: "Rahul cites report of Bihar voters listed in UP",
    blurb: "The Hans India reports that Rahul Gandhi cited a media report saying voters from Bihar are also registered in Uttar Pradesh, with registrations rising across 20 UP Assembly seats near the Bihar border. Gandhi called it another 'vote-theft scheme' that he alleges Chief Election Commissioner Gyanesh Kumar is running to help the BJP, and alleged BJP leaders, agents and booth-level officers are involved. The page carries no response from the BJP or the Election Commission.",
    source: "The Hans India",
    url: "https://www.thehansindia.com/news/cities/new-delhi/rahul-cites-report-of-bihar-voters-listed-in-up-1156662",
    category: "national",
    lean: "center",
    date: "2026-12-28",
    topic: "up-bihar-voters-rolls"
  },
  {
    headline: "'Baseless Allegations': BJP Hits Back At Rahul Gandhi Over UP 'Vote Chori' Charge",
    blurb: "Outlook reports that BJP spokesperson Tuhin Sinha rejected Rahul Gandhi's claim as false and unproven and said the Election Commission would respond. Outlook says Gandhi relied on a Dainik Bhaskar investigation that reported five electors with identical details on rolls in Valmikinagar (Bihar) and Khadda (UP); the article does not independently verify this. It adds that UP's electorate fell from 15.44 crore to 13.39 crore after the revision, with the final roll due on 4 January, and that the Samajwadi Party's claim of 50 lakh unverified additions has been rejected by UP's Chief Electoral Officer. The Election Commission had not responded at the time of publication.",
    source: "Outlook",
    url: "https://outlookindia.com/elections/baseless-allegations-bjp-hits-back-at-rahul-gandhi-over-up-vote-chori-charge",
    category: "national",
    lean: "center",
    date: "2026-12-27",
    topic: "up-bihar-voters-rolls"
  },
  {
    headline: "Sheikh Hasina is a highly respected person for us; will provide security to her till Bangla border if she visits Kolkata: Bengal CM Suvendu",
    blurb: "Deccan Herald, carrying a PTI report from 27 December, says West Bengal Chief Minister Suvendu Adhikari told reporters the state would give adequate security up to the zero point if Hasina comes to Kolkata, adding that he did not know her route or where she would stay. The report says her flight and departure time had not been disclosed, that reports suggested a Delhi-Kolkata flight on Sunday and a road crossing at Petrapole-Benapole on Monday, and that the state police chief visited the border to review security. It mentions no reaction from the Centre.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/west-bengal/sheikh-hasina-is-a-highly-respected-person-for-us-will-provide-security-to-her-till-bangla-border-if-she-visits-kolkata-bengal-cm-suvendu-4268976",
    category: "world",
    lean: "center",
    date: "2026-12-27",
    topic: "hasina-return"
  },
  {
    headline: "Kiren Rijiju challenges Congress ahead of Lok Sabha debate on tribal issues",
    blurb: "An ANI report carried by Asianet Newsable on 27 December says Parliamentary Affairs Minister Kiren Rijiju posted on X that Congress should be ready for a face-off in the Lok Sabha, where the tribal-issues discussion is set for 28 December, with the Rajya Sabha to take it up on 29 December. Rijiju says the government will set out what it calls the anti-tribal policies of Congress and will argue on tribal welfare rather than on rhetoric, while Congress has not responded in this report. The report links the debate to the 15 December Sarva Adivasi Samaj protest at the Chhattisgarh Assembly, where Chhattisgarh police arrested 21 people and restoring a 32 per cent quota was a main demand.",
    source: "Asianet Newsable",
    url: "https://newsable.asianetnews.com/india/kiren-rijiju-challenges-congress-to-debate-tribal-welfare-policies-articleshow-laoc4kt",
    category: "national",
    lean: "center",
    date: "2026-12-27",
    topic: "parliament-winter-session"
  },
  {
    headline: "Karnataka, Kerala CMs confirm attendance at Vijay's 1st Vetri Pongal",
    blurb: "Deccan Chronicle reports that the Tamil Nadu government led by the TVK is organising a three-day Vetri Pongal Thiruvizha in Madurai from 12 to 14 January, its first Pongal in office, with about Rs 38 crore being spent. It says Karnataka Chief Minister D K Shivakumar has confirmed he will attend the inaugural function on 12 January, citing the states' shared cultural ties in his letter, and that Kerala Chief Minister V D Satheesan's participation is confirmed, with no day given. Andhra Pradesh, Telangana and Puducherry chief ministers are among those invited; the report says sources suggest PM Narendra Modi may attend the closing function on 14 January, which officials have not confirmed. It carries no party reactions.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/southern-states/tamil-nadu/karnataka-kerala-cms-confirm-attendance-at-vijays-1st-vetri-pongal-2017597",
    category: "states",
    lean: "center",
    date: "2026-12-26",
    topic: "tn-vetri-pongal"
  },
  {
    headline: "2026 in politics: Gen Z shakes govt, delimitation splits opposition bloc",
    blurb: "A PTI year-end review carried by Business Standard on 27 December frames 2026 as a BJP recovery after its 2024 Lok Sabha setbacks, with the party taking West Bengal and consolidating Assam. It lists the delimitation-linked women's reservation amendments, saying the Lok Sabha vote for them rose from 298 in April to 363 in December, and a run of opposition splits, among them the Congress-DMK break, a Bihar Congress resolution ending ties with the RJD and the DMK leaving the INDIA bloc. It also notes the Congress-led UDF win in Kerala. The closing view that the BJP enters 2027 with a psychological edge over a weakened opposition is PTI's own assessment. It is a review, not a news event, and the piece itself says its text comes from a syndicated feed.",
    source: "Business Standard",
    url: "https://www.business-standard.com/politics/2026-in-politics-gen-z-shakes-govt-delimitation-splits-opposition-bloc-126122700153_1.html",
    category: "national",
    lean: "center",
    date: "2026-12-27",
    topic: "year-end-politics-2026"
  },
  {
    headline: "No FIR Against Nishikant Dubey Over Remarks On Former CEC Quraishi: Delhi Court",
    blurb: "Outlook reports that a Delhi court dismissed activist Harsh Mander's application seeking an FIR against BJP MP Nishikant Dubey over X remarks made in April 2025 in reply to a post by former CEC SY Quraishi on the Waqf Amendment Act. The court said that even taken at face value the remarks did not attract the BNS sections cited, since they were directed at one person and not a religious community. Outlook adds that Delhi Police's action-taken report said the comments arose in public and political debate and disclosed no cognisable offence, while Mander said he had complained to the Hauz Khas police in April 2025 and got no action. Mander's description of the remarks as communally charged is his allegation.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/harsh-mander-complaint-nishikant-dubey-social-media-remarks-court",
    category: "courts",
    lean: "center",
    date: "2026-12-25",
    topic: "mander-dubey-fir"
  },
  {
    headline: "'Bharat is a Hindu civilisation': Delhi court rejects Harsh Mander's plea seeking FIR against Assam CM Himanta Biswa Sarma",
    blurb: "Organiser reports that the same Rouse Avenue court dismissed Harsh Mander's plea for an FIR against Assam Chief Minister Himanta Biswa Sarma over a 2 February 2025 election-rally speech in Delhi's Babarpur. Mander had argued the remarks vilified Muslims; that is his claim. Per Organiser, the court held the speech was aimed at then Delhi CM Arvind Kejriwal and was political criticism, found no cognisable offence, and said parts of it may have fallen short of the dignity expected of constitutional office-holders without amounting to an offence. It also reports that police found no material showing intent to promote religious enmity. Organiser's account is based on the order it links, which we have not read separately.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/25/434611/bharat/assam/bharat-is-a-hindu-civilisation-delhi-court-rejects-harsh-manders-plea-seeking-fir-against-assam-cm-himanta-biswa/amp/",
    category: "courts",
    lean: "right",
    date: "2026-12-25",
    topic: "mander-sarma-fir"
  },
  {
    headline: "Several Workers Feared Trapped After Blast At Illegal Rat-Hole Coal Mine In Meghalaya",
    blurb: "Outlook reports that a blast hit an illegal rat-hole coal mine near Thangsko village in East Jaintia Hills on 24 December, with several workers from Assam's Barak Valley believed to be trapped underground. East Jaintia Hills Deputy Commissioner Manish Kumar told ANI a blast at an illegal mine is confirmed and police would file an FIR. No deaths are confirmed and headcounts are yet to be verified, with steep, isolated terrain slowing rescue. The report quotes no statement from the state government.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/meghalaya-mine-blast-news-illegal-thangsko-coal-mine-several-workers-trapped",
    category: "states",
    lean: "center",
    date: "2026-12-25",
    topic: "meghalaya-coal-mine-blast"
  },
  {
    headline: "Chandigarh's split verdict: BJP wins the seats, Congress wins the vote share",
    blurb: "The Federal reports that in Chandigarh's municipal corporation count on 26 December, BJP won 17 of the 33 wards it contested and ally SAD one of two, giving the alliance 18, against Congress 12, AAP 2 (down from 14 in 2021) and two independents, with Ward 19 pending and set for a re-poll on 27 December. It puts vote share at Congress 33.84%, BJP 32.66% and AAP 18.34%, on turnout of 75.30%. Congress MP Manish Tewari says the opposition combined has 17 wards to the alliance's 18; BJP leaders credit governance and say Punjab is next. The report does not name a mayor.",
    source: "The Federal",
    url: "https://thefederal.com/category/states/north/punjab/chandigarh-civic-polls-bjp-sad-sweep-aap-suffers-setback-267586",
    category: "states",
    lean: "center",
    date: "2026-12-26",
    topic: "chandigarh-mc-polls"
  },
  {
    headline: "Odisha law panel backs Uniform Civil Code",
    blurb: "The Hans India reports that the Odisha State Law Commission, chaired by retired High Court judge Biswanath Rath, has submitted a report and draft UCC bill to the state Law Department's Principal Secretary after a six-month process. The draft reportedly sets marriage ages of 21 for men and 18 for women, registration of marriages and live-in relationships, equal inheritance for sons and daughters, and an exemption for certain tribal communities. Justice Rath cites Article 44 and says the lack of consensus has delayed the process. The report carries no reaction from parties, and the draft is a commission proposal, not law.",
    source: "The Hans India",
    url: "https://www.thehansindia.com/odisha/odisha-law-panel-backs-uniform-civil-code-1155889",
    category: "states",
    lean: "center",
    date: "2026-12-26",
    topic: "odisha-ucc-panel"
  },
  {
    headline: "Former Supreme Court Judge Justice Pankaj Mithal Appointed Uttar Pradesh Lokayukta",
    blurb: "LiveLaw reports that the Uttar Pradesh government issued a notification on 26 December appointing Justice Pankaj Mithal, who retired from the Supreme Court on 16 June 2026, as the state's Lokayukta under the Uttar Pradesh Lokayukta and Up-Lokayuktas Act, 1975. The Governor made the appointment for five years from when he takes charge or until he turns 70, whichever is earlier. The report mentions no reactions or controversy.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/justice-pankaj-mithal-appointed-uttar-pradesh-lokayukta-564160",
    category: "courts",
    lean: "center",
    date: "2026-12-27",
    topic: "up-lokayukta-mithal"
  },
  {
    headline: "CM Shivakumar warns of legal action against striking Anganwadi workers",
    blurb: "The Week, carrying PTI, reports that Karnataka CM D K Shivakumar said on 25 December the government would take legal action if Anganwadi workers continued their strike, which began at Freedom Park in Bengaluru on 16 December. He promised sympathetic consideration of their demands in the coming Budget, alleged that some officials were instigating the agitation and said the Centre has not raised honorariums in nine years. The workers' listed demands include a Rs 23,000 monthly honorarium, regularisation, pension and written assurances. The report does not confirm whether the protest has ended.",
    source: "The Week",
    url: "https://www.theweek.in/wire-updates/national/2026/12/25/cm-shivakumar-warns-of-legal-action-against-striking-anganwadi-workers.html",
    category: "states",
    lean: "center",
    date: "2026-12-25",
    topic: "karnataka-anganwadi-strike"
  },
  {
    headline: "Official record confirms nine opposition MPs voted for women's quota bill",
    blurb: "Deccan Herald reports that the Lok Sabha Secretariat's official division list shows nine opposition and independent MPs voted for the Constitution (132nd Amendment) Bill, 2026, which passed 363 to 166 on 1 December. It names RJD's Misha Bharti, Surendra Prasad Yadav and Abhay Kumar Sinha, TMC's Kirti Azad, AAP's Malvinder Singh Kang and four independents. Pappu Yadav and Engineer Rashid say they voted against the bill despite the record, and Misha Bharti first denied backing it before saying she supported the women's cause. The report says AIMIM's Asaduddin Owaisi abstained. Several members dispute the tally.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/official-record-corroborates-nine-opposition-mps-voted-for-womens-quota-bill-home-4268591",
    category: "national",
    lean: "center",
    date: "2026-12-26",
    topic: "lok-sabha-cross-voting"
  },
  {
    headline: "MNS workers attack BJP spokesperson Navnath Ban's office in Mumbai",
    blurb: "Deccan Herald, carrying PTI, reports that police said MNS workers vandalised the Mankhurd office of BJP spokesperson Navnath Ban on 25 December, and that BJP supporters then attacked a library run by the local MNS branch in Andheri. It links the clashes to Raj Thackeray's criticism of RSS chief Mohan Bhagwat's remarks on family size. MNS leader Sandeep Deshpande says the Andheri site was a library, not a party office, and Mumbai BJP chief Ameet Satam, whose own office was vandalised a day earlier, calls the MNS's actions cowardly. The report mentions no arrests or FIRs.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/maharashtra/mns-workers-attack-bjp-spokesperson-navnath-bans-office-in-mumbai-4267553",
    category: "states",
    lean: "center",
    date: "2026-12-25",
    topic: "bjp-mns-clash"
  },
  {
    headline: "West Bengal to shut 464 unregistered madrassas over documentation and registration issues",
    blurb: "The Week reports that the West Bengal government has issued closure notices to 212 more unregistered madrassas, taking the total slated for closure to 464 after 252 in an earlier round in August. It says a Minority Affairs and Madrasah Education Department survey covered 4,987 institutions in 22 districts, found irregularities at 223 and sent them show-cause notices, with 212 receiving closure notices after hearings. The article says verification is continuing and serious irregularities will be handled under due process, and it reports no reaction from affected institutions or parties. Other outlets cite a different count, so figures may vary.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/12/24/west-bengal-to-shut-464-unregistered-madrassas-over-documentation-and-registration-issues.html",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "bengal-madrasa-closures"
  },
  {
    headline: "Sandbags and diplomacy: Bangladesh on alert for possible Hasina return",
    blurb: "Al Jazeera reports that Bangladesh's BNP-led government says Sheikh Hasina must come back through the legal process and that she would be arrested on arrival, and that it has deployed Border Guard Bangladesh platoons and thousands of security personnel. The Awami League has announced a 48-hour nationwide lockdown with welcome processions for the weekend. The report notes that her aide said she would cross at Benapole-Petrapole on Saturday while her spokesperson said that did not reflect her official position, so the date remains unconfirmed. India's Foreign Ministry spokesperson Randhir Jaiswal said she would need travel documents from Bangladesh and that the extradition request is subject to a legal process with no timeframe.",
    source: "Al Jazeera",
    url: "https://www.aljazeera.com/news/2026/12/25/sandbags-and-diplomacy-bangladesh-on-alert-for-possible-hasina-return",
    category: "world",
    lean: "center",
    date: "2026-12-25",
    topic: "hasina-return"
  },
  {
    headline: "Rajasthan govt websites taken offline after suspected ransomware threat",
    blurb: "In a PTI report carried by The Week, several Rajasthan government websites, including those of the state government and the Assembly, were inaccessible on 24 December after a suspected ransomware attack. The state's IT department says its cybersecurity team spotted early indicators at the Bhamashah State Data Centre and shut systems down, which it says averted data loss. Officials say the sites are being restored in phases after security checks; the report calls the attack suspected and does not say whether restoration is complete.",
    source: "The Week",
    url: "https://www.theweek.in/wire-updates/national/2026/12/24/rajasthan-govt-websites-taken-offline-after-suspected-ransomware-threat.html",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "rajasthan-websites-ransomware"
  },
  {
    headline: "ED moves Delhi High Court challenging Congress MP Karti Chidambaram's discharge in Chinese visa money laundering case",
    blurb: "Newsonair reports that the Enforcement Directorate has asked the Delhi High Court to set aside the special court's 15 December order discharging Congress MP Karti Chidambaram and others, saying the order had anomalies. Justice Sachin Datta will hear the plea on 4 January. The report sets out the ED's allegations: that Rs 50 lakh was paid in 2011 to secure additional visas for Chinese nationals and routed through a Mumbai firm. These are the agency's claims, not findings by a court, and the page carries no response from Karti Chidambaram or the reasoning behind the discharge.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/ed-moves-delhi-high-court-challenging-congress-mp-karti-chidambarams-discharge-in-chinese-visa-money-laundering-case/",
    category: "courts",
    lean: "state-run",
    date: "2026-12-24",
    topic: "karti-ed-appeal"
  },
  {
    headline: "Punjab Assembly polls 2027 | AAP announces final list of 7 candidates, fields CM Mann's OSD Rajbir Ghuman from Sangrur",
    blurb: "Carrying a PTI report from Chandigarh, Deccan Herald says the Aam Aadmi Party named its last seven nominees on 23 December, which completes its candidates for all 117 Punjab Assembly seats ahead of the elections due early next year. Rajbir Singh Ghuman, who is an officer on special duty to Chief Minister Bhagwant Mann, gets Sangrur. The report says five sitting MLAs were left out of this list but does not name them, and it carries no reaction from other parties.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/punjab/punjab-assembly-polls-2027-aap-announces-final-list-of-7-candidates-fields-cm-manns-osd-rajbir-ghuman-from-sangrur-4265285",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "punjab-aap-final-list"
  },
  {
    headline: "AAP Releases Final List Of 7 Candidates For Punjab Polls, Bhagwant Mann's OSD Gets Sangrur Ticket",
    blurb: "Republic World lists the seven final-round names, including Navtej Singh Cheema for Sultanpur Lodhi, Principal Budh Ram for Budhlada and Shaminder Singh Khinda for Firozpur City, and traces how the party rolled out its candidates in four lists since 31 October. It recalls that AAP won 92 of 117 seats in 2022, with Congress at 18. The page reports no dropped candidates and no reaction from rivals.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/aap-releases-final-list-of-7-candidates-for-punjab-polls-bhagwant-mann-s-osd-gets-sangrur-ticket-2026-12-23-143981",
    category: "states",
    lean: "right",
    date: "2026-12-23",
    topic: "punjab-aap-final-list"
  },
  {
    headline: "Calcutta High Court orders enhancement of TMC MP Abhishek Banerjee's security cover to Y-category",
    blurb: "Deccan Herald reports that Justice Krishna Rao of the Calcutta High Court directed on 24 December that Abhishek Banerjee's security be raised to Y-category, after it had been cut to X-category following the change of government in West Bengal. Banerjee told the court he had faced seven to eight violent attacks since the downgrade, and his lawyer described a 12 December attack by a mob of 40 to 50 people at Joka. The court observed that his request for more cover had not been properly considered. The report carries no response from the state.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/west-bengal/calcutta-high-court-orders-enhancement-of-tmc-mp-abhishek-banerjees-security-cover-to-y-category-4266382",
    category: "courts",
    lean: "center",
    date: "2026-12-24",
    topic: "tmc-convoy"
  },
  {
    headline: "Tamil Nadu: Madras HC orders forensic audit of seven major temples, appoints panel headed by retired judge",
    blurb: "Organiser reports that a Madras High Court Division Bench order of 22 December sets up a supervisory committee led by retired judge M Sathyanarayanan to oversee a forensic audit of seven temples, among them Rameswaram, Tiruchendur and Tiruvannamalai, with the audit due by 30 January 2027. It says the court found past auditing had not been done properly, citing about 18.69 lakh audit objections as of February 2023, of which about 2.77 lakh were settled. The article leans towards the petitioner, activist T R Ramesh, who calls the order a breakthrough, and records no response from the state government.",
    source: "Organiser",
    url: "https://organiser.org/2026/12/24/434429/bharat/tamil-nadu-madras-hc-orders-forensic-audit-of-seven-major-temples-appoints-panel-headed-by-retired-judge/",
    category: "courts",
    lean: "right",
    date: "2026-12-24",
    topic: "madras-hc-temple-audit"
  },
  {
    headline: "Allahabad HC Restores PCS-2024, PCS-2025 And APO-2025 Results, Allows UPPSC Appeals",
    blurb: "Outlook reports that an Allahabad High Court Division Bench allowed the UP Public Service Commission's appeals on 24 December, setting aside a single judge's orders that had quashed the PCS-2024 final result and the PCS-2025 and APO-2025 prelims. The single judge had held that meritorious reserved-category candidates must be adjusted against unreserved seats at every stage; the Commission argued that such migration is allowed only at final selection. The report notes that only the operative part was read out and the detailed judgment is yet to be pronounced.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/allahabad-hc-restores-pcs-2024-pcs-2025-and-apo-2025-results-allows-uppsc-appeals",
    category: "courts",
    lean: "center",
    date: "2026-12-24",
    topic: "uppsc-reservation-ruling"
  },
  {
    headline: "Those Managing Public Temple Can't Exclude Devotees From Worship On Grounds Of Caste Or Community: Madras High Court",
    blurb: "LiveLaw reports that Justice K Govindarajan Thilakavadi of the Madurai Bench held that five Sivaganga district temples are public because they are under HR&CE control, so no community can claim an exclusive right to run festivals there. The petitioner alleged that members of one community were kept out of a festival and that a raised platform was used in a discriminatory way; the private respondents said the temples were not public. The court asked HR&CE officials to ensure no eligible devotee is excluded and told the Collector to examine the untouchability allegations, and left the ownership of the platform to be settled on title records.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-temple-management-private-persons-no-right-exclude-devotees-worshipping-563998",
    category: "courts",
    lean: "center",
    date: "2026-12-24",
    topic: "madras-hc-temple-worship-caste"
  },
  {
    headline: "No More Free Run For Big Tech? Govt Proposes Sweeping Online Safety Rules",
    blurb: "Republic World reports that after the Union Cabinet meeting on 24 December, Minister Ashwini Vaishnaw released an online consultation paper seeking public views on defining deepfakes and cyber harassment. The outlet's framing is that platforms are being pushed to take responsibility rather than act as passive intermediaries; it quotes Vaishnaw as saying 'it cannot be that the platform says we are just a platform' and reports him calling for prompt removal of harmful content, criminal action against offenders and stronger grievance channels. The cybercrime figures he cited are his own and are not independently checked in the report. The page does not give a consultation deadline or any penalties, and describes a consultation, not final rules.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/no-more-free-run-for-big-tech-govt-proposes-sweeping-online-safety-rules-2026-12-24-144037",
    category: "national",
    lean: "right",
    date: "2026-12-24",
    topic: "online-safety-consultation"
  },
  {
    headline: "'Revenge porn, deepfakes, digital arrest': Govt flags women, children under top cyber crime risk groups, starts online safety consultations",
    blurb: "Deccan Herald reports that IT Minister Ashwini Vaishnaw said on 24 December that the government has begun consultations on protecting people from online harm, naming children, women and senior citizens as the groups most at risk. He said about two crore children had faced sexual abuse online and that he wants child grooming made a criminal offence. For senior citizens he pointed to 'digital arrest' scams, citing NCRB figures of about 66 lakh complaints and losses of roughly Rs 55,000 crore. The paper also reports Meta's statement that it acted on 5.3 million pieces of child sexual exploitation content in India between January and June 2026. It gives no dates or format for the consultations and carries no opposition reaction.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/revenge-porn-deepfakes-digital-arrest-govt-flags-women-children-under-top-cyber-crime-risk-groups-starts-online-safety-consultations-4266505",
    category: "national",
    lean: "center",
    date: "2026-12-24",
    topic: "online-safety-consultation"
  },
  {
    headline: "BRS shifts strategy, puts treasury benches on toes",
    blurb: "Telangana Today reports that the BRS has moved from confrontational protests to a restrained, issue-focused approach in the ongoing Telangana Assembly session, following directions from party chief K Chandrashekhar Rao, with its legislators avoiding disruptions and using debates to question the Congress government. Issues it lists include the Six Guarantees, farmers' problems, irrigation and drinking water disputes, drought, unemployment and about Rs 8,000 crore in pending fee reimbursement dues. The paper says BRS members objected to remarks by Roads and Buildings Minister Komatireddy Venkat Reddy about former minister G Jagadish Reddy and returned to their seats after the Speaker assured the remarks would be expunged, and that a discussion on El Nino and drought relief was put off to Monday. The report carries the BRS side of the strategy; it has no government response.",
    source: "Telangana Today",
    url: "https://telanganatoday.com/brs-shifts-strategy-puts-treasury-benches-on-toes",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "telangana-winter-session"
  },
  {
    headline: "TN govt clears industrial projects worth Rs 97,060 Cr, ratifies cancellation of Parandur airport",
    blurb: "PTI, carried by The Federal, reports that the Tamil Nadu Cabinet on 24 December approved 17 industrial investment proposals worth Rs 97,060.13 crore, which the state projects will create 40,335 jobs, with incentives and concessions of Rs 54,783.64 crore. The Cabinet also ratified the cancellation of the Parandur greenfield airport project; Public Works Minister Aadhav Arjuna said it was done in farmers' interest and credited Chief Minister Vijay, who had announced it in the Assembly. The report says investment MoUs worth Rs 1,73,851.91 crore have been signed since the TVK government took office in May. Separately, Arjuna criticised Leader of the Opposition Udhayanidhi Stalin over remarks about a Congress MLA; the report carries only the minister's side.",
    source: "The Federal",
    url: "https://thefederal.com/category/states/south/tamil-nadu/tn-govt-clears-industrial-projects-worth-rs-97060-cr-ratifies-cancellation-of-parandur-airport-267332",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "tn-cabinet-investments"
  },
  {
    headline: "Rahul defends 'traitor' jibe after Akhilesh's objection, SP chief says 'no villain greater than circumstances'",
    blurb: "Deccan Herald reports that Samajwadi Party chief Akhilesh Yadav objected to Congress describing the RJD, DMK and NCP(SP) as traitors for backing the delimitation Bills, and that he reportedly raised it with Mallikarjun Kharge and Priyanka Gandhi during Monday's seat-sharing talks. Asked in Rajkot, Akhilesh said circumstances matter more than individuals. On 24 December Rahul Gandhi said he does not care what others think and will use the word again, and Priyanka Gandhi said Congress would keep calling out what it sees as wrong. The paper adds that three of four RJD Lok Sabha members and the DMK backed the Bills, and that some Congress leaders in Maharashtra and Bihar reportedly want the RJD and NCP(SP) out of the INDIA bloc.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/uttar-pradesh/dont-care-what-others-think-rahul-gandhi-defends-traitor-remark-after-akhilesh-yadavs-objection-says-he-will-use-the-word-again-4266214",
    category: "national",
    lean: "center",
    date: "2026-12-24",
    topic: "rahul-traitor-remark"
  },
  {
    headline: "There are only two sides: Rahul Gandhi doubles down on 'traitor' remark",
    blurb: "National Herald reports that Lok Sabha Leader of Opposition Rahul Gandhi defended his use of the word \"gaddar\" for opposition leaders who backed the delimitation-linked amendment Bill. It quotes him framing the contest as one between what he calls the Adani-Modi-RSS combine and the forces of resistance, with no middle ground, and saying those who are bought, suppressed, threatened or fence-sitting deserve the label. Priyanka Gandhi Vadra said the party will keep calling out those who act against the Constitution, while Congress MP Karti Chidambaram said betrayal should be called out but personal name-calling can be avoided. The report counts seven of eight NCP(SP) and three of four RJD Lok Sabha members among those who voted for the Bills.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/rahul-gandhi-traitor-remark-delimitation-bills",
    category: "national",
    lean: "left",
    date: "2026-12-24",
    topic: "rahul-traitor-remark"
  },
  {
    headline: "AAP's Sanjay Singh questions Rahul Gandhi's 'traitor' remark, cites Congress defections",
    blurb: "A PTI report on The Hans India says AAP Rajya Sabha MP Sanjay Singh criticised Rahul Gandhi's labelling of opposition leaders who backed the delimitation-linked Bills as traitors. Singh pointed to Congress MLAs who switched parties in Goa, Uttarakhand, Madhya Pradesh, Karnataka and Arunachal Pradesh and asked whether they were traitors or were pressured by the ED and CBI, which is his own claim and not established in the report. He said AAP had opposed those who supported the Bill but that labelling everyone this way was wrong.",
    source: "The Hans India",
    url: "https://www.thehansindia.com/news/cities/new-delhi/aaps-sanjay-singh-questions-rahul-gandhis-traitor-remark-cites-congress-defections-1155327",
    category: "national",
    lean: "center",
    date: "2026-12-24",
    topic: "rahul-traitor-remark"
  },
  {
    headline: "'Our alliance is over with RJD': Bihar Congress chief says 'party will go solo in state'",
    blurb: "India TV reports that Bihar Congress president Rajesh Ram said the state unit has ended its alliance with the RJD and will contest alone, after an organisational meeting in Patna with all 38 district presidents and party observers passed a resolution that has been sent to the central leadership. Ram links the move to the RJD's stand on delimitation and says Rahul Gandhi had hinted the alliance was over. The party plans a statewide yatra from 15 January. State RJD president Mangani Lal Mandal replied that Congress cannot decide who belongs to the Mahagathbandhan and has little base in Bihar, while the BJP's Shailendra said Rahul Gandhi has no standing in Bihar without the RJD. The report does not carry a Congress central leadership decision.",
    source: "India TV",
    url: "https://www.indiatvnews.com/bihar/news-our-alliance-is-over-with-rjd-bihar-congress-chief-says-party-will-go-solo-in-state-latest-updates-2026-12-23-1062674",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "bihar-congress-rjd-split"
  },
  {
    headline: "Bihar: Congress snaps ties with RJD, clears stance on alliance with Jan Suraaj Party",
    blurb: "The Week reports that Bihar Congress will contest the next elections alone, ending its alliance with the RJD, with Rajesh Ram announcing it before a key party meeting. It says the decision followed a report from observer and Rajya Sabha MP Randeep Singh Surjewala, and that Congress had sought action against the three RJD MPs who voted for the delimitation Bill in the Lok Sabha, among them Misa Bharti. Ram dismissed talk of an alliance with Prashant Kishor's Jan Suraaj Party. The RJD had not officially reacted when the report was published; Mangani Lal Mandal is quoted saying the split would not affect the RJD and that Congress has no mandate in Bihar. The outlet is not yet in the site's outlet map; its lean label is provisional.",
    source: "The Week",
    url: "https://www.theweek.in/news/india/2026/12/23/bihar-congress-snaps-ties-with-rjd-clears-stance-on-alliance-with-jan-suraaj-party.html",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "bihar-congress-rjd-split"
  },
  {
    headline: "Jharkhand Assembly passes resolution against 132nd Amendment Bill",
    blurb: "UNI reports that the Jharkhand Assembly passed a resolution opposing the Constitution (132nd Amendment) Bill, 2026 on Tuesday, the fourth day of its winter session, after a special discussion on delimitation, amid repeated disruptions. The same session approved a second supplementary budget of Rs 7,841.21 crore and passed five Bills. The visible part of the report does not say who moved the resolution or the vote margin, and Amar Ujala words the outcome differently as a rejection of the ratification proposal. Neither report describes a legal effect on the law.",
    source: "UNI",
    url: "https://www.uniindia.com/east-india/politics-jharkhand-assembly-132nd-amendment-bill/286529",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "jharkhand-delimitation-resolution"
  },
  {
    headline: "झारखंड: विधानसभा में परिसीमन प्रस्ताव खारिज, भाजपा का आरोप- महिलाओं के प्रतिनिधित्व पर सरकार ने लगाया ब्रेक",
    blurb: "Amar Ujala reports that the Jharkhand Assembly rejected by voice vote a proposal to ratify the Constitution (132nd Amendment) Bill, 2026, which links delimitation to women's reservation; it does not say who moved it. BJP spokesperson Pratul Shahdeo called it a black chapter, said the Bill is already law so the state's consent has no meaning, and claimed the government wants to block a rise in women's seats. JMM spokesperson Manoj Pandey defended the move, saying a seat increase makes sense only if it is proportionate, that no assurance has been given on tribal seats, and demanded an impartial delimitation commission. These are party claims, not findings. The outlet is not yet in the site's outlet map; its lean label is provisional.",
    source: "Amar Ujala",
    url: "https://www.amarujala.com/jharkhand/jharkhand-assembly-rejects-delimitation-bill-bjp-jmm-political-war-2026-12-23",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "jharkhand-delimitation-resolution"
  },
  {
    headline: "Karnataka passes Bill, gives its symbols a legal shield",
    blurb: "Deccan Herald reports that the Karnataka Assembly unanimously passed the Karnataka State Symbols (Prevention of Improper Use) Bill on 22 December, giving legal recognition to the state flag, emblem and anthem, with penalties of up to Rs 50,000 and up to six months in jail for improper use. Chief Minister D K Shivakumar said it follows the central Emblems and Names (Prevention of Improper Use) Act, 1950, and that the Kannada flag would remain subordinate to the National Flag. Leader of the Opposition R Ashoka welcomed the Bill but called it only a beginning, and BJP MLA S Suresh Kumar asked whether it could withstand judicial scrutiny. The report does not say when it takes effect.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/karnataka-gives-its-symbols-a-legal-shield-4262960",
    category: "states",
    lean: "center",
    date: "2026-12-22",
    topic: "karnataka-state-symbols"
  },
  {
    headline: "Karnataka state flag | BJP leader Bommai questions 'Satyamev Jayate' in Hindi; CM Shivakumar promises Kannada script fix",
    blurb: "Deccan Herald reports that BJP MP and former chief minister Basavaraj Bommai, while backing the flag's official status, asked on 22 December why 'Satyamev Jayate' on the state flag is written in Hindi and said the text should be wholly in Kannada. Chief Minister D K Shivakumar said on Tuesday that the government will amend the Bill so the words appear in Kannada script instead of Devanagari, saying a suggestion in the Legislative Council prompted this. The report describes the amendment as a minor one and does not give a timeline.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/karnataka-state-flag-bjp-leader-bommai-questions-satyamev-jayate-in-hindi-cm-shivakumar-promises-kannada-script-fix-4263898",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "karnataka-state-symbols"
  },
  {
    headline: "Awami League Sets December 28 for Hasina Return; Dhaka Brands It ‘Deception’",
    blurb: "The Wire reports that the banned Awami League said in a statement on 25 December that Sheikh Hasina would return on the morning of 28 December through the Benapole land port, and asked supporters to gather in Jashore's Sharsha upazila; the party did not say how she would enter without valid travel documents. Saidur Rahman, press minister at the Bangladesh High Commission in New Delhi, called the date a \"blatant deception\" and said she holds no valid passport or permit. He added that law enforcement would act if she crosses illegally. The report records no new comment from the Indian government on the 28 December date and notes that Border Guard Bangladesh has stepped up checks along the border.",
    source: "The Wire",
    url: "https://m.thewire.in/article/south-asia/awami-league-sets-december-28-for-hasina-return-dhaka-brands-it-deception",
    category: "world",
    lean: "left",
    date: "2026-12-25",
    topic: "hasina-return"
  },
  {
    headline: "Lakshadweep unrest: All you need to know about the controversy",
    blurb: "OpIndia's explainer of 24 December carries the Lakshadweep administration's side of the cargo dispute. It reports that the administration says there is no blanket ban, that the vessel-permit rule of 3 September exists because private cargo vessels had no authorisation or record-keeping system, and that construction material moves once approvals are obtained. The administration and District Collector Shivam Chandra are quoted calling shortage reports incorrect and misleading, and saying unloading was obstructed by strikes and political pressure. The piece also sets out claims by Rahul Gandhi, Priyanka Gandhi Vadra and Lakshadweep MP Hamdullah Sayeed, which the Congress leaders make and the administration disputes.",
    source: "OpIndia",
    url: "https://www.opindia.com/2026/12/congress-led-opposition-lakshadweep-unrest-modi-govt/",
    category: "states",
    lean: "right",
    date: "2026-12-24",
    topic: "lakshadweep-cargo"
  },
  {
    headline: "After Sweeping Deletions, Over 12 Lakh Voters Added to Gujarat’s Draft Rolls Ahead of 2027 Polls",
    blurb: "The Wire, citing a report in The Indian Express, says more than 12 lakh voters have been added to Gujarat's draft electoral rolls ahead of the 2027 Assembly elections, over 81 per cent of them through Form 6. It puts the draft electorate published on 27 November at 4,48,77,288 and says the earlier SIR phase recorded 68.12 lakh deletions, which it describes as the highest net deletion among participating states. The Wire links the surge to the Election Commission dropping a disputed mandatory declaration from the online Form 6. Final rolls are due on 18 January 2027; analysts quoted by the outlet say large swings in rolls can matter in close contests.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/after-sweeping-deletions-over-12-lakh-voters-added-to-gujarats-draft-rolls-ahead-of-2027-polls",
    category: "national",
    lean: "left",
    date: "2026-12-24",
    topic: "sir-final-rolls"
  },
  {
    headline: "Lakshadweep cargo row: Rahul Gandhi demands immediate restoration of supplies",
    blurb: "National Herald, with PTI inputs, reports that Lok Sabha Leader of Opposition Rahul Gandhi urged the Centre on 22 December to withdraw what he calls cargo restrictions on Lakshadweep and restore supplies, alleging shut businesses and arrests of protesting residents. A 12-hour hartal was held on Androth the same day, and Kerala's Pinarayi Vijayan raised concerns about perishables and about 20,000 cargo-linked jobs. The report also records the administration's reply: District Collector Shivam Chandra called shortage reports incorrect and misleading, said regulations from September 2026 aim at security and orderly transport, and said 18 vessels were cleared to sail between 15 and 18 December.",
    source: "National Herald",
    url: "https://nationalheraldindia.com/national/lakshadweep-cargo-row-rahul-gandhi-demands-immediate-restoration-of-supplies",
    category: "states",
    lean: "left",
    date: "2026-12-22",
    topic: "lakshadweep-cargo"
  },
  {
    headline: "'Don't act like my mother-in-law': Delhi CM slams AAP over comments on her attire",
    blurb: "Deccan Herald, carrying a PTI report, says Delhi Chief Minister Rekha Gupta spoke in the Assembly on 23 December during a discussion on two CAG reports, one on disaster management. She accused the previous AAP government of neglecting disaster management, fire services and civic infrastructure, and rejected criticism of her clothes at a building-collapse site. Gupta also said an 18-company State Disaster Response Force had been approved and that Delhi has 66 fire stations against a need for 120; these figures are her statements and are not independently verified in the report. The article carries no response from AAP.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/dl-cm-cag-aap-4265346",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "delhi-winter-session"
  },
  {
    headline: "Punjab and Haryana High Court stays Mawan Dheeyan Satkar Yojana, 'Video Banao, Inaam Pao' scheme",
    blurb: "Zee News reports that the Punjab and Haryana High Court on 24 December issued an interim stay on the Punjab government's Mawan Dheeyan Satkar Yojana (cash support for women) and an associated video-prize contest, on a petition by the Sanjha Mulazam Manch employees' association. Justice Sandeep Moudgil is reported to have questioned spending of about Rs 12,000 crore a year on welfare schemes while employees' and pensioners' dues are pending; the state's counsel argued that the Supreme Court is already hearing the same issue. The written order was still awaited, and the report notes the next instalment was due on 1 January. The ruling AAP said it would decide its next step after reading the order and accused the BJP, Congress and Akali Dal of opposing the scheme.",
    source: "Zee News",
    url: "https://english.zeenews.com/india/article-punjab-haryana-high-court-stays-mawan-dheeyan-satkar-yojana-video-prize-scheme-3165768",
    category: "courts",
    lean: "center",
    date: "2026-12-24",
    topic: "punjab-hc-women-scheme"
  },
  {
    headline: "Himachal Pradesh Cabinet's big decisions: 2,000-plus jobs, more MBBS seats, construction ban in Shimla",
    blurb: "India TV reports that the Himachal Pradesh Cabinet, chaired by CM Sukhvinder Singh Sukhu, met over three consecutive days because its agenda of more than 125 items could not be finished. As reported, it approved filling over 2,000 vacant posts, 50 additional MBBS seats each at IGMC Shimla and Tanda (subject to Medical Council approval), 562 junior basic teacher posts for remote schools, and a ban on new construction in Shimla's green and core areas, with already approved plans allowed to proceed. Industries Minister Harshwardhan Chauhan answered criticism of the long meeting from Leader of Opposition Jairam Thakur, who has questioned it.",
    source: "India TV",
    url: "https://www.indiatvnews.com/news/india/himachal-pradesh-cabinet-big-decisions-2-000-plus-jobs-more-mbbs-seats-construction-ban-in-shimla-2026-12-24-1062737",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "himachal-cabinet-shimla-ban"
  },
  {
    headline: "Sheikh Hasina Tried To Enter Bangladesh Through Petrapole Border But Was Turned Back, Claims Tarique Rahman's Aide",
    blurb: "Swarajya reports a Facebook post of 22 December by Md Rashed Khan, described as a political assistant to Bangladesh PM Tarique Rahman, claiming that Sheikh Hasina travelled from New Delhi to the Petrapole border and was turned back because she lacked valid travel documents. Khan also alleges that Awami League leaders had arranged for party workers to receive her. The report says these claims are not independently verified and carries no confirmation from Indian authorities or Hasina's representatives; the MEA is reported only as calling for peace in Bangladesh and describing extradition as a legal matter. Hasina has said she may return between 25 and 27 December.",
    source: "Swarajya",
    url: "https://swarajyamag.com/world/sheikh-hasina-tried-to-enter-bangladesh-through-petrapole-border-but-was-turned-back-claims-tarique-rahmans-aide",
    category: "world",
    lean: "right",
    date: "2026-12-23",
    topic: "hasina-return"
  },
  {
    headline: "Parliament LIVE: Lok Sabha passes GST law amendments; changes effective from 2027",
    blurb: "The Federal's live blog records the Lok Sabha passing the three GST amendment Bills by voice vote on 24 December. As reported, the changes end tax officers' power of arrest, raise the prosecution threshold to Rs 5 crore and set a Rs 10,000 minimum for show-cause notices; the CGST and UT GST changes take effect on 1 April 2027. Finance Minister Sitharaman defended the move as a reform and accused INDIA bloc parties of opposing simplification they had sought, according to the blog. Opposition MPs raised concerns about traders and the working of GST appellate tribunals, and AIMIM's Asaduddin Owaisi called the legislation a New Year gift for large businesses.",
    source: "The Federal",
    url: "https://thefederal.com/category/news/parliament-winter-session-2026-live-lok-sabha-to-take-up-three-gst-amendment-bills-267264",
    category: "economy",
    lean: "center",
    date: "2026-12-24",
    topic: "gst-amendment-bills"
  },
  {
    headline: "BJP govt denying TMC permission to hold public meetings in Bengal: Mamata",
    blurb: "The Hans India, carrying a PTI report, says former chief minister Mamata Banerjee told a Christmas gathering at her Kalighat residence on 24 December that the TMC has applied for but been refused permission for public meetings and rallies. She also said she was denied permission to visit the Chinakuri coal mine. These are her claims; the report carries no response from the state government, police or BJP. She also called for religious harmony.",
    source: "The Hans India",
    url: "https://www.thehansindia.com/kolkata/bjp-govt-denying-tmc-permission-to-hold-public-meetings-in-bengal-mamata-1155389",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "bengal-christmas-security"
  },
  {
    headline: "Indian economy remains resilient in Q3, but inflationary pressures becoming broad-based: RBI Bulletin",
    blurb: "The Tribune carries an ANI report on the RBI's December Bulletin, released on 24 December. The bulletin describes the economy as resilient, with momentum continuing, but says price pressures have become more entrenched and broad-based, with inflation above the upper tolerance level. It notes that the Monetary Policy Committee raised the policy rate by 50 basis points and kept a calibrated tightening stance, and that global liquidity is tightening. The Tribune says it does not vouch for the syndicated copy; we have not checked the original bulletin for any author-views disclaimer.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/business/indian-economy-remains-resilient-in-q3-but-inflationary-pressures-becoming-broad-based-rbi-bulletin",
    category: "economy",
    lean: "center",
    date: "2026-12-24",
    topic: "rbi-mpc-minutes"
  },
  {
    headline: "'DMK will fight to uphold social justice': MK Stalin on HC verdict scrapping Christian quota",
    blurb: "The News Minute reports that DMK president M K Stalin, reacting to the Madras High Court ruling of 22 December, said he was shocked by it and argued the state had not placed adequate data or historical records before the court. He urged the TVK government to appeal at once and said the DMK would appeal on its own if it does not. He also accused Chief Minister C Joseph Vijay of focusing on public events over legal duties. VCK's D Ravikumar and Congress's S Peter Alphonse also criticised the verdict, per the report, which carries no official response from the state government.",
    source: "The News Minute",
    url: "https://www.thenewsminute.com/tamil-nadu/dmk-will-fight-to-uphold-social-justice-mk-stalin-on-hc-verdict-scrapping-christian-quota",
    category: "courts",
    lean: "center",
    date: "2026-12-23",
    topic: "madras-hc-christian-quota"
  },
  {
    headline: "CM Vijay to chair Cabinet meet on December 24",
    blurb: "DT Next says that, according to sources, the Tamil Nadu Cabinet meeting on 24 December under Chief Minister C Joseph Vijay was set to take up the proposed Pongal gift hamper, approvals for industrial projects, the Mekedatu issue and convening the Assembly for the Governor's address. The Mekedatu item follows Karnataka receiving permission for preliminary survey work. The report does not give the outcome of the meeting; what the Cabinet decided is yet to be confirmed from our sources.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/tamilnadu/cm-vijay-to-chair-cabinet-meet-on-december-24",
    category: "states",
    lean: "center",
    date: "2026-12-24",
    topic: "mekedatu-survey"
  },
  {
    headline: "No religious guru or Chief Minister accompanied CJI Surya Kant on Tirupati visit, Supreme Court issues clarification",
    blurb: "Deccan Herald reports that the Supreme Court, in a press release on 24 December, called some media reports that a religious guru and a Chief Minister accompanied Chief Justice Surya Kant on his Tirupati visit 'totally misleading, baseless and contrary to record'. The Court says the visit was private, with his wife, and that he was accompanied by Andhra Pradesh High Court Chief Justice Lisa Gill, a senior High Court judge, district judiciary members and temple trust officials. The release does not name the outlets concerned.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/supreme-court-rebuts-reports-of-religious-guru-chief-minister-accompanying-cji-on-tirupati-visit-4266198",
    category: "courts",
    lean: "center",
    date: "2026-12-24",
    topic: "cji-tirupati-visit"
  },
  {
    headline: "Congress Cries Foul Over Debate, But Who Is Disrupting Parliament?",
    blurb: "The Hans India, in a report dated 22 December, sets out the government-side answer to the opposition's complaint about the Winter Session. It says Lok Sabha Leader of Opposition Rahul Gandhi claimed two of his questions, on police action against students and on the silencing of activists, creators and the media, were blocked. Parliamentary Affairs Minister Kiren Rijiju is reported as saying Gandhi's microphone was never switched off and that he had kept the House waiting for over 90 minutes during the delimitation discussion, while BJP MPs accused Congress of playing the victim. Priyanka Gandhi Vadra is quoted saying opposition members are repeatedly denied a chance to raise public issues, naming Adivasi concerns in Chhattisgarh and Lakshadweep. The piece notes she did not directly say why the House was being disrupted; the framing in its headline is the outlet's own.",
    source: "The Hans India",
    url: "https://www.thehansindia.com/amp/news/national/congress-cries-foul-over-debate-but-who-is-disrupting-parliament-1154428",
    category: "national",
    lean: "center",
    date: "2026-12-22",
    topic: "parliament-winter-session"
  },
  {
    headline: "Delhi HC directs AAP to remove social media posts targeting CM Rekha Gupta",
    blurb: "Deccan Herald, carrying a PTI report dated 22 December, says Justice Manoj Jain of the Delhi High Court passed an interim order on 21 December directing the Aam Aadmi Party to take down four posts from its X and Instagram handles within 24 hours. Chief Minister Rekha Gupta has sued for a permanent injunction against AI-generated images and videos of her posted by AAP accounts, and her counsel says the new posts are virtually the same as earlier ones. The report says the court observed that criticising government policy is allowed but that the portrayal could not be called permissible political satire. It adds that a 6 November order had already directed removal of AI videos the court called defamatory. AAP's counsel sought an adjournment to take instructions, and the report gives no AAP position on the merits or a next hearing date.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/delhi/delhi-hc-directs-aap-to-remove-social-media-posts-targeting-cm-rekha-gupta-4263431",
    category: "courts",
    lean: "center",
    date: "2026-12-22",
    topic: "delhi-hc-aap-rekha-posts"
  },
  {
    headline: "Allahabad High Court: Peaceful Demonstrations Are A Fundamental Right; Temporary Traffic Disruption Is No Ground For NSA Detention",
    blurb: "LiveLaw reports that a bench of Justices Atul Sreedharan and Achal Sachdev set aside a National Security Act detention order passed by the Kasganj District Magistrate on 19 May 2026 and directed the detainee's release unless he is wanted in another case. The State had cited processions, including one said to have blocked a national highway for about two hours, and did not allege violence. The report says the court held that a peaceful procession is an exercise of the right to demonstrate, that a traffic jam is a law-and-order matter that can be prosecuted under the BNS rather than a public-order ground for preventive detention, and that the grounds were vague and the delay unexplained. The report does not carry a State response.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/high-court/allahabad-high-court/allahabad-high-court-peaceful-protest-traffic-disruption-nsa-detention-563613",
    category: "courts",
    lean: "center",
    date: "2026-12-22",
    topic: "allahabad-hc-nsa-protest"
  },
  {
    headline: "Delhi springs 'surprise' as BJP appoints new Gujarat party president",
    blurb: "Deccan Herald reports that the BJP named Ajay Brambhatt (also spelled Brahmbhatt), a general secretary from Nadiad in Kheda district, as its Gujarat state president on 21 December, replacing Jagdish Vishwakarma, whose tenure ended early; Vishwakarma had succeeded C R Paatil. The paper says party insiders described the choice as a surprise, and that the state unit did not circulate the central office's press release for hours. Gujarat's assembly election is due in 2027.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/ajaybhai-brambhatt-appointed-bjps-gujarat-chief-4262705",
    category: "national",
    lean: "center",
    date: "2026-12-21",
    topic: "gujarat-bjp-chief"
  },
  {
    headline: "Any act overstepping law unacceptable, says CPI on Tamil Nadu CM Vijay's NOC row",
    blurb: "Deccan Herald, carrying a PTI report dated 18 December, quotes CPI state secretary M Veerapandian saying the party finds any act that oversteps authority or breaks the law unacceptable, that it would welcome action under the law if wrongdoing is found, and that the facts would emerge in court. The CPI supports the TVK government from outside. The report notes the DMK has sought an FIR through a vigilance complaint over the housing board clearance for Chief Minister Vijay's Porur property, and that TVK leaders rejected the DMK's claims. This piece adds the reaction of a supporting party; it does not settle whether any rule was broken.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/tamil-nadu/any-act-overstepping-law-unacceptable-says-cpi-on-tamil-nadu-cm-vijays-noc-row-4259140",
    category: "states",
    lean: "center",
    date: "2026-12-18",
    topic: "vijay-porur-noc"
  },
  {
    headline: "Madras HC questions fast-tracking of NOC for CM Vijay's mall project",
    blurb: "The News Minute reports, in a piece dated 17 December, that Justice N Senthilkumar of the Madras High Court said the Tamil Nadu Housing Board clearance for Chief Minister C Joseph Vijay's property appears to have been expedited. The remark came while hearing a petition from a different property owner, whose plea the court disposed of by asking the Greater Chennai Corporation to consider it within three months. The court said it saw no material showing the board's required process was followed, and the board's counsel did not say why this application moved faster than about 34,000 others reported to be pending. The court said it would not examine allegations against the Chief Minister because he was not a party. The report carries no TVK or government response.",
    source: "The News Minute",
    url: "https://www.thenewsminute.com/tamil-nadu/madras-hc-questions-fast-tracking-of-noc-for-cm-vijays-mall-project",
    category: "courts",
    lean: "center",
    date: "2026-12-17",
    topic: "vijay-porur-noc"
  },
  {
    headline: "Lok Sabha passes three GST amendment bills; arrest powers, prosecution threshold and tax notices in focus",
    blurb: "Business Today reports that the Lok Sabha passed the CGST, IGST and UTGST amendment bills on 24 December, three days after they were introduced. As described in the report, GST officials would lose the power to arrest, prosecution would remain possible for evasion above Rs 5 crore, and the mandatory six-month minimum jail term for certain offences would go. It says Finance Minister Nirmala Sitharaman, in her reply, put a Rs 10,000 minimum on each GST notice and described a new Section 75(14), which would retrospectively validate show-cause notices issued from 1 July 2017, as a way to settle conflicting High Court rulings. The report records no Opposition remarks and does not say when the changes take effect or whether the Rajya Sabha has taken them up.",
    source: "Business Today",
    url: "https://www.businesstoday.in/latest/economy/story/lok-sabha-passes-three-gst-amendment-bills-arrest-powers-prosecution-threshold-and-tax-notices-in-focus-575574-2026-12-24",
    category: "economy",
    lean: "center",
    date: "2026-12-24",
    topic: "gst-amendment-bills"
  },
  {
    headline: "Everyone has right to celebrate religion; Bengal govt has made Christmas arrangements: CM Suvendu Adhikari",
    blurb: "Deccan Herald, carrying a PTI report, says Chief Minister Suvendu Adhikari told reporters at the state secretariat on 23 December that everyone in West Bengal has the right to follow and celebrate their religion, and that the government has arranged lighting, water and other facilities for Christmas at Park Street in Kolkata, as in earlier years. He said ministers and MLAs will stay away from Christmas events until rescue work at the Chinakuri mine ends. The report links his remarks to claims made last month by the Bengal Christian Council that churches were attacked at nine places; it notes that Kolkata Police has separately announced traffic restrictions for 24 and 25 December.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/west-bengal/everyone-has-right-to-celebrate-religion-bengal-govt-has-made-christmas-arrangements-cm-suvendu-adhikari-4265580",
    category: "states",
    lean: "center",
    date: "2026-12-23",
    topic: "bengal-christmas-security"
  },
  {
    headline: "JSW Group proposes Rs 45,000-crore EV hub, industrial park in Singur: Suvendu Adhikari",
    blurb: "The Tribune reports that Chief Minister Suvendu Adhikari said JSW Group wrote to him proposing a Rs 45,000 crore integrated EV manufacturing facility, industrial park, healthcare hub, sports centre and township at Singur in Hooghly district, on the former Tata Nano site. Adhikari said the state plans to buy about 997 acres, mostly private land, at market rates with owners' consent and without compulsory acquisition. Reports differ on the first phase: the Tribune quotes Adhikari at Rs 23,000 crore, while The Week and Millennium Post carry Rs 25,000 crore. The Tribune carries no opposition reaction, and the figures are the Chief Minister's account, not a JSW statement.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/business/jsw-group-proposes-rs-45000-crore-ev-hub-industrial-park-in-singur-suvendu-adhikari",
    category: "economy",
    lean: "center",
    date: "2026-12-23",
    topic: "singur-jsw-ev-hub"
  },
  {
    headline: "Telangana Has 19% Fewer Names at the End of SIR",
    blurb: "The Wire reports that the final rolls notified on 22 December show about 2.7 crore voters in Telangana, against 3.38 crore before the Special Intensive Revision, a net fall of about 68 lakh or 19 per cent. It says 73.39 lakh names were struck off in the August draft as absent, shifted, dead or duplicate, about six lakh were added since, and only 10,704 of the removed names were restored. Chief Electoral Officer C Sudarshan Reddy is quoted saying the annual summary revision could not be held this year and will be notified next month, with the updated list due in March. The report carries no reaction from political parties.",
    source: "The Wire",
    url: "https://m.thewire.in/article/government/telangana-has-19-fewer-names-at-the-end-of-sir",
    category: "states",
    lean: "left",
    date: "2026-12-23",
    topic: "sir-final-rolls"
  },
  {
    headline: "Parliament Winter Session 2026 Live Updates: NCT Bill passes Lok Sabha test after Rajya Sabha nod",
    blurb: "The Pioneer's live blog for 23 December says the Lok Sabha passed the National Capital Territory of Delhi Laws (Special Provisions) Second (Amendment) Bill, 2026 that day, after the Rajya Sabha had cleared it. The Bill extends protection against demolition for jhuggi residents and specified unauthorised colonies until 31 December 2030. The same blog reports the Rajya Sabha passed the Appropriation Bill for about Rs 1.1 lakh crore in additional spending, and that the government and Opposition have settled on a tribal affairs debate on 28 December, with a discussion on electoral roll revisions still unresolved.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/india/parliament-winter-session-2026-live-updates-lok-sabha-and-rajya-sabha-take-up-key-business",
    category: "national",
    lean: "right",
    date: "2026-12-23",
    topic: "delhi-colonies-protection-bill"
  },
  {
    headline: "Slum dwellers, unauthorised colonies get four-year relief from demolition",
    blurb: "The Tribune reports that the Rajya Sabha on 22 December passed the National Capital Territory of Delhi Laws (Special Provisions) Second (Amendment) Bill, 2026, extending protection from punitive action for Delhi's slum dwellers, street vendors and unauthorised colonies from 31 December 2026 to 31 December 2030. Housing Minister Manohar Lal Khattar said a resurvey found 221 of 353 jhuggi dwellers eligible for rehabilitation, and promised resettlement within 3 to 5 km of existing sites. The report says Congress-led opposition parties walked out before his reply, and Congress chief whip Jairam Ramesh said seven amendments submitted by Ajay Maken were not accepted or listed, which he called undemocratic. It adds that MPs across parties questioned the repeated extensions and asked for a permanent mechanism.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/delhi/slum-dwellers-unauthorised-colonies-get-four-year-relief-from-demolition",
    category: "national",
    lean: "center",
    date: "2026-12-23",
    topic: "delhi-colonies-protection-bill"
  },
  {
    headline: "Kharge Takes on Rajya Sabha Chairman, Nadda Hits Back as House Erupts in Political Row",
    blurb: "The Morning Voice reports that on 22 December, the second day of the Winter Session, Congress president Mallikarjun Kharge told Rajya Sabha Chairman C P Radhakrishnan that he sometimes acted like an \"RSS volunteer\". Leader of the House J P Nadda called the remark inappropriate and asked for it to be removed from the record, and the treasury benches protested. The report does not say whether the remark was expunged and carries no response from the Chairman. Kharge's remark came while he was seeking a discussion on tribal rights. The outlet is not yet in the site's outlet map; its lean label is provisional.",
    source: "The Morning Voice",
    url: "https://tmv.in/article/kharge-takes-on-rajya-sabha-chairman-nadda-hits-back-as-house-erupts-in-political-row",
    category: "national",
    lean: "center",
    date: "2026-12-23",
    topic: "rs-kharge-chair-remark"
  },
  {
    headline: "LS Clears ₹1.57 Lakh Cr Supplementary Grants; FM Blames West Asia War Exigencies",
    blurb: "Deccan Chronicle reports that the Lok Sabha passed the first batch of supplementary demands for grants for 2026-27 on 22 December, authorising additional spending of Rs 1.57 lakh crore, of which Rs 1.10 lakh crore is net cash outgo. The largest items it lists are about Rs 30,000 crore for renewable energy (mostly the PM Surya Ghar scheme), Rs 21,800 crore for fertiliser subsidies and Rs 13,600 crore for defence. Finance Minister Nirmala Sitharaman said the demands reflect the exigencies of the time, tied them to supply-chain disruption from the Middle East war, and rejected the suggestion that they show poor budget planning. Congress MP NK Premachandran argued they pointed to shortcomings in preparing the Budget.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/nation/ls-clears-157-lakh-cr-supplementary-grants-fm-blames-west-asia-war-exigencies-2016533",
    category: "economy",
    lean: "center",
    date: "2026-12-22",
    topic: "supplementary-grants"
  },
  {
    headline: "From 5 to 10 yr in jail: Anti-doping Bill sets tougher penalties for organised doping, drug trafficking",
    blurb: "ThePrint explains the National Anti-Doping (Amendment) Bill, 2026, introduced in the Rajya Sabha to align the 2022 Act with the revised World Anti-Doping Code that takes effect on 1 January. A new chapter on offences would cover trafficking, selling, prescribing and administering banned substances, with up to five years in jail, or up to ten where athletes under 18, commercial activity or organised crime are involved. The Sports Ministry says athletes would not be penalised for a positive test alone unless personally involved in criminal activity. The report carries no Opposition reaction; Outlook's live blog says the Rajya Sabha passed the Bill on 23 December.",
    source: "ThePrint",
    url: "https://theprint.in/india/from-5-to-10-yr-in-jail-anti-doping-bill-sets-tougher-penalties-for-organised-doping-drug-trafficking/3133291/",
    category: "national",
    lean: "center",
    date: "2026-12-22",
    topic: "anti-doping-bill"
  },
  {
    headline: "Modi govt proposes raising FDI ceiling for public sector banks up to 49%, overhaul of boards",
    blurb: "ThePrint sets out what the Banking Corporate Governance Reforms Bill, 2026 contains. The foreign investment cap in public sector banks would go from 20 per cent to as much as 49 per cent, with the actual limit set by government notification, and any non-government investor seeking 5 per cent or more of a bank's capital or voting rights would need prior RBI approval. SBI's local boards would be abolished, its central board would need at least one woman independent director, and tenure limits for chairs, MDs and directors would be revised. The report quotes no party reaction.",
    source: "ThePrint",
    url: "https://theprint.in/economy/modi-govt-proposes-raising-fdi-ceiling-for-public-sector-banks-up-to-49-overhaul-of-boards/3133541/",
    category: "economy",
    lean: "center",
    date: "2026-12-22",
    topic: "banking-reforms-bill"
  },
  {
    headline: "MeitY Summons Meta Over Facebook, Instagram Post Takedowns: What Is The Dispute?",
    blurb: "Outlook reports that the IT ministry summoned Meta officials on 22 December to explain takedowns and blockings of Facebook and Instagram posts, saying it had taken cognisance of them. The page cites Reuters figures that Meta restricted 5.44 million items in India in the first half of 2026, against 41,357 in the previous six months; Meta attributes the rise to automated detection of identical copies under Indian legal requirements, not to more government requests. Congress alleges Meta applied its rules unevenly to posts by its leaders and has challenged the automated takedown framework in court; Meta denies political favouritism. These are allegations, not findings. A separate dispute over WhatsApp barring rival AI assistants is also linked.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/meity-summons-meta-facebook-instagram-post-takedowns-india-bjp-it",
    category: "national",
    lean: "center",
    date: "2026-12-22",
    topic: "meity-meta-takedowns"
  },
  {
    headline: "Andhra Pradesh rolls shrink by 38.27 lakh after SIR; draft list puts count at 3.78 crore",
    blurb: "The South First reports that Andhra Pradesh's electorate stands at 3,78,00,437 after the Special Intensive Revision, down by almost 38.27 lakh from 4,16,27,694 before it. The report says 44.89 lakh names were left out of the draft list (15.22 lakh deceased, 14.44 lakh permanently shifted, 7.37 lakh duplicates and 7.78 lakh untraceable) and 6.62 lakh were added afterwards. It notes women outnumber men by about 6.75 lakh. The piece quotes no officials or parties, and its own dates and list labels are not fully consistent, so the figures are as reported by the outlet.",
    source: "The South First",
    url: "https://thesouthfirst.com/andhrapradesh/andhra-pradesh-voter-rolls-shrink-by-38-27-lakh-after-sir-final-count-at-3-78-crore/",
    category: "states",
    lean: "center",
    date: "2026-12-22",
    topic: "sir-final-rolls"
  },
  {
    headline: "India engaging with world on its own terms: Jaishankar in Lok Sabha",
    blurb: "The Tribune reports that External Affairs Minister S Jaishankar told the Lok Sabha on Monday that India engaged its partners during PM Modi's recent four-nation tour on its own terms and without diluting its autonomy, calling it the \"diplomacy of new Bharat\". The report quotes him as saying the visit to Canada was Modi's first bilateral trip there since 2015, and that a more fragmented global order requires India to broaden its partnerships. The report carries no opposition response; it notes only that Congress members protested during Commerce Minister Piyush Goyal's Rajya Sabha statement on the US, EU and Canada trade agreements.",
    source: "The Tribune",
    url: "https://www.tribuneindia.com/news/india/india-engaging-with-world-on-its-own-terms-jaishankar-in-lok-sabha/",
    category: "world",
    lean: "center",
    date: "2026-12-22",
    topic: "trade-deals-parliament"
  },
  {
    headline: "Rajya Sabha clears bill extending protection to unauthorised Delhi colonies till 2030",
    blurb: "The Pioneer reports that the Rajya Sabha passed the Delhi Laws (Special Provisions) Second (Amendment) Bill, 2026 on 22 December. It says the protection, which now runs to 31 December 2026, also covers hawkers and structures such as schools, religious and cultural institutions and agricultural godowns, and that the original Act was valid until 2014 and has been extended repeatedly. Minister Manohar Lal Khattar is quoted saying residents of jhuggis will be rehabilitated within 3 to 5 km of where they live and that four years are needed to finish road network plans, regulations and development plans. Members of several parties urged a permanent solution rather than temporary relief.",
    source: "The Pioneer",
    url: "https://dailypioneer.com/delhi/rajya-sabha-delhi-unauthorised-colonies-protection-2030",
    category: "national",
    lean: "right",
    date: "2026-12-22",
    topic: "delhi-colonies-protection-bill"
  },
  {
    headline: "'Only Rescue Teams Allowed': CM Suvendu Adhikari Denies Rahul Gandhi Entry To Asansol Mine Site",
    blurb: "Outlook reports that West Bengal Chief Minister Suvendu Adhikari said Lok Sabha Leader of the Opposition Rahul Gandhi is welcome in Asansol but will not be allowed inside the Chinakuri mine while recovery work continues, saying only Eastern Coalfields specialists, the disaster response force and the military may enter. Gandhi was reported to be planning a visit as early as Wednesday, and Adhikari said officials would arrange meetings with bereaved families. The report says Congress leader Adhir Ranjan Chowdhury was earlier stopped by police about three kilometres from the site. It gives the toll as 42 dead with 36 bodies retrieved, six still in the shaft, and says ten people have been arrested in the case. It carries no direct Congress statement on the restriction.",
    source: "Outlook India",
    url: "https://www.outlookindia.com/national/suvendu-adhikari-denies-rahul-gandhi-entry-bengal-coal-mine-blast-site",
    category: "national",
    lean: "center",
    date: "2026-12-22",
    topic: "asansol-mine-blast"
  },
  {
    headline: "Madras High Court Quashes Backward Class Reservation For Several Christian Communities, Protects Existing Employments",
    blurb: "LiveLaw reports that a Madurai Bench of the Madras High Court (Justices GR Swaminathan and MD Sumathi) quashed ten entries in Schedule I of the Tamil Nadu Government Servants (Conditions of Service) Act, 2016, which gave Backward Class or Most Backward Class status to several Christian communities and converts, in G Kodeeswaran v State of Tamil Nadu. The court held the inclusions were not backed by quantifiable data and did not meet the tests under Article 16(4). Appointments already made are not disturbed, but appointees can no longer claim backward-class status under the State list, and the TNPSC has been told to issue a corrigendum. The report carries no reaction from the state government or political parties, and it does not say whether an appeal has been filed.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/high-court/madras-high-court/madras-high-court-backward-class-community-reservation-christian-quashed-563742",
    category: "courts",
    lean: "center",
    date: "2026-12-22",
    topic: "madras-hc-christian-quota"
  },
  {
    headline: "Madras HC strikes down reservation for several Christian communities in Tamil Nadu's BC and MBC lists, says inclusion lacked quantifiable data",
    blurb: "OpIndia's report on the 22 December ruling adds details of the court's reasoning: it says the bench rejected the state's argument that the entries were shielded by the Ninth Schedule, held that a survey must come before inclusion rather than after, and noted that some communities were added before the Ambasankar Commission reported. It also says the court rejected the argument that judicial review should be limited. The outlet frames the order as a correction of executive inclusions made without data and gives the state's defence only briefly. Existing appointments are protected, according to the report.",
    source: "OpIndia",
    url: "https://www.opindia.com/news-updates/madras-hc-strikes-down-reservation-for-several-christian-communities-in-tamil-nadus-bc-and-mbc-lists-says-inclusion-lacked-quantifiable-data/",
    category: "courts",
    lean: "right",
    date: "2026-12-22",
    topic: "madras-hc-christian-quota"
  },
  {
    headline: "No need to discuss delimitation in Telangana Assembly, says Revanth Reddy",
    blurb: "Telangana Today reports that Chief Minister A Revanth Reddy, asked on 22 December on the Assembly premises whether the state would bring a resolution on delimitation, said the Bill had already been passed in Parliament and notified in the gazette, so there was no need for discussion in the House. The paper notes that Congress-ruled Karnataka and Kerala have passed Assembly resolutions on the delimitation process and that a similar resolution had been expected in Telangana. It carries no reaction from the BRS or the BJP.",
    source: "Telangana Today",
    url: "https://telanganatoday.com/no-need-for-delimitation-debate-cm",
    category: "states",
    lean: "center",
    date: "2026-12-22",
    topic: "delimitation"
  },
  {
    headline: "Jharkhand Assembly witnesses repeated disruptions, passes several bills",
    blurb: "UNI reports from Ranchi that on the fourth day of the winter session (22 December) proceedings were adjourned several times amid protests by treasury and opposition members, yet the House passed several government bills. It says the House also took up delimitation, which had a two-hour special discussion scheduled that day, and the detention of BJP Mahila Morcha workers. The part of the report available does not say what was said in the delimitation discussion or whether any resolution or vote followed, so the outcome is yet to be confirmed.",
    source: "UNI",
    url: "https://www.uniindia.com/east-india/politics-jharkhand-assembly-winter-session-22ca57/286496",
    category: "states",
    lean: "center",
    date: "2026-12-22",
    topic: "delimitation"
  },
  {
    headline: "Lok Sabha Adjourned Amid Opposition Protests Over Lakshadweep Issues",
    blurb: "Asianet Newsable reports that the Lok Sabha was adjourned until 2 pm on 22 December amid continuous sloganeering by Opposition members, after government and Opposition leaders met at 10:30 am to try to break the deadlock. It says Congress MP Priyanka Gandhi Vadra joined Kerala UDF MPs, and Lakshadweep MP M Hamdullah Sayeed also protested, demanding essential commodities for the islands and objecting to restrictions on cargo movement. Sayeed said he also wanted to raise the imposition of central rule on Lakshadweep; the report does not give the administration's response.",
    source: "Asianet Newsable",
    url: "https://newsable.asianetnews.com/india/lok-sabha-adjourned-amid-opposition-protests-over-lakshadweep-issues-articleshow-6wzoa8x",
    category: "national",
    lean: "center",
    date: "2026-12-22",
    topic: "lakshadweep-cargo"
  },
  {
    headline: "Karnataka assembly adopts resolution rejecting recent constitutional amendment",
    blurb: "Deccan Herald reports that the Karnataka Assembly adopted a resolution on 22 December rejecting the constitutional amendments passed through the Constitution (132nd Amendment) Bill, 2026, amid din, and then adjourned sine die. Chief Minister D K Shivakumar moved it; the text backs women's reservation under the 106th Amendment but says delimitation should not be linked to it. Leader of Opposition R Ashoka (BJP) argued a state cannot reject a central law already in force, and BJP MLAs tore the resolution. The paper says the Legislative Council adopted it too; the report does not describe any legal effect and gives no vote count.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/karnataka-assembly-adopts-resolution-rejecting-recent-constitutional-amendment-4263541",
    category: "states",
    lean: "center",
    date: "2026-12-22",
    topic: "karnataka-special-session"
  },
  {
    headline: "Delhi Assembly suspends Atishi, five other AAP MLAs for remainder of Winter Session",
    blurb: "ThePrint reports that the Delhi Assembly suspended Leader of Opposition Atishi and five other AAP MLAs (Punardeep Singh Sahni, Kuldeep Kumar, Zubair Ahmad, Somdatt and Sanjeev Jha) for the rest of the Winter Session. Per the report, the action came under Rule 277 on a resolution moved by Parliamentary Affairs Minister Parvesh Sahib Singh and passed by voice vote. Speaker Vijender Gupta said the members had disrupted proceedings, and that Atishi must apologise or explain her alleged remarks on respect for the Sikh Gurus in the next session. The report carries no AAP response, and the text and date line differ on whether the sitting was Monday or Tuesday.",
    source: "ThePrint",
    url: "https://theprint.in/india/delhi-assembly-suspends-atishi-five-other-aap-mlas-for-remainder-of-winter-session/3133420/",
    category: "states",
    lean: "center",
    date: "2026-12-22",
    topic: "delhi-winter-session"
  },
  {
    headline: "153 militants of KCP factions surrender in Manipur, lay down 122 firearms",
    blurb: "Business Standard, carrying a PTI report, says 153 cadres of three Kangleipak Communist Party factions surrendered at a homecoming ceremony in Imphal on 22 December: 95 from KCP (Nongdrenkhomba) with 79 firearms, 16 from KCP (Ibungo Ngangom) with 20, and 42 from KCP (Ningtamba) with 23. An unnamed police officer is quoted saying they returned to the mainstream. The report carries no statement from the state government and no reaction from other groups.",
    source: "Business Standard",
    url: "https://www.business-standard.com/india-news/153-militants-of-kcp-factions-surrender-in-manipur-lay-down-122-firearms-126122200258_1.html",
    category: "defence",
    lean: "center",
    date: "2026-12-22",
    topic: "manipur-kcp-surrender"
  },
  {
    headline: "PM participates in Nari Samman Karyakram in Varanasi; launches CM Kamal Yojana",
    blurb: "The Prime Minister's Office release on the Press Information Bureau site says PM Narendra Modi took part in the Nari Samman Karyakram in Varanasi on 22 December and that the Uttar Pradesh government launched the CM Kamal Yojana there, with the PM releasing the first instalment of Rs 10,000. Each beneficiary is set to receive Rs 20,000 in total, and nearly three crore women are expected to benefit, per the release. The release quotes Modi saying 33 per cent of seats in the Lok Sabha and state assemblies will be reserved for women from 2029. It is a government release, so it carries the government's account only; the Samajwadi Party's earlier criticism of the scheme is covered in the other report on this event.",
    source: "PIB",
    url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2353371&reg=48&lang=2",
    category: "states",
    lean: "state-run",
    date: "2026-12-22",
    topic: "up-cm-kamal"
  },
  {
    headline: "FM Nirmala Sitharaman introduces first batch of Supplementary Demands for Grants for 2026-27 in LS",
    blurb: "News On AIR, the All India Radio news service, reports that the Finance Minister introduced the first batch of supplementary demands on 21 December, seeking Parliament's approval for additional spending of 1.57 lakh crore rupees. It says more than 1.10 lakh crore rupees of this would be net cash outgo, with the remaining 47,274 crore rupees met through savings within ministries or enhanced receipts and recoveries. About 21,770 crore rupees is sought for fertiliser subsidies and other items. The report carries no Opposition reaction.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/fm-nirmala-sitharaman-introduces-first-batch-of-supplementary-demands-for-grants-for-2026-27-in-ls/",
    category: "economy",
    lean: "state-run",
    date: "2026-12-21",
    topic: "supplementary-grants"
  },
  {
    headline: "Bill on raising FDI in PSU banks to go to Parliamentary panel; no holiday for Parliament on Dec 24",
    blurb: "Deccan Herald reports that, according to sources, the Lok Sabha Business Advisory Committee agreed the Bill should go to the Standing Committee on Finance. The government has not officially confirmed this, and the Bill had not yet been introduced when the report was filed. The paper says bank unions and the Opposition have criticised the proposal. The same report records Parliamentary Affairs Minister Kiren Rijiju declining the Opposition's request for a holiday on 24 December.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/opposition-fails-to-get-assurance-on-referring-bank-fdi-bill-to-standing-committee-declaring-dec-24-holiday-4262402",
    category: "national",
    lean: "center",
    date: "2026-12-21",
    topic: "banking-reforms-bill"
  },
  {
    headline: "Bill on raising FDI in PSU banks to go to Parliamentary panel; no holiday for Parliament on Dec 24",
    blurb: "Deccan Herald, in a report dated 21 December, says Congress, Trinamool Congress, Samajwadi Party and DMK asked at the Lok Sabha Business Advisory Committee for a holiday on 24 December, the eve of Christmas, and the government did not agree. Parliamentary Affairs Minister Kiren Rijiju reportedly said it would set a bad precedent, and claimed there was precedent for sittings that day. Congress Chief Whip Kodikkunnil Suresh disputed this, saying no such sitting was held on Christmas Eve in his 35 years as an MP, and called the government \"anti-minority\". The same report says the Banking Governance Reforms Bill, which would allow up to 49 per cent foreign investment in public sector banks, is likely to go to the Standing Committee on Finance, though government managers had not confirmed this.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/opposition-fails-to-get-assurance-on-referring-bank-fdi-bill-to-standing-committee-declaring-dec-24-holiday-4262402",
    category: "national",
    lean: "center",
    date: "2026-12-21",
    topic: "parliament-christmas-eve"
  },
  {
    headline: "Centre Lines Up Eight Bills For Winter Session, Turns Down Opposition's Christmas Eve Holiday Plea",
    blurb: "Swarajya's news brief, dated 21 December, says Opposition leaders from Congress, SP, DMK and TMC asked at a Lok Sabha Business Advisory Committee meeting on Monday for 24 December off, saying MPs and secretariat staff would attend Christmas prayers. It says the government reportedly rejected the request, citing The Indian Express and sources, with Kiren Rijiju not agreeing. The brief frames the story around the seven-day Winter Session (21 to 30 December) and names six of the eight Bills lined up, including the Delhi laws Bill, the anti-doping Bill, the banking governance Bill and three GST amendment Bills. It carries no Opposition quote.",
    source: "Swarajya",
    url: "https://swarajyamag.com/news-brief/centre-lines-up-eight-bills-for-seven-day-winter-session-turns-down-oppositions-christmas-eve-holiday-plea",
    category: "national",
    lean: "right",
    date: "2026-12-21",
    topic: "parliament-christmas-eve"
  },
  {
    headline: "If clarifications allowed, both would've been badly exposed: Congress on Jaishankar, Goyal statements",
    blurb: "Deccan Herald reports that on 21 December Congress communications general secretary Jairam Ramesh said no questions or clarifications were allowed on the statements by External Affairs Minister S Jaishankar in the Lok Sabha and Commerce Minister Piyush Goyal in the Rajya Sabha on the recent trade agreements, and claimed both ministers would have been \"badly exposed\" had they been allowed. Ramesh also said the government had blocked a discussion on tribal land, forest and water rights, which led to the adjournments. The report carries no response from the ministers.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/if-clarifications-allowed-both-wouldve-been-badly-exposed-congress-on-jaishankar-goyal-statements-4262465",
    category: "national",
    lean: "center",
    date: "2026-12-21",
    topic: "trade-deals-parliament"
  },
  {
    headline: "India's trade agreements with US, EU and Canada are historic hat-trick in country's economic diplomacy",
    blurb: "Newsonair reports that Commerce Minister Piyush Goyal made a suo motu statement in the Rajya Sabha on 21 December on India's recent trade agreements. It lists the sequence as the India-Canada CEPA negotiations concluded on 12 December, the India-US interim trade agreement negotiations substantially concluded on 14 December, and the India-EU Free Trade Agreement signed in Brussels on 16 December. Goyal said India has concluded ten trade agreements covering 39 countries in six years, linked to economies worth over $60 trillion. The report carries the government's account only and no opposition response.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/indias-trade-agreements-with-us-eu-and-canada-are-historic-hat-trick-in-countrys-economic-diplomacy-says-commerce-minister-piyush-goyal-in-rs/",
    category: "economy",
    lean: "state-run",
    date: "2026-12-21",
    topic: "trade-deals-parliament"
  },
  {
    headline: "FM Nirmala Sitharaman Introduces Three GST Amendment Bills in Lok Sabha",
    blurb: "Deccan Chronicle reports that Finance Minister Nirmala Sitharaman introduced the Central, Integrated and Union Territory GST (Amendment) Bills, 2026, which give effect to decisions of the GST Council's 57th meeting on 8 October. They would omit Section 69 of the CGST Act, removing the power of arrest, and raise the prosecution threshold from Rs 1 crore to Rs 5 crore. They also set a Rs 10,000 minimum for GST notices, waive late fees for small taxpayers filing within the month of the due date, and limit inspections of vehicles in transit to officers of the origin and destination states. The report quotes two tax professionals, from Grant Thornton Bharat and EY India, welcoming the changes, and carries no reaction from opposition parties. Other reports differ on whether the bills were introduced on 21 or 22 December.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/nation/fm-nirmala-sitharaman-introduces-three-gst-amendment-bills-in-lok-sabha-2016122",
    category: "economy",
    lean: "center",
    date: "2026-12-21",
    topic: "gst-amendment-bills"
  },
  {
    headline: "'Courts running Tamil Nadu': DMK chief M K Stalin launches broadside against TVK govt",
    blurb: "Deccan Herald reports that at a Christmas event in Chennai on 20 December, DMK president M K Stalin attacked Chief Minister C Joseph Vijay's seven-month-old TVK government, saying it came to power on a false image of change and that the courts are now effectively running it. He alleged that rules were bent to secure a no-objection certificate and CMDA approval for Vijay's Porur land; the report says TVK ministers deny any violation and that the DMK has asked the vigilance directorate to probe the NOC. Stalin also cited Madras High Court bail for a TVK MLA, falling GST revenue and the timing of Mettur dam water release; the report carries no government reply to those points.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/tamil-nadu/courts-running-tamil-nadu-dmk-chief-m-k-stalin-launches-broadside-against-tvk-govt-4261877",
    category: "states",
    lean: "center",
    date: "2026-12-21",
    topic: "stalin-tvk-attack"
  },
  {
    headline: "UDF approves Excise Policy: 'Dry Day' will stay, 'diet liquor' will not be sold in bakeries and there'll be no more 3-star bars",
    blurb: "Onmanorama reports that Kerala's UDF coalition approved a revised excise policy after dropping earlier ideas of scrapping the monthly dry day and selling low-alcohol drinks through bakeries and malls. Per the report there will be no new BEVCO outlets (289 now), three-star bar licences are capped with future bar licences limited to four- and five-star hotels, and new beer and wine parlours are allowed in areas notified by the Tourism Department. Renewal of the remaining three-star bar licences was left to the Cabinet, which meets online on 22 December. The report notes tourism-sector objection to a Rs 50,000 dry-day exemption fee and carries no reaction from parties outside the UDF.",
    source: "Onmanorama",
    url: "https://www.onmanorama.com/news/kerala/2026/12/21/udf-approves-revised-excise-policy.html",
    category: "states",
    lean: "center",
    date: "2026-12-21",
    topic: "kerala-excise-policy"
  },
  {
    headline: "Winter Session Off to Stormy Start as Opposition Demands Discussion on Chhattisgarh Tribal Rights, SIR",
    blurb: "The Wire reports that on day one Rahul Gandhi, as Leader of the Opposition, gave notice of an adjournment motion on what it describes as the erosion of Adivasi rights over land, forests and self-governance, and that Opposition MPs raised slogans in the Lok Sabha. In the Rajya Sabha, the report says Mallikarjun Kharge was not allowed to raise the issue under Rule 267 and the Opposition walked out; Leader of the House J P Nadda is quoted as saying the Leader of Opposition would not be allowed to speak unless the Opposition listened, and Kharge accused Chairman C P Radhakrishnan of blocking a discussion. New in this report: Finance Minister Nirmala Sitharaman introduced three GST amendment Bills in the Lok Sabha, and the Business Advisory Committee had not yet set time for debates on SIR or the Asansol mine blast, per the report.",
    source: "The Wire",
    url: "https://m.thewire.in/article/politics/winter-session-off-to-stormy-start-as-opposition-demands-discussion-on-chhattisgarh-tribal-rights-sir",
    category: "national",
    lean: "left",
    date: "2026-12-21",
    topic: "parliament-winter-session"
  },
  {
    headline: "K'taka Assembly’s Special Session today: Cong to oppose delimitation, BJP-JD(S) flag all-male cabinet",
    blurb: "The Hawk, carrying an IANS report, says the Karnataka Legislature's two-day special sitting on 21 and 22 December lists the Constitution (132nd Amendment) Bill and the Delimitation (Second) Bill, both already passed by Parliament. The Congress government plans to move a resolution opposing delimitation while saying it backs women's reservation in principle. The report says BJP leaders argue a state legislature cannot overturn a central law after presidential assent. New in this report: BJP and JD(S) plan to attack the government because no woman sits in the state Cabinet, and Leader of the Opposition R Ashoka says the Congress cannot champion women's empowerment without women in its own Cabinet.",
    source: "The Hawk",
    url: "https://www.thehawk.in/news/states-and-uts/karnataka/ktaka-assemblys-special-session-today-cong-to-oppose-delimitation-bjp-jds-flag-all-male-cabinet",
    category: "states",
    lean: "center",
    date: "2026-12-21",
    topic: "karnataka-special-session"
  },
  {
    headline: "ED Conducts Searches at AAP Leader Deepak Bali's Residence in Jalandhar; He Says 'Everything is All Right'",
    blurb: "Republic World, carrying an ANI report, covers the same ED searches from Jalandhar. Bali, AAP's Punjab general secretary, is quoted saying he is fine and that he stands for his party. The report relays unnamed officials' allegations, none of them tested in court: that Bali routed Punjab information department funds and cash was returned to the Chief Minister, that Kohli recommended around 25 transfers, and that events run by Bains were overbilled. AAP says the Centre is using the agency to pressure its members before the 2027 Punjab election. The report does not give a response from Chief Minister Bhagwant Mann, and its own dating of the searches is inconsistent (Friday or Saturday).",
    source: "Republic World",
    url: "https://www.republicworld.com/india/ed-conducts-searches-at-aap-leader-deepak-bali-s-residence-in-jalandhar-he-says-everything-is-all-right-2026-12-20-143737",
    category: "states",
    lean: "right",
    date: "2026-12-20",
    topic: "ed-punjab-aap"
  },
  {
    headline: "400 units of free power, up to Rs 3,100 for women among Cong's 5 poll guarantees in Punjab",
    blurb: "ThePrint, carrying PTI, reports that Congress president Mallikarjun Kharge announced five guarantees in Chandigarh on 20 December for the Punjab Assembly polls expected early next year: Rs 2,100 a month for women (Rs 3,100 for SC women), 400 free power units per family, a Rs 2,500 monthly pension for the elderly, widows and disabled people, 125 days of guaranteed work, and interest-free loans of up to Rs 25 lakh for young entrepreneurs. Party leaders Sachin Pilot, Pargat Singh, Partap Singh Bajwa and Charanjit Singh Channi were present. The report carries no reaction from AAP, BJP or the Akali Dal.",
    source: "ThePrint",
    url: "https://theprint.in/india/400-units-of-free-power-up-to-rs-3100-for-women-among-congs-5-poll-guarantees-in-punjab/3131825/",
    category: "states",
    lean: "center",
    date: "2026-12-20",
    topic: "punjab-congress-guarantees"
  },
  {
    headline: "Punjab elections: 400 units of free power, Rs 3,100 for SC women among Cong's 5 poll guarantees",
    blurb: "National Herald adds the scheme names and Kharge's own words: he said the women's assistance \"will be a legal guarantee\" and that funds can be raised \"if one works prudently\". He also pointed to the shooting of Mohali Congress chief Kamal Kishore Sharma to question law and order under the AAP government, and Sachin Pilot called the state's publicity budget of Rs 2.3 crore a day wasteful. These are the Congress's claims. A fuller manifesto is promised later.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/punjab-elections-400-units-of-free-power-rs-3100-for-sc-women-among-congs-5-poll-guarantees",
    category: "states",
    lean: "left",
    date: "2026-12-20",
    topic: "punjab-congress-guarantees"
  },
  {
    headline: "Punjab Polls 2027: Can Five Guarantees Put Congress Back In Power?",
    blurb: "Outlook treats the guarantees as Congress's bid to compete with AAP on welfare. It notes Congress won 7 of 13 Lok Sabha seats in 2024 but only 18 seats in the 2022 Assembly polls against AAP's 92, and that a BJP-Akali Dal reunion would make the contest wider than two parties. It says AAP's own women's payment and 300-unit power offer are lower than what Congress now proposes, and reports Kharge accusing AAP of not delivering a promised Dalit deputy chief minister. No AAP response is quoted.",
    source: "Outlook",
    url: "https://www.outlookindia.com/elections/punjab-polls-2027-can-five-guarantees-put-congress-back-in-power",
    category: "states",
    lean: "center",
    date: "2026-12-20",
    topic: "punjab-congress-guarantees"
  },
  {
    headline: "India Summons Pakistani Diplomat After Armed Intruder Opens Fire On BSF Patrol Along Punjab Border",
    blurb: "Swarajya reports India's account: the MEA summoned a senior Pakistani diplomat on 20 December over a 17 December incident in Ferozepur, where it says an armed intruder came about 180 metres into Indian territory and fired on a BSF patrol, which returned fire and killed him. India says a later search found about 4 kg of heroin, a firearm, Pakistani currency and a Pakistani ID card, and that Pakistan Rangers declined to identify the body or take custody of it. Pakistan's version, that the dead man was an unarmed farmer, is noted as rejected by the BSF.",
    source: "Swarajya",
    url: "https://swarajyamag.com/security/india-summons-pakistani-diplomat-after-armed-intruder-opens-fire-on-bsf-patrol-along-punjab-border",
    category: "defence",
    lean: "right",
    date: "2026-12-20",
    topic: "ferozepur-intruder-pakistan"
  },
  {
    headline: "Pakistan and India summon diplomats over border incident",
    blurb: "Al Jazeera sets out both governments' positions. India says the border keeps seeing infiltration attempts from the Pakistani side and wants smuggling networks investigated. Pakistan says it summoned India's deputy high commissioner to protest what it called unprovoked BSF firing near Kasur on 17 December, and says the dead man, a local farmer, had not crossed the border and was unarmed. The two accounts of what happened differ, and the report does not settle which is right.",
    source: "Al Jazeera",
    url: "https://www.aljazeera.com/news/2026/12/20/pakistan-and-india-summon-diplomats-over-border-incident",
    category: "world",
    lean: "center",
    date: "2026-12-20",
    topic: "ferozepur-intruder-pakistan"
  },
  {
    headline: "India summons Pakistan diplomat over cross-border infiltration attempts",
    blurb: "News On AIR carries the government line: the MEA delivered a strong demarche, saying repeated infiltration attempts come from the Pakistani side, and asked Pakistan to investigate infiltration and smuggling networks, including possible involvement of its border forces. The bulletin describes the 17 December intruder as allegedly armed and carrying narcotics, with the body still in BSF custody. It does not include Pakistan's account.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/mea-summons-senior-pakistani-diplomat-over-repeated-cross-border-infiltration-attempts-along-international-border/",
    category: "defence",
    lean: "state-run",
    date: "2026-12-20",
    topic: "ferozepur-intruder-pakistan"
  },
  {
    headline: "Karnataka CM D K Shivakumar calls Sonia Gandhi 'Raj Mata' of country, alleges BJP conspiracy over FIR",
    blurb: "Deccan Herald reports that on 20 December Karnataka Chief Minister D K Shivakumar called the FIR against Sonia Gandhi a \"big conspiracy\" by the BJP and said Congress would stand behind her. The FIR was registered in Delhi after a court directed police to act on a complaint alleging her name was on electoral rolls in 1980 and 1983, before she became an Indian citizen on 30 April 1983. The court also criticised Delhi Police for not registering a case earlier. The allegation is part of a complaint, not a finding. The report carries no BJP response.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/karnataka/karnataka-cm-d-k-shivakumar-calls-sonia-gandhi-raj-mata-alleges-bjp-conspiracy-over-fir-4261235",
    category: "courts",
    lean: "center",
    date: "2026-12-20",
    topic: "sonia-voter-roll"
  },
  {
    headline: "Sonia Gandhi Voter Roll FIR: Singhvi Calls It 'Political Conspiracy', Questions Evidence",
    blurb: "Outlook reports Congress lawyer Abhishek Manu Singhvi calling the FIR a \"political conspiracy\" on 20 December, saying no forged document has been produced and asking whether its timing is a coincidence or a diversion. The complaint, by advocate Vikas Tripathi, alleges her name was on New Delhi rolls in 1980-82 before citizenship in 1983. A magistrate directed police on 19 December to register the FIR, and a compliance report was due on 22 December. Jairam Ramesh separately alleged political vendetta. All of this is the Congress's position, and the allegation itself is unproven.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/sonia-gandhi-voter-roll-fir-singhvi-calls-it-political-conspiracy-questions-evidence",
    category: "courts",
    lean: "center",
    date: "2026-12-20",
    topic: "sonia-voter-roll"
  },
  {
    headline: "INDIA bloc rift threatens opposition unity ahead of Parliament's Winter Session",
    blurb: "Deccan Herald reports that splits in the INDIA bloc over the delimitation Bills are expected to weaken opposition coordination in the Winter Session. At the all-party meetings, NCP(SP) and DMK leaders reportedly did not back demands raised by Congress, Trinamool and the Samajwadi Party, and RJD sent no representative. The report says NCP(SP) and RJD, whose MPs backed or cross-voted on the Bills, are seen by many within the bloc as deserving expulsion, but no decision has been taken, and the bloc will not hold its usual morning floor-leaders meetings until the matter is settled. The report carries no response from NCP(SP) or RJD.",
    source: "Deccan Herald",
    url: "https://deccanherald.com/india/india-bloc-rift-threatens-opposition-unity-ahead-of-parliaments-winter-session-4261756",
    category: "national",
    lean: "center",
    date: "2026-12-20",
    topic: "india-bloc-rift"
  },
  {
    headline: "Three GST Reform Bills to be Introduced in Lok Sabha on Monday",
    blurb: "Republic World, carrying an ANI report, previews the three GST amendment bills ahead of their introduction. It quotes Finance Minister Sitharaman as saying the GST Council recommended removing arrest powers, while criminal prosecution remains available where there is criminality. It adds her statement that the Council will change tax rates only once a year, effective 1 April, and that its October meeting was about process reforms and changed no rates. The report lists the Council's October recommendations: a general penalty cut from Rs 25,000 to Rs 10,000, and removal of minimum-punishment provisions so that judges decide the sentence.",
    source: "Republic World",
    url: "https://www.republicworld.com/india/three-gst-reform-bills-to-be-introduced-in-lok-sabha-on-monday-2026-12-20-143732",
    category: "economy",
    lean: "right",
    date: "2026-12-20",
    topic: "gst-amendment-bills"
  },
  {
    headline: "Meeting with Leaders of All Political Parties in Parliament held today, the 20th December 2026",
    blurb: "The Press Information Bureau's release says Defence Minister Rajnath Singh chaired the all-party meeting at the Parliament House Annexe, convened by Parliamentary Affairs Minister Kiren Rijiju, with 45 leaders from 31 parties attending. It says the Winter Session starts on 21 December and is likely to end on 30 December, with seven sittings over ten days, and that eight items of government business (seven legislative, one financial) were tentatively identified. The release says leaders raised issues of national importance and Rijiju asked all parties to cooperate for smooth functioning. It does not list the issues raised; other reports differ on the attendance figures.",
    source: "PIB",
    url: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2352096&reg=48&lang=2",
    category: "national",
    lean: "state-run",
    date: "2026-12-20",
    topic: "parliament-winter-session"
  },
  {
    headline: "Food crunch in Lakshadweep sparks hartal, dhow owners plan court battle",
    blurb: "Onmanorama reports that restrictions on cargo movement to Lakshadweep have left supply vessels stranded at Beypore and Mangaluru, and dhow owners plan to move the High Court. It says new rules barring private construction material made dhow runs commercially unviable, and a hartal was called on Androth island by the People's United Front. A Beypore port officer says several dhows have waited over ten days and about seven were allowed to sail in the past week; a union leader says cargo handling has almost stopped. The administration says the regulation is meant to ensure security and orderly cargo movement, that essential commodities are not restricted, and that 18 vessels were permitted to sail in three days from 15 December.",
    source: "Onmanorama",
    url: "https://www.onmanorama.com/news/kerala/2026/12/20/food-crunch-in-lakshadweep-sparks-hartal-dhow-owners-plan-court-battle.html",
    category: "states",
    lean: "center",
    date: "2026-12-20",
    topic: "lakshadweep-cargo"
  },
  {
    headline: "Centre opens doors for Mekedatu dam: B Manickam Tagore",
    blurb: "DT Next reports that Tamil Nadu Congress president B Manickam Tagore calls the Centre's clearance a betrayal of farmers and disputes that it is only a survey, while AIADMK's Edappadi K Palaniswami and PMK's Anbumani Ramadoss also criticise it, according to the report. Anbumani demands the permission be withdrawn and an all-party meeting be called. The Centre's approval is described as covering survey work only. Separately, Deccan Herald quotes Tamil Nadu Water Resources Minister N Anand saying the state will not allow construction and will pursue the matter legally.",
    source: "DT Next",
    url: "https://www.dtnext.in/news/tamilnadu/centre-opens-doors-for-mekedatu-dam-b-manickam-tagore",
    category: "states",
    lean: "center",
    date: "2026-12-20",
    topic: "mekedatu-survey"
  },
  {
    headline: "Caste survey likely to stir up a storm during 2-day special session of Karnataka legislature",
    blurb: "Deccan Herald previews the two-day special session that opens in Bengaluru on 21 December. It says the Congress government and the BJP-JD(S) opposition are expected to clash over the unreleased caste survey report: Siddaramaiah says there is no stay on implementing it, while Chief Minister D K Shivakumar has taken a different line on its legal status, according to the paper. The BJP has warned of a statewide agitation from January 2027 unless the report is made public. Day one is slated for the Karnataka Asmite and Cultural Symbols Protection Bill and the State Symbols (Prevention of Improper Use) Bill; day two for a resolution rejecting the delimitation law, which the paper describes as largely symbolic since the President gave assent on 12 December.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/caste-survey-likely-to-stir-up-a-storm-during-2-day-special-session-of-karnataka-legislature-4261195",
    category: "states",
    lean: "center",
    date: "2026-12-20",
    topic: "karnataka-special-session"
  },
  {
    headline: "Chinakuri Blast Case: 'Missing CCTV footage and registers recovered', says Bengal CM Suvendu Adhikari",
    blurb: "India.com reports from Asansol that Chief Minister Suvendu Adhikari visited the injured and held a review meeting on Saturday. As the report relays it, the number of workers listed as missing has risen from 58 to 62, and DNA samples have been taken from families so that bodies can be handed over once reports arrive. The CM is quoted indirectly as saying the original mine register has been recovered and will be checked against CCTV footage to count who was underground; the headline also mentions CCTV footage, but the text only describes the register. Police are reported to have arrested six of ten accused, including the operator company's managing director, with teams out of state for the rest; these are arrests, not findings of guilt. An ECL official says water is slowing recovery of bodies.",
    source: "India.com",
    url: "https://www.india.com/news/india/asansol-chinakuri-blast-mine-suvendu-adhikari-west-bengal-suvendu-adhikari-ndrf-agnimitra-paul-abodh-ghosh-thakur-amit-shah-8555037/",
    category: "states",
    lean: "center",
    date: "2026-12-20",
    topic: "asansol-mine-blast"
  },
  {
    headline: "The sober reality of Modi's trade 'hat-trick'",
    blurb: "An opinion piece in National Herald by Ashis Ray argues that the three trade agreements with Canada, the US and the EU are less significant than official messaging suggests. Ray writes that the US arrangement is an interim one in which India makes the main tariff cuts while the US offers a cap on duties, that the two governments' accounts of the purchase pledge differ, and that EU gains may be offset by rules such as the Carbon Border Adjustment Mechanism. He also cites critics who say the US deal opens Indian markets to American farm goods, which the government denies. These are the author's views, published before the Lok Sabha debate on the deals.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/opinion/india-us-trade-deal-fta-narendra-modi-donald-trump",
    category: "opinion",
    lean: "left",
    date: "2026-12-19",
    topic: "trade-deals-parliament"
  },
  {
    headline: "Centre Plans Bill To Raise Foreign Investment Limit In Public Sector Banks From 20 Per Cent To 49 Per Cent: Report",
    blurb: "Swarajya, citing a Bloomberg report, says the Centre plans to lift the foreign investment cap in state-run banks to 49 per cent while keeping majority state ownership. It points out that private banks already allow up to 74 per cent foreign ownership, and that the Bill would amend the SBI Act, 1955 and the 1970 and 1980 bank nationalisation laws. It notes that Congress opposes the Bill and that Jairam Ramesh has warned it could lead to privatisation. We have found no left-labelled outlet on the Bill yet.",
    source: "Swarajya",
    url: "https://swarajyamag.com/world/centre-plans-bill-to-raise-foreign-investment-limit-in-public-sector-banks-from-20-per-cent-to-49-per-cent-report",
    category: "economy",
    lean: "right",
    date: "2026-12-19",
    topic: "banking-reforms-bill"
  },
  {
    headline: "Pinarayi Vijayan seeks withdrawal of restrictions on cargo movement by Lakshadweep admn",
    blurb: "ThePrint, carrying a PTI report, says Kerala Leader of Opposition Pinarayi Vijayan has asked for the Lakshadweep administration's cargo restrictions and a 90-day prohibitory order on Androth to be lifted, and for the Centre to step in. He alleges the administration has interfered with islanders' food habits, culture and land rights since 2021, that goods are spoiling and prices rising, and that about 20,000 cargo-dependent jobs are at risk; these are his claims, not findings. CPI(M) MLA P A Muhammad Riyas urged Chief Minister V D Satheesan to intervene, saying large volumes of goods are stuck at Beypore. The report says the administration cited town and country planning regulations for the curbs.",
    source: "ThePrint",
    url: "https://theprint.in/india/pinarayi-vijayan-seeks-withdrawal-of-restrictions-on-cargo-movement-by-lakshadweep-admn/3131431/",
    category: "states",
    lean: "center",
    date: "2026-12-19",
    topic: "lakshadweep-cargo"
  },
  {
    headline: "Cong seeks Yogi's resignation over Mahakumbh deaths, alleges cover-up",
    blurb: "National Herald reports that UP Congress spokesperson Surendra Singh Rajput demanded Chief Minister Yogi Adityanath's resignation at a press conference on 19 December, a day after a commission report on the 29 January 2025 Mahakumbh stampede was tabled in the Assembly. Rajput alleges the government concealed the true toll and says the report's location-wise figures (15, six, five and ten deaths at other spots) show more deaths than the official 37; he also cites a BBC report on compensation and alleges some families signed false accounts. The paper says the report confirmed 37 deaths, blamed a sudden convergence of pilgrims and ruled out conspiracy or terrorism. The page carries no response from the state government or the BJP.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/politics/cong-seeks-yogis-resignation-over-mahakumbh-deaths-alleges-cover-up",
    category: "states",
    lean: "left",
    date: "2026-12-19",
    topic: "mahakumbh-report"
  },
  {
    headline: "Cong seeks Adityanath's resignation over Mahakumbh deaths, alleges cover-up",
    blurb: "ThePrint, carrying a PTI report, describes the 235-page commission report tabled in the UP Assembly on 18 December: it confirms 37 deaths (30 at Sangam Nose, seven elsewhere), notes shortcomings in administrative oversight while praising coordination among departments, and recommends restricting sitting and belongings within 500 metres of the Sangam ghats and appointing a full-time mela officer. It then reports Congress's demand for the Chief Minister's resignation, which rests on Congress's own reading of the figures. The report carries no reaction from the state government or the BJP.",
    source: "ThePrint",
    url: "https://theprint.in/india/cong-seeks-adityanaths-resignation-over-mahakumbh-deaths-alleges-cover-up/3131357/",
    category: "states",
    lean: "center",
    date: "2026-12-19",
    topic: "mahakumbh-report"
  },
  {
    headline: "Maratha quota: Jarange launches fresh hunger strike, vows to continue till demands are met",
    blurb: "ThePrint, carrying a PTI report, says activist Manoj Jarange began a fresh hunger strike at Patoda in Beed district on 19 December after leaving his village in Jalna. His demands include withdrawal of cases against Maratha protesters, clarity on Kunbi certificates tied to 58 lakh records, recognition of the Bombay and Hyderabad Gazettes, and compensation for families of those who died in the agitation. He says the state has stalled certificates, government resolutions and case withdrawals despite ministers' assurances in September, and that the three-month window has ended. The report carries no statement from the Maharashtra government.",
    source: "ThePrint",
    url: "https://theprint.in/india/maratha-quota-jarange-launches-fresh-hunger-strike-vows-to-continue-till-demands-are-met/3131121/",
    category: "states",
    lean: "center",
    date: "2026-12-19",
    topic: "jarange-maratha-quota"
  },
  {
    headline: "Mekedatu project: Wildlife panel clears survey for Karnataka reservoir",
    blurb: "Deccan Herald reports that the Standing Committee of the National Board for Wildlife approved survey and investigation work for Karnataka's proposed Mekedatu reservoir at a 23 November meeting, with minutes made public this week. The minutes say the nod is not permission for construction or submergence and depends on the outcome of pending Supreme Court proceedings. Karnataka plans 20 boreholes inside the Cauvery Wildlife Sanctuary. The report says the Tamil Nadu government opposes the project, arguing it would affect downstream flows.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/karnataka/wildlife-panel-gives-nod-to-karnatakas-mekedatu-project-survey-4260453",
    category: "states",
    lean: "center",
    date: "2026-12-19",
    topic: "mekedatu-survey"
  },
  {
    headline: "2020 Delhi Riots: Court Grants 4 Days' Interim Bail To Umar Khalid To Meet Ailing Mother",
    blurb: "Outlook reports that a Delhi court (Additional Sessions Judge Sameer Bajpai) on 19 December granted Umar Khalid four days' interim bail, 22 to 26 December, ahead of his mother's scheduled coronary angiogram on 23 December. Delhi Police opposed the longer period sought. Khalid, arrested in September 2020 in the UAPA 'larger conspiracy' case over the February 2020 Delhi riots, remains in custody otherwise; his regular bail pleas have been rejected so far and a challenge is pending in the Supreme Court. The page is inconsistent on how many days he had sought, and a detailed order was awaited.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/2020-delhi-riots-court-grants-4-days-interim-bail-to-umar-khalid-to-meet-ailing-mother",
    category: "courts",
    lean: "center",
    date: "2026-12-19",
    topic: "delhi-riots-bail"
  },
  {
    headline: "Supreme Court Stays Karnataka HC Order Directing SBI-Led Consortium To Close Recovery Proceedings Against Vijay Mallya",
    blurb: "LiveLaw reports that a Supreme Court bench of Justices Aravind Kumar and Vipul M Pancholi, hearing on 17 December, stayed a Karnataka High Court order that had asked the SBI-led bank consortium to consider closing its recovery proceedings against Vijay Mallya. The Court issued notice on the banks' appeal against the High Court's 14 October judgment and barred the banks from liquidating the disputed United Breweries shares while the case is pending. The dispute stems from petitions by Diageo Holdings Netherlands BV over the pledged shares; the report gives no next hearing date.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/top-stories/supreme-court-stays-karnataka-hc-order-directing-sbi-led-consortium-to-close-recovery-proceedings-against-vijay-mallya-563309",
    category: "courts",
    lean: "center",
    date: "2026-12-19",
    topic: "mallya-recovery"
  },
  {
    headline: "ED raids Punjab AAP leaders in FEMA probe; party calls it political vendetta",
    blurb: "ThePrint, citing PTI, reports that the Enforcement Directorate searched 15 locations in Punjab on 18 December in a FEMA probe into what officials describe as suspicious foreign inward and outward transactions. The premises are linked to AAP candidates Deepak Bali and Nitin Kohli and to Mohali-based event manager Parminder Singh Bains. AAP called the searches political vendetta by the BJP and said Bali chairs the committee organising a party-sponsored religious event; the report says it could not confirm that this was the reason. The report carries no comment from the ED, BJP or Congress, and no finding against anyone.",
    source: "ThePrint",
    url: "https://theprint.in/india/ed-raids-punjab-aap-leaders-in-fema-probe-party-calls-it-political-vendetta/3130596/",
    category: "states",
    lean: "center",
    date: "2026-12-18",
    topic: "ed-punjab-aap"
  },
  {
    headline: "Coal Ministry forms High-Level Committee to inquire into underground explosion at Chinakuri No.3 Colliery of Eastern Coalfields Limited in WB",
    blurb: "Newsonair, the state broadcaster's news site, reports that the Coal Ministry has set up a high-level committee headed by former Secretary Shailesh Kumar Singh to establish the cause, nature and sequence of the underground explosion and the gas build-up that followed. The committee is to report within 15 days of being constituted. The report says Prime Minister Narendra Modi chaired a review of the rescue operations on arriving back from a four-nation tour, and puts the death toll at 42, with rescue continuing in methane and toxic gas. This is the government's own account of the response.",
    source: "Newsonair",
    url: "https://newsonair.gov.in/coal-ministry-forms-high-level-committee-to-inquire-into-underground-explosion-at-chinakuri-no-3-colliery-of-eastern-coalfields-limited-in-wb/",
    category: "states",
    lean: "state-run",
    date: "2026-12-18",
    topic: "asansol-mine-blast"
  },
  {
    headline: "No assurance, no security: Bengal's churches brace for Christmas of fear",
    blurb: "National Herald quotes Herod Mallick of the Bangiyo Christiyo Pariseba as saying Christians have received no assurance despite meeting ministers and writing to the Chief Minister, and says he told it that a Moulali church warned it might cancel midnight mass. Arpan Rana of the West Bengal Christian Council is quoted on cancelled hall bookings. The piece cites India Hate Lab as recording at least 75 attacks between May and November, and the Pariseba as saying FIRs were filed in 21 of them. It also notes the state government is lighting up Bandel Church as part of promoting Christmas. These are the groups' claims, published before the Chief Minister's 23 December remarks.",
    source: "National Herald",
    url: "https://www.nationalheraldindia.com/national/bengal-christians-christmas-security-threats-churches",
    category: "states",
    lean: "left",
    date: "2026-12-18",
    topic: "bengal-christmas-security"
  },
  {
    headline: "Supreme Court Forms 9-Member Commission To Probe Vantara's Animal Acquisitions Since Sept 2025, Welfare Of Animals",
    blurb: "LiveLaw reports that on 18 December a Supreme Court bench of Justices Prashant Kumar Mishra, Vijay Bishnoi and Shree Chandrashekhar, hearing a writ petition by the Karanartham Viramah Foundation against the Union of India and others, set up a nine-member commission chaired by former Supreme Court judge Jasti Chelameswar. It will examine animal acquisitions, imports, transfers, veterinary care, mortality records and alleged commercial activities at Vantara, limited to events after 15 September 2025, and may recommend civil, criminal or regulatory action. An interim report is due two weeks after its first meeting. Vantara's counsel argued the allegations concern transactions an earlier panel had already examined and lack specifics, and the Court recorded Vantara's undertaking not to seek fresh live-animal import permissions until June 2028. The Environment Ministry was told to provide staff and funds. The report carries no finding against anyone, and we found no left- or right-labelled coverage of this ruling to compare.",
    source: "LiveLaw",
    url: "https://www.livelaw.in/supreme-court/supreme-court-forms-9-member-commission-to-probe-vantaras-animal-acquisitions-since-sept-2025-welfare-of-animals-563222",
    category: "courts",
    lean: "center",
    date: "2026-12-18",
    topic: "vantara-commission"
  }
];
