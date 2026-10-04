# Prismora — installation, routage, feedback et boucle modèle

## Résultat

Correctifs implémentés localement dans le dépôt Prismora. DesignMD laissé de côté.
Aucune modification d’authentification, hook global, publication, déploiement ou
push. La copie du plugin déjà installée n’a pas été remplacée.

### Installation et routage

- Corpus disponible dans le runtime installé et dans la découverte des skills,
  sous propriété du manifeste : conflits d’édition conservés, pas d’écrasement.
- CLI help/context/guidance utilisable sans les dépendances de framework.
  Celles-ci restent nécessaires pour les opérations de parsing/browser concernées.
- Doctor distingue copie, corpus, dépendances et capacité de contexte ; il ne
  prétend pas avoir invoqué un modèle.
- Les 14 modes publics ont une sélection explicite de politiques cohérente.
- Les répertoires de ressources/metadata agents sont exclus de l’inventaire des
  composants applicatifs : l’installation ne provoque plus une fausse troncature
  empêchant d’identifier le composant.

### Feedback

- Un défaut inchangé est dédupliqué ; corrigé puis réintroduit, il est réémis.
- Une analyse échouée, différée ou un moteur indisponible ne résout pas un défaut.
- Manifeste Stop branché pour les schémas Codex/Claude ; invocation native Stop
  effectivement observée sur Codex uniquement. Cursor/GitHub restent limités.
- Guidance canonique préservée ; surfaces legacy conservées sur disque mais ne
  peuvent plus imposer un rôle parallèle.

### Boucle reliée

Sélection réelle dans le contrôleur → propriétaire parsé unique et hash source →
contexte borné, documents et associations canoniques → diagnostics source →
PreToolUse ciblé → challenge de réception lié à la session → correction →
vérification de la source, des candidats et du rendu du composant.

Le panneau affiche le contexte et les états de livraison. L’accusé de réception
est explicitement une déclaration du caller, jamais une preuve de compréhension.
Le test natif apporte séparément une observation réelle : le modèle a renvoyé
les marqueurs/identifiants du hook sans lire de fichier ni utiliser d’autre outil
qu’un seul changement de fichier. Le hook Stop a été invoqué.

La vérification live refuse source inchangée, source/rendu incohérents, autorité
produit/design modifiée, diagnostics initiaux différés ou nouveaux candidats
techniques. Le déplacement d’une ligne ne masque pas un défaut inchangé.
L’acceptation de variantes garde les protections compilateur/financières existantes.

## Preuves exécutées

- **192 tests distincts réussis ; 0 échec, 0 ignoré** : Python33, browser7,
  v02=30, v03=43, framework79. Inclut Next webpack et Vite React/Vue/Svelte,
  extension MV3/WASM, protections financières, état et limites HMR existantes.
- Installation réelle : tous les modes, guidance/context, mise à jour,
  désinstallation, conflits, puis model-prepare → hook → model-status → model-ack
  depuis le CLI installé, pas depuis le dépôt source.
- Session Codex synthétique réelle : Pre/Post/Stop, retour exact du challenge,
  une correction enregistrée, processus et répertoire temporaire nettoyés.
- Navigateur réel : picker, contexte, refus avant modification puis récupération,
  réparation tabindex rendue, clavier, formulaire, erreur/récupération et mobile.
- Syntaxe, structure et diff sans erreur ; package dry-run contient le nouveau
  runtime, la documentation et le corpus.

## Échecs rencontrés et réparés

Une importation eager du parseur cassait le CLI sans dépendances : chargement
rendu lazy, regression de bootstrap et installation sans dépendances réussies.
Un test de boucle installée a trouvé l’inventaire pollué par les copies .agents :
exclusion des racines metadata, retest installé puis suite complète réussis.
Deux premiers probes natifs ont échoué avant la réponse modèle (découverte de
confiance du projet et prérequis de répertoire Git) : confiance du projet uniquement
pour le processus, contrôle explicite de fixture hors Git, puis observations réussies.
Aucun contournement de trust ni changement global n’a été utilisé.

## Limites matérielles

- La réception modèle et la réparation rendue ont été testées dans deux fixtures
  distinctes, pas dans une unique session modèle pilotant le navigateur.
- Le hook natif a signalé la saturation du catalogue ambiant de skills : leurs
  descriptions ont été retirées de cette session. Le paquet ciblé du hook a
  néanmoins été effectivement reçu. Ce correctif ne garantit pas que toutes les
  skills globales ou les 7000 règles soient simultanément dans le contexte.
- Règles/pages différées explicites : pas de prétention à une compréhension ou
  une pertinence sémantique universelle.
- Diagnostics automatiques source et moteur natif optionnel ; la nouvelle boucle
  n’exporte pas automatiquement les snapshots de l’extension au modèle.
- Le témoin rendu texte/classes/tag n’est pas une validation globale du CSS,
  de l’esthétique, des permissions/auth, des finances ou de tous les parcours.
- Réception native vérifiée sur Codex, pas sur les autres fournisseurs.
- L’observation native possède ses hashes de snapshot. Ensuite, seul project.mjs
  a changé pour exclure les metadata installées ; la boucle CLI installée et les
  192 tests ont été exécutés après ce changement. Transport hooks/modèle inchangé.
- Au moment de cette validation, les corrections étaient locales et non poussées.
  Le commit/push ultérieur ne déploie pas une application et ne met pas à jour le
  plugin en cache ; celui-ci reste à actualiser par son mécanisme de distribution,
  pas par écrasement manuel.

## Pièces livrées

Les fichiers de sortie de ce chat contiennent repair-verification.json,
repair-host-receipt.json, repair-browser-observed.json, repair-checks.log et les
captures repair-loop-desktop.png / repair-loop-mobile.png.

Les contrats d’utilisation sont dans docs/installed-runtime.md,
docs/feedback-lifecycle.md et docs/model-loop.md du dépôt.
