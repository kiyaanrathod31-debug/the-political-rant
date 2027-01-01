// ============================================================
// TRACKER DATA — edit by hand as things change
// ============================================================
const TRACKER = {
  updated: "1 Jan 2027",
  needed: 14,
  states: {
    // status: ratified | scheduled | rejected | undecided | unknown
    AP:{n:"Andhra Pradesh",s:"ratified",d:"7 Dec"}, AS:{n:"Assam",s:"ratified",d:"7 Dec"}, BR:{n:"Bihar",s:"ratified",d:"7 Dec"},
    MP:{n:"Madhya Pradesh",s:"ratified",d:"7 Dec"}, MH:{n:"Maharashtra",s:"ratified",d:"7 Dec"}, MN:{n:"Manipur",s:"ratified",d:"7 Dec"},
    ME:{n:"Meghalaya",s:"ratified",d:"9 Dec"}, AR:{n:"Arunachal Pradesh",s:"ratified",d:"9 Dec"}, MZ:{n:"Mizoram",s:"ratified",d:"9 Dec"},
    OD:{n:"Odisha",s:"ratified",d:"10 Dec",note:"Voice vote. Congress walked out, BJD sat in protest outside."},
    GJ:{n:"Gujarat",s:"ratified",d:"10 Dec",note:"AAP opposed, Congress MLAs walked out."},
    CG:{n:"Chhattisgarh",s:"ratified",d:"10 Dec",note:"After about 13 hours of debate, 51 for and 36 against."},
    UK:{n:"Uttarakhand",s:"ratified",d:"10 Dec",note:"Voice vote."},
    WB:{n:"West Bengal",s:"ratified",d:"10 Dec",note:"The 14th state, which crossed the threshold."},
    GA:{n:"Goa",s:"ratified",d:"11 Dec",note:"Approved late on 11 Dec amid opposition protests."}, HR:{n:"Haryana",s:"ratified",d:"11 Dec",note:"49 for, 38 against. Congress and INLD MLA Arjun Chautala voted no."}, NL:{n:"Nagaland",s:"ratified",d:"12 Dec",note:"Voice vote. The state still wants three Lok Sabha seats; a Friday referral to a Select Committee was reported differently by different outlets."},
    RJ:{n:"Rajasthan",s:"ratified",d:"11 Dec",note:"Voice vote after more than nine hours of debate."}, SK:{n:"Sikkim",s:"ratified",d:"11 Dec",note:"Adopted unanimously in the 32-member House."},
    TR:{n:"Tripura",s:"ratified",d:"11 Dec",note:"Resolution moved by CM Manik Saha."}, UP:{n:"Uttar Pradesh",s:"ratified",d:"12 Dec",note:"Voice vote after an SP walkout. SP MLA Swami Omvesh voted in favour."},
    KL:{n:"Kerala",s:"rejected",d:"",note:"Assembly rejected the resolution. Backed by both the UDF and the LDF."},
    TN:{n:"Tamil Nadu",s:"undecided",d:"",note:"No special session proposed. TVK government has not announced a stand, DMK backed the Bills after two written assurances."},
    HP:{n:"Himachal Pradesh",s:"unknown"}, JH:{n:"Jharkhand",s:"rejected",d:"22 Dec",note:"UNI reports the Assembly passed a resolution against the 132nd Amendment Bill on 22 December after a special discussion on delimitation; Amar Ujala reports the ratification proposal was rejected by voice vote, with the BJP calling it a black chapter and the JMM defending it. Reports word the outcome differently and neither describes a legal effect on the law."}, KA:{n:"Karnataka",s:"rejected",d:"22 Dec",note:"The Assembly adopted a resolution rejecting the constitutional amendments on 22 December, moved by CM Shivakumar, amid BJP protests, Deccan Herald reports; the Legislative Council also adopted it. The report does not describe any legal effect on the law, and BJP leader R Ashoka argued a state cannot reject a central law already in force."}, PB:{n:"Punjab",s:"unknown"}, TG:{n:"Telangana",s:"rejected",d:"30 Dec",note:"Telangana Today and The Hans India report the Assembly adopted a resolution on 30 December, moved by CM Revanth Reddy, rejecting the 132nd Amendment, by voice vote. BRS and BJP members protested. Both reports say the law had already received assent and been notified and do not describe any legal effect. On 22 December Revanth Reddy had said no discussion was needed in the House."}
  },
  // tile-grid positions [col,row]
  grid:{HP:[3,0],UK:[4,0],PB:[2,1],HR:[3,1],UP:[4,1],BR:[5,1],SK:[6,1],AR:[8,1],
        RJ:[2,2],MP:[3,2],CG:[4,2],JH:[5,2],WB:[6,2],AS:[7,2],NL:[8,2],
        GJ:[1,3],MH:[3,3],OD:[5,3],ME:[7,3],MN:[8,3],
        GA:[2,4],KA:[3,4],TG:[4,4],AP:[5,4],TR:[7,4],MZ:[8,4],KL:[3,5],TN:[4,5]},
  assent: "President Droupadi Murmu gave assent on 12 December and the Centre issued the gazette notification the same day, IANS reports. The Law Ministry notified the Delimitation Commission on 30 December, headed by retired Supreme Court judge Satish Chandra Sharma with CEC Gyanesh Kumar as a member, with a two-year tenure, LiveLaw reports. Delhi voted to ratify on 11 Dec and Puducherry on 16 Dec, but as Union Territories neither counts.",
  watch: [
    {title:"Delimitation Commission constituted", date:"2026-12-30", note:"LiveLaw reports the Law Ministry notified a Commission under the Delimitation Act, 2026 with Justice Satish Chandra Sharma as chairperson; The Hans India reports he formally took charge at Nirvachan Sadan on 31 December; The Wire reports opposition parties criticised the composition, which are their claims."},
        {title:"Telangana Assembly winter session", date:"2026-12-21", end:"2026-12-30", note:"The Assembly adopted a resolution rejecting the delimitation amendment on 30 December, Telangana Today and The Hans India report; neither describes any legal effect on the law."},
    {title:"Winter Session of Parliament", date:"2026-12-21", end:"2026-12-30", note:"Ran 21 to 30 December. The Hawk (PTI) reports the Lok Sabha was adjourned sine die on 30 December, with Speaker Om Birla citing over 141 per cent productivity and seven Bills passed."},
    {title:"Parliament debate on tribal issues", date:"2026-12-28", end:"2026-12-29", note:"Deccan Herald reported, citing government sources, that the Lok Sabha would discuss tribal unrest on 28 December and the Rajya Sabha on 29 December. The Lok Sabha debate took place on 28 December; IANS reports the Rajya Sabha was scheduled to take up a short-duration discussion on 29 December, with the BJP issuing a three-line whip to its members."},
    {title:"Supreme Court: CEC and Election Commissioners appointment law", date:"2027-01-19", note:"A five-judge bench is hearing the challenge to the 2023 law."},
    {title:"Supreme Court: challenge to the delimitation amendment", date:"2027-01-06", note:"Deccan Herald reported on 15 December that a bench led by CJI Surya Kant agreed to hear a petition by Priyanka Dwivedi challenging the amendment that raises the Lok Sabha to 850 seats and the Delimitation Act, 2026, and listed it for 6 January 2027. The petitioner argues it violates the basic structure; Justice Joymalya Bagchi said the Court is not a third chamber of Parliament."},
    {title:"Foreign Secretary changes", date:"2026-12-30", note:"The Tribune, citing ANI and the MEA, reports Pavan Kapoor assumed charge on 30 December, succeeding Vikram Misri, with his service extended to 29 December 2028."}
  ]
};
