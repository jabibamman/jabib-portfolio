---
title: J'ai fait un logiciel pour suivre mes colis. L'agent l'a codé, mais les règles viennent de moi.
summary: Colisd lit les mails d’expédition, conserve l’historique et signale les changements à Home Assistant. L’agent a pris en charge une bonne partie de l’implémentation et des tests.
date: 2026-12-15
tags: [rust, agents, architecture, logiciel-personnel]
image: /notes/colisd-personal-software/og.jpg
published: true
---

Sur le tableau de bord de ma maison, je vois maintenant les colis en cours. Quand leur statut change, je reçois une notification sur mon téléphone. La plupart du temps, je n'ai même pas eu à entrer un numéro de suivi.

L'outil qui fait ça s'appelle Colisd. C'est un petit service que j'héberge chez moi. Il part de mes mails d'expédition, retrouve les informations de suivi, conserve l'historique et signale les changements à Home Assistant, qui les affiche et m'envoie les notifications.

Je l'ai fait pour mon usage. Ça paraît presque trop spécifique pour justifier un logiciel : pourquoi écrire un service entier quand des applications de suivi de colis existent déjà ? C'est justement cette question qui m'intéresse. Et le fait que j'aie pu en utiliser une première version deux jours après le début du projet change ma réponse.

## Je voulais partir de mes mails

Une application de suivi de colis peut être très bien faite et tout de même rater ce qui me gêne. Je ne voulais pas recopier des numéros de suivi à chaque commande, ni réunir dans une autre application des colis qui arrivent par des transporteurs différents. Je voulais que la liste se construise à partir des mails que je reçois déjà et qu'elle apparaisse dans mon tableau de bord habituel.

Il y avait aussi la question des transporteurs. Ceux que je rencontre en France ne sont pas forcément ceux autour desquels une application générique a été conçue. Les services de suivi varient selon les pays. Plutôt que de chercher l'application qui se rapprocherait le plus de mon cas, j'ai défini mon cas.

Colisd lit les mails d'expédition, reconnaît les références qu'il peut suivre et demande les statuts à un service de suivi. Il garde l'historique pour détecter les changements. Home Assistant n'a pas à comprendre tous les formats de mails ni tous les transporteurs : il affiche les colis et relaie les notifications. Je n'ai pas voulu lui faire porter toute la logique.

Les détails deviennent intéressants dès qu'on regarde de vrais mails. Un mail Amazon, par exemple, ne donne pas toujours le numéro du transporteur : on peut n'y trouver qu'un numéro de commande. Il a fallu prévoir ce cas à part au lieu de supposer que tous les messages contiennent le même type de référence. Avant d'écrire le service, j'avais examiné la forme des mails d'expédition reçus sur plusieurs mois. Ce travail n'a rien de spectaculaire, mais il évite de concevoir un outil autour de mails imaginaires.

C'est ça, pour moi, un logiciel personnel : on connaît le problème jusque dans ses petites contrariétés. Je n'ai pas besoin de couvrir tous les usages possibles. J'ai besoin que celui-ci fonctionne chez moi.

![Les mails d’expédition alimentent Colisd, qui suit les colis et transmet les changements à Home Assistant pour l’affichage et les notifications.](/notes/colisd-personal-software/02-colisd-flux-public.svg)

## Deux jours jusqu'à une version que j'utilise

Le premier commit de Colisd date du 17 novembre 2026. Le 19 novembre, une première version était en service. Ce sont deux jours entre le début du dépôt et un outil que j'utilise, pas la preuve qu'un logiciel se construit désormais en claquant des doigts. Il a fallu définir ce que l'outil devait faire, observer les mails, faire des choix et vérifier le résultat.

Une grande partie du code a été écrite par un agent de développement. Je préfère le dire franchement. Écrire « j'ai développé Colisd en deux jours » sans préciser ce rôle donnerait une fausse idée de la manière dont j'ai travaillé. À l'inverse, dire « l'IA a fait mon application » effacerait tout ce qui a guidé son travail.

Le besoin de départ était précis : avoir les colis en cours dans Home Assistant et recevoir une notification à chaque changement de statut, sans saisie manuelle dans la plupart des cas. À partir de là, j'ai posé des contraintes, découpé le travail, décidé de l'architecture et validé ce qui était livré. L'agent a pris en charge une bonne partie de l'implémentation et des tests.

Dès la première mise en service, il a fallu corriger un comportement que je n'avais pas envie de subir au quotidien : l'outil notifiait aussi de vieux événements. C'est le genre de défaut qu'on repère en utilisant réellement un service, pas en contemplant une capture d'écran. Une version suivante a corrigé ça. Le projet a continué d'évoluer pendant la semaine, jusqu'à une version plus complète mise en service le 23 novembre.

Je ne dirais donc pas que Colisd était « fini » en deux jours. Il était assez avancé pour commencer à me servir. Pour un outil personnel, cette distinction compte : je peux commencer avec le besoin central, puis améliorer ce qui coince quand je le rencontre.

## Ce que j'ai appris avant de travailler avec un agent

Pendant mon M1 à l'ESGI, j'ai travaillé en équipe sur Frakt, un projet de générateur de fractales distribué écrit en Rust. J'y ai surtout pris goût à l'architecture et aux bonnes pratiques. On écrivait et testait notre code, on le formatait, on faisait attention à la manière dont les différentes parties communiquaient.

J'ai raconté ce travail plus en détail dans [ma note sur Frakt, de l'architecture à un bug de protocole](/fr/notes/rust-workspace-frakt).

Quand j'ai lancé Colisd, je n'ai pas laissé ces habitudes de côté sous prétexte qu'un agent allait écrire du code. J'en ai fait des règles pour le projet.

En Rust, il existe des raccourcis pratiques qui peuvent aussi faire échouer le programme brutalement si l'on n'a pas traité un cas d'erreur. Dans Colisd, les usages de `unwrap()`, `expect()` et `panic!` sont interdits dans le code. L'outil de contrôle vérifie cette règle. L'objectif n'est pas d'afficher une liste d'interdictions pour faire sérieux : c'est d'obliger le programme à traiter ses erreurs au lieu de laisser un colis mal formé provoquer une sortie brutale.

J'ai aussi choisi une architecture hexagonale. Le nom est moins important que la règle qu'il traduit ici : le cœur qui décide ce qu'est un colis et comment son état évolue ne va pas lui-même lire les mails, accéder au disque ou appeler un service sur Internet. Ces échanges passent par des parties séparées. La CI vérifie cette frontière. Si le service qui fournit les statuts change un jour, je ne veux pas devoir réécrire toute la logique des colis pour le remplacer.

![Le cœur de Colisd porte les règles des colis ; la lecture des mails, le stockage et le service de suivi restent séparés de cette logique.](/notes/colisd-personal-software/02-colisd-coeur-public.svg)

Il y a des tests, du formatage et des contrôles automatiques avant de pousser le code. Rien de tout ça ne remplace le fait de faire tourner le service et de regarder ce qu'il fait. Le correctif des anciennes notifications en est un bon rappel. Mais ces règles me donnent une base pour juger ce que l'agent produit. Je ne veux pas accepter un résultat seulement parce qu'il compile ou parce qu'une démonstration a l'air convaincante.

La différence avec Frakt est frappante pour moi. À l'époque, ces pratiques me servaient à écrire du Rust en équipe. Dans Colisd, elles servent aussi à encadrer du code qu'un agent écrit en grande partie. Je retrouve ce que j'avais aimé apprendre, mais je l'exerce à un autre endroit du travail.

## Et le plaisir de coder ?

C'est le point sur lequel je ne veux pas faire semblant d'avoir une réponse définitive. Voir un outil personnel prendre forme aussi vite, c'est satisfaisant. Je peux tester une idée, constater qu'elle me sert, puis passer du temps sur les cas qui posent problème. Un projet qui serait peut-être resté dans mes notes tourne maintenant chez moi.

Mais j'aime coder. Pas seulement obtenir le logiciel à la fin. J'aime comprendre pourquoi une partie est organisée de telle façon, prendre une décision d'architecture, travailler un morceau de code jusqu'à ce qu'il tienne. Dans Colisd, j'ai particulièrement aimé la conception et les règles de qualité. C'est une partie du métier à laquelle je tenais déjà sur Frakt. L'agent ne me l'a pas retirée.

Il a en revanche pris une bonne partie de la frappe et de l'implémentation. Je pourrais dire que ce n'est pas grave parce que le service fonctionne. Ce serait trop rapide. Si un projet que j'aurais imaginé construire sur plusieurs jours arrive en une ou deux journées, je gagne du temps, mais je n'ai pas forcément envie que tout le temps gagné soit du temps de code en moins.

Je peux choisir de laisser l'agent traiter les passages répétitifs et garder pour moi ceux que j'ai envie de résoudre. Je peux aussi décider, pour un autre projet, de ralentir et d'écrire davantage moi-même. Je n'ai pas encore fixé une règle universelle : elle dépendra autant de ce que je veux apprendre que de la date à laquelle je veux utiliser l'outil.

Le code de Colisd n'est pas « fait main » au sens où j'aurais écrit chaque ligne. Mes choix ne se réduisent pas non plus à une instruction envoyée à une machine. J'ai défini ce qu'il devait faire, les règles qu'il devait respecter et les conditions dans lesquelles j'accepterais de l'utiliser. Ensuite, il a fallu le confronter à mes vrais mails et à de vrais changements de statut.

## Un logiciel qui n'a pas besoin de plaire à tout le monde

Aujourd'hui, je vois mes colis sur mon tableau de bord et mon téléphone me prévient quand il se passe quelque chose. L'application n'est pas parfaite ; il reste des cas à améliorer. Mais elle répond déjà au besoin pour lequel je l'ai commencée.

Je ne sais pas si une application de suivi universelle voudrait fonctionner comme Colisd. Ce n'est pas le critère. J'ai construit un service autour de ma boîte mail, de mes transporteurs et de la façon dont je regarde déjà les informations chez moi. Il devra continuer à fonctionner, et j'aurai à l'entretenir. Pour l'instant, il me sert.

Je suis content de l'avoir mis en service aussi vite. Je garde aussi cette question pour le prochain outil personnel que je construirai : quelles parties est-ce que je veux confier à l'agent, et lesquelles est-ce que je veux encore coder moi-même ?
