# Impeccable — audit statique final du contexte et moteur

## Périmètre et preuve de lecture
Commit épinglé : `e103efe779e2dd01274dabae83531fef00bf2563`. Sous-arbres assignés : sources encore ouvertes de `crates/context/**` et `crates/core/**`, hors sources déjà lues par l'auditeur principal. Le dossier est un tarball sans `.git` : aucune affirmation de checkout propre.

- **57 fichiers entièrement lus**, 1 189 462 octets, avec notes par fichier et union complète des plages de lignes. Les grandes chaînes générées ont été lues dans leur totalité, pas seulement parsées.
- **1 bundle généré, 181 398 octets : provenance de build seulement, équivalence non vérifiée.** Il n'est ni déclaré entièrement lu ni mappé comme équivalent.
- 58/58 fichiers ont une disposition explicite ; cela ne signifie pas 58/58 lectures sémantiques complètes.
- Git blob SHA-1, SHA256 et nombre d'octets recalculés pour les 58 fichiers et comparés à l'inventaire du tarball épinglé. Toutes les unions de plages des fichiers déclarés complets ont été vérifiées.
- **Aucun script, build, test, serveur, navigateur, modèle/API ni installation upstream exécuté.** Les helpers locaux d'inventaire/décodage utilisés ne constituent pas l'exécution du produit. Tous les risques ci-dessous sont des observations de source ou inférences statiques, pas des vulnérabilités reproduites.

`coverage.json` est le registre détaillé ; `notes.json` contient les observations par fichier ; `verification.json` vérifie l'identité du corpus.

### Exception générée
`crates/context/assets/component-review.js` : l'autre auditeur a entièrement lu les 26 sources UI et le générateur Bun.build (Bun 1.3.13, browser/IIFE/minification). Il n'a pas compilé ni comparé le résultat binaire. Cette provenance **n'établit pas** une égalité exacte du bundle ; le champ `generated_build_provenance_unverified` reste distinct de `semantically_reviewed`.

### Lecture des longues données
`palette_data.rs` : tous les Seeds et tout le TEMPLATE, 51 529 caractères Unicode/136 lignes, six segments contigus. `question_page.rs` : entête/PAGE_EXPRS lus, puis PAGE statiquement déséchappé via un literal compatible JSON, 66 217 caractères/922 lignes et sept segments contigus ; scratch conserve source SHA et méthode/mapping. Aucune chaîne n'a été exécutée.

## Architecture observée

### Contexte et intention
Les artefacts produit/design/surface décrivent positionnement, contexte d'usage, preuves disponibles et principes. `Persuade/Operate/Read/Experience` aide à distinguer une landing d'un outil de travail. Résolution des racines Git/workspace et overrides monorepo limite l'utilisation accidentelle d'un brief voisin. Les scanners de présence visuelle, de CSP et de staleness restent des heuristiques bornées : présence, mtime et changement Git ne démontrent ni qualité, ni contradiction, ni CSP servi.

Le CLI produit des instructions pour l'agent et des signaux d'intégration. Des marqueurs de hooks/config ou une commande créée ne démontrent pas invocation réussie dans Codex. Les raccourcis Codex utilisent `$` et metadata `argument-hint` dans la source, contrairement au marketing `/` universel. Prismora doit documenter commande réelle, alias et limitations séparément.

### Moteur de règles
Le Rust pur traite texte/CSS/HTML et des faits DOM. Le snapshot peut demander des faits manquants plutôt que conclure compliant : bonne abstention à conserver. Les vérifications `JS-PARITY` cherchent l'équivalence avec JS, pas la vérité graphique ; certaines anomalies de regex/parse sont explicitement préservées. Les tests FakeDom modélisent rectangles/styles/queries, pas le paint et les interactions d'un vrai navigateur.

Le moteur mêle des défauts fonctionnels potentiels (overflow, occlusion, contraste) et des opinions esthétiques (font surutilisée, beige, cartes imbriquées, gradients). Ces dernières demandent objectif et système de marque, pas interdictions universelles. Des exemptions de class-name/nav/tab et des seuils ASCII/UTF16 peuvent cacher des problèmes ou produire des faux positifs. Un résultat vide n'est pas un certificat de qualité ni WCAG.

### Revue de composants
Manifestes, sources et captures sont figés en blobs SHA ; les révisions et feedbacks restent immuables. Changement du manifest/source invalide le pending ; retour aux anciens octets n'autorise pas à rejouer une ancienne réponse. Les claims du producteur `captureVerified` sont supprimés ou revérifiés ; inventaire lié au spec vérifie régions absentes, mauvais média et geometry avant publication. Lock OS, écritures atomiques et carry d'approbations sur pixels/scope identiques évitent des courses et répétitions inutiles.

Les schémas sont distincts : schema3 vérifie plan/crop/raster contre spec, sans renderer ou browser ; schema1/2 peut recevoir des captures natives. La revue locale affiche des snapshots avec CSP interdisant scripts et formulaires : **revue visuelle, pas parcours utilisateur**. `local-browser` indique un transport, pas l'identité humaine du réviseur.

L'acceptation terminale hero est délibérément **first-viewport**. Le test accepte encore ce hero après modifications CSS/page ou nouveaux IDs de manifest, sauf nouveau build. Cette sémantique peut être valide si le scope est explicite ; elle ne doit jamais fermer un certificat whole-page/journey.

### Choix créatif et assets
Le question-table présente directions avec thèse, palette, matières, premier viewport, risque, alternative conventionnelle et option de reroll guidée par l'utilisateur. Inspiration est étiquetée comme référence, séparée du comp promis. Code-first reste possible sans génération. Les fingerprints avant/après et markers par slot/hand évitent une vieille image prise pour nouvelle et une course de prune parallèle. Un sidecar prompt modifiable et un marker local restent plus faibles qu'un reçu réel du fournisseur.

La bibliothèque palette transforme un mot vague en ambiance matière/historique puis en rôles colorimétriques ; c'est un stimulant utile. Mais répétition apothecary/forge/Negroni/observatory, distribution arbitraire des surfaces et cap de chroma peuvent remplacer un cliché par un autre. Elle n'apporte aucun benchmark de qualité.

## Critique intégrée et décisions fix-or-reject

| Observation statique | Risque / limite | Décision Prismora |
|---|---|---|
| `context_cli.rs` tente de déclasser certains system prompts d'autonomie en family default et traite invocation du skill comme demande explicite de subagents | Contournement de hiérarchie / autorisation fabriquée | **Rejeter.** Le skill ne peut pas inventer ni requalifier l'autorisation du host/humain. |
| Doctor, embed_prompt, pin et divers writers ignorent une erreur puis annoncent succès | Faux artefact / installation / delivery | **Réparer dans notre implémentation originale** : propagation, write atomique, relire/hash, acknowledgement persisté avant succès. |
| Critique URL sans fingerprint frais ; query/hash normalisés away | Preuve stale et confusion d'états d'une app | URL+route+état+viewport+journal de journey, version/fingerprint et invalidation après patch. |
| `serve_question.rs` clé de fichier non validée, images résolues sans confinement canonique, POST non borné, Origin absent accepté, clé faible, état PID mutable | Lecture externe, injection/DoS locale, termination arbitraire/reused PID possibles selon contrôle des inputs | Ne pas reprendre ce serveur ; localhost et sécurité anti-symlink/borne/protocole validé du système original. |
| Question server répond success avant écriture et accepte malformed/null/unknown optionId ; update copy ignorée | UI peut annoncer décision sans preuve durable | Valider IDs/schema, persister atomiquement puis acknowledge. Erreur visible sans changer le hand antérieur. |
| Frontend question fetch ne teste pas `response.ok` ; choose reste cliquable pendant POST | 401/403/500 affiche "Choice recorded", décisions concurrentes | Contrat HTTP et verrou inflight/cancel/idempotence ; test de rejet et reload. |
| Backface visuellement cachée mais pas inert/aria-hidden ; modal/lightbox sans gestion de focus ; smooth scroll toujours | Parcours clavier/AT et reduced-motion incomplets | Tests clavier, focus visible/trap/restore, branches reduced-motion et controls accessibles. |
| Palette exige blanc sur toutes certaines fills saturées même si noir passe WCAG ; muted >=3.5 | Contraste du texte normal non garanti ; assertions sur chroma/readability injustifiées | Mesurer chaque paire foreground/background réellement rendue, pas dogme de hue/L/C. |
| Occlusion sampling exclut pinned/sticky, float, marquee et raster/media ; overflow ignore plusieurs classnames/scrollers | Peut ignorer un bouton/texte couvert ou coupé | Ajouter journeys, screenshot+DOM corrélés, sticky/mobile/scroll states ; jamais "chaque pixel testé". |
| Suite vectors accepte skips / zéro vecteur exécuté | Pass sans dénominateur | Afficher tests attendus/exécutés/skipped/failed et gate zéro coverage. |
| Capture/receipt intact peut être scoped au plan/hero | Confusion intégrité visuelle vs fonctionnalité | Types de preuves explicitement distincts : asset, composition, DOM/render, interaction, human decision, live integration. |

## Ce qu'on adopte / adapte / refuse

**Adopter comme principes réécrits** : source-of-truth du produit, intent taxonomy, abstention quand faits manquent, immutable evidence IDs, scoped freshness, anti-rejeu, capacité de reporter tous défauts d'inventaire en une fois, équivalence de captures pour éviter reruns inutiles quand état inchangé, distinction inspiration/promesse.

**Adapter** : seed créatif comme option d'exploration et non tirage qui ignore brief ; comp/code comme chemins conditionnels à valeur/coût/capabilities réellement présents ; comparison cards sobres plutôt que serveur autonome imposé ; qualité heuristique à contexte/override documenté ; assets generated/native receipt séparés de la DOM implémentation.

**Refuser** : déclasser instructions système, fausse autorisation subagents, recette unique de palette, bannir fonts/couleurs/styles indépendamment du contexte, simulated/native fake présenté comme preuve, success flags sans readback, certificate whole-page à partir d'un premier viewport, équipement Rust/Bun/version pin copié par défaut dans un système Codex minimal.

## Limites matérielles restantes
- Aucun effet runtime/qualité/comportement upstream reproduit : faux positifs et risques sont déduits du code.
- Équivalence du bundle généré demeure inconnue ; fonts/assets binaires/README/license globaux appartiennent à l'autre auditeur, pas à cette shard.
- Les noms/wordmarks et illustrations de tiers ne deviennent pas la marque Prismora par disponibilité du code. Aucune copie de branding ni claim de droits hors audit global.
- Le meilleur système mondial n'est pas démontré par un repo sophistiqué : Prismora devra prouver gain sur tâches comparables et parcours réels admin/creator, en distinguant mocks et live.

## Index par fichier
Les notes sémantiques complètes par fichier sont dans `notes.json` ; index de statut ci-dessous.

- `crates/context/Cargo.toml` — semantically_reviewed ; 855 octets ; 28 lignes ; SHA256 `9a9cd680102f6a730caadfe929f9dbf60eb5cef5f2bf58ebedd048d5dea140e5`.
- `crates/context/assets/component-review.js` — generated_build_provenance_unverified ; 181398 octets ; 1582 lignes ; SHA256 `d3dbc7a8db912ea914e95ad8e280d47ffdafa3c7119d921fe77d77a8b2993682`.
- `crates/context/src/artifact_schema.rs` — semantically_reviewed ; 2500 octets ; 66 lignes ; SHA256 `2647bf2f1d20d3e95a5eef4dcc59954642155807ffb96ea89e4caf245885ed38`.
- `crates/context/src/component_review/capture.rs` — semantically_reviewed ; 3353 octets ; 65 lignes ; SHA256 `09894ad73c54ff653565e1fc59bb87a1a8438ad160cf44c0aeb84896243da3e7`.
- `crates/context/src/component_review/history.rs` — semantically_reviewed ; 4804 octets ; 116 lignes ; SHA256 `57a1c4099216f56a7288c2deab5ebc75348b86cadfbdb274e2dcae7eff55bdb7`.
- `crates/context/src/component_review/lifecycle.rs` — semantically_reviewed ; 5087 octets ; 107 lignes ; SHA256 `ef750d08be389d64c7d1b0965e8166293f37366837a79d93cc70be793e75e7e4`.
- `crates/context/src/component_review/manifest.rs` — semantically_reviewed ; 14872 octets ; 317 lignes ; SHA256 `a607b337d6e41baef02093ca85a7c5fdd841cce7deee37a71d0b849f35eec020`.
- `crates/context/src/component_review/mod.rs` — semantically_reviewed ; 9996 octets ; 178 lignes ; SHA256 `5bfd6ac88b0d940ae87e9b4a30d270225c43af13a723c513c0cbdf376f8e8e43`.
- `crates/context/src/component_review/plan.rs` — semantically_reviewed ; 14136 octets ; 253 lignes ; SHA256 `5af43566e8f894190623bb01f5fa5abb2eb6f94467d56b1ec5ee8256be58e530`.
- `crates/context/src/component_review/server.rs` — semantically_reviewed ; 11665 octets ; 260 lignes ; SHA256 `3fa2b8c42b561d1d1bb0ee6a42cca20937f2af2b20334b58558a7bb0fe40f40e`.
- `crates/context/src/component_review/store.rs` — semantically_reviewed ; 19961 octets ; 466 lignes ; SHA256 `2d9fd9dddeab9074ba1cbaea47e90353848259fd22e9a2d3a5a70d4879fe571d`.
- `crates/context/src/component_review/tests.rs` — semantically_reviewed ; 65600 octets ; 1299 lignes ; SHA256 `7ed1786e82fff6a2f80b85654183003e5b8986bcfd8b5bcca82637286538f4c9`.
- `crates/context/src/component_review/verify.rs` — semantically_reviewed ; 6419 octets ; 124 lignes ; SHA256 `12933ef8fad6c1321f23b26d7c0fc5aec927d8807a5efa050c1b1ecf42362a2e`.
- `crates/context/src/component_review/visual_approval.rs` — semantically_reviewed ; 5587 octets ; 137 lignes ; SHA256 `36a181d4bdfc175cbd6a6134039aa555c7b492a62f76b1b0948d195d7419c501`.
- `crates/context/src/context.rs` — semantically_reviewed ; 45265 octets ; 1262 lignes ; SHA256 `941b3ef46aabd0fbf0367b3c34605a928ffebedc593e48e5840f4214b86a5297`.
- `crates/context/src/context_cli.rs` — semantically_reviewed ; 35323 octets ; 731 lignes ; SHA256 `9c5a996e6128105b1f132e0aa47ea517117694363f7be6017148ecf3e95e01f8`.
- `crates/context/src/critique_storage.rs` — semantically_reviewed ; 39279 octets ; 956 lignes ; SHA256 `4f9eadd274ba31d1b8e093592f96cc7f0d91ac208c34149dabab6b1cf379f235`.
- `crates/context/src/design_parser.rs` — semantically_reviewed ; 9970 octets ; 289 lignes ; SHA256 `66edcf685091f926052f7587a3a63edb2c83ee17a80386446e86b6304ac66008`.
- `crates/context/src/detect_csp.rs` — semantically_reviewed ; 11489 octets ; 288 lignes ; SHA256 `799495ee45838ff83b2400744beab6a66e6866c3290c64c81738f1b0a3efda0c`.
- `crates/context/src/doctor.rs` — semantically_reviewed ; 12352 octets ; 295 lignes ; SHA256 `be54f836d1e1a3f4877c8565ffdde2ed04e5c4c8f71ed27aefe945a19af38e18`.
- `crates/context/src/embed_prompt.rs` — semantically_reviewed ; 12147 octets ; 342 lignes ; SHA256 `0e6d44a1b3b9dde4a4b2dc6c693bf5f4eb5c240fbd3d41c35b67ca27b2f27d61`.
- `crates/context/src/hook_markers.rs` — semantically_reviewed ; 14554 octets ; 315 lignes ; SHA256 `b39606350e59b595ba3692c8c75178b6ddb66214391f72f784b6a270910499b7`.
- `crates/context/src/jsp.rs` — semantically_reviewed ; 189 octets ; 3 lignes ; SHA256 `caa4448eb03b84b27d26f97561350e88639d96bba6b5a6df0d5ff7721c6422cb`.
- `crates/context/src/lib.rs` — semantically_reviewed ; 1430 octets ; 51 lignes ; SHA256 `fb7c627346cdd63ca2236fc0d18940ec5f639c2b14c410ea16cb27e788573466`.
- `crates/context/src/palette.rs` — semantically_reviewed ; 4114 octets ; 129 lignes ; SHA256 `d09681e165892e6d310570c5c2c84febf785ca0c55c25ba5fa7abd78fefaf143`.
- `crates/context/src/palette_data.rs` — semantically_reviewed ; 51929 octets ; 136 lignes ; SHA256 `9c5a828a4160e7a812e1c7b66ce678d67f9ad9c3481c9671424ebf1968c25f55`.
- `crates/context/src/pin.rs` — semantically_reviewed ; 13797 octets ; 322 lignes ; SHA256 `7d08bbaf991646a0f124158108dcadc3d9d1ad2218fe359a844a82ba4b6e62bf`.
- `crates/context/src/question_page.rs` — semantically_reviewed ; 69478 octets ; 26 lignes ; SHA256 `3914473c4bb336053f524a1a58e3f476b6320379b03e6379c2ec359e93004fe0`.
- `crates/context/src/serve_question.rs` — semantically_reviewed ; 128771 octets ; 2298 lignes ; SHA256 `e9bd3b1dc25a59b527001ede6b11f2faa38e1d396b4ed6767eea1eb0b3f18860`.
- `crates/context/src/signals.rs` — semantically_reviewed ; 14577 octets ; 351 lignes ; SHA256 `49599da1ab9ec3d3652918ddd660b39c577827430cd3adc07147d012dcd2b39c`.
- `crates/context/src/staleness.rs` — semantically_reviewed ; 22550 octets ; 525 lignes ; SHA256 `b41a4d2d8d6a63e72f3ae11b891706e0d3f7813f33d991893877fe2c1ce17dd8`.
- `crates/context/src/staleness_deep.rs` — semantically_reviewed ; 21444 octets ; 500 lignes ; SHA256 `993feaa22c406970320712bafc8bf214a4e7973f1665eb393f040b3863fe0b1a`.
- `crates/context/src/staleness_notice.rs` — semantically_reviewed ; 6093 octets ; 152 lignes ; SHA256 `01427e2e1551f8dd111926532a29b5fba54714978d1fc2c85d1d9ff25c1cd09f`.
- `crates/context/src/surface_brief_cli.rs` — semantically_reviewed ; 3695 octets ; 91 lignes ; SHA256 `00c0b968303284f4ced38b35c680e07fa183b8e78ae17b0ff59425fcbe7f650b`.
- `crates/context/src/surface_briefs.rs` — semantically_reviewed ; 15732 octets ; 401 lignes ; SHA256 `a7dc07a71a5948854cb5965a18610f8411ab114667e569c7273110a8edd418f9`.
- `crates/context/src/target_args.rs` — semantically_reviewed ; 1650 octets ; 55 lignes ; SHA256 `32638089af636d9543cbce94d75c2ce5e401684f5c3676b05d236181a46d7db4`.
- `crates/context/src/util.rs` — semantically_reviewed ; 10139 octets ; 330 lignes ; SHA256 `ea12a95780ec0bdac764d10a222cb26a66a5020aea8d81f94d49937cb2f4974e`.
- `crates/core/Cargo.toml` — semantically_reviewed ; 797 octets ; 25 lignes ; SHA256 `535bab0b66a80f3a73dc848561d59451097f9472649801d4756de6bab802dd35`.
- `crates/core/src/browser/background.rs` — semantically_reviewed ; 11996 octets ; 313 lignes ; SHA256 `b297d839eb99b52763c537e516e3a68db73b1a40e894ef5740c04b946291b914`.
- `crates/core/src/browser/element_checks.rs` — semantically_reviewed ; 65506 octets ; 1841 lignes ; SHA256 `af45f5b035839d8e603c25857005585dd20504a5ee05c90f4bc984fe654d257e`.
- `crates/core/src/browser/mod.rs` — semantically_reviewed ; 4980 octets ; 91 lignes ; SHA256 `8c32b55bf0b5d03994ca99d751858d77ab37675f52e59ac74db21f50806ed902`.
- `crates/core/src/browser/page_checks.rs` — semantically_reviewed ; 60567 octets ; 1704 lignes ; SHA256 `aa0258119c54fe0f1beed44f4bf6bc86f97e8528fe3fcaaa98230a1c5bca19c4`.
- `crates/core/src/browser/quality.rs` — semantically_reviewed ; 56965 octets ; 1289 lignes ; SHA256 `cca590c5f849b5e23da728a44911ce020c9e963cbd1da11d502144f488cd9df8`.
- `crates/core/src/browser/snapshot.rs` — semantically_reviewed ; 894 octets ; 21 lignes ; SHA256 `fdcaa9530655e67ef41b439948afa02d7809574ba34f4fb7405bf380351f6974`.
- `crates/core/src/browser/text_collectors.rs` — semantically_reviewed ; 23206 octets ; 631 lignes ; SHA256 `f5708bb89b816476ff510e72f6c5cd69ca725e700473ff409ef412463e6405be`.
- `crates/core/src/browser/visual.rs` — semantically_reviewed ; 45570 octets ; 1181 lignes ; SHA256 `6d60f77be4c73112862a49b19e2f6f450da1e058b6ea41b4ed96a0f7396644e0`.
- `crates/core/src/checks/css_scan.rs` — semantically_reviewed ; 60866 octets ; 1725 lignes ; SHA256 `7949fc33666742cb50a796f459d5760d9984fea8765c9bd0f7cda23fd5ebe444`.
- `crates/core/src/checks/html_patterns.rs` — semantically_reviewed ; 23652 octets ; 714 lignes ; SHA256 `441b277f8a08be2707e834c53db7f724d2ee2f63dcc4c9776cb36273da5b2f81`.
- `crates/core/src/checks/measures.rs` — semantically_reviewed ; 23334 octets ; 661 lignes ; SHA256 `65d641d416ca78493b9c82c03657a15cbf6f44d834054246e59e0bf7d3acf31b`.
- `crates/core/src/checks/mod.rs` — semantically_reviewed ; 2726 octets ; 51 lignes ; SHA256 `4413fbc4fe3c3b6026754091a7d5bc34fb7e9f9552687a9025d806569ddcbcd8`.
- `crates/core/src/checks/rules.rs` — semantically_reviewed ; 41264 octets ; 1182 lignes ; SHA256 `0aed540d8685a65ef1fe0c5f5a53bbd081bdc1fd678c435d37dcc09fb4a9791d`.
- `crates/core/src/checks/text_rules.rs` — semantically_reviewed ; 15172 octets ; 451 lignes ; SHA256 `19284d8b6748efaf8c0541b7837e12c0919027b12c578e91d18480739a0f59cb`.
- `crates/core/src/checks/vectors_a.rs` — semantically_reviewed ; 15286 octets ; 383 lignes ; SHA256 `1f115d663f3df6efcf7e0aa8a45a7678c8a6f94cca5da6eadf0bf35d4397ea40`.
- `crates/core/src/checks/vectors_b.rs` — semantically_reviewed ; 9378 octets ; 234 lignes ; SHA256 `74fbf86ffbf3846c67edf4976f12018981e212bfd0c55c48612a5ff4cf36d9f8`.
- `crates/core/src/lib.rs` — semantically_reviewed ; 1110 octets ; 24 lignes ; SHA256 `c7577b6b90d17e3bed618908a9f2fbe2e16eaf9ab8b6d4384525182b3a2ff1d4`.
- `crates/core/src/vectors.rs` — semantically_reviewed ; 1503 octets ; 35 lignes ; SHA256 `89bb4e106d663755b2e2cb78fe60eb180994c019ae7193491824c249f9d100d5`.
- `crates/core/tests/rule_pack.rs` — semantically_reviewed ; 6549 octets ; 205 lignes ; SHA256 `4a94d6bfd01a0aefdff90b07d632365dc433443a866b03b61076d48375f74f14`.
- `crates/core/tests/vectors.rs` — semantically_reviewed ; 7339 octets ; 202 lignes ; SHA256 `bfb32171e509848daf963ad6f5f9fe7a6841694ff4c102cc6d0e76167d6cb796`.
