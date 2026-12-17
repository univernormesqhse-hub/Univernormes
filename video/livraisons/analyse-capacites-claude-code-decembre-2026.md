# Ce que Claude Code sait faire au 17 décembre 2026 — analyse complète

Cette analyse croise deux sources :
- le **changelog officiel** de Claude Code (dernière entrée lue : version 2.1.351, 16 décembre 2026) ;
- les **outils réellement disponibles et utilisés** dans cette session de travail, vérifiables dans le travail livré.

Les entrées de novembre 2026 n'ont été lues que partiellement (page très longue). Les éléments venant uniquement d'agrégateurs non officiels sont signalés.

---

## 1. Les grandes familles de capacités

### 1.1 Agents et sous-agents : travailler en équipe, en parallèle
- **Sous-agents spécialisés** (exploration, planification, recherche web, agents généralistes) lancés en arrière-plan, pendant que le travail principal continue.
- **Plus de sous-agents en même temps** : la limite par défaut passe de 20 à **64** simultanés (32 sur les machines à 4 Go de mémoire ou moins), réglable avec `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` (2.1.349, 16 déc.).
- **Fork** : une copie de la session qui hérite de tout le contexte, pour explorer une piste sans encombrer la conversation.
- **Tâches MCP longues** dans les forks et les sous-agents (VS Code, Claude Desktop) (2.1.347, 14 déc.).
- **Workflows** : reprise des workflows échoués ou arrêtés depuis `/workflows` (2.1.345, 10 déc., résumé).
- **Cloud** : reprise automatique des sous-agents après un redémarrage de session (2.1.341, 9 déc., résumé).

### 1.2 Skills et plugins : des savoir-faire réutilisables
- **Skills** : des recettes de travail (instructions, scripts, références) que Claude Code charge au moment voulu. Exemple dans cette session : les skills de montage vidéo (HyperFrames, motion-graphics, illustration semi-réaliste SVG, styles de capsules).
- **Skills en arrière-plan** : option « Run in background » (2.1.337, 4 déc., résumé).
- **Skills fournies par des serveurs MCP** (bêta), affichées `serveur:skill` dans le menu `/` (2.1.332, 25 nov., résumé).
- **Plugins** : installation directe depuis une adresse git avec `/plugin install` (2.1.337, résumé) ; plugin intégré **Claude Platform**, qui consulte la documentation de l'API pendant le développement (2.1.349, 16 déc.).

### 1.3 Connecteurs (MCP) : brancher Claude Code sur vos outils
- **`claude mcp add --web`** : ajoute un serveur MCP distant comme connecteur claude.ai depuis le terminal (2.1.335, 3 déc.).
- **Abonnement aux événements des serveurs MCP** (bêta, sur Pro, Max et Ultra) (2.1.349, 16 déc.).
- Exemples disponibles dans cette session : Google Drive, Canva, ElevenLabs, Zapier, Claude Docs, outils de génération de médias.

### 1.4 Revue de code et qualité
- **`/code-review`** cherche en priorité les bugs manqués et masque les remarques mineures, que l'on peut réafficher avec `--include-nits` ou `--include-pre-existing` (2.1.348, 15 déc.).
- **Fichiers REVIEW.md** pour donner les règles de revue du dépôt (2.1.333, 30 nov., résumé).
- **`/eval-builder`** (bêta, offres payantes) : teste `/code-review` sur vos anciennes pull requests (2.1.347, 14 déc.).

### 1.5 Modes de travail, sécurité et permissions
- **Mode plan** : il pose plus souvent une question avant de planifier quand la demande est floue (2.1.347).
- **Mode auto** : quand une action est bloquée, il propose de l'autoriser une fois (`ctrl+x o`) ou toujours (`ctrl+x y`) (2.1.347) ; les commandes avec `|` ou `&&` peuvent être autorisées pour la session (2.1.348).
- **Bac à sable (sandbox)** : nouvelle invite réseau (`Ctrl+X O` pour la session, `Ctrl+X Y` pour toujours) (2.1.349).
- **Nouveaux crochets (hooks)** : événement `Interrupt` quand un tour est interrompu (2.1.335) ; pièces jointes transmises à `UserPromptSubmit` (2.1.348).

### 1.6 Partout : terminal, bureau, web, mobile, cloud
- **`/desktop` et `claude --desktop`** : basculer vers l'application de bureau, désormais aussi sur Linux (2.1.335), Windows Arm (2.1.334) et pour les comptes API ou Console (2.1.347).
- **Remote Control** : piloter une session depuis un autre appareil ; `/remote-control <message>` active le contrôle à distance et envoie le message (2.1.347).
- **Code Mode** étendu à Remote Control, `/background` et `/fork` (2.1.339, 7 déc., résumé).
- **Sessions dans le cloud**, comme celle qui produit vos vidéos : conteneur isolé, dépôt GitHub cloné, travail poussé sur une branche.
- **Tâches planifiées** et rappels : lancer un travail à heure fixe ou se relancer soi-même plus tard.
- **Pages publiées (Artifacts)** : un rapport, un tableau de bord ou un outil devient une page web privée, partageable.

### 1.7 Modèles
- Famille actuelle : **Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5**.
- Haiku 5.5 disponible dans `/model` sur Bedrock, Vertex et Foundry (2.1.339, résumé).
- Bascule automatique vers le modèle précédent en cas d'indisponibilité, par exemple Opus 5.5 vers Opus 5 (2.1.345, résumé).

### 1.8 Entreprise et administration
- Connexion d'entreprise par gestion d'appareils (`inferenceIdpOidc`) (2.1.347).
- Réglages verrouillés par l'administrateur, comme le niveau d'effort imposé `lockedEffortLevel` (2.1.340, résumé).
- Les propriétaires Team et Enterprise peuvent limiter les comptes GitHub qui peuvent être liés (2.1.334).

---

## 2. Comment ces capacités produisent vos capsules vidéo

| Étape | Capacité utilisée |
|---|---|
| Récupérer la voix d'origine et la transcrire mot à mot | Commandes du terminal (ffmpeg), transcription locale Whisper (sans service externe) |
| Corriger la transcription et caler chaque animation au dixième de seconde | Lecture et édition de fichiers, scripts Python |
| Vérifier les références (ISO, Code du travail) et les faits | Recherche web et sous-agent de lecture de pages |
| Construire les scènes (photos « cinéma », cartes, tableaux, matrices) | Écriture de code React / Remotion, bibliothèque de motions réutilisables |
| Contrôler la mise en page avant le rendu | Captures d'images, relecture visuelle des planches |
| Rendre la vidéo HD sans dépasser la mémoire | Tâches en arrière-plan, rendu découpé en parties, surveillance de fin de tâche |
| Livrer et archiver | Git (commit et push sur la branche), envoi du fichier, fiche de publication |

---

## 3. Sources
- Journal des modifications officiel de Claude Code : https://code.claude.com/docs/en/changelog
- Notes de version de Claude : https://support.claude.com/en/articles/12138966-release-notes
- Agrégateurs non officiels consultés pour recouper (moins fiables, numéros parfois contradictoires) : https://releasebot.io/updates/anthropic/claude-code , https://www.havoptic.com/tools/claude-code
