---
title: J’ai installé un agent chez moi. Son contexte aussi.
summary: Mes notes Obsidian, synchronisées avec Forgejo, servent de contexte à Hermes, mon agent perso. L’agent et les notes sont chez moi ; le modèle d’IA, lui, ne l’est pas encore.
date: 2026-12-14
tags: [ia, agents, obsidian, forgejo]
image: /notes/hermes-agent-perso/og.jpg
published: true
---

Quand j’ouvre un assistant IA classique, il sait répondre à beaucoup de questions. Mais dès que je lui parle d’un de mes projets, je dois souvent recommencer l’explication : ce que j’ai construit, les choix déjà faits, ce qui a changé depuis notre dernière discussion.

J’ai fini par trouver ça assez absurde. J’avais déjà écrit ces informations quelque part. Mes notes étaient dans Obsidian, mes projets avaient leur historique, et certaines tâches revenaient chaque semaine ou chaque jour. Pourquoi devrais-je tout recopier dans une fenêtre de chat pour obtenir une réponse utile ?

C’est à partir de cette question que j’ai installé Hermes, mon agent perso, chez moi.

Je précise tout de suite ce que « chez moi » veut dire. L’agent tourne sur mon installation, et mes notes restent dans des outils que j’héberge ou que je contrôle. **Le modèle d’IA que j’utilise aujourd’hui, lui, n’est pas local.** Je ne veux pas raconter que j’ai une IA entièrement hors ligne alors que ce n’est pas le cas. Cette distinction est justement au cœur du projet.

![Mes notes dans Obsidian, synchronisées par Forgejo, et Hermes sont chez moi. Hermes s’adresse aujourd’hui à un modèle d’IA distant ; un modèle local pour certaines tâches est une piste pour plus tard.](/notes/hermes-agent-perso/schema-installation.svg)

## Je voulais partir de mes notes, pas d’une conversation vide

J’utilise Obsidian pour garder la trace de mes projets. Ce sont des fichiers que je peux lire et modifier sans passer par l’interface d’un assistant IA. J’y retrouve des décisions, des idées abandonnées, des brouillons et des documents de référence.

Au départ, je voyais surtout ce vault comme ma propre mémoire. Puis je me suis rendu compte qu’il pouvait aussi servir de contexte à un agent. Si je lui demande où j’en suis sur un projet, il peut aller chercher les notes concernées au lieu de me demander de raconter l’histoire depuis le début.

Il ne lit pas tous mes fichiers à chaque question. J’ai un index qui indique où chercher selon le sujet. L’agent trouve la note d’entrée, puis lit la partie qui répond à la demande. Ce n’est pas une mémoire magique : c’est une façon assez simple de ranger l’information pour pouvoir la retrouver.

![Ma question, l’index du vault, la partie utile de la note, le modèle distant qui reçoit la question et ce contexte, une proposition que je peux vérifier, puis ma décision.](/notes/hermes-agent-perso/schema-question.jpg)

Cette organisation a une autre conséquence que j’apprécie : je peux vérifier sur quoi repose une réponse. Une note dit qu’un choix a été fait à une certaine date ? On peut retourner à cette note. Une ancienne conversation contient seulement une suggestion ? L’agent ne devrait pas me la présenter comme une décision que j’ai prise. Il peut se tromper, bien sûr, mais il dispose au moins des documents nécessaires pour faire la différence.

Pour moi, c’est là que l’agent devient personnel. Pas parce qu’il connaît mon prénom ou qu’il adopte mon ton. Parce qu’il peut travailler à partir de choses que j’ai réellement écrites et décidées.

## Un exemple : Kotation

Kotation est une newsletter quotidienne que je me fais envoyer. Elle suit notamment l’actualité économique, la géopolitique et les marchés, selon une ligne éditoriale que j’ai définie.

Avant d’avoir un agent pour m’aider, le problème n’était pas seulement de rédiger un texte. Il fallait retrouver ce qui avait déjà été traité, choisir un sujet qui valait le coup, vérifier les informations et garder une certaine cohérence d’une édition à l’autre. C’est le genre de travail qui devient pénible si l’on repart chaque matin d’une page blanche.

Hermes dispose des consignes de Kotation et d’un historique des éditions. Il peut voir les sujets récents avant de préparer la suivante. L’édition est ensuite enregistrée, et un circuit prévu pour ça me l’envoie par mail.

Je ne présente pas ça comme « l’agent fait du journalisme tout seul ». Le choix des sources et la qualité du texte restent des sujets difficiles. Une édition peut être moins bonne qu’une autre. Mais cet exemple montre ce que je cherchais : confier à l’agent **une tâche qui revient**, avec ses règles et son historique, plutôt que lui donner chaque jour une instruction isolée en espérant qu’il se souvienne du reste.

Ce fonctionnement m’intéresse bien plus qu’une réponse impressionnante obtenue une fois dans un chat. Il faut que l’outil reste utile le lendemain, puis la semaine suivante.

## Pourquoi Obsidian et Forgejo ?

Mes notes sont dans Obsidian, mais Obsidian seul ne règle pas la question de leur circulation entre mes appareils et l’agent. Pour ça, j’utilise Git et un serveur Forgejo hébergé chez moi.

En pratique, mes notes ne vivent pas uniquement dans une application sur un seul appareil. Elles existent sous forme de fichiers, avec un historique de modifications. Forgejo sert de point de synchronisation pour mon vault. L’agent peut lire la version dont il dispose et écrire dans les zones que je lui ai réservées ; je peux ensuite retrouver ses ajouts dans mes notes.

J’aime ce choix parce qu’il repose sur des outils que je comprends. Si je veux ouvrir une note sans Hermes, je l’ouvre. Si je veux savoir ce qui a changé dans un fichier, Git me donne un historique. Si je décide de changer d’agent plus tard, mes notes ne sont pas enfermées dans sa mémoire interne.

Ça ne veut pas dire que l’ensemble ne demande aucune maintenance, ni que Git remplace à lui seul une politique de sauvegarde. Héberger ses outils, c’est aussi accepter de s’en occuper. Mais je préfère ce compromis à une situation où tout mon contexte personnel serait stocké dans un service que je ne maîtrise pas.

Je ne dis pas non plus que chacun devrait installer Forgejo pour utiliser un agent. C’est un choix qui correspond à ma façon de travailler et au matériel que j’ai déjà chez moi. L’idée qui me semble réutilisable est plus simple : **garder son contexte dans un format qu’on peut relire, déplacer et utiliser sans dépendre d’un seul assistant.**

## Ce qui est local, et ce qui ne l’est pas

Le mot « local » peut vite devenir trompeur dans ce domaine. Je peux héberger Hermes, conserver mes notes chez moi et faire tourner mon serveur Git sans pour autant faire tourner le modèle d’IA sur mon propre matériel.

Aujourd’hui, lorsque je demande à l’agent de raisonner ou de rédiger, il utilise un modèle hébergé. Une partie du contexte nécessaire à la demande peut donc être transmise à un service externe. Il faut en tenir compte quand on décide quels documents l’agent peut lire et quelles tâches on lui confie.

Ça ne rend pas le reste inutile. Garder les fichiers et l’agent chez moi me laisse la main sur leur organisation et sur les outils qui y accèdent. Mais je ne veux pas mélanger **« je contrôle où sont mes notes »** et **« aucune information ne sort jamais de chez moi »**. Ce sont deux affirmations différentes.

C’est aussi pour cette raison que je sépare les usages. Discuter de mes notes, préparer une newsletter et travailler sur du code ne demandent pas forcément les mêmes accès. Je préfère que chaque profil ait le contexte dont il a besoin plutôt qu’un agent unique capable de tout voir et de tout faire.

Je reviendrai plus précisément sur les risques et les garde-fous dans d’autres articles. Pour comprendre mon installation aujourd’hui, il suffit de retenir cette limite : l’agent est chez moi ; le modèle ne l’est pas encore.

## Ce que j’aimerais faire ensuite

À terme, j’aimerais essayer un fonctionnement plus hybride. Un modèle local pourrait prendre en charge les tâches pour lesquelles il est suffisamment bon. Pour d’autres, je continuerais à utiliser un modèle distant payant, notamment quand je demande un travail de code complexe ou que la qualité du résultat justifie ce coût.

Ce n’est pas une promesse que je peux appliquer dès maintenant à toutes mes tâches. Mon matériel actuel n’est pas fait pour faire tourner localement les modèles les plus puissants, et je n’ai pas intérêt à choisir un modèle local moins bon juste pour pouvoir dire que tout est local. Le but est de trouver une répartition qui a du sens, puis de la tester sur de vrais usages.

J’aimerais surtout pouvoir garder le choix du modèle sans reconstruire tout le reste à chaque fois. Mes notes, leur historique et mes règles de travail devraient continuer à m’appartenir, que la réponse vienne d’un modèle local ou distant.

C’est ce qui me plaît dans ce projet. Je ne suis pas en train de chercher un chatbot avec davantage de boutons. J’essaie de construire un outil qui connaît assez mes projets pour m’aider dessus, sans devenir l’endroit où ces projets sont enfermés. Obsidian contient mes notes. Forgejo en garde l’historique et les synchronise. Hermes peut s’en servir pour travailler. Le modèle d’IA est une pièce importante, mais je veux pouvoir la changer.

Je préfère avancer comme ça, avec les limites visibles, plutôt que d’attendre une « IA 100 % locale » qui ferait parfaitement tout ce que je lui demande.
