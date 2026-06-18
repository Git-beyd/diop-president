import type { Locale } from "@/content/locale";

type ClosingContent = {
  portraitAlt: string;
  lead: string;
  body: string;
  statLabel: [string, string];
  dateLine: string; // {date} and {place} get interpolated in the component
};

export const closingContent: Record<Locale, ClosingContent> = {
  fr: {
    portraitAlt: "Yakhya Diop en costume",
    lead: "L’Afrique du kickboxing choisira son heure.",
    body: "Une candidature de service, des indicateurs publics, une reddition de comptes trimestrielle. Développer les cinquante-quatre fédérations. Élever notre sport au rang que l’Afrique mérite.",
    statLabel: ["Fédérations africaines", "qui nous soutiennent déjà"],
    dateLine: "Le {date}, à {place}.",
  },
  en: {
    portraitAlt: "Yakhya Diop in a suit",
    lead: "African kickboxing will choose its moment.",
    body: "A candidacy of service, public indicators, quarterly accountability. Developing the fifty-four federations. Raising our sport to the standing Africa deserves.",
    statLabel: ["African federations", "already backing us"],
    dateLine: "On {date}, in {place}.",
  },
};
