/*
  Fotografiile de la ședința foto. Fișierele stau în public/foto/, deja micșorate și fără date ascunse
  (aparat, dată, loc). Depozitul e public: aici nu se pun originalele și nici poze cu copii fără acord scris.

  Cu src: null, în locul pozei apare un panou cu caleidoscopul.
  „mobil” e o variantă separată pentru telefon, dacă e nevoie.
*/
export type Fotografie = {
  src: string | null;
  mobil?: string | null;
  alt: string;
  /** zona care rămâne în cadru la decupare, ex. "50% 30%" */
  focus?: string;
};

export type NumeFotografie =
  | "intampinare"
  | "acasaDespre"
  | "portret"
  | "laBirou"
  | "copii"
  | "adulti"
  | "examene"
  | "biblioteca"
  | "povestiAudio";

export const fotografii: Record<NumeFotografie, Fotografie> = {
  // Acasă, în cercul din mijlocul caleidoscopului
  intampinare: {
    src: "/foto/adriana-bazavan-acasa-intre-carti.jpg",
    alt: "Adriana Băzăvan zâmbind, acasă, între cărți, cu un colier din mărgele colorate",
    focus: "50% 30%",
  },
  // Acasă, secțiunea „Sunt Adriana”
  acasaDespre: {
    src: "/foto/adriana-bazavan-english-teacher.jpg",
    alt: "Adriana Băzăvan, English Teacher, într-o cămașă turcoaz, zâmbind",
  },
  // Despre mine
  portret: {
    src: "/foto/adriana-bazavan-portret.jpg",
    alt: "Portretul Adrianei Băzăvan, într-o cămașă albă, lângă fereastră",
    focus: "50% 10%",
  },
  // Cum lucrez
  laBirou: {
    src: "/foto/adriana-bazavan-la-birou.jpg",
    alt: "Adriana Băzăvan la birou, cu laptopul, cărți și jocuri în engleză",
  },
  copii: {
    src: "/foto/poveste-cu-cartonase-in-engleza.jpg",
    alt: "Mâinile Adrianei pe cartonașele numerotate ale unui joc de povestit în engleză",
  },
  adulti: {
    src: "/foto/cartonase-de-conversatie-in-engleza.jpg",
    alt: "Adriana Băzăvan ținând un evantai de cartonașe cu întrebări de conversație în engleză",
    focus: "50% 10%",
  },
  examene: {
    src: "/foto/adriana-bazavan-dictionar-de-engleza.jpg",
    alt: "Adriana Băzăvan cu un dicționar de engleză în brațe, în fața bibliotecii",
    focus: "50% 12%",
  },
  biblioteca: {
    src: "/foto/adriana-bazavan-citind.jpg",
    alt: "Adriana Băzăvan într-un fotoliu, cu o carte de engleză deschisă",
    focus: "50% 28%",
  },
  povestiAudio: {
    src: "/foto/adriana-bazavan-povesti-audio.jpg",
    alt: "Adriana Băzăvan cu căștile pe urechi, gata de o poveste",
    focus: "50% 24%",
  },
};
