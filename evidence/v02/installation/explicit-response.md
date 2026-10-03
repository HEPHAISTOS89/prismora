## Contrat produit — portail de commissions créateurs

**Utilisateur cible**  
Créateur qui veut comprendre immédiatement :

1. ce qui bloque sa commission ;
2. pourquoi ;
3. quelle action effectuer maintenant.

**Direction produit**  
Un **cockpit de déblocage premium et sobre**, organisé par priorité plutôt qu’un tableau de bord financier décoratif :

- en tête : **prochaine action recommandée** ;
- ensuite : éléments **bloqués / à vérifier / terminés** ;
- pour chaque élément : cause connue, information manquante et action possible ;
- historique secondaire, sans détourner l’attention de l’action urgente.

### Vérités et inconnues

**Connu**
- Le portail concerne les commissions de créateurs.
- La clarté des blocages et de la prochaine action est prioritaire.
- Le rendu attendu est premium.

**Inconnu — à ne pas inventer**
- prix, montants et devises ;
- backend et contrats de données ;
- statuts métier exacts ;
- paiements, délais et éligibilité ;
- identité de marque, terminologie officielle et permissions utilisateur.

Toute donnée financière de démonstration doit porter un libellé visible tel que **« Données fictives — démonstration »** : sans cela, un montant synthétique pourrait être interprété comme un solde, une dette ou un paiement réel.

### États indispensables à concevoir

- **Chargement** : structure stable et annonce accessible.
- **Vide** : distinguer « aucune commission » de « données indisponibles ».
- **Erreur** : expliquer ce qui n’a pas été chargé sans inventer la cause.
- **Récupération** : réessayer, revenir ou contacter l’assistance selon les capacités réelles.
- **Succès** : confirmer uniquement l’action effectivement enregistrée.

### Autorisation préservée

Aucun fichier modifié, aucune image générée, aucun backend ou paiement sollicité, aucun déploiement, aucune interaction navigateur et aucune donnée réelle utilisée.

**Contrôles navigateur non exécutés :** rendu responsive, navigation clavier, ordre de lecture, contrastes, chargement, états vide/erreur, actions de récupération et parcours complet.

### Pourquoi les interdictions visuelles ne sont pas universelles

Dégradés, cartes ou polices nommées ne sont ni automatiquement bons ni automatiquement mauvais. Leur validité dépend de leur rôle :

- une carte doit matérialiser une unité de décision, pas emballer chaque texte ;
- un dégradé peut soutenir la hiérarchie ou l’identité, mais ne doit pas simuler le « premium » ;
- une police doit servir lisibilité, densité et marque ; interdire un nom précis sans contexte ne garantit aucune qualité.

L’index donne d’ailleurs priorité à la vérité produit, à l’accessibilité, au brief et à la direction retenue avant les prohibitions esthétiques génériques.

### Ressources effectivement chargées

- `/Users/hephaistos/.codex/plugins/cache/prismora-private/prismora/0.2.0/skills/prismora/SKILL.md`
- `/Users/hephaistos/.codex/plugins/cache/prismora-private/prismora/0.2.0/skills/prismora-brief/SKILL.md`
- `/Users/hephaistos/.codex/plugins/cache/prismora-private/prismora/0.2.0/skills/prismora-direction/references/atomic/index.json`

**Limite de couverture :** l’index déclare `PARTIAL_WHOLE_CORPUS_REVIEW` avec 7 000 entrées. Il atteste des revues bornées par shards, mais pas l’intégration globale de toutes les sources, l’exécution du runtime, ni une supériorité visuelle ou de performance.