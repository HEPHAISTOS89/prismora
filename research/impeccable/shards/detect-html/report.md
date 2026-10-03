# Impeccable — audit complet du shard detect/html

## Résultat, source de vérité et périmètre

**51 fichiers uniques sur 51 entièrement lus : 742 964 octets, 21 330 lignes.** Source : `work/audit-impeccable/source`, commit épinglé `e103efe779e2dd01274dabae83531fef00bf2563`. Périmètre exclusivement `crates/detect/**` et `crates/html/**` selon `shards/assignments/detect-html.json`.

`coverage.json` conserve, fichier par fichier, commit, blob Git, SHA-256, octets, nombre de lignes et plages réellement lues. `notes.json` contient une note sémantique pour chaque plage de chaque fichier. `verification.json` vérifie indépendamment l'identité actuelle, la correspondance du manifeste et l'union exhaustive des plages de lecture **et** de notes. Aucun fichier exclu dans ce shard, aucun doublon parmi les 51 blobs.

**Méthode :** lecture statique complète, lots bornés visibles, puis notes persistées. Les premières sorties dépassant la limite ont été relues aux plages manquantes avant d'être marquées complètes. La validation finale exécute uniquement notre propre outil de hachage/couverture, jamais les sources upstream.

**Non effectué :** aucune compilation, installation, commande Impeccable, exécution de tests upstream, test de navigateur ou reproduction d'un bug. Les conséquences runtime ci-dessous sont des inférences motivées par le code, pas des incidents reproduits. Aucun fichier Prismora, inventaire global ou travail d'autrui modifié.

## Ce que ces deux crates font réellement

- `detect` orchestre arguments/stdin/fichiers/URLs, configuration et exclusions, découverte du DESIGN.md, extraction CSS/JSX et règles regex. Les moteurs HTML, URL et navigateur partagé sont injectés par interfaces : ces traits ne constituent pas une preuve de navigateur lancé.
- `html` construit un DOM sans exécuter JavaScript, collecte des feuilles CSS locales, applique une cascade **partielle**, adapte ses valeurs aux checks core et exécute des heuristiques par élément/page. Les contrôles de fragments et de pages complètes diffèrent.
- Le sous-parseur CSS-tree est un port ciblé : tokenisation, AST, récupération Raw et génération. Il ne réimplémente ni le layout, ni toute la cascade CSS, ni les états d'interaction. Les conditions des at-rules sont délibérément conservées comme texte Raw et ne sont pas évaluées.
- Les profileurs mesurent le **coût des détecteurs**, pas les performances du site. Les fixtures/goldens recherchent principalement la parité avec l'ancien JavaScript.

## Décision centrale pour Prismora

**Adapter le langage des constats, pas adopter ce moteur comme autorité finale de qualité.** Une absence de finding statique est seulement une absence de signal dans le périmètre compris. Elle ne prouve ni un rendu propre, ni une image chargée, ni un contrôle fonctionnel, ni un parcours réussi.

Alternatives examinées dans une seule critique intégrée :

1. Reprendre directement ce moteur : rapide mais transporte approximation, exclusions silencieuses, dépendance Rust et dogmes visuels ; rejet comme gate final.
2. Recréer tout CSS/DOM/browser : trop vaste, coûteux et encore moins fiable qu'un moteur de navigateur ; rejet.
3. Garder des heuristiques ciblées en amont, avec état `suspect`/`unknown`, puis contrôler les rendus et parcours réellement affectés dans le navigateur : **retenu**. Les règles fonctionnelles/intégrité restent bloquantes, les défauts visuels par défaut restent contraignants, les préférences conditionnelles ne deviennent pas lois universelles.

Le contre-exemple critique est une page au beau rendu initial avec médias cassés, contraste incorrect sur gradient, formulaire inerte et composants scannés seulement dans un état : le scan source peut sembler satisfaisant alors que le produit échoue. À l'inverse, une interface dense avec Inter, cartes sémantiques et couleur de marque violette peut être correcte et utile malgré plusieurs alertes anti-slop. Prismora doit réduire ces deux erreurs, pas seulement le nombre d'alertes.

## Limites et risques importants, avec sources

Les plages renvoient aux fichiers du commit ci-dessus ; les notes individuelles contiennent l'analyse complémentaire.

| Source et plage | Observation / conséquence inférée | Décision Prismora |
|---|---|---|
| `detect/src/skills.rs`, fichier complet | Sous-commandes Rust help/install/link/update/check déclarées non implémentées, sortie 1 et renvoi npx. L'usage affiché ne prouve pas une installation Codex native. | Vérifier chaque commande livrée et son comportement réel ; ne pas reprendre le marketing comme preuve. |
| `detect/src/cli.rs:601–850` | Abort TTY au-delà de 50 fichiers, dossier vide/tout ignoré et cible spéciale peuvent sortir 0 sans audit terminé. JSON expose les findings, pas une matrice de couverture par cible. | Séparer `operation_complete`, `coverage`, `quality_gate`; zéro findings ne vaut pas PASS. |
| `detect/src/cli.rs:301–600` | Stdin hook lit un chemin hôte existant ; URLs générales autorisées par cet orchestrateur, valeurs viewport 00/99999 syntaxiquement possibles, flags inconnus ignorés. | Autorisation et portée explicites, validation des valeurs, limites de ressources ; pas d'extrapolation localhost. |
| `detect/src/cli.rs:601–850` | URLs HTTP n'attachent pas le DS local, file URLs le peuvent. Import graph puis scan relisent les fichiers sans identité liée. | Propager explicitement le brief/DS et épingler hashes pour fraîcheur des preuves. |
| `detect/src/file_system.rs:69–117` | Répertoire symlink non récursé, mais fichier symlink scannable puis suivi par lecture ; erreurs d'entrées aplaties et limites profondeur/volume absentes. | Anti-symlink sur chaque composant de chemin, frontière de projet, erreurs et omissions visibles. |
| `detect/src/file_system.rs:301–342` | Premier port regex peut venir d'un commentaire ; conversion u32 vers u16 peut choisir un autre port. | Vérifier origine, projet et port effectifs, pas fingerprint/config seuls. |
| `detect/src/file_system.rs:437–448` | Le probe HTTP parti de localhost suit un redirect absolu HTTP vers un host quelconque. Sortie de frontière possible si réponse non fiable. | Réappliquer allowlist/origin à chaque hop et refuser tout redirect hors périmètre. |
| `detect/src/file_system.rs:301–579` | DNS hors deadline strict, corps accumulé sans plafond, fingerprint accepté indépendamment d'une identité forte ; limites HTTPS/redirect relatif et déchunking. | Délais/tailles stricts, état incomplet explicite ; une réponse ou un nom framework ne prouve pas le bon serveur. |
| `detect/src/config.rs:1–310` | JSON absent, invalide ou nonobjet confluent vers défauts ; écriture peut remplacer le fichier invalide. std::fs write suit symlinks, sans atomicité/backup/lock. | Refuser corruption, écriture atomique contrôlée et non destructive. |
| `detect/src/config.rs:621–930` | Exclusions basename/suffixes, règles larges et raisons non vérifiées ; configuration `advisoryRules` lue mais non appliquée par le filtre observé. | Exceptions bornées à identité/élément/règle, justification et preuve ; F jamais exemptée par attribut/config. |
| `detect/src/config.rs:931–1180`, en particulier 984 | Décodage après `%` découpe des octets Rust sans garantir frontière UTF-8. `%` suivi de multibyte peut provoquer panic : **inférence statique, non reproduite**. | Décoder en octets validés avec erreur contrôlée ; fixtures Unicode/malformed. |
| `detect/src/config.rs:931–1180` | Consent accepted/declined est une donnée de config ; n'est pas une autorisation humaine actuelle. Modification gitexclude best-effort peut échouer silencieusement. | Ne jamais faire d'une config upstream une autorisation hôte. |
| `detect/src/design_system.rs:1050–1068` | DESIGN sans frontmatter reconnu retourne None ; sidecar seul ou prose seul ne suffit pas. Fraîcheur MD/JSON seulement mtime +1s. | Contrat DS explicite, erreurs visibles, identité/hash ; prose et schéma séparés. |
| `detect/src/design_system.rs:238–340` | Classes sanctionnées extraites de prose/negations anglaises ; ces classes peuvent faire taire des contrôles de style. Plafond 128 noms puis 64 déclarés. | Pas d'exemption implicite par simple mention ; registre explicite de rôles et exceptions avec preuve. |
| `detect/src/design_system.rs:711–1040,1456–1590` | Allowlist aplatie perd les rôles. Couleurs RGB fusionnent alpha ; tolerance canaux 6, rem 16. Vars/unparseable/lowalpha renvoient allowed sans jugement. | Préserver rôle, contexte, alpha et inconnus ; allowed syntaxique ≠ lisible/conforme. |
| `detect/src/design_system.rs:1371–1453` | Walk-up respecte marqueurs, workspace ownership/negations et home ; cache indexé root sans hash. | Adopter frontière/contextes par package, durcir canonicalité et freshness. |
| `detect/src/design_system.rs:1853–1974,2059–2105` | DS source skip seulement commentaire en tête ; multiline/inline possibles FP. Fusion canonicale groupe tokens/locations et omet fichier dans clé. | Provenance par occurrence conservée, parsing de commentaire adapté, pas suppression inter-cible. |
| `detect/src/detect_text.rs:67–74,1620–1792` | Page analyzers uniquement full page et certaines extensions ; JSX/TSX pas de page-analyzer. Dedupe avant pack/page, tous findings peuvent être waived. | Coverage par règle/surface ; fragments et assemblage final contrôlés séparément. |
| `detect/src/detect_text.rs:1525–1557` | ±3 lignes CSS réunies pour contexte peuvent combiner des déclarations de règles distinctes. Sourceindex du matcher non réajusté sur contexte joint. | Distinguer signal lexical de contexte DOM/CSS confirmé ; préférer portée AST ou navigateur. |
| `detect/src/detect_text.rs:148–320,1329–1483` | Scanner lexical robuste sur plusieurs formes mais récursion template/JSX sans budget ; pas d'évaluation des valeurs dynamiques. | Extraction bornée et abstention visible ; ne pas simuler état runtime. |
| `detect/src/regex_matchers.rs:510–640,810–1000` | Polices/couleurs violettes/gradient/bounce/épaisseur ciblés par syntaxe, pas leur dommage produit. Safe-tag et spinner exemptions varient. | Transformer en défauts/contexte selon catalogue F/D/C ; pas blacklist universelle police/couleur. |
| `detect/src/regex_matchers.rs:1005–1368` | StripHtmlToText regex, spacing literals, ponctuation et buzzwords anglais : pas visibilité réelle ni contenu multilingue exhaustif. | Rythme/copy évalués par rôle/intention et rendition réelle. |
| `detect/src/regex_matchers.rs:1378–1389` | Radial/marquee manquent dans mapping de labels profile (`analyzer-6/7`), mais les findings gardent leur antipattern réel. | IDs stables centralisés ; ne pas surinterpréter ce défaut comme suppression de résultats. |
| `html/src/engine.rs:1–400` | Static DOM/CSS puis checks, page rules conditionnelles ; line 0 dans plusieurs findings. Scoped `data-impeccable-ignore` reste actif même inline ignores désactivés. | Waivers séparés F/D ; localiser DOM + source, expliciter omissions. |
| `html/src/cascade/build.rs:38–133` | CSS local seulement, liens distants ignorés. Tous styles avant tous links : interleaving source perdu. `../` et symlinks non bornés. | Inspection navigateur des styles effectifs ; si extraction locale, frontière stricte et ordre conservé. |
| `html/src/cascade/build.rs:281–533` | Calcul partiel rest/hover/placeholder ; hover uniquement color/background cible, placeholder color sans opacity. Variables plutôt root que portée réelle. | Tester hover/focus/active/disabled/edited/error et les descendants réellement concernés. |
| `html/src/cascade/rules.rs:394–477` | media/supports/layer parcourus sans condition, layer order aplati ; container/import/keyframes/fontface/nesting non intégrés. | Viewports et conditions réellement rendus ; marqueur unsupported/unknown statique. |
| `html/src/cascade/rules.rs:48–54,287–309` | Priorité/specificité regex incomplet (:where/:is/:has), inline naïf ; stylesheet parse-error peut donner vide. ImportantOther traité prioritaire. | Ne pas vendre une cascade approximative comme computed styles. |
| `html/src/cascade/shorthand.rs:224–385` | Custom property names lowercased malgré casse significative ; background/font resets incomplets et unités/bordures partielles. | Conserver noms exacts ; navigateur autorité de paint/cascade. |
| `html/src/cascade/values.rs:270–319` | inherit sans initial/unset/revert complets, rem 16, line-height unitless normalisé perd inheritance réel. | Géométrie et styles effectifs dans navigateur. |
| `html/src/background.rs:181–187` et `html/src/adapters.rs:513–517` | Fond opaque peut être choisi avant gradient/image et faire sauter stops. Contraste déclaré peut ignorer paint supérieur : **inférence statique**. | Contraste sur fond effectivement peint, images/gradients échantillonnés avec prudence ; inconnu sans preuve. |
| `html/src/adapters.rs:473–532` | Opacité fractionnaire non compositée ; seuil opacity<=.02 skip ; `bold` peut fallback400 et clamp font16. | États + opacité/font effectifs, pas seuils maquillés en pass. |
| `html/src/adapters.rs:835–850` | Broken-image ne teste que src absent/vide/# ; aucun chargement/décodage/srcset. | naturalWidth/complete/network et rendu, provenance des assets. |
| `html/src/adapters.rs:969–1003` | Clipping dispense scroll/nom preview/comparison/carousel… ; img/svg/canvas/video considérés décoratifs globalement. | Distinguer décor et information par rôle ; tester contenu/scroll/zoom/mobile. |
| `html/src/quality.rs:204–207` | IDs `claude-`/`cic-` exemptent quality sans preuve produit. Rect absent empêche vrais checks spatiaux. | Aucun bypass par identité agent ; DOM bounds, pixels et interaction. |
| `html/src/page.rs:36–68,164–177` | Polices/cream/nested-card syntactiques ; bug whitespace `background: transparent` conservé pour parité. | Heuristiques contextualisées, pas copier les bugs pour parité. |
| `html/src/dom.rs`, `html/src/select.rs`, fichiers complets | DOM inclut contenu template aplati (inert dans browser). Pas shadow/events/focus réels ; pseudos dynamiques nonmatch/unsupported. | Scanner l'état réellement actif et visible, compléter par parcours navigateur. |
| `html/src/cascade/csstree/parser.rs:8–13,94–107,1098–1395` | Parseur sous-ensemble, at-rule Raw, récupération silencieuse et récursion sans profondeur plafond. expression() reste Raw, jamais exécuté. | Ne pas transformer Raw/unsupported en succès ; limites ressources explicites. |
| `html/src/cascade/csstree/tokenizer.rs:653–739` | Plusieurs allocations proportionnelles au nombre de caractères ; pas plafond texte/tokens. | Limiter entrée et ressources, échec contrôlé. |
| `html/src/cascade/csstree/strings.rs:24–55` | Branche d'escape terminal peut remplacer le préfixe décodé ; suspicion de parité/sérialisation à reproduire séparément. CSS string encoding n'est pas HTML/JS sanitizer. | Conserver les frontières de format et valider les conversions, pas injection aveugle. |

Ces risques ne prouvent pas un exploit ni une régression runtime dans ce commit : ils indiquent les hypothèses à ne pas transférer et les vérifications ciblées manquantes.

## Ce qui est utile à reprendre, sans copie massive

1. **Constat structuré** : identifiant stable, source/snippet/localisation, moteur, phase, valeur normalisée, sévérité et correction concrète. Ajouter état de couverture, rôle produit, viewport/state et identité du rendu.
2. **Abstention honnête** : des tests de variables non résolues évitent de fabriquer zéro ou une mesure imaginaire. Prismora doit aller plus loin : `unknown` explicite, non équivalent à `allowed` ou PASS.
3. **Contexte de marque persistant** : DESIGN.md/sidecar, discovery par package/monorepo et precedence expliquée. Adapter en registre original tokens/rôles/exceptions avec erreurs de schéma et fraîcheur.
4. **Parité et robustesse distinctes** : fixtures déterministes, tests Unicode/JSX/styles/errors et ordre des rule packs sont utiles. Séparer fidélité technique, précision du détecteur et amélioration du produit.
5. **Exemptions sémantiques véritables** : une indication d'état actif, un code block ou un spinner peuvent justifier une correction différente. Ne pas accepter un nom de classe seul comme preuve ; demander comportement/role observés.
6. **Conseils anti-slop motivés** : transformations de hero, grille, carte, hiérarchie, rythme et copy. Le catalogue combiné F/D/C déjà livré reste la traduction appropriée, pas les regex comme loi.
7. **Profilage interne** : mesurer le coût des règles si nécessaire, avec budget et agrégation limitée, sans confondre ce résultat avec Core Web Vitals.

## Tests et confiance

**Lu mais non exécuté :** tests de modules Rust et tous tests/fixtures de ce shard. Ils expriment des assertions utiles mais ne constituent pas ici une preuve PASS.

- `html/tests/css_rules.rs` : goldens de parité CSS, pas oracle navigateur de conformité.
- `html/tests/oracle_html.rs`, `html/tests/vectors.rs` : dossiers/vectors absents ou fonctions non prises en charge peuvent être SKIP ; absence de minimum strict d'exercices peut produire un résultat vide satisfaisant les assertions. Prismora doit imposer cases attendues et `unknown/skip` visibles.
- `html/tests/fixtures/gen-css-rules.mjs` : génération gelée sur checkout historique pré-node-free et node_modules ; pas recette autonome du commit actuel.
- `html/tests/robustness.rs` : premières fixtures/troncatures, déchets, profondeur/largeur ; absence de fixture peut skip. Ne démontre ni exactitude des règles, ni performance sur entrées arbitraires.
- `html/tests/unresolved_custom_properties.rs`, `cascade_units.rs`, `italic_heading.rs`, `placeholder_contrast.rs` : précision des cas statiques ciblés, pas pixels/états navigateur/assistive technologies réels.
- `detect/tests/rule_pack.rs`, `html/tests/rule_pack.rs` : ordre, hooks et waivers ; aucun parcours de produit.

**Confiance forte** dans identité/couverture et description des branches lues. **Confiance limitée** dans conséquences runtime sans reproduction et dans justesse CSS/UX des heuristiques. **Inconnu** : comportement dans le navigateur upstream réel, bugs effectivement déclenchables, qualité comparée à Prismora. Aucun classement « meilleur système » ne peut découler de cet audit.

## Vérification ciblée recommandée au parent

Sans modifier/exécuter upstream dans ce shard, intégrer des cas originaux contrôlés dans les benchmarks Prismora :

- gradient/image avec fond opaque, opacité fractionnaire et placeholder ; texte normal/large et vrais états ; garder le résultat inconnu si la mesure n'est pas justifiée ;
- media/layer/customprops avec casse et lien CSS intercalé ; montrer différence source vs rendu ;
- image srcset-only saine, src valide mais cassé, UI inerte, erreurs/success avec acknowledgement durable ;
- admin dense légitime versus marketing bento vide ; Inter/violet contextualisés versus recette standard gratuite ;
- mobile/zoom/texte long, médias informatifs dans scroll et hover/focus/keyboard ;
- corruption config, Unicode `%`, cible symlink, redirect hors localhost, zéro cible ou couverture partielle : doivent échouer explicitement ou rester unknown, jamais PASS ;
- exceptions visuelles valides documentées, sans exemption des gates intégrité/fonction.

Un pilot avant/après doit conserver mêmes brief, stack, contenu vrai et surfaces ; comparaison aveugle des rendus, parcours joués et défauts précis. Réutiliser les preuves valides quand l'état ne change pas ; renouveler seulement les zones affectées.

## Annexes et intégration

Les 51 chemins, identités et ranges se trouvent dans `coverage.json`; notes individuelles dans `notes.json`. La validation finale doit être réutilisée par `impeccable_audit` pour l'inventaire global, en vérifiant les mêmes blobs/SHA-256. Aucun statut global n'a été écrit ici.
