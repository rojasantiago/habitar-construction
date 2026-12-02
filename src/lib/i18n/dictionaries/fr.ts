import type { Dictionary } from "../types";

/**
 * Tout ce qui est affirmé ici doit être vérifiable.
 *
 * La licence RBQ 5763-1392-01 comprend les sous-catégories d'entrepreneur
 * général 1.2 et 1.3 : le site peut donc dire « entrepreneur général ». Elle ne
 * comprend pas 1.1.1 ni 1.1.2, et l'entreprise n'est pas accréditée GCR : le site
 * n'offre donc aucune construction résidentielle neuve. La construction clé en
 * main est commerciale ; au résidentiel, c'est de la rénovation. La Loi sur la
 * protection du consommateur juge l'impression générale que dégage une page,
 * pas seulement ses mots. C'est la soumission écrite qui fixe la portée exacte
 * de chaque contrat.
 *
 * Les quinze ans appartiennent au fondateur, pas à l'entreprise, et le texte
 * le dit chaque fois. L'entreprise, elle, porte sa date : immatriculée le
 * 30 avril 2018. Aucun témoignage ni aucune adhésion n'est avancé tant
 * qu'il ne peut pas être prouvé.
 */
const fr: Dictionary = {
  meta: {
    titleSuffix: "Habitar Construction",
    defaultDescription:
      "Habitar Construction — entrepreneur général du Grand Montréal : gestion de projet, construction commerciale clé en main, rénovation résidentielle et commerciale. Entreprise familiale depuis 2018, licence RBQ 5763-1392-01.",
  },
  nav: {
    home: "Accueil",
    services: "Services",
    projects: "Réalisations",
    about: "À propos",
    contact: "Contact",
    getQuote: "Soumission gratuite",
  },
  footer: {
    tagline:
      "Entrepreneur général pour vos rénovations résidentielles et vos projets commerciaux, de la première rencontre à la remise des clés.",
    ctaTitle: "Une question sur votre projet ? Parlons-en.",
    servicesTitle: "Services",
    companyTitle: "Entreprise",
    contactTitle: "Contact",
    hours: "Heures d'ouverture",
    hoursValue: "Lun – Ven : 7h00 – 17h00",
    rights: "Tous droits réservés.",
  },
  common: {
    phone: "(514) 655-2458",
    email: "habitar.construction@gmail.com",
    region: "Grand Montréal et environs",
    addressLine: "7146, boulevard Pie-IX, Montréal (Québec) H2A 2G4",
    ctaPrimary: "Demander une soumission",
    ctaSecondary: "Voir nos services",
    readMore: "En savoir plus",
    viewAll: "Voir tous les services",
    rbqLicense: "Licence RBQ : 5763-1392-01",
  },
  home: {
    heroEyebrow: "Entrepreneur général — résidentiel & commercial",
    heroTitle: "Votre projet, livré",
    heroHighlight: "comme promis.",
    heroSubtitle:
      "Un échéancier écrit, une soumission claire dès le départ, et une équipe qui coordonne tous les corps de métier du début à la fin. Vous savez toujours où en est votre chantier.",
    heroCtaPrimary: "Demander une soumission gratuite",
    heroCtaSecondary: "Découvrir nos services",
    heroTrust: "Licence RBQ 5763-1392-01 · Entrepreneur général · Entreprise familiale depuis 2018",
    trustBadges: [
      "Licence RBQ 5763-1392-01",
      "Entrepreneur général",
      "Entreprise familiale depuis 2018",
      "Gestion de projet",
      "Construction commerciale clé en main",
      "Rénovation résidentielle et commerciale",
      "Recommandé de bouche à oreille",
      "Soumission gratuite",
      "Réponse en 24 heures",
    ],
    badgeValue: "2018",
    badgeLabel: "en affaires depuis",
    // Les quatre temps d'un chantier, en mots qu'un propriétaire reconnaît.
    stats: [
      { value: "Terrain", label: "excavation, nivellement et fondation" },
      { value: "Structure", label: "charpente, toiture et ouvrages de béton" },
      { value: "Enveloppe", label: "isolation, revêtement, portes et fenêtres" },
      { value: "Finition", label: "céramique, armoires, comptoirs et retouches" },
    ],
    servicesEyebrow: "Ce que nous offrons",
    servicesTitle: "Des services complets, une seule équipe",
    servicesSubtitle:
      "De la gestion de projet à la construction clé en main, nous coordonnons chaque étape pour vous éviter les maux de tête.",
    whyEyebrow: "Pourquoi Habitar",
    whyTitle: "Un partenaire fiable du premier coup de pelle à la remise des clés",
    whySubtitle:
      "La plupart des chantiers dérapent aux jonctions : entre l'excavateur et le coffreur, entre le couvreur et le finisseur. Comme entrepreneur général, nous coordonnons tous les corps de métier — la jonction cesse d'être votre problème.",
    whyItems: [
      {
        title: "Une entreprise de famille",
        description:
          "Fondée en 2018 et bâtie sans une seule publicité : chaque client est venu par la recommandation d'un autre. C'est exigeant, parce qu'une réputation bâtie comme ça se perd sur un seul chantier bâclé.",
      },
      {
        title: "Une équipe derrière votre projet",
        description:
          "Nos équipes et nos sous-traitants avancent sous une même coordination, et vous avez un interlocuteur qui connaît le dossier au complet. Vous n'arbitrez pas entre corps de métier et vous ne racontez pas votre projet trois fois.",
      },
      {
        title: "Une soumission expliquée",
        description:
          "Une soumission écrite et ferme, que nous prenons le temps de vous expliquer avant que vous signiez. Ce qui est compris et ce qui ne l'est pas est écrit noir sur blanc, et tout ajout passe par un avenant signé avant les travaux — jamais découvert sur la facture finale.",
      },
      {
        title: "Un chantier tenu",
        description:
          "Les lieux sont protégés avant qu'on commence, ramassés en fin de journée, et remis propres à la fin. Vous vivez souvent dans la maison pendant les travaux : on ne l'oublie pas.",
      },
    ],
    processEyebrow: "Notre approche",
    processTitle: "Quatre étapes, sans surprise",
    processSteps: [
      {
        title: "Rencontre",
        description:
          "On visite les lieux, on écoute ce que vous voulez et on note ce qui doit être fait. Sans frais et sans engagement.",
      },
      {
        title: "Soumission",
        description:
          "Une soumission claire, que nous passons avec vous. Nous reprenons chaque élément ensemble — les travaux compris, ceux qui ne le sont pas, l'échéancier — pour qu'il ne reste aucune zone floue.",
      },
      {
        title: "Chantier",
        description:
          "Des rencontres régulières, avec vous comme avec les sous-traitants, gardent tout le monde au même point : ce qui est fait, ce qui s'en vient, et ce qui doit être décidé. Vous n'avez pas à courir après l'information — elle vous arrive.",
      },
      {
        title: "Livraison",
        description:
          "La livraison se fait après votre visite des lieux. Comme des visites sont prévues tout au long du chantier, vous avez vu le travail prendre forme — à la fin, on en refait une, ou plusieurs si vous préférez. On corrige ce qui doit l'être, et le projet vous est livré quand vous en êtes satisfait.",
      },
    ],
    featuredEyebrow: "Réalisations",
    featuredTitle: "Nos chantiers",
    featuredSubtitle: "Un aperçu des projets que nous avons menés.",
    featuredCta: "Voir toutes nos réalisations",
    testimonialsEyebrow: "Témoignages",
    testimonialsTitle: "Ce que disent nos clients",
    // Volontairement vide. La section ne s'affiche pas tant qu'un vrai client
    // n'a pas accepté d'être cité et nommé.
    testimonials: [],
    ctaTitle: "Prêt à démarrer votre projet ?",
    ctaSubtitle:
      "Obtenez une soumission gratuite et sans engagement. Nous répondons à toutes les demandes en moins de 24 heures.",
  },
  services: {
    heroEyebrow: "Nos services",
    heroTitle: "Un entrepreneur général pour chaque étape de votre projet",
    heroSubtitle:
      "Que ce soit pour gérer un projet, construire un local commercial ou rénover, Habitar Construction coordonne tous les corps de métier sous un même toit.",
    list: [
      {
        title: "Gestion de projet",
        description:
          "Nous prenons en main l'échéancier, les permis, les professionnels et les sous-traitants de votre projet, pour qu'il avance sans mauvaise surprise et que vous n'ayez pas à courir après l'information.",
        points: [
          "Planification et estimation",
          "Accompagnement pour les permis municipaux",
          "Coordination des professionnels et des corps de métier",
          "Suivi de l'échéancier et rencontres régulières",
        ],
        imageId: "photo-1503387762-592deb58ef4e",
      },
      {
        title: "Construction commerciale clé en main",
        description:
          "À partir des plans de vos professionnels, nous construisons votre bâtiment ou votre local commercial jusqu'à la remise des clés : un seul contrat, et une équipe qui coordonne tous les corps de métier.",
        points: [
          "Bâtiments commerciaux",
          "Aménagement de locaux commerciaux",
          "Agrandissements",
          "Un seul contrat, une seule équipe du début à la fin",
        ],
        imageId: "photo-1541888946425-d81bb19240f5",
      },
      {
        title: "Rénovation résidentielle et commerciale",
        description:
          "De la modification d'un intérieur jusqu'à la reprise complète à partir de la structure existante. On ajuste l'ampleur des travaux à ce que vous cherchez et à ce que le bâtiment permet.",
        points: [
          "Cuisines, salles de bain et sous-sols",
          "Rénovations majeures et transformations complètes",
          "Réaménagement de locaux commerciaux",
          "Isolation, insonorisation, portes et fenêtres",
        ],
        imageId: "photo-1600607687939-ce8a6c25118c",
      },
    ],
    ctaTitle: "Un projet en tête ?",
    ctaSubtitle:
      "Parlons-en. Nous évaluons votre projet et vous proposons une solution adaptée à votre budget.",
  },
  projects: {
    heroEyebrow: "Nos réalisations",
    heroTitle: "Nos chantiers",
    heroSubtitle:
      "Quelques chantiers que nous avons menés. Nous en ajoutons au fur et à mesure — la photo passe souvent après le travail.",
    filterAll: "Tous",
    // Uniquement nos propres photos de chantier. Aucune image de banque ici.
    items: [
      {
        title: "Salle de bain refaite au complet",
        category: "Rénovation",
        location: "Montréal",
        description:
          "Démolition complète, nouvelle douche en verre avec fond de galets, murs et plancher en céramique, vanité et ventilation. La pièce a été reprise du plancher au plafond.",
        beforeImageId: "/realisations/salle-de-bain-avant.jpg",
        imageId: "/realisations/salle-de-bain-apres.jpg",
      },
      {
        title: "Planchers d'un immeuble résidentiel",
        category: "Rénovation",
        location: "Île-des-Sœurs, Montréal",
        description:
          "Céramique grand format posée en chevron dans les corridors, avec bordures et motifs en losange sur mesure. Un patron comme celui-là ne pardonne aucune coupe approximative.",
        imageId: "/realisations/planchers-ids-1.jpg",
      },
      {
        title: "Prolongement d'une entrée de sous-sol",
        category: "Structure",
        location: "Montréal",
        description:
          "Excavation le long de la fondation existante, coffrage et coulée de nouveaux murs de béton, étanchéité, puis dalle. Le genre de travaux qu'on ne voit plus une fois le terrain remblayé.",
        imageId: "/realisations/sous-sol-1.jpg",
      },
    ],
    beforeLabel: "Avant",
    afterLabel: "Après",
    emptyTitle: "Peu de photos, beaucoup de chantiers",
    emptyBody:
      "Habitar s'est bâtie par le bouche-à-oreille. Pendant des années, notre énergie est allée au résultat et à la satisfaction du client plutôt qu'à notre propre vitrine — nous avons donc accumulé les chantiers terminés bien plus vite que les photos. Nous rattrapons ce retard et cette page se remplira. D'ici là, appelez-nous : nous vous parlerons volontiers de projets comparables au vôtre.",
    ctaTitle: "Votre projet pourrait être le prochain",
    ctaSubtitle: "Discutons de votre vision et voyons comment nous pouvons la concrétiser.",
  },
  about: {
    heroEyebrow: "À propos",
    heroTitle: "Une entreprise de famille",
    heroSubtitle:
      "Fondée en 2018 par un homme de métier, bâtie sans une seule publicité, et reprise aujourd'hui par la génération suivante — avec le même monde et les mêmes exigences.",
    storyTitle: "Notre histoire",
    storyParagraphs: [
      "Habitar Construction est une entreprise familiale. Elle a été bâtie par un homme de métier qui cumule plus de quinze ans de chantier et qui, pendant des années, a tout fait lui-même : l'estimation, le travail, le suivi des clients.",
      "L'entreprise est immatriculée depuis avril 2018 et n'a jamais fait de publicité. Chaque nouveau client est venu par la recommandation d'un ancien, ce qui reste la seule forme de marketing qui ne s'achète pas. Notre énergie est allée au résultat et à la satisfaction du client plutôt qu'à notre propre vitrine — c'est pour ça que nous avons plus de chantiers derrière nous que de photos.",
      "Aujourd'hui, la relève est arrivée. La direction des chantiers est passée à un chargé de projet en construction, formé sur de grands chantiers montréalais ; le fondateur reste en retrait, pour conseiller. C'est ce qui permet à Habitar d'agir comme entrepreneur général et de prendre des projets plus ambitieux qu'avant, avec la même exigence sur le travail.",
      "Ce qu'un chargé de projet apporte, c'est la tenue du chantier : un échéancier écrit, des rencontres régulières avec vous et avec les sous-traitants, et des corps de métier qui avancent sous une même coordination.",
      "L'entreprise est constituée sous le nom de 9377-7720 Québec inc. et détient la licence RBQ 5763-1392-01, qui comprend les sous-catégories d'entrepreneur général.",
    ],
    badgeValue: "2018",
    badgeLabel: "en affaires depuis",
    licenceEyebrow: "Vérifiable",
    licenceTitle: "Notre licence",
    licenceSubtitle:
      "Une entreprise de construction doit être licenciée par la Régie du bâtiment du Québec. Notre licence comprend les sous-catégories d'entrepreneur général. Voici notre numéro — il est public, et rien ne vous empêche de le vérifier avant de nous confier quoi que ce soit.",
    licenceNote:
      "Vérifiez-le au registre des détenteurs de licence de la Régie du bâtiment du Québec. Nous sommes aussi immatriculés au Registraire des entreprises sous le numéro 1173640773, depuis le 30 avril 2018.",
    licenceItems: [],
    valuesTitle: "Nos valeurs",
    values: [
      {
        title: "Dire ce qui est",
        description:
          "Une estimation honnête, même quand le chiffre déplaît. Un imprévu discuté avec vous avant d'aller plus loin, pas découvert sur la facture finale.",
      },
      {
        title: "Écrire ce qu'on dit",
        description:
          "Le prix, l'échéancier et la portée des travaux sont écrits avant de commencer. Tout changement passe par un avenant signé.",
      },
      {
        title: "Faire les jonctions",
        description:
          "Ce qui coûte cher au client, c'est ce qui tombe entre deux corps de métier. Comme entrepreneur général, nous coordonnons les deux côtés de chaque jonction, pour que ce vide n'existe pas.",
      },
      {
        title: "Rester joignable",
        description:
          "Une équipe qui connaît votre dossier au complet. Vous ne racontez pas votre projet deux fois.",
      },
    ],
    statsTitle: "Les quatre temps d'un chantier",
    stats: [
      { value: "Terrain", label: "excavation, nivellement et fondation" },
      { value: "Structure", label: "charpente, toiture et ouvrages de béton" },
      { value: "Enveloppe", label: "isolation, revêtement, portes et fenêtres" },
      { value: "Finition", label: "céramique, armoires, comptoirs et retouches" },
    ],
    ctaTitle: "Envie de travailler avec nous ?",
    ctaSubtitle: "Contactez-nous pour discuter de votre prochain projet.",
  },
  contact: {
    heroEyebrow: "Contactez-nous",
    heroTitle: "Parlons de votre projet",
    heroSubtitle:
      "Remplissez le formulaire ci-dessous ou contactez-nous directement. Nous répondons à toutes les demandes en moins de 24 heures.",
    formTitle: "Demande de soumission",
    formFields: {
      name: "Nom complet",
      email: "Courriel",
      phone: "Téléphone",
      projectType: "Type de projet",
      message: "Décrivez votre projet",
      submit: "Envoyer la demande",
      submitting: "Ouverture de votre messagerie...",
      success:
        "Votre logiciel de courriel s'ouvre avec votre demande déjà rédigée — il ne vous reste qu'à l'envoyer.",
      successHint: "Rien ne s'est ouvert ? Écrivez-nous ou appelez-nous directement :",
      emailSubject: "Demande de soumission — Habitar Construction",
    },
    projectTypes: [
      "Gestion de projet",
      "Construction commerciale clé en main",
      "Aménagement de local commercial",
      "Rénovation résidentielle",
      "Rénovation commerciale",
      "Agrandissement",
      "Autre",
    ],
    infoTitle: "Nos coordonnées",
    infoPhone: "Téléphone",
    infoEmail: "Courriel",
    infoRegion: "Région desservie",
    infoHours: "Heures d'ouverture",
  },
};

export default fr;
