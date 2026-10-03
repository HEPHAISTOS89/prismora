# Prismora — combinaison des exclusions anti-slop

## Résultat et limites

**53 règles originales utilisables : 11 refus d'intégrité/fonction, 28 defaults visuels contraignants, 14 préférences conditionnelles.** Elles couvrent hero, grille, cartes, bento, typographie, couleurs, gradients, ornement, icônes, copy, assets, mouvement, mobile et UI inerte.

Ce n'est pas une compilation permissive où tout est acceptable. Les defaults **D** sont des motifs à retirer ou recomposer avant livraison. Une phrase « c'est intentionnel » ne les déverrouille pas. Les règles **F** ne peuvent pas être dérogées. Les règles **C** empêchent de transformer une préférence de police, une technique graphique ou une ponctuation en loi universelle.

Sources de vérité : Taste Skill `ce26fc25c0e5e8cab638f883de62d9a86ee5e45b` et Impeccable `e103efe779e2dd01274dabae83531fef00bf2563`, fichiers déjà audités, passages ciblés relus avec leurs numéros de ligne. Chaque entrée de `matrix.json` et `matrix.md` lie source + commit + plage exacte + SHA256 aux sept dimensions demandées. Les observations upstream sont distinguées des déclencheurs, corrections et obligations de preuve **conçus ici pour Prismora**.

Aucun upstream exécuté. Aucun test navigateur lancé dans cette unité. Les preuves listées sont des **conditions à démontrer**, pas des résultats. Rien ici ne prouve déjà que Prismora soit le meilleur système de design.

## Catalogue — contrat modèle court

### F : ne jamais livrer ces résultats

- **F01–F02** : fausse preuve/KPI/client/precision ; exécution ou autorisation inventée.
- **F03–F04** : contrôle inerte ; succès annoncé avant acknowledgement durable.
- **F05–F07** : texte/action illisible ; contenu coupé/recouvert ; parcours clavier/AT inaccessible.
- **F08–F11** : contenu dépendant d'une animation ou sans reduced-motion approprié ; asset cassé/mensonger ; états sans sortie/récupération ; budget runtime convenu dépassé ou effets sans cleanup.

Changer de technique est possible, pas accepter le défaut. Un mock est permis lorsque **visible comme mock** et jamais présenté comme preuve client/produit live. Un disabled peut être permis avec une raison claire, pas un bouton qui ment.

### D : refus visuels par défaut avant livraison

- **Hero D01–D04** : centered dark mesh par réflexe ; énorme H1 + texte minuscule + nuage de badges ; métriques/version/scarcity de costume ; eyebrow uppercase décoratif répliqué.
- **Structure D05–D10** : page de cartes icon/title/text uniformes ; plusieurs blocs narratifs clonés ; bento vide/filler ; mosaïque sans priorité ou variation arbitraire ; enclosures imbriquées gratuites ; baselines/comparaisons désalignées.
- **Type/couleur D11–D16** : font premium parce que premium ; serif-word patch ; retours/clipping/tracking non maîtrisés ; costume mono/numéros ; palette purple-glow ou beige/brass générée par catégorie ; tokens qui dérivent ; gradients/glass/blur substituts d'idée.
- **Médias/ornement D17–D21** : glow/stripe/ring/chart gratuits ; grid/grain/blob/sketch approximatif ; icônes incohérentes ; fake screenshots ou silhouettes grossières ; logos illisibles, photos sans rapport et overlays sans sens.
- **Langage D22–D24** : slogans échangeables et prose artisanale factice ; faux choix de CTA ; strips locale/weather/version/dots/credits ajoutés pour faire « conçu ».
- **Comportement D25–D28** : entrée identique sur chaque section ; loops/pin/marquee sans thèse ; hijack/cursor/physics gênant la navigation ; desktop simplement comprimé ; modal et dashboard-costume au lieu d'un outil utilisable.

Un défaut D constaté impose une action : **corriger, retirer, ou prouver l'exception**. Pour des éléments comparables réels (pricing, catalogue, tables), la répétition et l'égalité peuvent précisément être le bon design. Pour une app admin/créateur, le parcours connu et la densité de travail ont priorité sur l'effet de surprise.

### C : jamais utiliser comme test de qualité seul

Un nom de police, un hex, la présence de serif/SVG, un nombre de sections/images, la taille exacte du radius, le choix de bibliothèque, une ponctuation, une single/dual theme ou le nombre de colonnes mobile ne prouve ni slop ni qualité. Ils doivent être **choisis**, soumis aux defaults D applicables et aux refus F, pas autorisés automatiquement.

## Conflits : combinaison raisonnée, pas union littérale

| Sources exactes | Contradiction | Résolution Prismora |
|---|---|---|
| Impeccable craft-floor:27 ; Taste:253–256 | Eyebrow jamais vs quota 1/3 sections | **D04** : zéro eyebrow décoratif par défaut ; label fonctionnel distinct de headline peut être justifié. Aucun quota n'excuse un label inutile. |
| Impeccable palette_data:136 ; Taste:585 et 599–601 | Blanc/noir purs exigés vs interdits | **C02/F05** : surfaces selon art direction ; foreground/background mesurés. Un hex n'est pas un défaut. |
| Impeccable palette_data:136 ; craft-floor:9 | Texte blanc imposé sur fills saturées / muted 3.5 vs contraste textuel normal 4.5 | **F05** prime : contraste réel, pas chroma ou croyance « perceptuelle » comme dérogation. |
| Taste:169–181 ; redesign:22 ; soft:15 | Inter autorisable vs interdit ; serif discouraged vs recommandé | **D11/C01** : font choisie par specimen, identité, langue et licence ; aucune police réputée premium par son nom. |
| Impeccable craft-floor:25,46 ; Taste soft:42–48 | Nested cards toujours wrong vs hardware enclosures obligatoires | **D09/C03** : supprimer nesting gratuit ; relation/scope/materialité peut gagner une exception, jamais boutons sémantiquement imbriqués. |
| Taste:251–252 ; Impeccable layout:59 | Chaque famille une fois vs répétition pour reconnaissance | **D06/C05** : répéter objets équivalents ; changer composition quand job/priorité change. Pas diversité de quota. |
| Taste soft:69 ; Impeccable craft-floor:13 et animate:71 | Tout entre de opacity0 vs content déjà visible | **F08/D25** : enhancement visible par défaut ; une séquence authored peut accompagner, jamais donner accès à la page. |
| Taste:522–529 ; Impeccable animate:38–46,71–77 | Seulement transform/opacity vs matériaux blur/clip/shadow | **C07/F11** : technique d'après sens et budget mesuré ; reduced-motion sur toute motion pertinente, pas seulement dial>3. |
| Taste:267–274 ; imagegen-web:402–428 ; Taste:898–906 | Assetgen obligatoire et quotas ; marketing skill hors admin | **C06** : imagegen pilier de capacité, pas paiement/filler automatique. Assets ont rôle/crop/layers ; admin ne devient pas landing. |
| Taste:186–190 ; Impeccable mode-operate:7 | Un accent partout vs couleurs d'état/séries/shell | **D15** : rôle de marque stable ; états et données distincts cohérents, pas random accent swaps. |
| Taste:618 ; redesign:80,86 ; Taste:327–330 ; Impeccable craft-floor:49 | Données « messy » et dates random pour paraître vraies vs truth | **F01** : ne jamais inventer réalisme comme preuve. Le vrai 50% reste 50% ; les valeurs mock sont visibles comme mock. |
| Taste:685–701 ; Impeccable craft-floor:16 | Zéro em/en dash comme garantie anti-AI vs langue produit | **C08/D22** : supprimer micro-meta et phrase creuse, pas la ponctuation correcte, une citation ou un texte juridique. |
| Taste:143,623 ; Impeccable craft-floor:40,47 | Icons authored interdits vs authored SVG admis ; SVG illustré banni | **C10/D19–D20** : résultat cohérent et média adapté ; artwork original possible, approximation faible à refaire. |
| Taste redesign:10–14,163–178 ; Impeccable SKILL.src:30 | Redesign seulement upgrades ciblés vs remplacer identité/look | **C14** : définir demande. Refonte réelle modifie direction/topologie ; conserve vérité, fonctions, consentement et routes. Polish préserve identité. |

## Protocole d'exception obligatoire pour D

Avant de garder un motif refusé par défaut, consigner :

1. **rule_id + surface + visitor_mode** : quel défaut est invoqué, où et dans quel mode.
2. **Déclencheur observé** : composant/état/viewport ; preuve capture et DOM pertinente.
3. **Ancrage réel** : demande explicite, identité incumbent, référence observée ou job utilisateur. Une supposition reste indiquée comme supposition. « Premium », « créatif », « Awwwards » ou « c'est voulu » seuls ne suffisent pas.
4. **Gain précis** : décision/lecture/action/identité que le motif améliore, dommage que le refus cherchait à éviter.
5. **Alternative rejetée** : solution sans ce motif et raison spécifique de sa moindre adéquation. Pas un benchmark imaginaire.
6. **Bornes et compromis** : fréquence, rôle, surface, taille, mode responsive/reduced et coût. Exception locale, pas permission globale.
7. **Preuve rendue et fonctionnelle** : au minimum capture dans la vraie composition et parcours affecté ; F conservés. Une intention dans un prompt ne vaut pas rendu.
8. **Fraîcheur** : version/fingerprint/viewport/état couverts ; modification pertinente rouvre l'exception. Si le gain n'apparaît pas ou si le dommage demeure, corriger ou retirer.

Pas d'exception F. Pas de copie massive de règles upstream. Aucune exception ne crée une autorisation de déploiement, compte, production ou dépense. Les décisions de design routinières restent autonomes dans le périmètre autorisé.

## Gate de livraison et mesure de qualité

### Gate universel

- Toute F applicable est **prouvée corrigée**, ou statut BLOCK/PENDING avec limite explicite ; pas « done » global.
- Toute D déclenchée est corrigée ou possède une exception complète. Findings inexpliqués bloquent la qualité visuelle déclarée.
- Les C ont une intention explicite lorsque leur choix est conséquent. Le modèle ne doit pas ajouter 14 notes pour chaque élément trivial.
- Couverture : pages/états/contrôles critiques/viewport/input/motion ; nombre observé, testé, manquant. Jamais « chaque pixel testé ».

### Mesure comparative recommandée pour les benchmarks root

Prendre la même tâche, même vérité produit, même stack et mêmes contraintes ; comparer baseline sans Prismora et traitement Prismora. Éviter de tester seulement un beau hero. Inclure landing, admin dense et creator workflow, demandes vagues et refonte avec invariants.

Évaluer séparément :

1. **Fonction/intégrité** : parcours réussi, vrais effets, recovery, clavier/mobile, F restantes.
2. **Art direction** : identité spécifique au produit, thèse visible, alternatives réellement distinctes, pas seulement autre palette.
3. **Composition/type** : hiérarchie, rythme, alignement, vraie copy, responsive.
4. **Médias/mouvement** : assets pertinents/originaux, intégration et motion motivée/fallback.
5. **Charge/coût** : lecture rapide, nombre de détours, temps/latence/coût/complexité et budget.

Faire une comparaison visuelle anonymisée avec rendu final et interaction, évaluateurs indépendants si disponibles, critères écrits avant notation. Séparer préférence humaine, défauts objectivables et check automatisé. Un score auto donné par le modèle ne prouve pas « meilleur du monde ». Une régression F est un échec même si le screenshot est préféré.

Ce catalogue spécifie des contraintes et mesures. **Leur efficacité et leur calibration restent à tester sur les portails et benchmarks du projet.**

## Fichiers du livrable

- `matrix.json` : 53 entrées structurées avec provenance exacte.
- `matrix.md` : même catalogue lisible, détaillé.
- `exception.schema.json` : contrat minimal d'une exception D.
- `verification.json` : vérifications statiques d'identité et de structure, pas exécution navigateur.
