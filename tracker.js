// ============================================================
// TRACKER DATA — edit by hand as things change
// ============================================================
const TRACKER = {
  updated: "12 Dec 2026",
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
    GA:{n:"Goa",s:"scheduled",d:"11 Dec",note:"Was scheduled for 11 Dec. We could not find the result yet."}, HR:{n:"Haryana",s:"ratified",d:"11 Dec",note:"49 for, 38 against. Congress and INLD MLA Arjun Chautala voted no."}, NL:{n:"Nagaland",s:"scheduled",d:"12 Dec",note:"Assembly discussion scheduled for 12 Dec."},
    RJ:{n:"Rajasthan",s:"ratified",d:"11 Dec",note:"Voice vote after more than nine hours of debate."}, SK:{n:"Sikkim",s:"ratified",d:"11 Dec",note:"Adopted unanimously in the 32-member House."},
    TR:{n:"Tripura",s:"ratified",d:"11 Dec",note:"Resolution moved by CM Manik Saha."}, UP:{n:"Uttar Pradesh",s:"scheduled",d:"11 Dec",note:"Was scheduled for 11 Dec. We could not find the result yet."},
    KL:{n:"Kerala",s:"rejected",d:"",note:"Assembly rejected the resolution. Backed by both the UDF and the LDF."},
    TN:{n:"Tamil Nadu",s:"undecided",d:"",note:"No special session proposed. TVK government has not announced a stand, DMK backed the Bills after two written assurances."},
    HP:{n:"Himachal Pradesh",s:"unknown"}, JH:{n:"Jharkhand",s:"unknown"}, KA:{n:"Karnataka",s:"unknown"}, PB:{n:"Punjab",s:"unknown"}, TG:{n:"Telangana",s:"unknown"}
  },
  // tile-grid positions [col,row]
  grid:{HP:[3,0],UK:[4,0],PB:[2,1],HR:[3,1],UP:[4,1],BR:[5,1],SK:[6,1],AR:[8,1],
        RJ:[2,2],MP:[3,2],CG:[4,2],JH:[5,2],WB:[6,2],AS:[7,2],NL:[8,2],
        GJ:[1,3],MH:[3,3],OD:[5,3],ME:[7,3],MN:[8,3],
        GA:[2,4],KA:[3,4],TG:[4,4],AP:[5,4],TR:[7,4],MZ:[8,4],KL:[3,5],TN:[4,5]},
  assent: "As of 11 December reports, President Droupadi Murmu had not yet given assent. The Centre can forward the bill to her now. After she signs it, a Delimitation Commission will be set up. Delhi also voted to ratify on 11 Dec, but as a Union Territory it does not count.",
  watch: [
    {title:"Winter Session of Parliament", date:"2026-12-21", end:"2026-12-30", note:"Runs 21 to 30 December."},
    {title:"Supreme Court: CEC and Election Commissioners appointment law", date:"2027-01-19", note:"A five-judge bench is hearing the challenge to the 2023 law. Notice was also issued on a plea against CEC Gyanesh Kumar's appointment."},
    {title:"Foreign Secretary changes", date:"2026-12-30", note:"Pavan Kapoor takes over from Vikram Misri."}
  ]
};
