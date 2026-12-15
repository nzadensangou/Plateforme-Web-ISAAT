# Audit du 2026-12-15

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagrammes d'états-transitions — `.agents/diagrammes-etats-transitions/`

Voir aussi `.agents/diagramme-classes-metier/` pour le modèle de la publication.

## Tâches réalisées
- Reprise de deux croquis manuscrits de l'utilisateur (provenant d'une autre
  branche) en diagrammes draw.io SVG sur fond blanc, dans
  `diagrammes/etats_transitions/` :
  - `diagramme_etats_session_utilisateur.drawio.svg` : Non authentifié → En cours
    de vérification → décision (identifiants non valides : retour à Non
    authentifié ; valides : Authentifié, espace selon le rôle) → Déconnecté.
  - `diagramme_etats_publication.drawio.svg` : Brouillon → Publié (publication par
    l'administration) → Mis à jour (modification du contenu) → Archivé (fin de
    validité).
- Les fichiers contiennent le modèle draw.io modifiable dans l'attribut `content`
  (comme les autres diagrammes du dépôt).
- Rendu vérifié dans Chromium.

## Décisions et résultats
- Les états, gardes et transitions des croquis sont reproduits tels quels ;
  seule la mise en forme est normalisée.

## Points restant à traiter
- Écarts avec le reste du projet, à trancher par l'équipe :
  - Le modèle métier et le site d'essai ne connaissent que deux états de
    publication (BROUILLON, PUBLIE) : « Mis à jour » et « Archivé » n'existent
    pas.
  
## Fichiers concernés
- `diagrammes/etats_transitions/diagramme_etats_session_utilisateur.drawio.svg`
- `diagrammes/etats_transitions/diagramme_etats_publication.drawio.svg`

# Audit du 2026-12-15-02

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagrammes d'états-transitions — renommage et retrait du blocage de connexion

## Tâches réalisées
- Le diagramme « Communiqué » devient « Publication » :
  `diagramme_etats_publication.drawio.svg` remplace
  `diagramme_etats_communique.drawio.svg`. Les états (Brouillon, Publié, Mis à
  jour, Archivé) sont inchangés.
- Le blocage temporaire après 3 échecs de connexion est abandonné (décision de
  l'utilisateur). Mis à jour : diagrammes de séquence système et technique de
  « Se connecter » (boucle « tant que la connexion échoue », plus de blocage ni
  de compteur d'échecs), description textuelle `se-connecter.tex` (scénario
  alternatif 3c retiré), `docs/pile-technologique.md` (règle de blocage retirée).
- Le diagramme de session n'avait pas ce blocage : aucun changement.
- Le code du site est sur la branche `essai-site` : modification faite là, voir
  `.agents/site/site.md` de cette branche (audit 2026-12-15-06).

## Points restant à traiter
- « Mis à jour » et « Archivé » restent absents du modèle métier et du site
  (deux états seulement : BROUILLON, PUBLIE).
