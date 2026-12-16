/* ==========================================================================
   DATA AND FIGURES (section “Facts and scale”, in informacio.html)
   --------------------------------------------------------------------------
   Each figure is a { … } block, separated by commas. Fields:
     xifra     → the big figure that is seen first ("96 %", "1 in 8"…).
     text      → what exactly it measures: who, where and when. Accepts **bold**
                 and [text](https://…) for links.
     font      → who publishes it and the title of the report.
     any       → year of publication.
     url       → link to the original report (not to a news article).
     verificar → true = the yellow VERIFY label appears. Change it to false
                 once someone on the team has checked it against the original source.
   We only include figures that a second person has checked (2026-12-10).
   If you add a new figure, always include its source, year and link.
   Don't use straight double quotes (") inside the texts: use “ ” instead.
   ========================================================================== */
window.DADES = window.DADES || {};

DADES.xifres = [
  {
    xifra: "98 %",
    text: "of deepfakes, approximately, are pornographic material, according to the European Commission. The European Parliament expects around **8 million** to be shared in 2025, compared with 500,000 in 2023 (this is a projection, not a count).",
    font: "European Parliament (EPRS), “Children and deepfakes”",
    any: "2025",
    url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2025/775855/EPRS_BRI(2025)775855_EN.pdf",
    verificar: false
  },
  {
    xifra: "99 %",
    text: "of the people who appear in pornographic deepfake videos are **women**. The study analysed 95,820 deepfake videos online in 2023 and concluded that 98 % were pornographic. It is a report by a private cybersecurity company, without external scientific review.",
    font: "Security Hero, “2023 State of Deepfakes”",
    any: "2023",
    url: "https://www.securityhero.io/state-of-deepfakes/",
    verificar: false
  },
  {
    xifra: "1 in 8",
    text: "young people aged 13 to 20 in the United States (13 %) personally know someone who has had fake nudes made of them with AI, and **1 in 17** (6 %) say it has happened to them. 84 % believe these images harm the person shown. Online survey of 1,200 young people, carried out in autumn 2024.",
    font: "Thorn, “Deepfake Nudes & Young People”",
    any: "2025",
    url: "https://info.thorn.org/hubfs/Research/Thorn_DeepfakeNudes&YoungPeople_Mar2025.pdf",
    verificar: false
  },
  {
    xifra: "1 in 5",
    text: "young people aged 18 to 21 in Spain (20 %) say that, when they were under 18, someone shared fake nude images of them made with AI without their consent (around 21 % of girls and 18 % of boys). Online survey of 1,008 young people in spring 2025 about their adolescence; the sample is not statistically representative.",
    font: "Save the Children España, “Redes que atrapan” (Networks that trap)",
    any: "2025",
    url: "https://www.savethechildren.es/sites/default/files/2025-07/Redes_que_atrapan.pdf",
    verificar: false
  },
  {
    xifra: "70 %",
    text: "of the victims of digital sexual offences against minors reported in Spain are **girls** (68.6 % in Ministry of the Interior data cited by Save the Children), and these reports have risen by 13 % in two years, from 954 in 2022 to 1,078 in 2024 (this covers all digital sexual offences, not only deepfakes). In a section on the use of AI in offences against minors, the report adds that between 1 January 2025 and 12 February 2026 INCIBE’s 017 helpline received 1,112 enquiries; about 40 % could be criminal and involve serious harm to minors’ sexual freedom.",
    font: "Gobierno de España (La Moncloa), “Informe técnico sobre la posible responsabilidad penal derivada de la generación y difusión de contenidos sexuales y pornografía infantil mediante IA en redes sociales” (technical report on possible criminal liability for generating and sharing sexual content and child sexual abuse material with AI on social media)",
    any: "2026",
    url: "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/presidencia/Documents/2026/170226-informe-delitos-redes-sociales.pdf",
    verificar: false
  },
  {
    xifra: "97 %",
    text: "of the AI-generated child sexual abuse images analysed by the Internet Watch Foundation (United Kingdom) in 2025 showed **girls** (in images not made with AI, the figure was 77 %). That year it found 8,029 realistic AI-generated images and videos of child sexual abuse, 14 % more than the year before.",
    font: "Internet Watch Foundation (IWF), “Annual Data & Insights Report 2025”",
    any: "2026",
    url: "https://www.iwf.org.uk/annual-data-insights-report-2025/executive-summary/",
    verificar: false
  },
  {
    xifra: "1 in 12",
    text: "women in the EU have experienced cyberstalking (repeated online abuse by the same person that causes fear or distress) since the age of 15, according to data collected in eight member states. Among women aged 18 to 24, the figure rises to 23 % ([EIGE, 2026](https://eige.europa.eu/newsroom/news/protecting-women-digital-age-strengthening-eu-action-against-cyber-violence)).",
    font: "European Institute for Gender Equality (EIGE), “Digital violence shadows through every part of a woman’s life”",
    any: "2025",
    url: "https://eige.europa.eu/newsroom/director-corner/digital-violence-shadows-through-every-part-womans-life",
    verificar: false
  },
  {
    xifra: "More than 24 million",
    text: "unique visitors in a single month (September 2023) to 34 websites that create fake intimate images without consent. This measures visits to these websites, not the number of victims.",
    font: "Graphika, “A Revealing Picture”",
    any: "2023",
    url: "https://graphika.com/reports/a-revealing-picture",
    verificar: false
  },
  {
    xifra: "96 %",
    text: "of the 14,678 deepfake videos found online in 2019 were non-consensual pornography, and on the top 5 deepfake pornography websites 100 % of the people shown were **women**. This is an old figure, useful as context: it shows that from the very beginning this technology has been used mainly against women.",
    font: "Deeptrace, “The State of Deepfakes: Landscape, Threats, and Impact” (online copy; the original website no longer exists)",
    any: "2019",
    url: "https://axbom.com/content/files/2023/06/deepfake_report.pdf",
    verificar: false
  }
];
