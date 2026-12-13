// ============================================================
// THE POLITICAL RANT — STORY FEED
// Last updated: 13 December 2026
// ============================================================

const STORIES = [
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
    headline: "'I am Tamilian. Not by birth, but by death': Rahul Gandhi",
    blurb: "In a message posted on X on December 13, Rahul Gandhi linked his bond with Tamil Nadu to his father Rajiv Gandhi's death there, Deccan Herald reports. He opposed the delimitation process and accused the BJP and RSS of trying to weaken the state's rights. The DMK has defended its support for the law.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/i-am-tamilian-not-by-birth-but-by-death-rahul-gandhi-4252612",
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
    headline: "India's inflation likely rose to 6.3% in November on elevated food prices",
    blurb: "Economists polled by Reuters expect retail inflation of 6.30% for November, up from 6.09% in October, Business Today reports. That would be above the Reserve Bank's 6% upper tolerance limit for a second month. These are forecasts; the official figure is due on December 14.",
    source: "Business Today",
    url: "https://www.businesstoday.in/india/story/indias-inflation-likely-rose-to-6-3-in-november-on-elevated-food-prices-572956-2026-12-13",
    category: "economy",
    lean: "center",
    date: "2026-12-13",
    topic: "cpi-inflation"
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
    headline: "Vice President, Lok Sabha speaker, Union ministers offer floral tributes to victims of 2001 Parliament attack",
    blurb: "Vice President C P Radhakrishnan, Speaker Om Birla, Union ministers and MPs paid tribute at Parliament House on December 13 to those killed in the 2001 attack, PTI reports via Deccan Herald. Prime Minister Narendra Modi, in a social media post, reaffirmed India's resolve to fight terrorism.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/delhi/vice-president-lok-sabha-speaker-union-ministers-offer-floral-tributes-to-victims-of-2001-parliament-attack-4252468",
    category: "national",
    lean: "center",
    date: "2026-12-13",
    topic: "parliament-attack"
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
    headline: "BJP tried to woo me on delimitation bill, but I refused: Cong MP Kalyan Kale",
    blurb: "Congress MP Kalyan Kale alleged that he and a party colleague were offered inducements by the BJP to vote for the delimitation bill in the Lok Sabha, and that both refused, PTI reports via ThePrint. He also criticised the NCP (SP) for backing it. The report carries no BJP response.",
    source: "ThePrint",
    url: "https://theprint.in/india/bjp-tried-to-woo-me-on-delimitation-bill-but-i-refused-cong-mp-kalyan-kale/3125127/",
    category: "national",
    lean: "center",
    date: "2026-12-13",
    topic: "delimitation"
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
    headline: "Haryana ratifies Delimitation Bill linked to women’s quota",
    blurb: "The Haryana Assembly ratified the amendment on December 11 by 49 votes to 38 after about seven hours of debate, The Hans India reports. Chief Minister Nayab Singh Saini said the Assembly could grow from 90 to 135 seats. Congress members voted against, and there were warnings of possible gerrymandering.",
    source: "Hans India",
    url: "https://www.thehansindia.com/news/cities/new-delhi/haryana-ratifies-delimitation-bill-linked-to-womens-quota-1151017",
    category: "states",
    lean: "center",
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
    headline: "India, Canada seal mega trade pact following Modi Carney talks",
    blurb: "India and Canada have concluded negotiations on a Comprehensive Economic Partnership Agreement, with formal signing expected next year, PTI reports from Ottawa via ThePrint. The two sides also pledged cooperation on nuclear energy, uranium supply, defence and counter-terrorism. The report says India reportedly raised concerns about pro-Khalistani activities in Canada.",
    source: "ThePrint",
    url: "https://theprint.in/world/india-canada-seal-mega-trade-pact-following-modi-carney-talks/3125104/",
    category: "world",
    lean: "center",
    date: "2026-12-13",
    topic: "modi-canada"
  },
  {
    headline: "India, Canada conclude trade pact talks; Ottawa to eliminate duties on almost all imports",
    blurb: "Under the concluded talks, Canada is to remove import duties on 97.77% of its tariff lines and India to cut them on about 84% of its own, some over up to ten years, Deccan Herald reports. Dairy and poultry are kept out on both sides. Signing is expected in 2027, after legal scrutiny and ratification in Canada's parliament.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/india-canada-conclude-trade-pact-talks-ottawa-to-eliminate-duties-on-almost-all-imports-4252298",
    category: "economy",
    lean: "center",
    date: "2026-12-13",
    topic: "modi-canada"
  },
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
    headline: "Cal HC declines urgent intervention over Mamata Banerjee remaining stranded: Lawyer",
    blurb: "The Calcutta High Court Chief Justice declined on December 12 to step in urgently over police stopping Mamata Banerjee's convoy, and his office asked the Trinamool to raise the matter in court on December 14, PTI reports via The Hans India, citing a party lawyer.",
    source: "Hans India",
    url: "https://www.thehansindia.com/kolkata/cal-hc-declines-urgent-intervention-over-mamata-banerjee-remaining-stranded-lawyer-1150915",
    category: "courts",
    lean: "center",
    date: "2026-12-12",
    topic: "tmc-convoy"
  },
  {
    headline: "Jinnah is in Congress's DNA: BJP",
    blurb: "BJP spokesperson Prem Shukla alleged that the Congress has a \"Jinnahist mindset\", after a remark about Muhammad Ali Jinnah by its Uttar Pradesh in-charge Rajendra Pal Gautam at a Mathura rally, PTI reports via ThePrint. Gautam apologised, calling it a slip of the tongue, and the Congress distanced itself from the remark.",
    source: "ThePrint",
    url: "https://theprint.in/india/jinnah-is-in-congresss-dna-bjp/3124923/",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "jinnah-remark"
  },
  {
    headline: "From India-US trade talks to China's tariff truce: What's at stake as PM Modi, Trump and Xi head to Miami G20",
    blurb: "Narendra Modi, Donald Trump and Xi Jinping are expected at the G20 summit in Miami on December 14 and 15, The Statesman reports. India-US trade talks are described as close to a conclusion, with no announcement scheduled for Miami. The US-China tariff truce is due to expire on January 10, 2027.",
    source: "The Statesman",
    url: "https://www.thestatesman.com/world/g20-summit-2026-in-miami-pm-modi-trump-xi-to-attend-india-us-trade-deal-in-focus-1503673672.html",
    category: "world",
    lean: "center",
    date: "2026-12-12",
    topic: "g20-miami"
  },
  {
    headline: "Delhi riots conspiracy case: Supreme Court special bench to hear bail pleas of Umar Khalid, Sharjeel Imam on December 16",
    blurb: "The Supreme Court has set up a three-judge bench headed by Justice M M Sundresh to hear the two accused's bail pleas on December 16, Deccan Herald reports. It follows a question over two of the court's earlier rulings on bail under the anti-terror law UAPA. Both have been in custody for nearly six years without a conviction.",
    source: "Deccan Herald",
    url: "https://www.deccanherald.com/india/delhi-riots-conspiracy-case-supreme-court-special-bench-to-hear-bail-pleas-of-umar-khalid-sharjeel-imam-on-december-16-4252108",
    category: "courts",
    lean: "center",
    date: "2026-12-12",
    topic: "delhi-riots-bail"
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
    headline: "'Sold Out to BJP': Rohini Acharya Demands RJD Expel Sister Misa Bharti, 3 Other MPs Over Cross-Voting",
    blurb: "Rohini Acharya demanded action against all four RJD Lok Sabha MPs over the delimitation votes, accusing them of surrendering to the BJP, Outlook reports. Three, including Misa Bharti, are reported to have voted for the bills and were sent show-cause notices. The report carries no reply from the MPs to her demand.",
    source: "Outlook",
    url: "https://www.outlookindia.com/national/sold-out-to-bjp-rohini-acharya-demands-rjd-expel-sister-misa-bharti-3-other-mps-over-cross-voting",
    category: "national",
    lean: "center",
    date: "2026-12-12",
    topic: "delimitation"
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
    headline: "Bengal Assembly unanimously backs renaming state as Paschimbanga",
    blurb: "The West Bengal Assembly passed a resolution on December 10 proposing \"Paschimbanga\" as the state's name in all languages, Siasat reports (PTI). Both Trinamool Congress factions, the Congress, the ISF and Left members backed it. Chief Minister Suvendu Adhikari accused the previous TMC government of erasing the state's history and said he expects the Centre to approve the change this time. Members from the BJP, CPI(M) and TMC invoked different historical figures in the debate. The report notes the Assembly's approval alone does not change the state's constitutional name.",
    source: "Siasat",
    url: "https://www.siasat.com/bengal-assembly-unanimously-backs-renaming-state-as-paschimbanga-3597993/",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "paschim-banga"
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
    headline: "West Bengal Assembly Passes Resolution To Rename State As 'Paschimbanga', Centre's Approval Awaited",
    blurb: "Free Press Journal reports the resolution passed by voice vote on December 10, with the BJP and opposition parties backing it. Chief Minister Suvendu Adhikari said the Centre would approve the change because Bengal has a \"double-engine\" government. He also asked the Speaker to retrieve a record of the Assembly's June 20, 1947 resolution on dividing Bengal, which he said is missing. The report says the proposal now awaits the Centre's approval.",
    source: "Free Press Journal",
    url: "https://freepressjournal.in/india/west-bengal-assembly-passes-resolution-to-rename-state-as-paschimbanga-centres-approval-awaited",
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
  },
  {
    headline: "West Bengal to Be Renamed Paschimbanga, Assembly Passes Resolution",
    blurb: "Deccan Chronicle reports the West Bengal Assembly unanimously passed a resolution on December 10 to use \"Paschimbanga\" in all languages, in place of \"West Bengal\" in English and \"Pashchimi Bangal\" in Hindi. It was moved by Shankar Ghosh under Rule 169 and passed after a discussion in the House. The article says the proposal will now go to the Centre for consideration and the necessary constitutional process, so the name has not yet changed.",
    source: "Deccan Chronicle",
    url: "https://www.deccanchronicle.com/amp/nation/west-bengal-to-be-renamed-paschimbanga-assembly-passes-resolution-2012600",
    category: "states",
    lean: "center",
    date: "2026-12-10",
    topic: "paschim-banga"
  }
];
