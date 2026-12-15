---
title: Pas encore de RAG pour mon agent
summary: Mon agent ratait certaines recherches dans mes notes. Avant d’ajouter un RAG, j’ai repris trois cas réels, et aucun ne se corrigeait de la même façon.
date: 2026-12-16
tags: [ia, agents, rag, obsidian]
image: /notes/rag-agent-perso/og.jpg
published: true
---

Mon agent a accès à mes notes. Quand je lui pose une question sur un projet, il peut retrouver ce que j’ai écrit au lieu de me demander de tout raconter à nouveau. C’est une des raisons pour lesquelles j’ai installé Hermes chez moi.

Mais avoir accès aux notes ne suffit pas. Encore faut-il trouver la bonne, lire le passage utile et savoir si ce passage décrit une décision actuelle ou une vieille idée. J’ai vu Hermes chercher trop large, passer par une archive alors qu’une note récente existait, ou lire un long document pour répondre à une question assez précise. Je me suis demandé si un RAG réglerait le problème.

La tentation était réelle : j’ai beaucoup de notes, et j’aime construire des outils. Avant de mettre en place un service de plus, j’ai repris quelques recherches qui s’étaient mal passées. Le résultat m’a fait changer l’ordre des travaux.

## RAG, qu’est-ce que ça veut dire ?

RAG signifie *Retrieval-Augmented Generation*, généralement traduit par « génération augmentée par récupération d’informations ». L’idée est de retrouver des informations dans une source extérieure au modèle, puis de lui donner les passages pertinents pour qu’il prépare sa réponse. Au lieu de répondre uniquement avec ce qu’il a appris pendant son entraînement et ce qui figure déjà dans la conversation, il travaille aussi avec les documents retrouvés.

Dans mon cas, ces documents seraient surtout les notes de mon vault Obsidian. Une recherche sémantique pourrait, par exemple, rapprocher une question d’une décision même quand je n’utilise pas les mêmes mots que dans la note. C’est ce qui m’intéressait : retrouver une raison, une décision ou un contexte, pas seulement un mot exact.

Il faut éviter un raccourci : RAG n’est pas le nom d’un logiciel ni le synonyme obligatoire d’une base vectorielle. C’est une façon de combiner recherche et génération. La recherche peut s’appuyer sur les mots, sur le sens des passages, ou sur les deux. Mon agent fait déjà quelque chose qui ressemble à la version la plus simple de ce principe : il trouve des fichiers, en lit une partie et s’en sert pour répondre. Ce que j’envisageais d’ajouter, c’était un système dédié qui indexe les notes et retrouve automatiquement des passages proches de la question, même si les formulations diffèrent.

![À gauche, ce que fait Hermes aujourd’hui : ma question, l’index des projets avec leurs alias, la note d’entrée, la section utile, puis le modèle distant. À droite, en pointillés, ce qu’un RAG ajouterait : un index de passages à tenir à jour et la recherche de passages proches par le sens.](/notes/rag-agent-perso/schema-avec-ou-sans-rag.svg)

Ce système aurait un coût. Il faudrait choisir ce qu’on indexe, maintenir l’index quand une note change, gérer les anciennes versions et vérifier que les passages retrouvés sont ceux qu’il fallait. Un extrait qui ressemble beaucoup à la question peut quand même dater de deux ans, contredire une décision récente ou manquer le contexte qui change tout. Et si un modèle distant rédige la réponse, les extraits qu’on lui transmet ne deviennent pas locaux par magie sous prétexte que l’index est chez moi.

## Trois recherches qui m’ont fait douter

J’ai repris trois cas rencontrés dans mon usage, pas une liste de questions inventées pour qu’un prototype réussisse.

Le premier concernait Paperless. Une recherche exacte a fait remonter une vieille archive. Hermes a dû ouvrir plusieurs fichiers pour arriver à une réponse. Une meilleure recherche aurait pu aider ici, surtout si la note attendue parlait du même sujet avec d’autres termes. C’est un vrai argument en faveur d’une recherche plus souple. Mais avant de monter un nouvel index, je peux aussi changer une règle plus élémentaire : chercher d’abord dans les notes actives, et ne consulter les archives que si elles sont nécessaires.

Le deuxième cas concernait Break’y, un projet qui apparaît sous plusieurs noms dans mes notes. Une recherche trop littérale sur une variante du nom l’a manqué. Ensuite, une note très longue a été lue bien au-delà du passage nécessaire. Une recherche sémantique pourrait retrouver le projet, mais une table d’alias suffit peut-être : quand je dis « Break’y » ou une autre forme de son nom, Hermes doit arriver à la même note d’entrée. Pour la lecture, il peut regarder les titres, puis ouvrir seulement la section utile. Aucune base supplémentaire n’est nécessaire pour essayer ça.

Le troisième cas est celui qui m’a le plus refroidi. Sur Kotation, ma newsletter, une décision prise pour une édition n’avait pas été reportée dans les consignes que l’agent utilise ensuite. Le problème n’était pas de retrouver une phrase cachée au fond du vault. Deux documents ne racontaient pas la même chose. Un moteur de recherche plus performant aurait pu présenter les deux, mais il n’aurait pas décidé lequel faisait foi. Pour régler ce cas, il faut tenir les documents à jour et signaler les contradictions au lieu d’en choisir une au hasard.

Ces trois ratés ne demandent donc pas la même correction. La recherche sémantique pourrait améliorer le premier. Un index de projets et une lecture ciblée répondent mieux au deuxième. Le troisième demande de traiter la qualité de mes notes. Si j’avais commencé par installer un outil, j’aurais probablement amélioré la démo avant de comprendre le problème.

## Ce que j’ai changé, et ce qui reste à faire

J’ai déjà un index qui indique à Hermes où commencer selon le projet, avec des noms alternatifs. J’ai aussi défini une façon de lire le vault : partir de cet index, ouvrir la note d’entrée, repérer les titres d’une grosse note et lire la section concernée. Les archives sont une solution de repli, pas le premier endroit où chercher. Quand deux versions se contredisent, l’agent doit me montrer les sources au lieu de transformer la première trouvée en vérité.

Ce sont des règles de travail, pas la preuve que tous mes problèmes de recherche sont résolus. Il faut encore voir si Hermes les suit régulièrement dans l’usage, enrichir les alias quand un nom manque et observer les questions auxquelles il répond mal. Une note d’index que personne ne tient à jour finit par reproduire le problème qu’elle était censée régler.

J’avais aussi envisagé un index général à la racine du vault. Ce n’est pas une condition pour raconter que le système actuel marche : il existe déjà un point d’entrée pour les projets, et l’idée d’étendre cet index reste à faire. Je préfère distinguer ce que j’ai réellement mis en place de ce que j’ai seulement noté comme prochaine étape.

Ma motivation initiale n’était pas uniquement de mieux chercher. Je voulais aussi éviter de charger trop de texte dans les conversations avec l’agent. Lire une section au lieu d’une note entière peut aider sur ce point. Mais j’ai regardé d’où venait la majeure partie de l’usage : les longues conversations relues au fil des échanges et certaines tâches répétées pesaient bien plus que la recherche dans mes fichiers. Même une excellente recherche sémantique ne raccourcirait pas cet historique. Je risquais de construire une solution élégante pour une petite partie du problème.

## Pas de RAG supplémentaire pour l’instant

Je n’ai donc pas ajouté de moteur de recherche sémantique à Hermes. La décision est provisoire. Je veux d’abord voir si l’index, les alias, l’exclusion des archives par défaut et la lecture par section suffisent sur mes vraies questions.

Si Hermes continue de manquer des décisions formulées autrement, j’aurai un bon motif pour essayer autre chose. Je pourrai comparer la recherche actuelle à un prototype sur les mêmes questions, vérifier si les bonnes notes remontent et regarder le travail nécessaire pour garder l’index à jour. Pour des notes en français, il faudra aussi choisir une recherche qui fonctionne en français, pas supposer qu’un modèle prévu surtout pour l’anglais fera l’affaire. Je ne veux pas ajouter un service permanent parce qu’une démonstration isolée avait l’air convaincante.

Ce choix ne signifie pas que mon vault serait trop petit ou qu’Hermes ne serait pas « assez mature » pour le RAG. J’ai déjà de quoi me poser sérieusement la question. Ce qui n’est pas encore établi, c’est le gain qu’un nouveau système apporterait par rapport à des règles de recherche plus propres. Je préfère mesurer ça avant de prendre un outil de plus à entretenir.

Reste une limite qui ne disparaît pas avec une meilleure recherche. Chaque passage donné à l’agent vient d’un document qu’il lit. Ce document peut être ancien, erroné ou contradictoire. Il peut aussi contenir du texte qui essaie de lui donner des instructions. J’ai commencé par me demander comment l’aider à retrouver mes notes ; la question suivante est de savoir ce qu’il doit faire, ou refuser de faire, une fois qu’il les a sous les yeux.

## Pour aller plus loin

- Patrick Lewis et al., « [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401) » (NeurIPS, 2020) : l’article de recherche à l’origine du terme RAG.
- Microsoft Learn, « [Retrieval-augmented generation (RAG) in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview) » (documentation consultée le 11 décembre 2026) : une explication pratique de la recherche par mots-clés, de la recherche sémantique et de leur combinaison. C’est une documentation produit, pas une recommandation d’utiliser Azure pour mon vault.
