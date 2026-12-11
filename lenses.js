// ============================================================
// LENSES — one event, many voices. Add a new object to LENSES to add a story.
// kind "outlet" => has a lean (left/center/right/state-run). kind "actor" => a party/government/state.
// Keep "line" descriptive of what the source actually published. Don't put words in anyone's mouth.
// ============================================================
const LENSES = [
 {
  id: "delimitation",
  title: "The delimitation and women's reservation amendment",
  date: "2026-12-10",
  summary: "Parliament passed the Constitution (132nd) Amendment, which expands the Lok Sabha, reserves seats for women and freezes each state's share of seats. States then had to ratify it. Here is how different voices describe the same moment.",
  agree: [
    "Parliament passed it: Lok Sabha 363 to 166 on 1 December, Rajya Sabha with 177 votes in favour on 3 December.",
    "The Lok Sabha cap rises to 850 seats, 33% are reserved for women, the 2011 Census is the base, and each state's share is frozen until 2051.",
    "At least 14 of 28 states had to ratify, and the 14th (West Bengal) did so on 10 December."
  ],
  split: [
    {q: "Does the freeze protect the south?", a: "The Home Minister said in April that delimitation would benefit southern states and shared a state-wise seat breakdown. Others, such as Hans India's opinion headline, argue South India 'remains a minority forever'."},
    {q: "Was the ratification a rush or an orderly next step?", a: "The National Herald's headline says NDA states 'rush' to ratify. Swarajya's says the amendment 'moves to the next stage as states fast-track' sessions. The Wire's says it happened 'amid opposition protests'."},
    {q: "Where should the states stand?", a: "Kerala rejected it, backed by both the UDF and the LDF. The DMK backed the Bills after two written assurances. Tamil Nadu's TVK government has not announced a stand."}
  ],
  voices: [
    {kind:"outlet", lean:"left", source:"The Wire", line:"Headline: 'Amid opposition protests, five BJP-ruled states ratify delimitation bill'. It frames the vote as happening over opposition objections.", url:"https://thewire.in/politics/amid-opposition-protests-five-bjp-ruled-states-ratify-delimitation-bill"},
    {kind:"outlet", lean:"left", source:"National Herald", line:"Headline: 'Five NDA states rush to ratify women's quota Bill linked to delimitation'. The word 'rush' and the 'linked to' wording set its tone.", url:"https://www.nationalheraldindia.com/politics/five-nda-states-ratify-womens-reservation-delimitation-bill"},
    {kind:"outlet", lean:"left", source:"Countercurrents", line:"Runs a piece asking 'What happens to South India if…' and whether South India is being silenced in Parliament.", url:"https://countercurrents.org/2026/12/delimitation-and-the-politics-of-power-is-south-india-being-silenced-in-parliament/"},
    {kind:"outlet", lean:"center", source:"The Tribune", line:"Headline: 'Delimitation Bill clears 14-state ratification test'. Reports Kerala as the only state to reject it and Gujarat and Odisha walkouts.", url:"https://www.tribuneindia.com/news/india/delimitation-bill-clears-14-state-ratification-test/"},
    {kind:"outlet", lean:"center", source:"Hans India", line:"Opinion headline: 'Delimitation: South India remains a minority forever'.", url:"https://www.thehansindia.com"},
    {kind:"outlet", lean:"center", source:"DT Next", line:"Headline: 'NDA states sprint; Tamil Nadu says no word from Centre'. Focuses on the state with no official communication yet.", url:"https://www.dtnext.in/news/tamilnadu/delimitation-bill-nda-states-sprint-tamil-nadu-says-no-word-from-centre"},
    {kind:"outlet", lean:"right", source:"Organiser", line:"Opinion headline: 'Delimitation and the Renewal of India's Representative Democracy'. It frames the package as renewal.", url:"https://organiser.org"},
    {kind:"outlet", lean:"right", source:"Swarajya", line:"Headline: the amendment 'moves to next stage as states fast-track assembly sessions for ratification'. A procedural, forward-moving framing.", url:"https://swarajyamag.com/politics/constitutional-amendment-enabling-delimitation-womens-quota-moves-to-next-stage-as-states-fast-track-assembly-sessions-for-ratification"},
    {kind:"actor", voice:"The government", source:"India TV, 16 April", line:"Amit Shah said delimitation will benefit southern states and shared a state-wise seat breakdown (the earlier 131st Amendment attempt, which failed 298 to 230).", url:"https://www.indiatvnews.com/news/india/amit-shah-says-delimitation-will-benefit-southern-states-shares-state-wise-seat-breakdown-amid-debate-on-women-reservation-bill-latest-updates-2026-04-16-1037781"},
    {kind:"actor", voice:"Kerala", source:"The Tribune", line:"The Assembly rejected the resolution. The ruling UDF and the opposition LDF both backed rejection.", url:"https://www.tribuneindia.com/news/india/delimitation-bill-clears-14-state-ratification-test/"},
    {kind:"actor", voice:"Opposition in BJP-ruled states", source:"ETV Bharat", line:"In Gujarat AAP opposed and Congress MLAs walked out. In Odisha Congress walked out and the BJD was absent.", url:"https://www.etvbharat.com/en/bharat/10-states-ratify-constitution-amendment-bill-gujarat-holds-special-session-chhattisgarh-passes-it-enn26121001212"},
    {kind:"actor", voice:"Tamil Nadu parties", source:"DT Next", line:"DMK leader MK Stalin said his party backed the Bills after securing two written assurances. The TVK government has not announced a decision.", url:"https://www.dtnext.in/news/tamilnadu/delimitation-bill-nda-states-sprint-tamil-nadu-says-no-word-from-centre"}
  ]
 }
];
