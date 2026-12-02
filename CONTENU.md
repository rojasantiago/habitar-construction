# Règles de contenu — à lire avant de toucher au texte du site

Ce fichier n'est pas une préférence de style. Chaque règle vient d'une
contrainte légale ou d'une décision du propriétaire, et les enfreindre
exposerait l'entreprise. Tout le texte visible vit dans
`src/lib/i18n/dictionaries/fr.ts` et `en.ts` — les deux doivent rester en
miroir.

## L'entreprise, en fait vérifiables

- **Habitar Construction** = 9377-7720 Québec inc., immatriculée le
  **30 avril 2018** (NEQ 1173640773). Autres noms au registre : Construction
  Habitar, Construction Marcelino.
- **Licence RBQ 5763-1392-01**, valide (registre vérifié le 1er décembre 2026) :
  - catégorie **entrepreneur général** : 1.2 Petits bâtiments,
    1.3 Bâtiments de tout genre ;
  - catégorie *entrepreneur spécialisé*, 14 sous-catégories : excavation et
    terrassement, travaux d'emplacement, petits ouvrages de béton, maçonnerie
    non structurale / marbre / céramique, ouvrages métalliques, charpentes de
    bois, travaux de bois et plastique, isolation-étanchéité-couvertures-
    revêtement extérieur, portes et fenêtres, travaux de finition, équipements
    et produits spéciaux, armoires et comptoirs usinés, installations
    spéciales ou préfabriquées, intercommunication-téléphonie-surveillance.
- La licence **ne comprend pas 1.1.1 ni 1.1.2** (bâtiments résidentiels neufs
  visés par un plan de garantie), et l'entreprise **n'est pas accréditée GCR**.
- Adresse : 7146, boulevard Pie-IX, Montréal (Québec) H2A 2G4.
- Entreprise **familiale** : fondée par le père, qui cumule plus de quinze
  ans de chantier ; il est à la retraite, reste en retrait pour conseiller et
  demeure le répondant de la licence. Son fils, chargé de projet en
  construction, dirige maintenant les chantiers.

## Entrepreneur général : permis

Depuis le 1er décembre 2026, « entrepreneur général », « clé en main »,
« un seul contrat », « une seule équipe du début à la fin » sont permis.

Restent interdits :

- **toute offre de construction résidentielle neuve visée par le plan de
  garantie** — maisons unifamiliales, jumelés, duplex à quintuplex,
  condos de 4 parties privatives superposées ou moins. Sans 1.1.1 / 1.1.2 ni
  GCR, Habitar ne peut pas en être l'entrepreneur. La 1.3 permet par contre
  de bâtir à partir de zéro **tout autre bâtiment**, quelle que soit sa
  hauteur (commercial, ou résidentiel hors plan de garantie). La construction
  clé en main est **commerciale**, **institutionnelle** ou **résidentiel
  lourd (immeubles locatifs de 6 logements et plus)** ; pour le reste du résidentiel, c'est de la **rénovation** et des
  agrandissements ;
- les **maisons modulaires** : la page a été retirée pour la même raison ;
- « design build » ou « de la conception à… » : les plans relèvent d'un
  architecte ou d'un ingénieur. On construit « à partir des plans de vos
  professionnels ».

La Loi sur la protection du consommateur juge **l'impression générale** que
dégage une page, pas seulement ses mots : une page qui laisse croire qu'on
bâtit des maisons neuves est traitée comme une page qui le dit.

## Ne pas démentir

**Ne pas ajouter de mise en garde** du genre « la plomberie et l'électricité
sont faites par d'autres ». Un entrepreneur général coordonne ces métiers par
des sous-traitants licenciés ; c'est **la soumission écrite** qui fixe la
portée exacte d'un contrat, pas la page d'accueil.

## Rien qui ne soit prouvable

- **Les quinze ans appartiennent au fondateur, jamais à l'entreprise.** Écrire
  « un propriétaire qui cumule plus de quinze ans », jamais « Habitar,
  15 ans d'expérience ». L'entreprise porte sa date : 2018.
- **`home.testimonials` reste vide** tant qu'un vrai client n'a pas accepté
  d'être cité **et nommé**. La section se masque toute seule quand le tableau
  est vide. Ne jamais inventer de citation ni de nom.
- **`projects.items` ne contient que les photos des vrais chantiers**
  d'Habitar. Il est **vide pour l'instant** : le propriétaire trouvait les
  photos pas assez professionnelles et en fournira d'autres (les anciennes
  restent sous `public/realisations/`). Aucune image de banque ne doit être
  présentée comme une réalisation. **Tant que le tableau est vide, la page
  Réalisations est cachée** : retirée du menu, du pied de page et du plan du
  site, et son adresse renvoie une erreur 404. Elle revient d'elle-même dès
  qu'on ajoute une photo.
- **Aucune adhésion ni garantie** — Garantie GCR, membre APCHQ, assurance —
  tant qu'elle n'est pas prouvée. La GCR ne couvre que le résidentiel neuf et
  exige une licence 1.1.1 ou 1.1.2 : Habitar n'en fait pas partie.
- **Aucun chiffre de performance** inventé (projets complétés, taux de
  satisfaction, années d'expérience de l'entreprise).

## Les projets faits chez un autre entrepreneur

Le fils a travaillé comme chargé de projet chez un entrepreneur général
(MDA Valleyfield, agrandissement Hoogan et Beaufort, blocs 5 et 7 Angus —
350 logements avec commerces et un CPE). Sur le site :

- ces projets se décrivent **sans les nommer** et **sans photos** ;
- ils s'attribuent **à la personne**, jamais à Habitar. Un CV dit « j'ai
  travaillé sur X », pas « mon entreprise a bâti X ».

La formulation actuelle est « formé sur de grands chantiers montréalais ».

## Ce qu'on ne promet pas

Ces promesses ont été retirées parce qu'elles ne se tiennent pas :

- un prix **détaillé poste par poste** — la soumission l'est, mais on ne
  l'annonce pas ; ça invite le client à démonter le prix métier par métier ;
- être averti d'un imprévu **le jour même** — remplacé par des rencontres
  régulières avec le client et les sous-traitants ;
- **mettre un prospect en contact avec d'anciens clients** — ça exige leur
  consentement ;
- « assuré », « garanti », « qualité garantie » — rien de prouvé.

La dernière des quatre étapes se termine sur la **satisfaction du client**,
jamais sur la facture.

## Le ton

- Des mots de client, pas le vocabulaire de la Régie. Le **numéro** de
  licence et la mention « entrepreneur général » suffisent ; pas de liste de
  sous-catégories sur les pages.
- Entreprise **familiale**, à taille humaine, bâtie par le bouche-à-oreille.
- « Une équipe derrière votre projet », jamais « un seul responsable » ni
  « une seule personne responsable » — ça faisait travailleur autonome.
- Le suivi de budget interne ne se met pas sur le site : ça ne regarde pas le
  client.
- **Tiret simple** (-) partout dans le texte visible, jamais le tiret long ni
  le demi-cadratin : le propriétaire trouve que ça « fait AI ».
- Ne pas faire peur : dire ce que la précision **rapporte**, pas ce qu'elle
  exige.

## Les trois services, dans cet ordre

1. **Gestion de projet**
2. **Construction clé en main** — commercial, institutionnel (écoles, CPE,
   cliniques) et **résidentiel lourd**, à partir des plans des professionnels
   du client. « Résidentiel lourd » est toujours précisé une fois par
   « immeubles locatifs de 6 logements et plus » : un immeuble de condos de
   4 parties superposées ou moins reste couvert par le plan de garantie, même
   s'il est construit en béton.
3. **Rénovation résidentielle, commerciale et institutionnelle** — du réaménagement d'un
   intérieur à la reprise complète à partir de la structure existante.

## Le site n'est pas public

Il est derrière un mot de passe, réglé par deux variables d'environnement sur
Vercel (voir `src/proxy.ts`) :

- `SITE_PASSWORD` — le mot de passe (n'importe quel nom d'utilisateur passe) ;
- `SITE_PUBLIC=true` — ouvre le site à tous.

**Ne pas rendre le site public sans que le propriétaire le demande
explicitement.**

## Si la licence change

Si Habitar obtient un jour 1.1.1 ou 1.1.2 et l'accréditation GCR, la
construction résidentielle neuve pourra revenir. Demander confirmation au
registre de la RBQ avant de changer quoi que ce soit.
