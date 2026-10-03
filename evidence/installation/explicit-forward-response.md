### Contrat de surface — portail de commissions

- **Visiteur / tâche :** hypothèse de travail — créateur affilié consultant ses commissions, leur statut de vérification et l’action suivante disponible.
- **Connu :** rendu premium, plus clair, distinction explicite entre données vérifiées et actions possibles.
- **Inconnu matériel :** audience exacte, règles de vérification, états métier, routes, données et actions réellement supportées.
- **Décisions visuelles :**
  - résumé des commissions en tête, sans faux luxe noir/or ;
  - statuts textuels explicites — **Vérifié**, **En attente**, **À corriger** — jamais indiqués uniquement par couleur ;
  - historique dense et lisible, avec preuve/source de vérification ;
  - bloc **Prochaine étape** séparé des montants pour éviter de confondre information et action.

### Vérifications navigateur prévues — non exécutées

1. Charger le portail avec une réponse commissions synthétique en erreur `500` → vérifier qu’aucun montant n’est présenté comme vérifié et qu’un message contextualisé avec **Réessayer** apparaît.
2. Rétablir la fixture en succès `200`, puis cliquer **Réessayer** → vérifier que l’erreur disparaît sans rechargement complet ni lignes dupliquées.
3. Simuler une perte réseau pendant l’action primaire → vérifier que le bouton empêche le double envoi, conserve le contexte et permet une nouvelle tentative explicite après reconnexion.

### Périmètre préservé

Portail web de commissions uniquement ; stack, marque, terminologie, routes et capacités existantes conservées. Aucun déploiement, écriture Production, soumission réelle ou invention de preuve.

**Question nécessaire avant tout changement conséquent :** ce portail est-il destiné aux **créateurs**, aux **administrateurs**, ou aux deux avec des vues distinctes ?

Chargement réussi par outils des fichiers installés :

- `/Users/hephaistos/.codex/plugins/cache/prismora-private/prismora/0.1.1/skills/prismora/SKILL.md`
- `/Users/hephaistos/.codex/plugins/cache/prismora-private/prismora/0.1.1/skills/prismora-brief/SKILL.md`

**Décision modifiée par les instructions :** « premium » n’est pas traduit automatiquement en noir/or ; la direction privilégie la hiérarchie, la preuve et la récupération d’erreur. Aucun rendu ni parcours navigateur n’a été vérifié.