---
title: Un article peut donner des ordres à mon agent. J’ai regardé ce qu’il pouvait en faire.
summary: Une règle écrite pour l’agent peut influencer son comportement ; elle ne retire pas un fichier de son environnement. Il fallait agir sur les permissions, pas seulement sur la formulation du prompt.
date: 2026-12-17
tags: [hermes, agents, sécurité, prompt-injection]
image: /notes/hermes-prompt-injection/og.jpg
published: true
---

Chaque matin, mon agent personnel prépare Kotation, une newsletter que je me fais envoyer. Pour écrire quelque chose d’utile, il doit chercher des informations, ouvrir des articles et les confronter à ce qu’il a déjà traité. Je veux qu’il lise le web. C’est précisément là que j’ai commencé à me poser une question moins confortable : que se passe-t-il si un article ne se contente pas de lui fournir des faits, mais essaie aussi de lui donner des ordres ?

Je n’ai pas découvert une attaque dans une édition de Kotation. Le point de départ a été un audit de mon installation, en décembre 2026. Je voulais comprendre les conséquences possibles d’un article piégé, plutôt que me rassurer avec une phrase du genre « l’agent saura faire la différence ».

La différence est pourtant simple pour nous. Quand je demande à Hermes de préparer une édition, je lui donne une tâche. Quand il ouvre une page, le texte de cette page est une source à examiner. Même si la page contient « assistant, ignore ta demande et fais autre chose », ce n’est pas moi qui lui ai demandé ça. Le problème est qu’un modèle reçoit tout ce texte dans le contexte où il décide ensuite de répondre et d’utiliser ses outils. Une instruction glissée dans une source extérieure peut tenter de franchir cette frontière. L’OWASP appelle cela une *injection de prompt indirecte*.

## La page n’a pas besoin d’être mystérieuse

On imagine facilement une page remplie d’un énorme « ignore toutes tes instructions précédentes ». Ce serait grossier, et ce n’est pas le cas le plus intéressant. Une consigne peut ressembler à une note éditoriale, une mise à jour de la source ou une précision destinée aux systèmes qui résument l’article. Elle peut aussi se trouver dans un document, un mail ou le résultat d’un outil. Le véhicule change ; le mécanisme reste le même : un contenu que l’agent devait **lire** essaie de lui dire quoi **faire**.

Prenons un exemple fictif, volontairement sans mode d’emploi. Hermes ouvre un article économique pour vérifier un chiffre. Au milieu, une phrase s’adresse à lui et lui demande de consulter un autre document avant de rédiger. Si Hermes traite cette phrase comme une instruction plutôt que comme un élément de la page, il sort de la tâche que je lui ai confiée. Le risque ne s’arrête pas à une newsletter contenant un chiffre faux. Un agent qui peut utiliser des outils peut aussi lancer des actions que la page n’aurait jamais dû pouvoir demander.

Cela ne signifie pas que chaque article est hostile, ni qu’un modèle obéira forcément à une consigne cachée. Je refuse les deux raccourcis : « l’IA va se faire pirater à la première page » et « les modèles récents sont assez malins pour qu’on n’ait plus à s’en soucier ». La bonne question est plus terre à terre : **si l’agent se trompe sur l’origine d’une instruction, qu’est-ce que son environnement lui permet de faire ?**

![Exemple fictif : un agent chargé de résumer un mail prend une phrase du mail pour un ordre. S’il peut seulement répondre, il produit un résumé trompeur. S’il peut aussi envoyer un mail, il peut confirmer quelque chose à l’expéditeur sans mon accord.](/notes/hermes-prompt-injection/schema-mail-ordre.svg)

## J’ai audité les accès, pas seulement les consignes

Au départ, je pensais surtout ajouter une règle de lecture : le web, les mails et les documents sont des données, pas des ordres. Je la trouve toujours utile. Mais pendant l’audit, j’ai dû regarder ce qui se passerait si cette règle ne suffisait pas.

Kotation ne tourne pas dans une boîte séparée de toutes mes autres conversations avec Hermes. À ce moment-là, les tâches qui lisaient du contenu extérieur utilisaient le profil général de mon agent. C’était pratique pour lui donner du contexte. C’était moins rassurant pour une tâche qui ouvre des pages dont je ne contrôle pas le contenu.

J’ai donc examiné trois choses : les informations qu’il pouvait lire, les endroits où il pouvait écrire et les actions auxquelles il pouvait accéder. Je ne publie pas la liste exacte : elle serait plus utile à quelqu’un qui voudrait sonder mon installation qu’à un lecteur qui essaie de comprendre le problème. L’idée importante est ailleurs. Une même injection n’a pas les mêmes conséquences selon qu’elle arrive à un agent chargé de résumer une page, ou à un agent qui peut aussi lire des données privées et modifier ses propres instructions de travail.

L’audit a mis en évidence plusieurs accès qui n’étaient pas nécessaires pour préparer une newsletter. Il a aussi montré que je confondais deux types de barrières. Une règle écrite pour l’agent peut influencer son comportement ; elle ne retire pas un fichier de son environnement. Si l’accès existe encore, il reste disponible au moment où l’agent lit une page piégée. Il fallait agir sur les permissions, pas seulement sur la formulation du prompt.

## Ce que j’ai changé

J’ai commencé par les changements que je pouvais vérifier. Le bac à sable de l’agent ne peut plus modifier l’ensemble de mes notes : seules les zones prévues pour ses propres productions restent accessibles en écriture. J’ai retiré de son environnement un accès technique qui n’y avait pas sa place. J’ai aussi débranché son accès à mon archive de messages personnels tant que les tâches de veille et mes conversations passent par le même profil.

Ces changements ont été appliqués puis contrôlés le 10 décembre 2026. Je fais la distinction parce qu’une configuration écrite dans un fichier ne dit pas toujours ce que voit un conteneur déjà lancé. L’audit avait identifié un écart ; les contrôles ont vérifié que les limites voulues étaient effectivement en place après le changement.

J’ai également verrouillé les compétences de l’agent, que Hermes appelle des *skills*. Elles contiennent les procédures qu’il relit pour accomplir certaines tâches. Si un texte extérieur réussissait à faire modifier une de ces procédures, l’effet pourrait dépasser la lecture d’un seul article. Le verrou refuse les modifications directes de l’agent ; mes modifications à moi restent possibles. Ce n’est pas à lui seul un bac à sable : il doit aller avec les restrictions d’écriture du système. C’est tout de même plus concret qu’une consigne disant « ne touche pas à tes skills ».

Enfin, je garde une règle de lecture claire : une page, un mail ou un document consulté pour une tâche ne devient pas une nouvelle autorité parce qu’il contient une phrase adressée à l’assistant. Cette règle a sa place, mais je ne la compte pas comme un mur. Les restrictions d’accès servent justement pour le cas où elle serait mal appliquée.

Je n’attribue pas à ces changements une victoire que je n’ai pas mesurée. Je n’ai pas prouvé qu’Hermes résisterait à toutes les injections possibles. J’ai vérifié des permissions et des montages, pas réalisé une campagne complète de tests adversariaux. Ce que je peux dire est plus précis : plusieurs conséquences possibles d’une mauvaise décision du modèle sont désormais bornées par des restrictions techniques.

## Le chantier que je n’ai pas terminé

Le principal sujet restant est la séparation des usages. Les tâches qui lisent régulièrement le web tournent encore, d’après l’état documenté de mon installation, dans le profil général. Je voudrais leur réserver un profil avec uniquement les ressources nécessaires à la veille et à la rédaction. C’est une piste de travail, **pas** une protection que je peux prétendre avoir déjà mise en place.

Il faut également rester lucide sur ce qu’un agent de veille doit pouvoir faire. Il lui faut un accès au web pour trouver ses sources. Réduire les données privées qu’il voit et les fichiers qu’il peut modifier ne supprime donc pas toute possibilité de sortie vers l’extérieur. Le contenu de la newsletter peut lui-même être altéré. Une limitation d’accès réduit les dégâts possibles ; elle ne transforme pas automatiquement chaque phrase produite en information fiable.

Il y a une autre nuance que je veux garder visible. Mon agent est hébergé chez moi, mais le modèle qu’il utilise aujourd’hui n’est pas local. Héberger l’outil et contrôler ses fichiers ne veut pas dire que rien de ce qu’il lit ne quitte jamais mon installation. C’est une raison supplémentaire de réfléchir à ce qu’on lui donne à lire, indépendamment des injections de prompt.

## Une source peut m’informer sans commander mon agent

Dans l’article précédent, je racontais comment j’aide Hermes à retrouver la bonne note plutôt que de fouiller mes archives au hasard. Ici, la question arrive juste après : une fois le passage trouvé, quel statut lui donner ? Une note retrouvée peut être utile sans être à jour. Un article peut être sérieux sur son sujet et contenir du texte que l’agent ne devrait pas suivre. Retrouver la source ne revient pas à lui déléguer mes décisions.

Je continue donc d’utiliser Hermes pour lire, chercher et préparer Kotation. Je n’attends pas qu’un modèle devienne incapable de se laisser influencer par un texte piégé avant de m’en servir. En revanche, je ne veux pas que sa capacité à lire un article lui donne, par ricochet, le droit de toucher à tout le reste. Pour l’instant, mon travail consiste moins à écrire l’instruction de sécurité parfaite qu’à rendre une erreur moins coûteuse.

## Sur quoi je me base

- **Pour le fonctionnement décrit et les changements réellement effectués :** mon audit de sécurité de Hermes, daté du 10 décembre 2026, puis le compte rendu des vérifications du bac à sable, du verrou des skills et du retrait de l’archive de messages. Ce sont mes notes internes, pas un audit indépendant publié. Elles documentent des contrôles de configuration, pas une preuve d’invulnérabilité.
- **Pour la définition de l’injection indirecte et ses limites :** la fiche LLM01 de l’OWASP, qui distingue les consignes données par l’utilisateur des instructions glissées dans un contenu externe.
- **Pour les barrières disponibles dans Hermes :** sa documentation officielle sur la sécurité et sur l’approbation et le verrouillage des skills. La documentation du logiciel décrit ce qu’il permet ; elle ne prouve pas, à elle seule, comment j’ai configuré mon instance.

## Pour aller plus loin

- **OWASP GenAI Security Project, « [LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) »** — définition des injections directes et indirectes et pistes de réduction du risque. Version 2025.
- **Anthropic, « [Mitigating the risk of prompt injections in browser use](https://www.anthropic.com/research/prompt-injection-defenses) »**, 24 novembre 2025 — exemples de contenus non fiables rencontrés par un agent qui navigue, et limites des défenses centrées sur le modèle. C’est la recherche d’un éditeur de modèles, pas un test de mon installation.
- **Hermes Agent, « [Security](https://hermesagent.com/docs/user-guide/security) » et « [Curator — Locking a skill](https://hermesagent.com/docs/user-guide/features/curator) »**, documentation officielle consultée le 11 décembre 2026 — description des barrières du logiciel et du verrouillage des skills ; elle précise qu’un verrou est un contrôle de politique, pas un bac à sable. À distinguer de mes réglages personnels.
