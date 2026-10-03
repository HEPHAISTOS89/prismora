# Impeccable — audit sémantique du shard tests-a

## Couverture finale et frontière de preuve

Commit épinglé : `e103efe779e2dd01274dabae83531fef00bf2563`.

**142/142 textes uniques, 653 212 octets, 14 930 lignes**, intégralement affichés et lus par plages non tronquées. Aucune exclusion dans ce manifeste. `coverage.json` conserve SHA-256, Git blob, compte de lignes et plages ; `notes.json` donne les observations individuelles par fichier/plage ; `verification.json` revérifie indépendamment les identités et la couverture contiguë entière. Les petits fichiers de fixtures sont chacun documentés, même lorsqu'ils ressemblent à leurs voisins.

Audit **statique seulement**. Aucun script upstream importé/exécuté, aucune installation, aucun test upstream, appel modèle ou navigateur. Les résultats historiques du README/DELTAS sont des déclarations upstream, pas des résultats reproduits. Les risques ci-dessous sont des inférences du code lu, non des bugs reproduits.

## Architecture et dossier par dossier

- **`tests/build.test.js`, `hook-build.test.mjs`, `openai-plugin.test.mjs`, `vscode-extension.test.mjs`, `validate-plugin-versions.test.js`, `lib/provider-blocks.test.js`** : transformation d'une source canonique vers plusieurs formats de skills, agents, références inline dégradées et hooks. Les régressions couvrent placeholders, chemins relatifs, versions, garde d'existence, quoting/Windows et nettoyage du packaging. Certains tests simulent l'orchestration en répétant les appels plutôt qu'en lançant son entrée réelle. Les fichiers présents/manifests corrects ne prouvent ni découverte native Codex ni invocation. Le test du vrai loader est **Claude**, pas Codex.
- **`tests/cli-shim.test.mjs`** : téléchargement/cache/platforme/version du shim sur serveur HTTP local et faux exécutable. Enregistrer et vérifier chaque requête empêche de tester silencieusement la mauvaise branche. SHA absent/vide/inexact refuse le cache. Ce n'est pas le moteur réel.
- **`tests/framework-fixtures/**` et `framework-fixtures.test.mjs`** : multiples frameworks, routage, monorepo, CSP, inline/styles, listes répétées, overlays/modal, onglets et composant stateful. Les cas sont du matériel d'inspection : boutons inertes et autres défauts peuvent y être intentionnels. `expected-after-patch` CSP est explicitement référence documentaire, pas oracle de patch effectivement exécuté. Le sweep statique, le browser runtime optionnel et les cas supplémentaires sans LLM ne doivent pas être confondus. Moteur manquant = skip ; listes optionnelles vides peuvent enlever des cas.
- **`tests/live-e2e/agent.mjs`** : orchestrateur déterministe poll/scaffold/write/accept/carbonize ; faux agent à styles distincts ; fake et LLM partagent l'orchestration. Contrats source/props préservent les expressions de listes plutôt que figer une copie DOM dans chaque item. Les poids 300/900/600 prouvent une variante rendue, pas son goût visuel.
- **`tests/live-e2e/agents/llm-agent.mjs`** : fournisseur de JSON texte, contraintes de variantes et plan d'éditions de copie ; reprises limitées et contexte source courant. Ce n'est pas un agent Codex natif, ni la génération d'images. Le choix effectif favorise OpenAI contrairement au commentaire historique Anthropic.
- **`tests/live-e2e/ui.mjs`, `preactions.mjs`, `steer.mjs`, `agent-insert.test.mjs`, `live-e2e-agent-output.test.mjs`** : manipulation du chrome d'Impeccable, variants, annotation, édition de texte, insertion, états d'erreur et HMR. Mélange de vraies entrées Playwright et dispatch DOM/force clicks/mutations de l'overlay. Les aides tolérantes doivent être distinguées d'un parcours utilisateur réel sur la page intacte.
- **`tests/skill-behavior/**`** : protocole et routage dans harness SDK neutre, contexte shell restreint, succès de lecture, refus du launcher, advice-only/plan-only, ordre des événements. Références chargées = preuve protocole, pas bonne réalisation. Le README sépare honnêtement erreurs de fixtures, budget, replay, modèle/version et matrice finale non intégralement verte.
- **`tests/skill-workflow/**`, `skill-workflow-browser.test.mjs`** : workflow complet opt-in et préflight browser, snapshots desktop/mobile liés à la dernière source, documentation et brief ; contrôles offline de captures/clics/serveur. Les workflows payants text-only remplacent les fonts commerciales et interdisent les assets externes : aucune preuve imagegen. Le fixture button Done ne prouve pas une écriture backend durable.
- **`tests/new-work-e2e/**`** : décideur synthétique, assets marqués SYNTHETIC, pas image réelle ni utilisateur LLM construit. Automatisation browser contrôlée, pas preuve image 2.5.
- **`tests/oracle/**`** : differential snapshots JS/moteur et journal d'écarts ; normalisation de chemins, temps, IDs, sorties et artefacts déclarés. Workspaces synthétiques couvrent context/native/CSP/detect/hooks/live ; `record` n'est pas un outil de validation créative. Des goldens de tailles ou formes peuvent manquer les changements significatifs.
- **`tests/lib/live-servers.mjs`, `test-suites.test.mjs`** : ownership des processus/reaper et propriété des suites/trigger/default versus opt-in. Excellent garde de couverture et cleanup ciblé, mais registry ≠ CI passée et best-effort cleanup ≠ garantie.
- **`tests/github-sheriff.test.mjs`** : stewardship GitHub synthétique, hors design. Autorité, état courant, timeline complète et avertissement préalable utiles comme principes ; ne pas intégrer l'auto-fermeture des PR au système.

## Findings prioritaires à intégrer

| Source | Observation statique | Décision Prismora |
|---|---|---|
| `live-e2e/ui.mjs:51–67` | INIT + barre + 250 ms ne prouve pas SSE connecté malgré le commentaire. | Attendre le véritable ACK/état corrélé à l'événement. |
| `live-e2e/ui.mjs:163–173,465–480,769–828,1048–1054,1237–1243,1273–1283,1410–1418` | Dispatch DOM, hide annotation/dev toolbar et force click contournent l'actionabilité. | Garde fonctionnelle : vrai locator/pointer/keyboard sans masquer obstruction. Fallback marqué diagnostic, jamais transformé en pass du parcours humain. |
| `live-e2e/ui.mjs:615–634` | Shader bloqué produit noRetry : un reload masquerait le défaut. | Adopter exactement le principe anti-faux-vert, pas tous les retries HMR. |
| `live-e2e/ui.mjs:716–760` | Counter/runtime/mounted variant se stabilisent avant clic suivant. | État UI + rendu doivent être concordants ; garder aussi source/durable ACK. |
| `live-e2e/ui.mjs:894–909` | Range value + input n'est pas un vrai drag. | Tester pointer/touch/capture/cancel si l'interaction est le contrat. |
| `live-e2e/agent.mjs:987–1003`, `llm-agent.mjs:706–711`, `agent.mjs:2337–2355` | Confinement source lexical, pas symlink/realpath ; steer remplace premier find sans imposer unicité, empty find peut passer. | Rejeter comme couche de sécurité ; anti-symlink + hash/source courante + occurrence exacte, sans importer l'éditeur regex générique. |
| `live-e2e/agent.mjs:1106–1136` | Fallback numeric display cherche d'autres `String(...)` dans tout le fichier sans identifier l'ancienne valeur ; mauvais compteur possible. | Ambiguïté = pas d'édition automatique, reprendre identité source/render. |
| `live-e2e/agent.mjs:1266–1302` | Coupled key rename touche chaque clé identique dans les fichiers candidats/déjà touchés ; pas la seule ligne pertinente. | Pas de réécriture large sur preuve textuelle ; checks ciblés AST/contrat si nécessaire. |
| `live-e2e/agent.mjs:2152–2204,2438–2487` | Carbonize minimal commun saute migration CSS, retire block/hoist ; malgré commentaire « real agent », aucune migration ici montrée. | Accept/source clean/completed ne suffisent pas : vérifier conservation du rendu après cleanup/reload et propriété styles. |
| `live-e2e/agent.mjs:2254–2256` | Sous-processus moteur sans timeout/AbortSignal ; abort poll ne coupe pas tout travail. | Budget et interruption transversaux bornés, cleanup ownership strict. |
| `llm-agent.mjs:923–955,1004–1027,1620–1635` | Includes copy, tag depth lexical, extraction premier JSON peuvent passer des extras/HTML malformé ; pas sanitization. | Validation structurée exacte + rendered truth ; output parsing ne devient pas frontière de sécurité. |
| `skill-behavior/scenarios.test.mjs:90–101,828–873` | loadedBefore reconnaît tentative ou mention filename, pas réussite. | Contrats de lecture fondés sur contenu réussi, pas nom d'appel. |
| `skill-workflow/full-build.test.mjs:220–245` | Scope preserved par présence header/footer/id ; pas contenu exact ni effets CSS hors scope. | Assertions d'immuabilité/diff scoped + régression rendue hors zone. |
| `hook-build.test.mjs:268–275` | Tout groupe d'artefacts skip selon sentinel du seul launcher Claude. | Release check attend chaque cible obligatoire et compte skips. |
| `validate-plugin-versions.test.js` | Absence des fichiers optionnels/root peut ne donner aucune erreur. | Version drift gate + presence manifest gate séparés. |
| `oracle/run.mjs:18–32`, `oracle/lib.mjs` | Zéro cas/skip peut finir 0 ; IDs acceptés peuvent couvrir nouveaux écarts ; binaries taille seulement. | Minimum attendu, gaps explicites, exceptions limitées aux deltas/hash revus, pixels/contenu identité. |
| `new-work-e2e/user-bot.mjs:36–53` | Tri objects sans comparator et mtime remplacé par filename ne trouve pas effectivement le plus récent. | Fingerprint/ID de hand, pas latest par convention ; résultat inféré pas reproduit. |

## Adopter, adapter, rejeter — critique intégrée

**Adopter** : source canonique vers payloads testés, links transitifs et chemins avec espaces, compteur de cas attendu, propres processus seulement, trace ordonnée, stricte frontière plan/édition/advice, scénario de refus réel et warning opportun, freshness liée à la dernière source, erreur visible qui ne disparaît pas par reload, état backend durable distingué du DOM.

**Adapter** : mode Persuade/Operate/Read pour poser les bons critères ; brief privé lié à la réalisation sans fuiter au client ; conditions du workflow proportionnelles à l'intention plutôt qu'interview obligatoire ; skip comme UNKNOWN avec cause ; maintenances des tokens contre **valeurs rendues** et non schéma seul. Pour créativité, plan d'assets natifs et animation doit être évalué sur le produit réel, responsive, mouvement réduit, parcours et conservation des styles, pas sur markers synthétiques.

**Rejeter** : reconstruire tout le moteur multi-framework dans Prismora, éditeur regex DOM→source générique, prompts/scripts exigeant des variantes source-modifiées pour satisfaire le test même sans gain produit, certification qualité par référence lue/comp-score/font-weight/screenshot, bypass d'occlusion et reload silencieux. Ne pas importer l'auto-update, auto-close GitHub ou appels tiers facturés dans les opérations locales routinières.

Contrefactuel principal : une variante peut remplir tous les marqueurs et avoir été capturée fraîchement, mais conserver un bouton mort, modifier le mauvais item, perdre son CSS après Accept, ou être inaccessible par clic physique. **Fix-or-kill** : les mesures de protocole restent diagnostics utiles ; elles ne sont jamais le gate final « meilleur design ». Ce gate doit combiner exclusions fortes, preuve rendue, actions réelles, données/ACK, absence de régression et comparaison visuelle indépendante à brief/stack/contenu identiques.

## Handoff

Livrables stabilisés dans ce shard uniquement. Le main peut fusionner les entrées `semantically_reviewed` après sa propre vérification blob/SHA/plages. Les autres shards, l'inventaire global, runtime, skills, dépôt privé et essais des portails restent sous ownership du parent. Ce rapport ne déclare aucune victoire comparative ni aucun test des portails.
