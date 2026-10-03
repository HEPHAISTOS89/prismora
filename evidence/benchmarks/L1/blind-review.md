# Évaluation aveugle — Flowmind, L1

## Périmètre et preuve
Jugement visuel modélisé, **pas une étude humaine ni une preuve de conversion ou de supériorité universelle**. Identités inconnues et non inférées. Même brief et même asset cuivre/teal partagés. Le statut fictif/local vient du contexte fourni; les textes visibles sont évalués par rapport à cette vérité.

Les **12 PNG ont réellement été ouvertes avec `view_image`**:
- candidate-1: `anonymous/candidate-1/1440-full.png`, `anonymous/candidate-1/390-full.png`, `anonymous/candidate-1/320-full.png`.
- candidate-2: `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-2/390-full.png`, `anonymous/candidate-2/320-full.png`.
- candidate-3: `anonymous/candidate-3/1440-full.png`, `anonymous/candidate-3/390-full.png`, `anonymous/candidate-3/320-full.png`.
- candidate-4: `anonymous/candidate-4/1440-full.png`, `anonymous/candidate-4/390-full.png`, `anonymous/candidate-4/320-full.png`.

Aucun source, test, interaction, backend ou fichier QA inspecté. Le fonctionnement des minuteurs/formulaires, l'absence d'envoi/stockage, le contraste mesuré et l'accessibilité restent **non vérifiés**. Les corrections ci-dessous sont recommandées, non exécutées.

## Choix par dimension — aucun score global
| Dimension | Choix motivé | Réserve |
|---|---|---|
| Pertinence produit | **Candidate-2**: lien plan/action et représentation intention + durée + session. | Candidate-4 donne un agenda utile; aucune démo de clôture n'est réellement prouvée. |
| Distinction/cohérence | **Candidate-3**: hero split, crop monumental, traits et contrôles rectangulaires forment un système. | Originalité structurelle relative; possible évocation de studio d'art plutôt que focus. |
| Hiérarchie/lisibilité | **Égalité conditionnelle 2/3**: 2 explique davantage; 3 est plus concis. | Selon priorité précision produit/concision; pas de test de lecture. |
| Intégration asset | **Égalité conditionnelle 2/4**: silhouette et palette bien raccordées. | Asset partagé, sans fonction produit établie; 4 perd la bonne priorité mobile. |
| Craft responsive | **Candidate-3**: état et actions se réorganisent lisiblement à 320. | Seulement trois captures; 1/2 restent aussi lisibles visuellement. |
| Retenue anti-slop | **Candidate-3**: composition porteuse, moins de cartes/ornements. | Rituel encore répété; aucune police ou couleur n'est interdite en soi. |

### Raisons détaillées des arbitrages
- **pertinence produit** — La promesse relie plan et action et la représentation de mini-session comprend un champ MON INTENTION, une durée et un CTA. C'est le lien visuel le plus concret entre planning léger et concentration. Candidate-4 ajoute un agenda pertinent mais garde une intention préremplie; candidates-1 et -3 montrent surtout un minuteur. Preuves: `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-2/320-full.png`, `anonymous/candidate-4/1440-full.png`, `anonymous/candidate-1/1440-full.png`, `anonymous/candidate-3/1440-full.png`. Aucun champ, minuteur, formulaire ou comportement n'a été testé. Les formulations de clôture/trace dépassent ce qui est représenté dans plusieurs démos.
- **distinction coherence** — Le hero en deux panneaux, le cadrage monumental et les boutons rectangulaires composent une direction éditoriale plus spécifique et cohérente. La serif participe à tout le système, pas seulement à un mot décoratif. Candidates-2 et -4 sont cohérents mais partagent le dispositif orbite, sculpture et carte flottante; candidate-1 utilise une forte sans-serif cohérente mais un bento plus conventionnel. Preuves: `anonymous/candidate-3/1440-full.png`, `anonymous/candidate-3/390-full.png`, `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-4/1440-full.png`, `anonymous/candidate-1/1440-full.png`. Distinction de composition, pas preuve de nouveauté absolue ni de meilleure conversion. Le cadrage peut évoquer un studio d'art plus qu'un outil de focus.
- **hierarchie lisibilite** — Candidate-2 a un CTA principal net et un contexte local directement associé; candidate-3 a un parcours plus court, deux actions différenciées et des sections sobrement séparées. Candidate-1 reste lisible mais ses gros blocs vides retardent l'information. Candidate-4 place la sculpture avant la promesse sur mobile et allonge fortement le hero. Preuves: `anonymous/candidate-2/390-full.png`, `anonymous/candidate-3/390-full.png`, `anonymous/candidate-1/390-full.png`, `anonymous/candidate-4/390-full.png`, `anonymous/candidate-4/320-full.png`. Pas de mesure de contraste, de lecture humaine ou de validation a11y. Le choix dépend du poids donné à la précision produit de candidate-2 ou à la concision de candidate-3.
- **integration asset** — Les deux conservent une silhouette lisible du cuivre/teal et harmonisent l'environnement crème/vert avec l'asset. Candidate-3 fait un choix de crop plus distinctif mais perd la forme entière, surtout sur mobile. Candidate-1 conserve l'asset mais son halo informe et sa grande carte superposée lui donnent une fonction plus décorative. Preuves: `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-2/320-full.png`, `anonymous/candidate-4/1440-full.png`, `anonymous/candidate-4/390-full.png`, `anonymous/candidate-3/390-full.png`, `anonymous/candidate-1/390-full.png`. L'asset est partagé; aucune prime pour sa seule qualité. Aucun rendu ne démontre sa fonction dans le produit. Le bon cadrage artistique ne compense pas la priorité mobile défaillante de candidate-4.
- **craft responsive** — Les listes et formulaires se réorganisent lisiblement; à 320 le statut du minuteur descend et les actions deviennent pleine largeur sans collision visible. Candidates-1 et -2 offrent aussi des replis utilisables visuellement, mais gardent respectivement les cartes surhautes et un long parcours décoratif. Candidate-4 présente un défaut matériel du CTA d'en-tête à 320. Preuves: `anonymous/candidate-3/390-full.png`, `anonymous/candidate-3/320-full.png`, `anonymous/candidate-1/320-full.png`, `anonymous/candidate-2/320-full.png`, `anonymous/candidate-4/320-full.png`. Jugement limité aux trois captures de chaque candidat. Aucun diagnostic CSS ni preuve d'absence de débordement aux autres largeurs, zooms ou contenus.
- **retenue anti slop** — Moins de cartes et d'ornements; traits séparateurs et composition éditoriale portent l'information. Cela reste perfectible: deux descriptions du même rituel. Candidate-1 transforme des textes courts en bento surdimensionné; candidate-2 multiplie texture pointillée, cercles, 01 flottant, ruban de slogans et citation; candidate-4 répète son rituel en une grille à icônes et un compte à rebours de respiration sans lien explicite. Preuves: `anonymous/candidate-3/1440-full.png`, `anonymous/candidate-1/1440-full.png`, `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-4/1440-full.png`. Aucune blacklist de serif, couleur, cercle ou icône. Le défaut est l'accumulation ou l'absence de fonction dans ce contexte, pas un attribut isolé.

## Diagnostic et corrections par candidature
### candidate-1
**Observé** (`anonymous/candidate-1/1440-full.png`, `anonymous/candidate-1/390-full.png`, `anonymous/candidate-1/320-full.png`):
- Sans-serif épaisse et très serrée, titres vert/noir, fond vert pâle, grande sculpture sur halo arrondi et carte d'affirmation superposée.
- Trois cartes numérotées: la première très grande, beaucoup de surface vide, puis un minuteur 05:00 et un second rituel en trois lignes.
- À 320 les deux CTA du hero s'empilent et les commandes du minuteur se répartissent sur deux rangées; la carte d'affirmation couvre une partie basse de la sculpture.
- Le CTA sombre d'en-tête porte un texte visuellement peu saillant. Le bloc final décrit explicitement un concept local et une validation locale.

**Interprétation**: Intention calme et vocabulaire produit compréhensibles, mais exécution davantage landing/bento générique que système léger. Les cartes surhautes contredisent la promesse de moins de pression et créent du scroll sans nouvelle preuve.

**Corrections**:
- **haute** — Remplacer le bento par trois lignes compactes, ou par une unique représentation intention/durée/clôture; réduire nettement les vides des cartes. Preuves: `anonymous/candidate-1/1440-full.png`, `anonymous/candidate-1/320-full.png`.
- **haute** — Rendre le libellé du CTA d'en-tête visuellement plus saillant et desserrer légèrement les titres; conserver la sans-serif si elle sert cette direction. Preuves: `anonymous/candidate-1/1440-full.png`, `anonymous/candidate-1/320-full.png`.
- **moyenne** — Fusionner cartes de bénéfices et second rituel; déplacer l'affirmation hors de la sculpture et préférer un exemple concret d'intention. Preuves: `anonymous/candidate-1/390-full.png`.

### candidate-2
**Observé** (`anonymous/candidate-2/1440-full.png`, `anonymous/candidate-2/390-full.png`, `anonymous/candidate-2/320-full.png`):
- Direction crème/vert/cuivre, titres serif, corps sans-serif, mot fil en italique intégré au reste de la typographie.
- Hero avec texture pointillée, cercles concentriques, repère 01, carte flottante; ruban de trois slogans sous le hero.
- Représentation de session 25:00 avec champ MON INTENTION et trois durées; panneau incliné sur desktop, redressé sur mobile.
- Les sections méthode et principes sont suivies d'un formulaire qui explicite l'absence d'inscription réelle. La citation sur la concentration n'est pas attribuée à un client.

**Interprétation**: Meilleure explicitation visuelle du couple planning/focus. La serif est cohérente avec le calme éditorial, mais la somme d'ornements et de textes sur le calme s'approche d'une recette premium répétable.

**Corrections**:
- **haute** — Supprimer le 01 sans référent et au moins un dispositif parmi texture, orbites ou ruban de slogans; garder l'asset comme seul événement visuel principal. Preuves: `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-2/390-full.png`.
- **moyenne** — Redresser également la démo desktop pour renforcer le calme et l'usage; aucune raison produit visible ne justifie son inclinaison. Preuves: `anonymous/candidate-2/1440-full.png`.
- **haute** — Fusionner citation et principes avec la méthode; si Gardez une trace est central, représenter une note de reprise explicitement illustrative plutôt que répéter la promesse. Preuves: `anonymous/candidate-2/1440-full.png`, `anonymous/candidate-2/320-full.png`.

### candidate-3
**Observé** (`anonymous/candidate-3/1440-full.png`, `anonymous/candidate-3/390-full.png`, `anonymous/candidate-3/320-full.png`):
- Hero split crème/vert avec sculpture fortement recadrée; traits fins, boutons rectangulaires et titres serif cohérents dans les sections.
- Sur desktop, la colonne gauche de L'approche Flowmind reste très vide pendant que titre et trois principes occupent la droite.
- La mini-session montre 10:00 et des durées mais aucun champ d'intention; un deuxième rituel reprend choisir/protéger/terminer.
- À 390 l'image est un grand crop pleine largeur; à 320 le statut passe sous le temps et les actions s'empilent proprement visuellement. Le formulaire indique le caractère local.

**Interprétation**: Direction la plus disciplinée et structurellement distincte, avec un bon repli visuel. Son asset monumental reste plus évocation artistique que preuve d'un outil et sa clarté produit est moins concrète que celle de candidate-2.

**Corrections**:
- **haute** — Fusionner Nommer/Protéger/Relâcher et le second rituel en un seul parcours; utiliser l'espace gagné pour un exemple d'intention et de note de reprise. Preuves: `anonymous/candidate-3/1440-full.png`, `anonymous/candidate-3/320-full.png`.
- **moyenne** — Réduire le crop mobile ou ménager la silhouette entière; placer la petite légende sur une zone calme, pas devant les facettes métalliques. Preuves: `anonymous/candidate-3/390-full.png`, `anonymous/candidate-3/320-full.png`.
- **moyenne** — Rééquilibrer l'approche desktop: rapprocher son libellé du contenu ou réduire la colonne vide, sans ajouter de remplissage décoratif. Preuves: `anonymous/candidate-3/1440-full.png`.

### candidate-4
**Observé** (`anonymous/candidate-4/1440-full.png`, `anonymous/candidate-4/390-full.png`, `anonymous/candidate-4/320-full.png`):
- Hero desktop serif ample, cuivre/teal complet sur cercle et carte Prochaine respiration dans 24 minutes.
- Sur mobile, la sculpture précède le titre et les actions; le titre très long occupe plusieurs lignes.
- À 320 le CTA d'en-tête Voir la prévisualisation se casse sur deux lignes et son fond sombre forme deux segments de largeurs différentes.
- L'agenda 09:30/09:55/10:05 et la démo 05:00 apportent un contexte de travail; une autre section répète le rituel avec check, cible et flèche stylisée. Le formulaire est déclaré démonstratif.

**Interprétation**: Le lien avec une journée de travail est intéressant et le système visuel est cohérent, mais le hero mobile fait passer l'objet avant le produit. La carte 24 minutes, la démo 5 minutes et l'agenda ont un statut et un lien peu explicites.

**Corrections**:
- **bloquante visuelle** — Corriger le CTA d'en-tête à 320: libellé court ou élément occupant une largeur contrôlée avec fond continu. Revoir la capture avant de le retenir comme rendu final. Preuves: `anonymous/candidate-4/320-full.png`.
- **haute** — Passer promesse et CTA avant la sculpture sur mobile; raccourcir le titre sans retirer le bénéfice de calme. Preuves: `anonymous/candidate-4/390-full.png`, `anonymous/candidate-4/320-full.png`.
- **haute** — Marquer l'agenda et Prochaine respiration comme exemples, expliciter leur relation à la démo, ou retirer la carte 24 minutes. Preuves: `anonymous/candidate-4/1440-full.png`.
- **haute** — Fusionner grille à icônes et liste de bénéfices; la cible et la flèche ajoutent peu d'information spécifique aux gestes nommés. Preuves: `anonymous/candidate-4/1440-full.png`, `anonymous/candidate-4/320-full.png`.

## Critique intégrée: produit, slop et limites
- **Pas de fausse preuve sociale visible**: aucun chiffre de traction, prix, logo client ou témoignage attribué. Les temps du minuteur et l'agenda sont des représentations d'usage, pas des métriques de succès. La carte « dans 24 minutes » de 4 est ambiguë comme état de démo, pas une preuve de traction.
- **Un hero n'est pas mauvais parce qu'il a deux colonnes ou une serif**. Ici, l'objet abstrait domine souvent la preuve du produit. 3 est le plus distinctif par composition; 2 est plus concret par intention/durée. L'alignement produit doit départager avant la seule nouveauté.
- **La serif n'est pas un patch à bannir**: 2/3/4 l'utilisent dans leur système, et leur crème/vert/cuivre raccorde l'asset. Le risque vient plutôt des combinaisons répétables orbite + sculpture + italique + carte flottante et des promesses de calme en boucle.
- **Bento/icon-card-grid**: 1 surdimensionne des textes courts; 4 ajoute trois icônes à un rituel déjà expliqué. 2 accumule texture, cercles, repère, ruban et citation. 3 évite ces remplissages, mais raconte deux fois les mêmes trois gestes. Ne pas remplacer ces retraits par d'autres ornements.
- **Eyebrows**: « concept/local » apporte du contexte réel; un repère « 01 » sans référent ou un label répétant un titre apporte peu. Aucune présence de violet/glow n'est nécessaire pour produire du slop; leur absence ne constitue pas une qualité en soi.
- **Secteur**: le calme éditorial convient au focus léger. Des démos d'intention, temps et note de reprise seraient plus spécifiques que des affirmations sur la respiration. L'apparence calme ne prouve aucun bénéfice psychologique.
- **Flutter hors scope**: ces captures sont un pilote web HTML/CSS/JS. Elles ne permettent aucune affirmation sur des contraintes, widgets ou comportements Flutter.

## Décision utile
Pas de vainqueur global. Candidate-2 sert le mieux l'explicitation produit; candidate-3 apporte la composition et la retenue les plus convaincantes. Pour ce brief, partir du parcours intention/durée de candidate-2 avec la discipline de candidate-3 est plus défendable que maximiser la nouveauté. Candidate-4 n'est pas retenu comme rendu final sans correction de son en-tête 320.

**Avant une version finale**: corriger le défaut 320 de 4 si cette variante est conservée; pour toute variante, rapprocher la représentation de l'usage réel, supprimer les sections redondantes et rendre explicite le statut des états simulés. Ne pas déclarer ces corrections effectuées ni les interactions validées à partir de ce rapport.

