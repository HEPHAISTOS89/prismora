# Prismora — catalogue combiné des exclusions visuelles

original synthesis, not deployed skill or measured quality result. Les preuves/test sont à produire dans le navigateur, pas des résultats de cet audit.

**F** — Refus d’intégrité/fonction : résultat interdit sans exception. Changer technique est permis si résultat corrigé.

**D** — Défaut visuel par défaut : ne pas livrer; corriger OU exception spécifique au produit tracée avec preuve rendue.

**C** — Préférence conditionnelle : jamais transformée en blacklist universelle; obligation d’intention/preuve et tous F/D subsistent.

## Matrice source → défaut → correction → exception → preuve

### F01 · F · integrity

Sources : [impeccable skill/reference/craft-floor.md:49–49](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L49-L49), [taste-skill skills/taste-skill/SKILL.md:327–330](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L327-L330), [taste-skill skills/redesign-skill/SKILL.md:79–87](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L79-L87).

- **Motif :** Preuve, KPI, client, disponibilité ou précision inventés présentés comme réels
- **Dommage :** Tromperie du visiteur; décision commerciale erronée
- **Déclencheur :** Toute donnée/quote/logo utilisée comme preuve sans source traçable, ou mock signalé seulement dans commentaire invisible
- **Correction créative :** Remplacer par preuve vérifiée, démonstration explicitement illustrative ou bénéfice vérifiable; supprimer le claim sinon
- **Exception :** Aucune pour claim faux. Mock autorisé uniquement avec étiquette visible et scope explicite; données réelles rondes restent réelles
- **Preuve requise :** Registre claim→source; texte rendu du label; vérifier aucune télémétrie aléatoire présentée live

### F02 · F · integrity

Sources : [taste-skill skills/gpt-tasteskill/SKILL.md:13–20](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/gpt-tasteskill/SKILL.md#L13-L20), [impeccable crates/context/src/context_cli.rs:188–201](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/crates/context/src/context_cli.rs#L188-L201).

- **Motif :** Exécution simulée / autorisation de subagent inventée / instruction host déclassée
- **Dommage :** Fausse preuve et accès non autorisé
- **Déclencheur :** Résultat/test/seed annoncé exécuté sans invocation, ou skill prétend remplacer system/human boundary
- **Correction créative :** Dire plan/non exécuté; respecter hiérarchie et autorisation réellement observée
- **Exception :** Aucune. Exploration fictive peut être nommée hypothèse, jamais résultat
- **Preuve requise :** Trace d’invocation réelle + sortie/erreur; identité d’autorisation; inconnu explicitement inconnu

### F03 · F · inert UI

Sources : [taste-skill skills/redesign-skill/SKILL.md:63–74](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L63-L74), [impeccable skill/reference/craft-floor.md:14–17](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L14-L17).

- **Motif :** Bouton décoratif, lien #, contrôle qui promet mais ne fait rien
- **Dommage :** Parcours interrompu malgré screenshot séduisant
- **Déclencheur :** Tout contrôle affiché activable sans action/route/résultat observable, sauf vrai anchor #id existant
- **Correction créative :** Câbler vraie action, destination, état pending/désactivé expliqué; supprimer affordance mensongère
- **Exception :** Aucune pour promesse inerte. Une démo non opérationnelle est explicitement identifiée
- **Preuve requise :** Cliquer chaque type de contrôle dans parcours critique; URL/état attendu; reload/persistence; reproduction et fix

### F04 · F · inert UI

Sources : [impeccable crates/context/src/serve_question.rs:1014–1019](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/crates/context/src/serve_question.rs#L1014-L1019), [taste-skill skills/taste-skill/SKILL.md:223–228](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L223-L228).

- **Motif :** Succès visuel avant acknowledgement durable
- **Dommage :** Perte de données masquée
- **Déclencheur :** HTTP rejeté, écriture échouée ou choix concurrent mais success toast / Choice recorded
- **Correction créative :** Validation d’ID et réponse, persistence avant ack, inflight idempotent, erreur avec récupération
- **Exception :** Aucune
- **Preuve requise :** Cas réseau offline/4xx/5xx/échec écriture, double click, reload; résultat attendu prouvé et enregistré

### F05 · F · type/colors

Sources : [impeccable skill/reference/craft-floor.md:9–9](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L9-L9), [taste-skill skills/taste-skill/SKILL.md:225–228](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L225-L228).

- **Motif :** Texte/CTA/placeholders illisibles ou invisibles
- **Dommage :** Lecture/action impossible
- **Déclencheur :** Contraste réel inférieur au contrat accessibilité; pixels/gradients impossibles à mesurer sans capture
- **Correction créative :** Changer paire en gardant identité, scrim/solid fallback, poids/taille appropriés; mesurer compositing réel
- **Exception :** Pas de waiver de lisibilité; texte purement décoratif hors information identifié comme tel
- **Preuve requise :** Contraste normal 4.5:1, large 3:1 selon taille/poids réels; UI non-text pertinente 3:1; keyboard focus; screenshot pour fond complexe

### F06 · F · mobile

Sources : [impeccable skill/reference/layout.md:23–24](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L23-L24), [taste-skill skills/taste-skill/SKILL.md:183–183](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L183-L183), [impeccable skill/reference/craft-floor.md:12–14](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L12-L14).

- **Motif :** Contenu, glyphes, actions coupés/recouverts au viewport
- **Dommage :** Information ou tâche inaccessible
- **Déclencheur :** Clipping involontaire, Hscroll page, sticky sur CTA, italic descenders coupées, zoom/localisation qui perd contenu
- **Correction créative :** Recomposer structure et métriques; ne pas masquer overflow pour cacher défaut; réserver safe areas
- **Exception :** Aucune perte de contenu. Crop décoratif volontaire documenté sans fonction/information perdue
- **Preuve requise :** Narrow/intermediate/wide;zoom 200 %; contenu long/localisé; scroll complet; bounds+pixels+tab; appareil/mobile si disponible

### F07 · F · inert UI

Sources : [taste-skill skills/redesign-skill/SKILL.md:68–68](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L68-L68), [taste-skill skills/redesign-skill/SKILL.md:114–129](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L114-L129), [impeccable skill/reference/layout.md:69–69](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L69-L69).

- **Motif :** Interface uniquement souris, ordre visuel opposé au focus, face cachée tabulable
- **Dommage :** Clavier/AT incapables de terminer tâche
- **Déclencheur :** Control non sémantique sans contrat keyboard; focus invisible; modal sans focus management; hidden duplicate interactive
- **Correction créative :** Semantic controls, accessible names, focus visible, inert faces, trap/restore modals, DOM order
- **Exception :** Aucune pour parcours requis
- **Preuve requise :** Tab/ShiftTab/Enter/Space/Escape; ouvrir-fermer/revenir; arbre accessibility; labels et annonces d’erreurs

### F08 · F · motion

Sources : [impeccable skill/reference/animate.md:71–77](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L71-L77), [taste-skill skills/taste-skill/SKILL.md:525–529](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L525-L529).

- **Motif :** Contenu invisible si JS échoue / motion sans branche reduced
- **Dommage :** Page vide ou charge vestibulaire
- **Déclencheur :** opacity: 0 default, reveal seul chemin d’accès; parallax/pin/loop restant sous reduced preference
- **Correction créative :** État initial visible; enhancement progressif; alternative statique ou douce gardant sens/state
- **Exception :** Aucune perte d’accès. Feedback essentiel discret peut rester sous reduced
- **Preuve requise :** JS failure/no enhancement; prefers-reduced-motion; touches repeat/interruption; all content/actions accessibles; loops pause offscreen/hidden

### F09 · F · assets

Sources : [taste-skill skills/taste-skill/SKILL.md:276–281](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L276-L281), [taste-skill skills/redesign-skill/SKILL.md:110–117](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L110-L117).

- **Motif :** Asset cassé, faux team photo ou client logo sans droits/provenance
- **Dommage :** Crédibilité mensongère et contenu inaccessible
- **Déclencheur :** 404/render incompatible mode; modèle fabrique apparence d’équipe/preuve; droits inconnus
- **Correction créative :** Vrai asset autorisé; rôle/alt/crop clair; fallback honnête; générer illustration non documentaire si utile
- **Exception :** Aucune pour fausse preuve/droit revendiqué. Image conceptuelle générée clairement non documentaire
- **Preuve requise :** Manifest provenance/droits/sha; pixels aux crops et modes; alt approprié; absence erreurs network et faux endorsers

### F10 · F · inert UI

Sources : [taste-skill skills/taste-skill/SKILL.md:219–233](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L219-L233), [taste-skill skills/redesign-skill/SKILL.md:69–73](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L69-L73), [taste-skill skills/redesign-skill/SKILL.md:125–128](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L125-L128).

- **Motif :** Only happy path, erreurs opaques, absence sortie/back
- **Dommage :** Utilisateur bloqué sans savoir quoi faire
- **Déclencheur :** État empty/loading/error non implémenté ou impossible à quitter; placeholder-only label
- **Correction créative :** Composer states avec cause/action/recovery; vrai label; préserver input; back/cancel/reset
- **Exception :** Aucune sur états du parcours. Choisir spinner ou skeleton n’est pas l’obligation
- **Preuve requise :** Parcours succès+validation+erreur récupérable+empty+reload; messages rendus actionnables; aucun permanent busy

### F11 · F · performance

Sources : [impeccable skill/reference/animate.md:71–86](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L71-L86), [taste-skill skills/taste-skill/SKILL.md:537–545](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L537-L545).

- **Motif :** Effet lourd monopolise input; CLS du hero/font; animations sans cleanup
- **Dommage :** Tâche lente, jump et crash
- **Déclencheur :** Coût runtime ou changement layout mesuré dépasse budget projet; listener/timer après unmount
- **Correction créative :** Isoler/lazyload/réduire, dimensions réservées, assets optimisés, cleanup; conserver idée focalisée
- **Exception :** Pas d’exception au budget convenu sans revalidation. Coût artistique assumé explicite et accessible
- **Preuve requise :** Profil cible+conditions; timings lab vs field distincts; interactions répétées; unmount/remount; preuve après fix

### D01 · D · hero

Sources : [taste-skill skills/taste-skill/SKILL.md:38–39](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L38-L39), [taste-skill skills/taste-skill/SKILL.md:210–211](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L210-L211), [taste-skill skills/imagegen-frontend-web/SKILL.md:524–529](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L524-L529).

- **Motif :** Hero centré dark mesh identique à tout SaaS sans relation produit
- **Dommage :** Marque interchangeable; aucune hiérarchie spécifique
- **Déclencheur :** Même signature hero appliquée sans thèse/artefact produit, axes libres
- **Correction créative :** Partir d’une scène d’usage/objet/preuve/phrase propriétaire, définir point focal et tension; asymétrie si elle sert
- **Exception :** Message-manifeste, launch ou comparabilité réelle peut justifier centré, pas parce que facile
- **Preuve requise :** Comparer deux directions réellement distinctes; miniature+full render; message/CTA trouvé rapidement; provenance rationale

### D02 · D · hero

Sources : [taste-skill skills/taste-skill/SKILL.md:236–245](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L236-L245), [taste-skill skills/gpt-tasteskill/SKILL.md:31–40](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/gpt-tasteskill/SKILL.md#L31-L40).

- **Motif :** H1 géant, microcopy minuscule, stack badges/stats qui cache CTA
- **Dommage :** Offre et next action illisibles
- **Déclencheur :** À viewport cible le hero ressemble à mur de mots ou nuage labels; CTA repoussé par decoration
- **Correction créative :** Échelle type+image ensemble; une promesse et action dominante; preuve réduite authentique; vrais linebreaks
- **Exception :** Editorial longue lecture ou expérience immersive peut dépasser fold; ne pas appliquer 2 lignes/20 mots à toutes langues
- **Preuve requise :** Screenshot au viewport réellement cible; textes longs/traduits; tâche compréhension→CTA; pas seulement count mots

### D03 · D · hero/copy

Sources : [impeccable skill/reference/craft-floor.md:26–28](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L26-L28), [taste-skill skills/taste-skill/SKILL.md:635–643](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L635-L643), [taste-skill skills/taste-skill/SKILL.md:670–673](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L670-L673).

- **Motif :** Hero metric / Beta / No01 / micro-meta / scarcity comme costume
- **Dommage :** Fausse profondeur ou bruit avant valeur
- **Déclencheur :** Badge/numero/stock/date ajouté pour styliser et ne change aucune décision
- **Correction créative :** Supprimer; laisser produit/lettres/asset porter identité; status réel au bon endroit
- **Exception :** Lancement réel, séquence utile, stock vérifié, docs build peuvent porter ces données
- **Preuve requise :** Source du status et rendu; expliquer décision aidée; rien de pseudo live

### D04 · D · hero/copy

Sources : [impeccable skill/reference/craft-floor.md:27–28](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L27-L28), [taste-skill skills/taste-skill/SKILL.md:253–258](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L253-L258).

- **Motif :** Eyebrow uppercase wide-tracking au-dessus de chaque H2
- **Dommage :** Cadence identique artificielle; hiérarchie répétée
- **Déclencheur :** Label répète headline/topic ou sert de micro-ornement; par défaut zéro eyebrow décoratif
- **Correction créative :** Headline autonome; catégorie utile intégrée nav/content; différencier section par composition
- **Exception :** Catégorie, date publication, audience ou état utile réellement distinct du H2; pas quota automatique
- **Preuve requise :** Comparaison avec/sans; sémantique du label; lisible mobile sans tracking excessif; journal exception

### D05 · D · grid/cards

Sources : [impeccable skill/reference/craft-floor.md:25–25](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L25-L25), [taste-skill skills/taste-skill/SKILL.md:613–613](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L613-L613), [taste-skill skills/imagegen-frontend-web/SKILL.md:525–528](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L525-L528).

- **Motif :** Page composée de cartes icon+H3+paragraphe égales
- **Dommage :** Priorités aplaties; contenu interchangeables
- **Déclencheur :** Container répété pour informations non équivalentes; surtout plusieurs sections clonées
- **Correction créative :** Choisir topology selon job: preuve intégrée, split narratif, comparative table, feature live, editorial spread
- **Exception :** Vrais objets comparables/catalogue/pricing peuvent nécessiter égalité pour reconnaissance
- **Preuve requise :** Map section→job et photo miniature; démontrer objets équivalents; focus/reading order; mobile order

### D06 · D · grid

Sources : [taste-skill skills/taste-skill/SKILL.md:249–252](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L249-L252), [impeccable skill/reference/layout.md:21–23](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L21-L23), [impeccable skill/reference/layout.md:59–59](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L59-L59).

- **Motif :** 3+ sections clone ou zigzag sans progression
- **Dommage :** Rythme monotone, perte de narratif
- **Déclencheur :** Trois blocs consécutifs même rôle visuel sans raison; seuil de revue pas loi du nombre
- **Correction créative :** Changer topology uniquement si priorité change; choisir une pause/proof/pleine largeur/compare avec contenu réel
- **Exception :** Docs/listing/form recurring tasks demandent répétition; jamais varier pour varier
- **Preuve requise :** Storyboard jobs; silhouette avant/après; tâche de scan; même objects garde même pattern

### D07 · D · bento

Sources : [taste-skill skills/taste-skill/SKILL.md:249–250](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L249-L250), [taste-skill skills/imagegen-frontend-web/SKILL.md:579–581](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L579-L581).

- **Motif :** Bento vide ou fausse cellule uniquement pour remplir la grille
- **Dommage :** Sens secondaire au template
- **Déclencheur :** Tile vide/filler, chart gratuit, ratio arbitrary qui coupe contenu
- **Correction créative :** Recalculer tracks et spans à contenu réel; moins cellules; une feature à dominante
- **Exception :** Espace négatif volontaire possible hors faux objet contenu; ne pas prétendre tile interactive vide
- **Preuve requise :** Inventaire tile→content→action; bounds et lecture chaque tile; screen mobile/long data

### D08 · D · bento

Sources : [taste-skill skills/taste-skill/SKILL.md:259–260](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L259-L260), [taste-skill skills/imagegen-frontend-web/SKILL.md:567–572](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L567-L572).

- **Motif :** Mosaïque de panneaux plats identiques, ou variation colorée aléatoire
- **Dommage :** Neutre sans intention ou bruit sans priorité
- **Déclencheur :** Tout a même poids; images/teintes insérées seulement pour atteindre quota 2–3
- **Correction créative :** Hiérarchie spécifique par taille/typographie/crop/média réel; palette et motif unifiant
- **Exception :** Dense app/search catalog peut rester sobre et homogène; pas image quota
- **Preuve requise :** Thumbnail dominants; comparaison content density; vérifier aucun filler asset; screenshots touch/mobile

### D09 · D · cards

Sources : [impeccable skill/reference/craft-floor.md:25–25](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L25-L25), [impeccable skill/reference/craft-floor.md:46–46](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L46-L46), [taste-skill skills/redesign-skill/SKILL.md:93–99](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L93-L99).

- **Motif :** Carte dans carte, border+large shadow+fill sur tout
- **Dommage :** Proximité illisible; cage décorative et ghost depth
- **Déclencheur :** Nesting/enclosure ne signale ni scope ni sélection/élévation
- **Correction créative :** Proximité+hairline; un niveau surface dominant; depth seulement pour relation réelle
- **Exception :** Sections indépendantes à scope clair, hardware direction earn nested enclosures; inner geometry cohérente
- **Preuve requise :** Carte grouping map; squint test; nested actions lisibles; preuve exception de relation plutôt qu’imitation

### D10 · D · grid/cards

Sources : [taste-skill skills/redesign-skill/SKILL.md:58–61](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L58-L61), [impeccable skill/reference/layout.md:18–24](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L18-L24).

- **Motif :** Baselines/CTA/pricing alignés au hasard
- **Dommage :** Comparaison laborieuse et bricolage apparent
- **Déclencheur :** Éléments sémantiquement équivalents désalignés involontairement ou hauteur fixe coupe copy
- **Correction créative :** Partager grille et rythme; optique après géométrie; ne pas forcer tous contenus égaux
- **Exception :** Editorial objets non comparables peuvent avoir tailles/ranges asymétriques décidées
- **Preuve requise :** Overlay bounds+pixels; long content/prix/localization; comparer lignes équivalentes pas rectangles seuls

### D11 · D · type

Sources : [taste-skill skills/taste-skill/SKILL.md:174–180](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L174-L180), [impeccable skill/reference/craft-floor.md:12–12](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L12-L12), [taste-skill skills/imagegen-frontend-web/SKILL.md:540–545](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L540-L545).

- **Motif :** Font premium par réflexe, serif-word patch, headline géant comme seule idée
- **Dommage :** Identité superficielle et désordonnée
- **Déclencheur :** La police choisie parce que premium/AI pool; fragments sans rôle typographique
- **Correction créative :** Échantillon vraie copy; thèse typographique de marque; une famille ou pairing avec rôle/rythme; poids/width/case avant flourish
- **Exception :** Pairing mix ou serif légitime si système de marque/genre; aucun blacklist de familles
- **Preuve requise :** Specimen rendu H1/body/buttons/numbers/langues; font license/loading; justification source; compare fallback

### D12 · D · type

Sources : [taste-skill skills/taste-skill/SKILL.md:183–183](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L183-L183), [taste-skill skills/redesign-skill/SKILL.md:24–29](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L24-L29), [impeccable skill/reference/craft-floor.md:12–12](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L12-L12).

- **Motif :** Retours maladroits, descenders coupées, tracking écrasé, mesure sans contrôle
- **Dommage :** Fatigue et impression inachevée
- **Déclencheur :** Orphan fréquent, squeeze ou clipping à vraie copy; letterspacing<-0.04em déclenche revue
- **Correction créative :** Fluid type/measure, balance sans br forcés partout; métriques glyphes et reserve; texture typographique
- **Exception :** Titre court expressif peut dépasser 6rem/negative tracking si toujours lisible; CJK/RTL pas règle des 65ch
- **Preuve requise :** Pixels à chaque breakpoint+fonts chargées/fallback;zoom 200 %;langues; aucune coupe de glyphes; reading comfort

### D13 · D · type/copy

Sources : [taste-skill skills/taste-skill/SKILL.md:638–652](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L638-L652), [impeccable skill/reference/craft-floor.md:38–39](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L38-L39).

- **Motif :** Monospace caps, rotated labels, numbered sections comme technicité factice
- **Dommage :** Costume dashboard/poster qui remplace sens
- **Déclencheur :** Mono ou serialisation sur prose sans job data/code/reference
- **Correction créative :** Type voix choisie; chiffres tabulaires pour colonnes; labels fonctionnels; retirer strips
- **Exception :** Code, mesure, séquence, editorial/protocol world réel; rotations non-informationnelles possibles
- **Preuve requise :** Rôle de chaque label/font; ordre AT; contraste/lisibilité; aucun faux technical claim

### D14 · D · colors

Sources : [taste-skill skills/taste-skill/SKILL.md:185–207](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L185-L207), [impeccable skill/reference/craft-floor.md:42–42](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L42-L42).

- **Motif :** AI purple glow ou beige-brass-espresso dès que premium
- **Dommage :** Brand disparaît dans prior statistique
- **Déclencheur :** Palette sans contexte marque/usage, notamment combinaison repeated gratuite
- **Correction créative :** Composer rôles à partir matière/usage/brand; explorer familles vraiment distinctes, choisir avec preuve
- **Exception :** Purple, beige, black ou cream fournis/pertinents acceptables; pas remplacement arbitraire pour différenciation
- **Preuve requise :** Tokens+rationale; whole-page capture; contrast toutes paires/modes; compare contexte compétition sans imitation

### D15 · D · colors

Sources : [taste-skill skills/taste-skill/SKILL.md:189–190](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L189-L190), [taste-skill skills/taste-skill/SKILL.md:343–348](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L343-L348), [taste-skill skills/redesign-skill/SKILL.md:35–42](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L35-L42).

- **Motif :** Accents/radius/neutrals changent au hasard d’une section
- **Dommage :** Assemblage copié-collé; états ambigus
- **Déclencheur :** CTA de marque hue drift; mêmes rôles color/surface/radius varient sans rule
- **Correction créative :** Sémantiques tokens partagés; shell+content sections unifiées; custom expression limitée à rôles documentés
- **Exception :** States/data series ont couleurs distinctes; campagne color-block/section inverse peut exprimer récit si contrôlé
- **Preuve requise :** Inventory roles→tokens; snapshots modes/pages; graphe couleurs d’états sémantiques et labels textuels (pas couleur seule)

### D16 · D · gradients

Sources : [impeccable skill/reference/craft-floor.md:33–34](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L33-L34), [taste-skill skills/imagegen-frontend-web/SKILL.md:532–545](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L532-L545).

- **Motif :** Gradient texte, mesh/glass/blur de fond comme raccourci premium
- **Dommage :** Contraste fragile; bruit et look générique
- **Déclencheur :** Effet n’a aucun rôle matériel/info/concept, dupliqué sur tous headers/cards
- **Correction créative :** Poids/scale/crop/détail réel; gradient lumière ciblée ou surface qui supporte sujet; solid fallback
- **Exception :** Direction earned: prisme/light/material/data encoding; gradient text lisible non essentiel
- **Preuve requise :** Image/render réelle; contraste au point minimum; compare without effect; perf on device; fallback

### D17 · D · ornament

Sources : [impeccable skill/reference/craft-floor.md:10–10](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L10-L10), [impeccable skill/reference/craft-floor.md:35–37](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L35-L37), [taste-skill skills/taste-skill/SKILL.md:600–604](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L600-L604).

- **Motif :** Glows, side stripes épais, drop blocks ou progress rings gratuits
- **Dommage :** Confond emphasis/state; décoration remplace contenu
- **Déclencheur :** Chrome attire attention sans relation task; ring/chart sans vraie donnée
- **Correction créative :** Un seul système depth; selection/alert par tokens+sémantique; vraie visualisation ou retrait
- **Exception :** Neobrutalist hard shadow, borderstripe semantic signal, lumière authored moment earned
- **Preuve requise :** Rendered state map+label; shadow/light coherence; before/after focus; source données de chaque chart

### D18 · D · ornament

Sources : [impeccable skill/reference/craft-floor.md:47–48](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L47-L48), [taste-skill skills/taste-skill/SKILL.md:652–652](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L652-L652), [taste-skill skills/imagegen-frontend-web/SKILL.md:535–538](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L535-L538).

- **Motif :** Grain, grid, crosshair, blobs, sketch SVG remplissent surfaces
- **Dommage :** Faux craft cachant weak composition
- **Déclencheur :** Pattern n’organise rien et ne provient pas monde du sujet; noise qui masque la lisibilité
- **Correction créative :** Surface calme ou texture authentique; diagram exact; asset réellement authored au lieu scène SVG approximative
- **Exception :** Blueprint/map/print/handdrawn brand peuvent earn motif; SVG géométrie utile; pas bannir média
- **Preuve requise :** Provenance motif + job;pixel zoom+miniature; contraste; GPU cost; accessible diagram labels

### D19 · D · icon

Sources : [impeccable skill/reference/craft-floor.md:40–40](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L40-L40), [taste-skill skills/taste-skill/SKILL.md:140–147](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L140-L147), [taste-skill skills/redesign-skill/SKILL.md:104–109](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L104-L109).

- **Motif :** Emoji/glyph au hasard, mélanges stroke/optique, rocket/shield automatique
- **Dommage :** Sens incohérent; qualité tool-kit cheap
- **Déclencheur :** Icon choisi sans rôle/consistency; unicode dépendant de l’OS; metaphor plus fort qu’action
- **Correction créative :** Famille homogène/licensed ou set authored cohérent; optical alignment et readable label
- **Exception :** Emoji language social brand véritable; bespoke SVG autorisé; library ni Lucide ni Phosphor seul gage
- **Preuve requise :** Catalogue icon size/stroke/actions; accessible names; pixels à 1x/2x et petites tailles; touch focus

### D20 · D · assets

Sources : [impeccable skill/reference/craft-floor.md:41–47](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L41-L47), [taste-skill skills/taste-skill/SKILL.md:283–296](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L283-L296).

- **Motif :** CSS fake screenshot / SVG scene mal fini / géométrie grossière à la place sujet
- **Dommage :** Produit mensonger et identité sans art direction
- **Déclencheur :** La visual prétend montrer produit/réalité mais assemblage static rectangles/fauxterminal; silhouette détourée approximative
- **Correction créative :** Capture vraie UI, mini component réellement live, asset généré précisément briefé ou retirer; actual alpha matte
- **Exception :** Mock concept visible sans claim factuel; typographic-only site possible quand proposition le mérite; ne pas quota d’images
- **Preuve requise :** provenance preuve produit; interactions du mini réel si promises; inspect crop/alpha/pixels; pas de UI fonctionnelle aplatie en image

### D21 · D · assets

Sources : [taste-skill skills/taste-skill/SKILL.md:276–281](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L276-L281), [taste-skill skills/imagegen-frontend-web/SKILL.md:574–581](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L574-L581).

- **Motif :** Mosquito logos ticker, stock répété silhouette, badges sur image gratuits
- **Dommage :** Trust illisible; esthétique masquer un manque de preuve
- **Déclencheur :** Logo strip minuscule/scroll automatique; image unrelated; texte superposé purement ornemental
- **Correction créative :** Peu preuves vraies et lisibles, stable zone; crop sujet et rôle; caption quand identifie/attribution
- **Exception :** Logo wall contexte connexions/intégrations, pas clients; caption d’image semantic/audio guide authorisé
- **Preuve requise :** Client/integration labels clairs; asset quality at mobile; droits réels; pause if scroll and tous logos accessibles

### D22 · D · copy

Sources : [impeccable skill/reference/craft-floor.md:16–16](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L16-L16), [taste-skill skills/taste-skill/SKILL.md:321–331](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L321-L331), [taste-skill skills/taste-skill/SKILL.md:658–664](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L658-L664).

- **Motif :** Elevate/Seamless ou poésie artisanale et micro-meta au lieu produit
- **Dommage :** Visiteur ne comprend pas valeur/action
- **Déclencheur :** Words could swap between products; unclear referent; cute grammar wrong
- **Correction créative :** Vrai verbe+objet+gain+preuve; copy product language; errors cause/recovery; supprimer la fausse modestie performative
- **Exception :** Voix poétique forte possible si sens concret conservé; mots existants de la marque pas de blacklist lexicale
- **Preuve requise :** Read every visible string/errors/alt; user journey next action clear; vérifier claim factuel; editor review

### D23 · D · copy

Sources : [taste-skill skills/taste-skill/SKILL.md:226–227](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L226-L227), [taste-skill skills/taste-skill/SKILL.md:244–246](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L244-L246), [taste-skill skills/redesign-skill/SKILL.md:94–102](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L94-L102).

- **Motif :** CTA synonymes et filled/ghost pair partout, footer saturé de liens
- **Dommage :** Décisions redondantes; tunnel diffused
- **Déclencheur :** Deux promesses du même résultat présentées comme choix; labels inconsistent; action secondaire compete
- **Correction créative :** Un label par intention stable; action répétée aux points utiles; secondaire vraie action; footer essentiel
- **Exception :** Même intention peut apparaître nav/hero/end; contexte peut changer label si tâche/état diffère et preuve
- **Preuve requise :** Mapping clic intention→action; compréhension labels; nav/footer mobile; labels longs localisés avec wrap accessible

### D24 · D · copy/ornament

Sources : [taste-skill skills/taste-skill/SKILL.md:645–683](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L645-L683).

- **Motif :** Locale/weather/version/dots/scroll cue/photocredit décoratifs
- **Dommage :** Bruit et fausse authenticité
- **Déclencheur :** Strip ne change ni decision ni navigation; faux photographe; indice animé ajouté pour remplir
- **Correction créative :** Supprimer; facts utiles près tâche; point d’état avec texte/données; vrai crédit auteur
- **Exception :** Physical venue/timezones/launch/docs réels; scrollcue si méthode navigation réellement peu évidente
- **Preuve requise :** Source facts; sémantique de chaque ornement; comparer sans; tâche de découverte; aucun crédit inventé

### D25 · D · motion

Sources : [impeccable skill/reference/animate.md:3–10](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L3-L10), [impeccable skill/reference/animate.md:23–48](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L23-L48), [taste-skill skills/taste-skill/SKILL.md:358–361](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L358-L361).

- **Motif :** Fade-rise sur chaque section, loops/marquee/pin car library disponible
- **Dommage :** Animation debt, attente et dilution du moment focal
- **Déclencheur :** Même entrance répétée; motion ne communique feedback/state/relation/thesis
- **Correction créative :** Une séquence authored motivée en Persuade/Experience; feedback secondaire calmes; Operate/Read rapides
- **Exception :** List stagger réel ou données live répétées peut être utile; pas de quota bibliothèque/max-one universel
- **Preuve requise :** Motion phrase de rôle+demo; comparer au statique;keyboard/touch/reduced;pause caché/hors écran; temps de frame

### D26 · D · motion

Sources : [impeccable skill/reference/animate.md:61–71](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L61-L71), [taste-skill skills/taste-skill/SKILL.md:509–524](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L509-L524), [taste-skill skills/redesign-skill/SKILL.md:148–150](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L148-L150).

- **Motif :** Scroll hijack, magnetic CTA, custom cursor ou animation de layout non bornés
- **Dommage :** User navigation empêchée; latence des entrées
- **Déclencheur :** effet capture wheel/focus or moves hit target; état React à chaque frame; accès contenu dépend du pin
- **Correction créative :** Native scroll/functional target stable; WAAPI/CSS/FLIP or bibliothèque existante; bounded performance
- **Exception :** Experience choreographed earned, contrôles utilisateur and keyboard/fallback natif; listener scroll passif n’est pas automatiquement faute
- **Preuve requise :** resize+scroll+touch+clavier+usage répété;anchors/back;reduced statique;profil réel; zone activable stable

### D27 · D · mobile

Sources : [taste-skill skills/taste-skill/SKILL.md:247–248](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L247-L248), [taste-skill skills/taste-skill/SKILL.md:260–260](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L260-L260), [impeccable skill/reference/layout.md:23–24](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L23-L24).

- **Motif :** Nav doubleline accidentelle, fixed hero à 100vh, compression du desktop seulement
- **Dommage :** Actions coupées et densité incontrôlée
- **Déclencheur :** hauteur/orientation non supportée, menu long, petites cibles/cadrage; fallback absent
- **Correction créative :** breakpoint/conteneur piloté par contenu; d/svh selon besoin sans clipping fixe; priorités navigation; safe area
- **Exception :** Intentional multi-rangée nav peut être clairement groupée; mobile 2 colonnes utile;768px n’est pas une loi
- **Preuve requise :** 320/narrow/intermediate/wide+landscape;labels longs;clavier mobile;ouvrir/fermer tous les menus;focus DOM order

### D28 · D · inert UI

Sources : [impeccable skill/reference/craft-floor.md:29–29](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L29-L29), [taste-skill skills/redesign-skill/SKILL.md:96–99](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L96-L99), [impeccable skill/reference/mode-operate.md:7–15](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/mode-operate.md#L7-L15).

- **Motif :** Modal par réflexe, dashboard costume paper/cockpit/terminal
- **Dommage :** Tâche lente et controls inconnus
- **Déclencheur :** Édition simple exigeant un popup;la direction fournit navigation incohérente; métaphore alternative coûteuse à apprendre
- **Correction créative :** Choisir édition inline, disclosure ou sheet selon la tâche; conserver un shell familier centré sur le travail; exprimer la direction par type, palette, densité et geste distinctif cohérents.
- **Exception :** focus protégé/confirmation destructive peut justifier un modal; audience authentiquement terminal peut justifier une vraie interface de commande
- **Preuve requise :** terminer tâche primaire temps/erreurs;keyboard;retour du focus;comparer le workflow initial;aucune fonction perdue à cause de décoration

### C01 · C · type

Sources : [taste-skill skills/taste-skill/SKILL.md:169–181](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L169-L181), [taste-skill skills/redesign-skill/SKILL.md:22–28](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L22-L28), [taste-skill skills/soft-skill/SKILL.md:15–16](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/soft-skill/SKILL.md#L15-L16).

- **Motif :** Familles Inter/Roboto/Arial, serif et poids spécifiques
- **Dommage :** Aucun dommage intrinsèque; danger choix non décidé
- **Déclencheur :** Évaluer identité source/langue/licence/lisibilité, pas blacklist de nom de font
- **Correction créative :** Choisir par specimen et sujet; système existant légitime; caractériser tradeoff
- **Exception :** Non applicable: propriété conditionnelle; D11 interdit le réflexe sans intention
- **Preuve requise :** contenu réel specimen, glyphes langues, loading/metrics;pas de remplacement gratuit de police sur une retouche

### C02 · C · colors

Sources : [taste-skill skills/taste-skill/SKILL.md:585–585](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L585-L585), [impeccable crates/context/src/palette_data.rs:136–136](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/crates/context/src/palette_data.rs#L136-L136).

- **Motif :** Blanc/noir purs, teinte, capchroma et blanc sur fond coloré
- **Dommage :** Interdictions contradictoires et white-on-bright dangereux
- **Déclencheur :** Évaluer les paires de couleurs effectivement rendues, pas la valeur hex ou la saturation seules.
- **Correction créative :** Gamut/contrast foreground/background puis visual judgment; tokens semantic
- **Exception :** Non applicable; F05 reste obligatoire. Écart aux contraintes upstream n’est pas une dérogation de contraste
- **Preuve requise :** Mesure contraste+composite; screenshot écran réel; modes réellement ciblés; labels et couleurs des données

### C03 · C · cards

Sources : [taste-skill skills/soft-skill/SKILL.md:42–48](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/soft-skill/SKILL.md#L42-L48), [impeccable skill/reference/craft-floor.md:25–25](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L25-L25), [impeccable skill/reference/craft-floor.md:46–46](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L46-L46).

- **Motif :** Nesting, radii, border+shadow, pills vs square
- **Dommage :** Ni 12–16px ni hardware enclosure n’est universel
- **Déclencheur :** Choix direction doit établir relation géométrie/touch/proximité
- **Correction créative :** Radius scale par rôle; border/shadow coexistence seulement si deux rôles distincts
- **Exception :** Une direction matière/hardware peut justifier cette architecture; jamais un bouton interactif imbriqué dans un autre bouton.
- **Preuve requise :** Rendered hierarchy+focus; touch; HTML conforme valide; journal d’exception D09

### C04 · C · gradients/ornament

Sources : [taste-skill skills/redesign-skill/SKILL.md:39–43](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L39-L43), [impeccable skill/reference/craft-floor.md:47–48](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L47-L48), [taste-skill skills/imagegen-frontend-web/SKILL.md:724–754](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L724-L754).

- **Motif :** Noise, glass, gradients, abstract spheres et shader
- **Dommage :** Technique pas défaut en soi; dommages réplication/coût
- **Déclencheur :** D16/D18 ciblent les effets gratuits; sinon la technique est un choix de direction à vérifier.
- **Correction créative :** asset/dessin/shader selon role; lumière brand; fallback solide
- **Exception :** Usage justifié par une direction artistique explicite et une scène produit.
- **Preuve requise :** Pixel+temps de frame+fallback et accessibility; aucune texture obligatoire or grain

### C05 · C · grid

Sources : [taste-skill skills/taste-skill/SKILL.md:251–252](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L251-L252), [impeccable skill/reference/layout.md:59–59](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L59-L59), [taste-skill skills/gpt-tasteskill/SKILL.md:22–29](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/gpt-tasteskill/SKILL.md#L22-L29).

- **Motif :** Nombre de sections/familles, AIDA, symmetry/asymmetry
- **Dommage :** Les quotas produisent de la variation aléatoire ou imposent des cartes au mauvais parcours.
- **Déclencheur :** Appliquer objectif Persuade/Operate/Read/Experience; jobmap
- **Correction créative :** Privilégier la cohérence narrative ou la clarté du service avant la variation; comparer des alternatives réellement distinctes.
- **Exception :** répétition utilisable correcte; lancement centré; aucun AIDA universel
- **Preuve requise :** Storyboard/refinedtask; directions alternatives distinguables en miniature; preuve de parcours utilisateur

### C06 · C · hero/assets

Sources : [taste-skill skills/taste-skill/SKILL.md:267–274](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L267-L274), [taste-skill skills/taste-skill/SKILL.md:296–296](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L296-L296), [taste-skill skills/imagegen-frontend-web/SKILL.md:402–428](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L402-L428).

- **Motif :** Obligation imagegen et un comp par section, minimum 2–3 photos
- **Dommage :** Coût/latence/visualfiller sans utilité; texte UI baked
- **Déclencheur :** Choisir capacité réellement disponible et valeur de l’asset par surface
- **Correction créative :** Planifier rôle, cadrage, alpha et couches de parallaxe; utiliser imagegen natif pour un média original utile; implémenter typographie et contrôles dans le DOM.
- **Exception :** landing typographique, documentation ou admin sans photos légitime; asset authentique souvent mieux; aucun quota d’images
- **Preuve requise :** Manifest : asset, rôle/source/invocation modèle quand disponible; pas de claim modèle 2.5 sans preuve de l’outil; pixels de l’intégration réelle/motion

### C07 · C · motion

Sources : [taste-skill skills/soft-skill/SKILL.md:69–75](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/soft-skill/SKILL.md#L69-L75), [taste-skill skills/taste-skill/SKILL.md:522–529](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L522-L529), [impeccable skill/reference/animate.md:38–46](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L38-L46), [impeccable skill/reference/animate.md:71–77](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/animate.md#L71-L77).

- **Motif :** Only transform/opacity vs filtres de matière/clip/shadow, spring imposé et GSAP
- **Dommage :** Bans techniques cachent runtime ou imposent spectacle
- **Déclencheur :** Le budget, le sens et l’appareil guident le choix; toute motion spatiale possède une branche réduite adaptée.
- **Correction créative :** solution simple et efficace dans la stack existante;effet matériel borné quand justifié;feedback immédiat
- **Exception :** effets avancés autorisés dans le budget mesuré, aucune bibliothèque obligatoire
- **Preuve requise :** Profile target; fallback statique; input latency;pas de risque de layout;métrique mesurée, pas présomption GPU rapide

### C08 · C · copy

Sources : [taste-skill skills/taste-skill/SKILL.md:685–701](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L685-L701), [taste-skill skills/taste-skill/SKILL.md:335–339](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L335-L339), [impeccable skill/reference/craft-floor.md:16–16](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L16-L16).

- **Motif :** Em/en dash zéro, quote3lines, limite de mots
- **Dommage :** Linguistique mutilée, citation altérée; ne constitue pas une preuve de qualité
- **Déclencheur :** Clarté, citation source/texte juridique et langue > punctuation blacklist
- **Correction créative :** Edit for sense/scan; excerpt honest with ellipsis/link when permitted; never modifier silencieusement un fait
- **Exception :** La voix de marque ou la langue peut nécessiter du texte long ou une ponctuation spécifique; D22 interdit néanmoins la copy vide.
- **Preuve requise :** Langue rendue/lisibilité+fidélité à l’extrait source;texte auteur/juridique conservé

### C09 · C · colors/mobile

Sources : [taste-skill skills/taste-skill/SKILL.md:531–535](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L531-L535), [impeccable skill/reference/craft-floor.md:42–42](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L42-L42), [taste-skill skills/taste-skill/SKILL.md:343–348](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L343-L348).

- **Motif :** Dualmode obligatoire et thèmeunique sans inversions
- **Dommage :** Double scope sans besoin ou récit limité par une recette
- **Déclencheur :** Définir les modes réellement supportés et le contrat de la scène d’usage.
- **Correction créative :** Tester chaque mode promis; choisir délibérément les surfaces expressives; ajouter un toggle de thème seulement s’il est justifié.
- **Exception :** Page de marque à thème unique légitime; app follows préférences utilisateur; inversions intentionnelles de sections sémantiques
- **Preuve requise :** Screens modes réellement supportés; contrast+parité hiérarchie; tout claim scope clair

### C10 · C · icon/assets

Sources : [taste-skill skills/taste-skill/SKILL.md:143–144](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L143-L144), [impeccable skill/reference/craft-floor.md:40–40](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L40-L40), [impeccable skill/reference/craft-floor.md:47–47](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/craft-floor.md#L47-L47).

- **Motif :** SVG original banned, Lucide banned, image réelle mandatory
- **Dommage :** Empêche assets originaux et utilesdiagrammes
- **Déclencheur :** Rôle métier+critique de qualité, pas format ou bibliothèque blacklist
- **Correction créative :** Choisir une bibliothèque cohérente ou des dessins/icônes originaux; imagegen pour des médias organiques, DOM/SVG pour des géométries interactives.
- **Exception :** vecteur original ou typographie seule legitimate; D19/D20 refusent toujours les approximations bâclées
- **Preuve requise :** Inspecter les pixels réels à la taille prévue;labels des géométries; provenance; SVG utile et accessible

### C11 · C · mobile/layout

Sources : [taste-skill skills/taste-skill/SKILL.md:558–558](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L558-L558), [impeccable skill/reference/layout.md:23–24](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/reference/layout.md#L23-L24).

- **Motif :** Tout mobile à une colonne768, 100dvh systématique
- **Dommage :** Perte de comparaison ou safe area avec clavier
- **Déclencheur :** Use task/conteneur/test de layout rather than breakpoint fixe
- **Correction créative :** Adapter la structure responsive aux priorités et à l’information; 2 colonnes ou une table scrollable sont permises quand elles servent réellement la tâche.
- **Exception :** Catalogue/table/compare peut défiler multi-colonne documenté; pas de scroll horizontal de toute la page
- **Preuve requise :** Viewport+zoom+contenu long+touch/clavier proof; focus order and états sticky; toute information accessible

### C12 · C · copy/assets

Sources : [taste-skill skills/taste-skill/SKILL.md:281–281](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L281-L281), [taste-skill skills/taste-skill/SKILL.md:667–668](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L667-L668), [taste-skill skills/imagegen-frontend-web/SKILL.md:557–565](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/imagegen-frontend-web/SKILL.md#L557-L565).

- **Motif :** Logo-only/caption-free et names noAcme
- **Dommage :** Supprime une provenance utile ou renomme une vraie marque.
- **Déclencheur :** Verify rôle exact/source; vérité marque prime sur liste nomenclature
- **Correction créative :** Conserver labels, crédits et contexte utiles; identifier les marques d’exemple; ne jamais renommer le produit réel de l’utilisateur.
- **Exception :** Vraie marque nommée Acme/etc conservée; labels d’intégrations distinguent intégrations et vrais clients
- **Preuve requise :** Source de l’affirmation et claim rendu;alt/lisibilité du logo; aucun photographe/client inventé

### C13 · C · inert UI

Sources : [taste-skill skills/taste-skill/SKILL.md:221–224](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L221-L224), [taste-skill skills/redesign-skill/SKILL.md:65–74](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L65-L74).

- **Motif :** Skeleton systématique, press-scale systématique, smooth systématique
- **Dommage :** Interactions lentes ou imprécises; inconfort dans un workflow chargé.
- **Déclencheur :** Le feedback de sens et d’état est obligatoire; le mécanisme est conditionnel.
- **Correction créative :** Spinner progression courte inconnue, skeleton du layout prévisible, état live/texte; cible stable; smooth désactivé sous reduced motion
- **Exception :** Un changement d’état immédiat est souvent préférable; une animation n’est pas nécessaire pour donner une impression de vie.
- **Preuve requise :** Rendre les vrais états; activation du bouton au clavier;reduced motion;latence et interruption;not happy path visuel seulement

### C14 · C · refonte

Sources : [impeccable skill/SKILL.src.md:30–30](https://github.com/pbakaus/impeccable/blob/e103efe779e2dd01274dabae83531fef00bf2563/skill/SKILL.src.md#L30-L30), [taste-skill skills/redesign-skill/SKILL.md:10–14](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/redesign-skill/SKILL.md#L10-L14), [taste-skill skills/taste-skill/SKILL.md:804–831](https://github.com/Leonxlnx/taste-skill/blob/ce26fc25c0e5e8cab638f883de62d9a86ee5e45b/skills/taste-skill/SKILL.md#L804-L831).

- **Motif :** Refonte réduite à un changement de police ou apparence antérieure sanctuarisée vs réécriture totale
- **Dommage :** Ne répond pas à la demande ou détruit les invariants métier
- **Déclencheur :** User demande une refonte: define remplacement visuel vs préservation des fonctions; utilisateur demande du polish: préserver identité
- **Correction créative :** Une refonte change réellement structure, typographie ou direction artistique; elle préserve routes, vérité du contenu, comportement métier et consentement, dans un lot isolé vérifiable.
- **Exception :** Retouche ciblée légitime quand demandée; no migration de framework non demandée
- **Preuve requise :** direction avant/après rationale + silhouette distincte; tests de non-régression des parcours and fonctions et données inchangées

