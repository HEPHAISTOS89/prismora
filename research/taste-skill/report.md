# Taste Skill — audit exhaustif de la source pour Prismora

## Source de vérité et couverture

- Dépôt : [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill/tree/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b).
- Commit observé : `ce26fc25c0e5e8cab638f883de62d9a86ee5e45b`.
- **66 fichiers suivis, 66 contenus SHA-256 uniques.** Aucun doublon exact dans cette version.
- **40 textes intégralement lus et annotés sémantiquement** : instructions, README, licence, manifests, scripts et essais de recherche. Les fichiers longs ont été lus par plages contiguës ; une sortie tronquée sur Stitch DESIGN a été relue.
- **8 SVG entièrement parcourus structurellement** (XML, tags, attributs, liens, texte et éléments actifs), sans prétendre interpréter manuellement chaque coordonnée de chemin ou inspecter leurs pixels.
- **3 images Floria inspectées visuellement** dans les previews du lecteur, parfois redimensionnées. Pas de prétention d'OCR exhaustif ou de pixels 1:1.
- **15 bitmaps promotionnels/sponsors inventoriés mais non inspectés visuellement**, exclusion volontaire : ils ne déterminent ni instructions ni architecture du système. Aucune récupération de marque tierce.
- **Aucun script upstream exécuté, aucune installation upstream, aucun appel de modèle, aucun parcours navigateur upstream.** L'audit prouve ce que les fichiers prescrivent, pas l'efficacité réelle des prescriptions.
- `inventory.json` fournit chaque chemin, taille, SHA-256, objet Git, statut exact, note sémantique et licence. `vector-review.json` décrit chaque SVG.

## 1. Architecture réelle, dossier par dossier

### Racine et intégration hôtes

README catalogue **13 skills** dont un v1 préservé, un v2 expérimental, plusieurs styles spécialisés et trois modules de génération d'images. `skill.sh` est un registre Bash qui imprime un chemin, **pas un installateur, pas un chargeur ni un orchestrateur**. Il ne valide pas un nom inconnu. Son `declare -A` demande Bash 4+ et ne fonctionne pas avec le Bash 3 livré historiquement sur macOS.

`.claude-plugin/` décrit un marketplace/plugin Claude à version 1.0.0. `.github/copilot-instructions.md` ajoute une instruction Copilot. Il n'existe dans cette version **ni manifeste Codex natif, ni `agents/openai.yaml`, ni runtime de commande `/taste`, ni hooks navigateur**. README propose `npx skills add` ou copie/paste ; compatibilité annoncée n'est pas observation d'installation Codex.

### `skills/`

Chaque module est un `SKILL.md` monolithique avec frontmatter `name`/`description`. Les comportements sont exprimés en prose. Le main v2 comporte **1 206 lignes / 87 253 octets** ; charger simultanément plusieurs gros modules entraîne une exposition à des prescriptions contradictoires. `llms.txt` est un index descriptif, pas un routeur exécutable.

Le main v2 suit : brief → lecture design → trois réglages → système officiel ou esthétique → conventions de code → directives de composition/états/images/contenu → patterns de mouvement → performance/accessibilité → bans → refonte → contrat de blocks → scope → preflight → appendices officiels. C'est plus développé qu'une simple liste de couleurs, mais aucun mécanisme exécutable n'enforce ces étapes.

Le dossier **`skills/taste-skill/blocks/` n'existe pas au commit audité**. Le contrat de bibliothèque est une proposition future, pas une collection de composants livrée.

### `research/`

Onze documents plus l'index expliquent la troncature/laziness et des remèdes. Ils contiennent des affirmations causales et chiffres précis, mais **pas de DOI, auteurs, URL de publication, dataset, notebooks, logs ou protocoles permettant de les reproduire dans ce dépôt**. Il ne faut pas les traiter comme résultats scientifiques validés. Ils ont été lus intégralement, pas adoptés comme faits externes.

### `scripts/`

Les quatre scripts Node utilisent `sharp` pour composer/converter des assets de README et sponsors. Plusieurs lisent des fichiers `C:/Users/User/Downloads/...` non suivis. Aucun `package.json`/lockfile suivis ne fixe la dépendance Sharp. Ce sont des outils promotionnels locaux, non une pipeline de génération d'assets pour l'utilisateur. Ils écrasent des outputs et leurs calculs de bounds n'ont pas de garde image intégralement transparente. Nous ne les avons pas exécutés.

### `assets/` et `examples/`

Bannières, boutons, marques de sponsors et trois captures Floria. Le SVG CTA embarque une image WebP base64 ; les SVG inspectés n'ont pas de script, attribut événement ou `foreignObject` observé. Ce constat structurel **ne constitue pas un assainisseur général de SVG** ni une garantie de droits sur les marques.

Les images Floria montrent une identité botanique cohérente, photographie détourée intégrée au fond sombre, forte hiérarchie typographique, variation de médias/cadence et un bento utile au classement. Elles ne démontrent ni responsive, ni clics, ni validation du formulaire, ni mouvement, ni métriques réelles. Témoignages et prix sont des contenus de la capture dont la véracité n'est pas établie. L'exemple conserve des marqueurs et éléments que le main v2 déconseille (numéros de processus, pastilles, serif d'emphase) : ce n'est donc pas un golden fixture conforme mesuré.

## 2. Ce qui rend ce système utile

1. **Comprendre avant de choisir une esthétique.** Main §0 reconnaît page, public, assets, références et contraintes discrètes. Une phrase de lecture explicite rend l'interprétation corrigeable sans questionnaires excessifs.
2. **Distinguer une esthétique d'un vrai système.** Main §2 et appendices nomment les sources officielles ; Liquid Glass web est honnêtement nommé approximation, pas package Apple inventé. Vérifier les packages/docs au moment de l'usage plutôt que figer cette liste dans Prismora.
3. **Refonte avec invariants.** Main §11 distingue préserver/overhaul, garde URLs, analytics, marque, accessibilité et consentement. Un changement visuel ne doit pas casser le produit.
4. **Mouvement avec une raison.** Main §5 demande hierarchy/storytelling/feedback/state transition, prévoit client islands, cleanup et reduced motion. Le principe est plus puissant que « GSAP partout ».
5. **Relier production et art direction.** Les modules d'images expliquent palette cohérente, choix de cadrage, composition, hiérarchie, puis extraction type/espacement/composants et anti-drift. Ces dimensions structurent un vrai brief d'asset.
6. **Concept spine et second-read.** Imagegen web associe idée de marque, récit de sections, variations contrôlées et un motif distinctif au lieu d'un collage d'effets. Il faut préserver ce raisonnement, sans transformer le nombre de motifs en loi universelle.
7. **Petits défauts concrets.** Descenders italiques, boutons illisibles, navigation qui wrap, CTA mal alignés, focus absent, error/empty/loading, dates/claims faux : meilleurs candidats à audit que bannir une police populaire.
8. **Contrat de composants inspirants.** Le contrat de blocks combine usage/non-usage, API, code, mobile, mouvement, thème, anti-patterns et exemples sourcés. Prismora peut proposer des recettes réellement testées et chargées au besoin, sans prétendre que Taste en livre déjà.

## 3. Critique intégrée : risque → adaptation

### Faux calcul et faux témoignage d'exécution

`skills/gpt-tasteskill/SKILL.md:14-20,69` exige une **simulation d'exécution Python et une sortie mock** ; ce serait une violation directe de l'intégrité si présenté comme calcul effectué. Rejeter. Pour explorer la diversité, proposer des directions argumentées ; si RNG est utilisé comme stimulus optionnel, l'exécuter réellement, enregistrer seed et résultat, puis juger la pertinence. Le tirage ne choisit pas à la place du contexte.

### Anti-slop remplacé par dogmes de goût

Le main ouvre sur « contextual », mais émet ensuite bans absolus d'em/en dash, police, palettes, section flips, lists >5, 3 cartes, paragraphes de 20 mots et ratios d'eyebrows. Le module GPT oblige AIDA, GSAP, mouvement et images ; Soft oblige double-bezel, pills et animation de chaque élément. Ces règles créent un **nouveau template** et ne conviennent pas universellement au public, au contenu, à la marque, aux langues ou aux tâches.

Prismora doit transformer ces signaux en **questions de diagnostic**, pas en tests binaires du goût. Une police Inter correctement choisie, une liste de specs lisible ou une grille régulière utile ne sont pas des défauts en soi. Les erreurs factuelles/fonctionnelles et le contraste ont des exigences vérifiables ; l'originalité a besoin d'évaluation contextualisée.

### Périmètre marketing ≠ portail opérationnel

Main §13 **exclut explicitement dashboards, admin panels, tables et formulaires multistep**. V1 et certains styles prétendent pourtant couvrir des dashboards avec des animations permanentes et unités décoratives. Ne pas appliquer leurs espacements, micro-loops ou image-first à la comptabilité Admin/Creator. Adapter les principes généraux mais faire les choix opérationnels sur tâche, densité, provenance des chiffres et clarté de récupération.

### Image-first sans vérité produit, coût ou limites

Image-to-code exige une nouvelle génération plutôt qu'un crop, une comp par section et parfois davantage, puis copie le texte extrait y compris témoignages/noms. La génération peut **changer** les détails, halluciner du texte, fonts, états et chiffres. Un crop valide et une référence existante peuvent être préférables. Imagegen web exige six images pour une landing ambiguë, même si la tâche n'en a pas besoin. Il n'existe ni invocation de provider, ni modèle 2.5 attesté, ni manifest d'asset généré dans ces skills.

Adapter : budget/objectif d'asset avant génération ; comps exploratoires optionnelles ; **plates séparées pour intégration animée** ; texte et contrôles réels DOM ; contenu approuvé source de vérité ; provenance et modèle retourné inconnu si non fourni ; ne jamais rasteriser une interface utilisable.

### Contradictions, droits et précision

- Main §4.9 interdit les specs inventées, mais §9.D et redesign demandent des valeurs « organiques » pour sembler réelles. Une valeur non ronde n'est pas plus véridique. Données synthétiques explicitement marquées seulement.
- Un logo SVG authentique n'est pas une preuve de relation client ; ne pas fabriquer un logo wall « trusted by ».
- Fonts premium ne sont pas automatiquement installées/licenciées. Soft dit les supposer présentes, main dit vérifier dependencies : la seconde règle gagne.
- Soft double-bezel obligatoire contredit image-to-code anti-box-in-box ; Minimalist interdit gradients puis propose radial gradients ; Stitch recommande Instrument Serif/Fraunces que main v2 bannit par défaut ; certains scripts et docs donnent couleurs d'erreur distinctes malgré max1accent. Garder des roles sémantiques, pas max1couleur partout.
- `min-height:100dvh` est un outil à tester, pas remède universel anti-jump (viewport dynamique change). Ne pas remplacer aveuglément tous `vh`.

### Mouvement : snippets pas validation

Main a de vrais exemples GSAP/Motion, mais ils ne sont pas tests exécutés. Le `HorizontalPan` calcule une constante `distance` une fois puis l'utilise dans un `end` function : `invalidateOnRefresh` seul ne recalcule pas cette constante après resize. Il faudrait des valeurs fonctionnelles/recalculées et tests resize, distance≤0, images tardives, clavier et mobile. StickyStack laisse le CSS sticky et full-height lorsque `reduce` fait retourner l'effet ; l'absence de JS animation seule ne prouve pas une alternative narrative accessible. Scope same-tree prohibition des moteurs est trop large : vraie condition = propriété/élément animés par un propriétaire clairement défini.

Main v2 prévoit reduced motion, mais V1/GPT/Soft/Minimalist/Stitch ne livrent pas de clause equivalent explicite. Aucun clavier/browser fixture, mobile runtime, repaint/FPS ou accessibilité automatisée n'est livré. `overflow-x-hidden` global du GPT peut cacher une erreur ou du contenu au lieu de la corriger ; `grid-auto-flow:dense` peut éloigner ordre visuel et parcours clavier.

### « Recherche » et preflight ≠ preuves

Essais de recherche affirment 35% de contexte économisé, 68/90% discovery, tips +45%, gains +115%, consumer32K/API sans troncature et hallucinations quasi nulles avec preuves. Sans locators scientifiques précis ni protocole, **non vérifié**, non repris. Les modèles ne sont pas « toujours lazy ». De même preflight « Core Web Vitals plausibly hit » n'est pas une mesure. Une checklist remplie par l'auteur ne vaut pas un test indépendant. Prismora distingue fonction exécutée, capture, mesure, jugement visuel et unknown.

## 4. Réutilisation et licences

Une seule licence suivie observée : **MIT Copyright 2026 Leonxlnx**. Aucun LICENSE local distinct dans les 66 fichiers. Pour copier ou adapter une portion substantielle, conserver cette notice et la licence. Les images de sponsors, marques et suggestions de polices ne reçoivent pas automatiquement clearance par ce fichier. Les appendices de docs officielles ne signifient pas que tout leur contenu peut être copié.

Cet audit ne vendore aucun texte/code/asset upstream dans le cœur Prismora ; il produit des notes originales et décisions d'intégration. Préférer synthèse originale ou petites recettes reconstruites/testées ; si copie substantielle décidée, ajouter provenance fichier+commit+licence avant publication. Rien de ce dépôt n'autorise à dépasser la hiérarchie d'instructions de Codex.

## 5. Proposition d'intégration ciblée

- **Brief :** une phrase de lecture produit/public/contrainte, différence entre préserver une marque et overhaul ; variantes si ambiguïté importante seulement.
- **Inspire :** extraire principes de références, choisir une idée directrice et un moment distinctif ; pas copier logo/copy/cadrage unique.
- **Direction :** paramètres nommés et reasoned (expressivité, densité opérationnelle, attention/rythme), pas baseline esthétique 8/6/4 universelle ; composition et typo testées avec contenu réel.
- **Assets :** séparer comp conceptuelle, plate intégrable et screenshot réel ; provenance/rights/type exact ; limiter générations aux risques visuels réellement non résolus.
- **Motion :** expliquer déclencheur, propriété, durée, rôle et version statique/reduced ; isolation/cleanup ; tester resize/touch/clavier ; ne pas rendre chaque carte vivante.
- **Browser :** compléter où Taste n'a qu'une checklist : route×state×viewport, effets de vrais clics, formulaire invalid/valid et récupération, preuve mobile/reduced, géométrie + screenshots + assertions.
- **Repair :** priorité impact/contexte, invariants URL/analytics/contenu/permissions ; ne pas commencer systématiquement par font swap ; retester problème réel et état affecté.
- **Bibliothèque :** recettes optionnelles avec sources, conditions d'emploi/non-emploi, code réellement testé et états responsives. Pas un backend agentique de plus pour répéter un prompt.

## 6. Verdict borné

Taste Skill apporte un vocabulaire et des prompts d'art direction détaillés, avec une v2 plus consciente du brief, de la refonte et de la vérité des systèmes. Il ne livre pas, dans ce commit, le runtime interactif, la génération tracée d'assets ou les tests indépendants exigés par Prismora. **Nous pouvons en reprendre des principes ; nous ne pouvons pas annoncer une efficacité prouvée, un benchmark gagné ou une compatibilité navigateur observée à partir de son README.**
