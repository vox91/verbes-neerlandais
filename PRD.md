# PRD : Ketch

| | |
|---|---|
| **Produit** | Ketch, application de révision du néerlandais |
| **Statut** | En ligne, en cours d'essai |
| **Mise à jour** | 2 janvier 2027 |
| **Application** | https://vox91.github.io/Ketch/ |

## 1. Résumé

Ketch aide des personnes francophones ou anglophones à mémoriser les points du néerlandais qui s'apprennent par la répétition : verbes irréguliers, terminaisons des verbes réguliers et prépositions fixes. On révise par séances courtes sur son téléphone, sans compte et même sans réseau.

Un ketch est un voilier à deux mâts. Son nom reprend aussi des lettres de SoFTKeTCHuP, le moyen mnémotechnique des verbes réguliers.

## 2. Problème

- Les listes de verbes et de prépositions se relisent, mais se retiennent mal sans se tester.
- Ces formes suivent peu de règles : il faut les revoir plusieurs fois, au bon moment.
- Le contenu d'un cours reste sur papier, alors que les moments libres se passent avec le téléphone.

## 3. Public

**Principal** : une personne qui suit un cours de néerlandais, parle français et révise sur un téléphone Android.

**Secondaire** : une personne anglophone avec le même besoin.

## 4. Objectifs

1. Permettre une révision utile en quelques minutes.
2. Faire revenir chaque élément au bon moment, les erreurs en premier.
3. Accueillir de nouveaux thèmes sans compliquer la navigation.
4. Rester utilisable par tous, hors ligne et sans compte.

### Hors périmètre

- Apprendre le néerlandais depuis zéro ou remplacer un cours.
- Évaluer l'expression orale ou écrite libre.
- Comptes, synchronisation entre appareils, classements, publicité.
- Publication sur un magasin d'applications.

## 5. Principes

- **Se tester plutôt que relire** : la réponse est toujours cachée d'abord.
- **Espacer et mélanger** les révisions.
- **Corriger tout de suite**, avec une explication quand une règle existe.
- **Dire d'où vient le contenu** : dictionnaire, cours ou texte écrit par Claude.
- **Rester simple** : aucun thème vide ou « bientôt disponible ».

## 6. Parcours

```
Accueil ── Réviser ──> 10 questions ──> Bilan ──> Accueil
   └────── Thème ────> S'exercer | Règle | Liste
```

## 7. Fonctions actuelles

### 7.1 Accueil
- Carte « Réviser » avec le nombre d'éléments à revoir.
- Thèmes groupés (Verbes, Mots, Phrases) avec la progression de chacun. Un groupe sans thème ne s'affiche pas.

### 7.2 Séance de révision
- Jusqu'à 10 questions, tirées des thèmes commencés. Si rien n'est commencé, la séance part des verbes irréguliers.
- Ordre : erreurs, éléments à revoir, puis nouveautés.
- Une question ratée revient dans la séance jusqu'à être réussie.
- Le bilan donne le nombre de réponses justes du premier coup et la correction des erreurs.

### 7.3 Thèmes

| Thème | Contenu | Exercice | Règle | Liste |
|---|---|---|---|---|
| Verbes irréguliers | 144 verbes | Carte à retourner | – | Oui, avec recherche |
| Réguliers : -te ou -de | 48 verbes | Choix entre deux terminaisons | SoFTKeTCHuP | Oui |
| Prépositions fixes | 52 questions | Phrase à trou, quatre choix | – | Oui, par préposition |

### 7.4 Calendrier de révision
- Un élément réussi revient après 1, 3, 7, 16, puis 35 jours.
- Une erreur le ramène au début.
- Un élément est « su » s'il a été réussi depuis sa dernière erreur.
- Réussir un élément avant sa date prévue ne change pas son calendrier.

### 7.5 Autres fonctions
- Interface et traductions en français ou en anglais.
- Phrase d'exemple remplaçable par une phrase personnelle sur les cartes.
- Lecture à voix haute avec la voix néerlandaise du téléphone.
- Annuler, mélanger, remettre un thème à zéro après confirmation.
- Installation sur l'écran d'accueil et fonctionnement hors ligne.
- Mode clair ou sombre selon le réglage du téléphone.

## 8. Contenu et sources

| Contenu | Source |
|---|---|
| Verbes irréguliers, formes | Liste NT2 |
| Traductions françaises | Dictionnaire néerlandais-français |
| Phrases d'exemple et précisions de contexte des verbes | Écrites par Claude, signalées dans l'application |
| Expressions et phrases des prépositions | Cours Néerlandais 4.1 |
| Règle SoFTKeTCHuP et verbes réguliers | Ajoutés par Claude |
| Traductions anglaises | Écrites par Claude, non vérifiées dans un dictionnaire |

**Règle pour la suite** : le contenu des nouveaux thèmes vient uniquement de feuilles de cours corrigées. L'application étant publique, le droit de diffuser chaque source doit être confirmé.

## 9. Exigences non fonctionnelles

### Accessibilité
- Contraste d'au moins 4,5 pour 1 pour le texte, et 3 pour 1 pour le cadre de sélection et les contours utiles.
- Boutons d'au moins 44 × 44 pixels.
- Rien de coupé à 320 pixels de large, ni avec un texte agrandi à 200 %.
- Utilisation complète au clavier, sans perdre sa place.
- Réponses annoncées aux lecteurs d'écran.
- Aucune information donnée par la couleur seule.

### Vie privée
- Progression, phrases personnelles et langue restent dans le navigateur de l'appareil.
- Aucun compte ni outil de mesure d'audience.
- Les polices sont chargées depuis Google Fonts, qui reçoit donc une requête du navigateur.

### Technique
- HTML, CSS et JavaScript, sans dépendance ni serveur d'application.
- Hébergement sur GitHub Pages.
- Réseau d'abord, copie enregistrée si le réseau manque.
- Une mise à jour ne doit jamais effacer la progression.

## 10. Organisation du code

| Fichier | Rôle |
|---|---|
| `index.html` | Page |
| `style.css` | Apparence |
| `app.js` | Accueil, séance, calendrier, navigation, langues |
| `themes/*.js` | Un fichier par thème : titres, questions, règle, liste, source |
| `sw.js` | Fonctionnement hors ligne |
| `manifest.webmanifest` | Nom, icônes et installation |

La progression est enregistrée sous la clé `ketch-1`, qui associe à chaque élément un niveau et une date de retour.

**Ajouter un thème** : créer son fichier dans `themes/`, puis le déclarer dans `index.html` et `sw.js`. L'accueil, la révision et la progression suivent.

## 11. Suite prévue

Les thèmes sont souhaités ; leur ordre et les autres améliorations sont des propositions à valider.

| Thème | Exercice envisagé | Condition |
|---|---|---|
| Tussenklank « s » | Choisir la bonne forme (existe déjà) | Feuille corrigée |
| *laten* + infinitif | Remettre les mots dans l'ordre (à créer) | Feuille corrigée |
| Phrases avec *er* | Remettre les mots dans l'ordre | Feuille corrigée |
| Passif | Transformer une phrase | Feuille corrigée |

**Améliorations proposées**
- Exercice inversé : partir de la traduction et retrouver l'infinitif, le prétérit et le parfait.
- Sauvegarde et reprise de la progression lors d'un changement de téléphone.

## 12. Critères de réussite proposés

L'application ne mesure rien à distance : ces critères s'observent pendant l'usage.

- Une séance de 10 questions tient en 5 minutes environ.
- Au moins 4 jours de révision par semaine pendant un mois.
- Au moins 80 % de réponses justes du premier coup sur les éléments à revoir.
- Aucune progression perdue après une mise à jour.

## 13. Limites et risques

| Point | Conséquence | Piste |
|---|---|---|
| Progression liée au navigateur | Perdue si les données sont effacées ou si le téléphone change | Sauvegarde dans un fichier |
| « Je sais » repose sur l'autoévaluation | Niveau parfois surestimé | Exercice inversé avec réponse à écrire |
| Traductions anglaises non vérifiées | Erreurs possibles | Relecture |
| Droits sur les contenus | Retrait possible d'un contenu | Confirmer l'accord pour chaque source |
| Voix dépendante du téléphone | Prononciation absente ou incorrecte | Vérifier sur appareil réel |
| Nom non réservé | Conflit possible en cas de diffusion large | Recherche de marque avant un magasin d'applications |

## 14. À vérifier

- [ ] Reprise de la progression sur un vrai téléphone
- [ ] Bouton retour d'Android
- [ ] Voix néerlandaise de « Écouter »
- [ ] TalkBack et grand texte sur un vrai téléphone
- [ ] Durée réelle d'une séance et rythme de retour des questions
- [ ] Accord pour diffuser les contenus du cours
