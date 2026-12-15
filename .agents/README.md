# Instructions pour les agents

## Organisation par sujets de discussion

Les agents doivent regrouper leurs tâches par sujet de discussion. Le point
d'entrée d'un sujet est le dossier parent qui le représente : le nom de ce
dossier est l'identifiant du sujet.

Exemple :

```text
.agents/
	frontend/
		frontend.md
		accessibilite/
			accessibilite.md
		animations/
			animations.md
	backend/
		backend.md
```

Règles :

- Un dossier parent représente un sujet de discussion et son nom est son
  identifiant. Le nom doit être court, stable, explicite et écrit en
  `kebab-case`.
- Le fichier d'historique du sujet se trouve directement dans ce dossier et
  porte le même nom que lui : `frontend/frontend.md` pour le sujet
  `frontend`.
- Un sous-dossier représente un sous-sujet. Cette règle est récursive, sans
  limite de profondeur : chaque sous-sujet possède son propre fichier
  `nom-du-sous-dossier.md`.
- Une tâche doit être enregistrée dans le fichier du sujet qui la concerne.
  Lorsqu'elle touche plusieurs sujets, elle doit être référencée dans chacun
  d'eux, sans dupliquer inutilement son contenu.
- Aucun `README.md` supplémentaire ne doit être créé dans les dossiers de
  sujets : le fichier portant le nom du dossier est leur point d'entrée et
  leur historique.
- Les agents doivent rechercher le dossier, son fichier homonyme et les
  audits existants avant d'ajouter une nouvelle intervention.

## Historique cumulatif et audits

L'historique contenu dans chaque fichier de sujet est append-only. Aucun
fichier existant ne doit être supprimé, vidé, renommé ou remplacé pour
enregistrer un nouvel audit.

À chaque nouvelle intervention :

1. Lire l'historique du sujet et, si nécessaire, ceux des sous-dossiers
   concernés.
2. Ouvrir le fichier homonyme du dossier sujet, par exemple
   `frontend/frontend.md`.
3. Ajouter l'intervention à la fin de ce fichier, dans une nouvelle section
   datée. Le contenu existant doit rester inchangé.
4. Si plusieurs interventions ont lieu le même jour, ajouter l'heure ou un
   suffixe séquentiel au titre, par exemple `2026-11-08-02`.
5. Ne jamais corriger rétroactivement un ancien audit. Ajouter une nouvelle
   entrée qui décrit la correction, son motif et le lien vers l'entrée
   concernée.

Chaque audit doit indiquer au minimum :

```markdown
# Audit du AAAA-MM-JJ

## Agent
Nom ou identifiant de l'agent

## Sujet
Nom et chemin du dossier sujet, depuis le point d'entrée

## Tâches réalisées
- ...

## Décisions et résultats
- ...

## Points restant à traiter
- ...

## Fichiers concernés
- `chemin/vers/le/fichier`
```

## Règles de fusion

Lorsqu'une intervention doit être ajoutée à l'historique précédent, l'agent
doit :

- conserver l'intégralité du contenu précédent ;
- ajouter une nouvelle section datée à la fin du fichier homonyme, séparée par
  un titre clair ;
- identifier l'agent, la date et le sujet de la nouvelle entrée ;
- éviter les doublons en faisant référence à l'audit existant plutôt qu'en le
  recopiant plusieurs fois ;
- vérifier après écriture que le fichier précédent existe toujours et que son
  contenu n'a pas été tronqué.

L'ordre de lecture et de fusion est l'ordre lexicographique des chemins, puis
l'ordre chronologique des entrées dans les fichiers homonymes. En cas de
conflit, la dernière entrée datée signale le conflit et documente la décision
prise ; elle ne réécrit pas les entrées antérieures.

## Compte rendu de l'agent

La réponse finale de l'agent doit rester concise et mentionner :

- le sujet et le chemin du fichier homonyme mis à jour ;
- les tâches réalisées ;
- les validations effectuées ;
- les points non résolus ou les actions à reprendre.
