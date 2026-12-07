export const locales = ["en", "fr", "es", "sk", "de"] as const;
export type Locale = (typeof locales)[number];

type Dictionary = {
  editLink: string;
  feedback: string;
  lastUpdated: string;
  searchPlaceholder: string;
  searchLoading: string;
  searchEmpty: string;
  themeSwitch: { light: string; dark: string; system: string };
  tocTitle: string;
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    editLink: "Edit this page on GitHub →",
    feedback: "Give us feedback →",
    lastUpdated: "Last updated on",
    searchPlaceholder: "Search...",
    searchLoading: "Loading...",
    searchEmpty: "No results found.",
    themeSwitch: { light: "Light", dark: "Dark", system: "System" },
    tocTitle: "On this page",
  },
  fr: {
    editLink: "Editer cette page sur GitHub →",
    feedback: "Donnez-nous votre avis →",
    lastUpdated: "Dernière mise à jour le",
    searchPlaceholder: "Rechercher...",
    searchLoading: "En cours de chargement...",
    searchEmpty: "Aucun résultat.",
    themeSwitch: { light: "Clair", dark: "Sombre", system: "Système" },
    tocTitle: "Sur cette page",
  },
  es: {
    editLink: "Editar esta página en GitHub →",
    feedback: "Danos tu opinión →",
    lastUpdated: "Última actualización el",
    searchPlaceholder: "Buscar...",
    searchLoading: "Cargando...",
    searchEmpty: "Sin resultados.",
    themeSwitch: { light: "Light", dark: "Dark", system: "System" },
    tocTitle: "En esta página",
  },
  sk: {
    editLink: "Upraviť stránku cez GitHub →",
    feedback: "Zanechať spätnú väzbu →",
    lastUpdated: "Naposledy upravené",
    searchPlaceholder: "Hľadať...",
    searchLoading: "Načítava sa...",
    searchEmpty: "Nenašli sa žiadne výsledky.",
    themeSwitch: { light: "Svetlý motív", dark: "Tmavý motív", system: "Systémové nastavenie" },
    tocTitle: "Na tejto stránke",
  },
  de: {
    editLink: "Bearbeite diese Seite auf GitHub →",
    feedback: "Gib uns Feedback →",
    lastUpdated: "Letzte Änderung am",
    searchPlaceholder: "Suche...",
    searchLoading: "Lädt...",
    searchEmpty: "Keine Ergebnisse gefunden.",
    themeSwitch: { light: "Hell", dark: "Dunkel", system: "System" },
    tocTitle: "Auf dieser Seite",
  },
};

export function getDictionary(lang: string): Dictionary {
  return dictionaries[(locales as readonly string[]).includes(lang) ? (lang as Locale) : "en"];
}
