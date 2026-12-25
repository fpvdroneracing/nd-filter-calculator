// Generated from fpvdrone.racing site data by the maintainer. Do not edit by hand.
export type Locale = "en" | "ro";
export const TEXTS = {
  "slug": "nd-filter-calculator",
  "url": {
    "en": "https://fpvdrone.racing/tools/nd-filter-calculator",
    "ro": "https://fpvdrone.racing/ro/tools/nd-filter-calculator"
  },
  "sources": [
    {
      "label": "Exposure value (Wikipedia, after ANSI PH2.7)",
      "url": "https://en.wikipedia.org/wiki/Exposure_value"
    },
    {
      "label": "Neutral-density filter (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Neutral-density_filter"
    },
    {
      "label": "B&H: A guide to neutral density filters",
      "url": "https://www.bhphotovideo.com/explora/photography/hands-on-review/a-guide-to-neutral-density-filters"
    },
    {
      "label": "Shutter angle and the 180-degree rule",
      "url": "https://www.dfirentals.com/news/what-is-shutter-angle-180-degree-rule"
    }
  ],
  "en": {
    "title": "ND Filter Calculator for Drone Video",
    "intro": "Pick your frame rate, then either the shutter speed your drone shows without a filter or the light conditions with aperture and ISO. The calculator returns the shutter speed for the 180° rule, how many stops of light to remove and the closest standard ND filter.",
    "howItWorks": [
      "The 180° rule sets the shutter time to half the frame interval: 1/(2 × frame rate), so 30 fps means 1/60 s. This gives the natural motion blur people expect from video.",
      "Each ND stop halves the light. An NDx filter lets through 1/x of the light, so it removes log2(x) stops: ND8 removes 3 stops, ND64 removes 6.",
      "The stops needed are log2(target shutter time ÷ shutter time without a filter). When you choose light conditions instead of a measured shutter, the calculator estimates the shutter from the exposure value: t = N² ÷ 2^(EV100 + log2(ISO/100))."
    ],
    "factorsTitle": "Real results can differ. They depend on:",
    "factors": [
      "Light changing during the shoot: clouds, sun height, and reflections from snow, water or sand.",
      "Your camera's metering, exposure mode, ISO and aperture; auto ISO can change the result.",
      "The real density of the filter, which can differ from its nominal value, especially with variable ND filters.",
      "Filter quality: colour cast, vignetting and loss of sharpness are not modelled here.",
      "Your camera's limits: lowest ISO, fixed or limited aperture and the shutter range of your drone.",
      "Creative choice: fast FPV or sports shots sometimes look better with a faster shutter than the 180° rule.",
      "Rounding: filters come in whole steps, so the closest filter is rarely an exact match."
    ],
    "disclaimer": "This calculator gives an estimate for planning only. Always check exposure on the drone's screen (histogram, zebras) before you record. fpvdrone.racing accepts no liability for decisions or results based on these numbers."
  },
  "ro": {
    "title": "Calculator filtru ND pentru filmare cu drona",
    "intro": "Alege cadența, apoi fie viteza obturatorului pe care o arată drona fără filtru, fie condițiile de lumină cu diafragma și ISO. Calculatorul îți dă viteza obturatorului pentru regula de 180°, câte trepte de lumină trebuie reduse și cel mai apropiat filtru ND standard.",
    "howItWorks": [
      "Regula de 180° stabilește timpul de expunere la jumătate din intervalul dintre cadre: 1/(2 × cadența), deci 30 fps înseamnă 1/60 s. Așa obții neclaritatea naturală de mișcare la care se așteaptă privitorul.",
      "Fiecare treaptă ND înjumătățește lumina. Un filtru NDx lasă să treacă 1/x din lumină, deci reduce log2(x) trepte: ND8 reduce 3 trepte, ND64 reduce 6.",
      "Treptele necesare sunt log2(timpul țintă ÷ timpul fără filtru). Dacă alegi condițiile de lumină în loc de un timp măsurat, calculatorul estimează timpul din valoarea de expunere: t = N² ÷ 2^(EV100 + log2(ISO/100))."
    ],
    "factorsTitle": "Rezultatele reale pot diferi. Ele depind de:",
    "factors": [
      "Lumina care se schimbă în timpul filmării: nori, înălțimea soarelui, reflexii din zăpadă, apă sau nisip.",
      "Măsurarea expunerii pe camera ta, modul de expunere, ISO și diafragma; ISO automat poate schimba rezultatul.",
      "Densitatea reală a filtrului, care poate diferi de cea nominală, mai ales la filtrele ND variabile.",
      "Calitatea filtrului: dominanta de culoare, vignetarea și pierderea clarității nu sunt modelate aici.",
      "Limitele camerei: ISO minim, diafragma fixă sau limitată și plaja de timpi de expunere a dronei tale.",
      "Alegerea creativă: cadrele FPV rapide sau sportive arată uneori mai bine cu un timp mai scurt decât regula de 180°.",
      "Rotunjirea: filtrele vin în trepte întregi, așa că cel mai apropiat filtru rar se potrivește exact."
    ],
    "disclaimer": "Calculatorul oferă o estimare doar pentru planificare. Verifică întotdeauna expunerea pe ecranul dronei (histogramă, zebra) înainte să înregistrezi. fpvdrone.racing nu își asumă răspunderea pentru decizii sau rezultate bazate pe aceste cifre."
  }
} as const;
