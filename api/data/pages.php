<?php
// Pages d'exercice affichées sur /modules/<slug>.
// Texte détaillé optionnel : api/content/<slug>.html
return [
    'uml-diagramme-de-classes-1' => [
        'titre'       => 'Diagramme de classes (exercice 1)',
        'description' => "Réalisation d'un diagramme de classes dans le cadre de ma formation à l'OFPPT.",
        'images'      => ['/images/td/td1.png'],
        'tags'        => ['UML', 'Modélisation'],
    ],
    'uml-diagramme-de-classes-2' => [
        'titre'       => 'Diagramme de classes (exercice 2)',
        'description' => 'Travail pratique consacré à la modélisation et à la conception UML.',
        'images'      => ['/images/td/td2.png'],
        'tags'        => ['UML', 'Conception'],
    ],
    'mini-projet-uml' => [
        'titre'       => 'Mini projet : conception UML',
        'description' => "Mini projet réalisé pendant ma formation à l'OFPPT (rapport PDF).",
        'pdf'         => '/pdf/mini-projets/mini-projet.pdf',
        'tags'        => ['UML', 'Mini projet'],
    ],
    'figma-prototype-bruce' => [
        'titre'       => 'Rapport de prototypage Figma',
        'description' => "Conception d'un prototype d'application mobile de partage et de messagerie (« Bruce ») sur Figma : profil, liste des conversations, discussion et saisie d'un message.",
        'pdf'         => '/pdf/td/td3-rapport-prototype-figma.pdf',
        'tags'        => ['Figma', 'UX/UI', 'Prototypage'],
    ],
    'mpm-exercice-2' => [
        'titre'       => 'Atelier 1 - Exercice 2 : méthode des potentiels (MPM)',
        'description' => "Construction d'un réseau avec la méthode des potentiels Métra (MPM) : dates au plus tôt / au plus tard de chaque tâche et mise en évidence de deux chemins critiques.",
        'images'      => ['/images/td/td4-atelier1-ex2-mpm-1.jpg', '/images/td/td4-atelier1-ex2-mpm-2.jpg'],
        'tags'        => ['MPM', 'Ordonnancement', 'Chemin critique'],
    ],
    'mpm-exercice-3' => [
        'titre'       => 'Atelier 1 - Exercice 3 : méthode des potentiels (MPM)',
        'description' => "Deuxième réseau de tâches résolu avec la méthode des potentiels Métra (MPM) : dates au plus tôt / au plus tard et identification du chemin critique.",
        'images'      => ['/images/td/td5-atelier1-ex3-mpm.jpg'],
        'tags'        => ['MPM', 'Ordonnancement', 'Chemin critique'],
    ],
    'agile-scrum' => [
        'titre'       => 'Fiche de synthèse : méthode Agile et Scrum',
        'description' => "Notes de cours : principes de l'Agile, rôles Scrum (Product Owner, Scrum Master, équipe de développement), Product Backlog et Sprint Backlog, User Story, Story Points, cérémonies (Sprint Planning, Daily, Review, Rétrospective) et Incrément.",
        'images'      => ['/images/td/td6-agile-scrum-1.jpg', '/images/td/td6-agile-scrum-2.jpg'],
        'tags'        => ['Agile', 'Scrum', 'Kanban'],
    ],
    'atelier-3-bases-git' => [
        'titre'       => 'Atelier 3 - Les bases de Git',
        'description' => "Création d'un dépôt local, suivi des fichiers, staging, commits, git diff et git log : trois commits sur une petite page web, avec les réponses à toutes les questions de l'atelier.",
        'lien'        => 'https://github.com/alilhbib20007-sys/atelier-git',
        'tags'        => ['Git', 'Commit', 'Staging'],
    ],
    'atelier-4-git-collaboratif' => [
        'titre'       => 'Atelier 4 - Git et GitHub : travail collaboratif',
        'description' => "Dépôt distant partagé, branches contact et promotion (deux développeurs), push avec --set-upstream, deux Pull Requests fusionnées dans main et synchronisation avec git pull.",
        'lien'        => 'https://github.com/alilhbib20007-sys/atelier-collaboratif',
        'tags'        => ['GitHub', 'Branches', 'Pull Request'],
    ],
    'atelier-5-examen-git' => [
        'titre'       => 'Atelier 5 - Examen M202 : exercices Git',
        'description' => "Correction de l'examen régional M202 (Approche agile) : depot_local, branches gestion-produits et feature-xyz, fusions, git restore, push vers GitHub et réinitialisation de l'historique.",
        'lien'        => 'https://github.com/alilhbib20007-sys/depot_local',
        'tags'        => ['Git', 'Merge', 'Examen'],
    ],
    'atelier-6-stagiaires' => [
        'titre'       => 'Atelier 6 - Gestion des stagiaires (PHP, Aiven, Cloudinary, Vercel)',
        'description' => "Application Full Stack préparatoire au Sprint 3 de Quick Annonces : formulaire d'inscription, photo envoyée sur Cloudinary, données enregistrées dans MySQL (Aiven, connexion TLS) puis affichage de la liste, déployée sur Vercel depuis GitHub.",
        'images'      => ['/images/mini-projets/atelier6-stagiaires.png'],
        'lien'        => 'https://github.com/alilhbib20007-sys/atelier-stagiaires',
        'demo'        => 'https://atelier-stagiaires-jade.vercel.app',
        'tags'        => ['PHP', 'MySQL', 'Aiven', 'Cloudinary', 'Vercel'],
    ],
    'm202-atelier-2-agile-quickannonce' => [
        'titre'       => 'Atelier 2 - Gestion de projet Agile : Scrum sur Quick Annonce',
        'description' => "Réponses aux 16 questions sur l'Agile et Scrum, puis Product Backlog de Quick Annonce (12 User Stories estimées en Story Points), Sprint Goal, Sprint Backlog découpé en tâches, Daily, Review et Rétrospective. Backlog fourni en CSV importable dans Jira.",
        'tags'        => ['Agile', 'Scrum', 'Jira', 'User Stories', 'Planning Poker'],
    ],
    'atelier-7-gitlab-sonarqube' => [
        'titre'       => 'Atelier 7 - Pipeline GitLab CI/CD + SonarQube Cloud',
        'description' => "Mini-site HTML/CSS/JavaScript analysé par SonarQube Cloud dans un pipeline GitLab CI/CD : la V1 correcte passe le Quality Gate et se déploie sur GitLab Pages, la V2 volontairement vulnérable (XSS DOM) est bloquée avant le déploiement.",
        'images'      => ['/images/td/at7-v1-pipeline.jpg', '/images/td/at7-v1-sonar.jpg', '/images/td/at7-v2-pipelines.jpg', '/images/td/at7-v2-sonar.jpg', '/images/td/at7-v2-issue.jpg'],
        'lien'        => 'https://gitlab.com/alilhbib20007/atelier-sonarqube',
        'tags'        => ['GitLab CI/CD', 'SonarQube Cloud', 'Quality Gate', 'XSS', 'GitLab Pages'],
    ],
    'm203-atelier-1-sql' => [
        'titre'       => 'Atelier 1 SQL complet - Requêtes, calculs, optimisation et sécurité',
        'description' => "Base de données de gestion commerciale (clients, commandes, produits, paiements) créée et interrogée sur un serveur MySQL distant Aiven : jointures, agrégations, IF(), DATEDIFF(), LIMIT, sous-requêtes, index vérifiés avec EXPLAIN, vue et droits d'accès (GRANT / REVOKE).",
        'images'      => ['/images/m203/m3-11-aiven-service.jpg', '/images/m203/m3-10-aiven-databases.jpg'],
        'tags'        => ['MySQL', 'Aiven', 'Jointures', 'GROUP BY', 'Index', 'Vues', 'DCL'],
    ],
    'm203-atelier-2-procedures' => [
        'titre'       => 'Atelier 2 - Procédures et fonctions stockées en MySQL',
        'description' => "Procédures et fonctions stockées exécutées sur Aiven : gestion des stagiaires, facturation de l'eau avec une boucle WHILE et une fonction à tranches, paramètres IN, OUT et INOUT.",
        'tags'        => ['MySQL', 'Aiven', 'Procédures', 'Fonctions', 'WHILE', 'IN / OUT / INOUT'],
    ],
    'm203-atelier-3-techlearn' => [
        'titre'       => 'Atelier 3 - Centre de formation TechLearn (procédures et fonctions)',
        'description' => "Base techlearn_db sur Aiven : procédures IN, OUT et INOUT, taux d'occupation, génération de sessions en boucle et défis finaux (sessions_formateur, supprimer_sessions_vides, valider_inscription).",
        'tags'        => ['MySQL', 'Aiven', 'Procédures', 'Fonctions', 'IF', 'WHILE', 'Rapport'],
    ],
    'm203-atelier-4-curseurs' => [
        'titre'       => 'Atelier 4 - Les curseurs en MySQL',
        'description' => "Curseurs exécutés sur Aiven : lecture ligne par ligne, calcul des factures d'eau et attribution automatique d'une mention à chaque étudiant (Excellent, Bien, Passable, Insuffisant).",
        'tags'        => ['MySQL', 'Aiven', 'Curseurs', 'FETCH', 'HANDLER', 'LOOP'],
    ],
    'm203-atelier-5-dossiers-fonciers' => [
        'titre'       => 'Atelier 5 - Gestion des dossiers fonciers',
        'description' => "Base des dossiers de terrains traités par des notaires : requête à double jointure sur une période, fonction avec NOT EXISTS et procédure avec GROUP BY / HAVING, testées avec plus de 600 dossiers générés par une requête récursive.",
        'tags'        => ['MySQL', 'Jointures', 'Fonctions', 'Procédures', 'NOT EXISTS', 'HAVING'],
    ],
    'm203-atelier-6-triggers' => [
        'titre'       => 'Atelier 6 - Les triggers (déclencheurs) en MySQL',
        'description' => "Triggers BEFORE et AFTER : historique automatique des factures, blocage d'un deuxième compte courant avec SIGNAL SQLSTATE '45000' et journalisation des soldes avec OLD et NEW.",
        'tags'        => ['MySQL', 'Triggers', 'BEFORE / AFTER', 'OLD / NEW', 'SIGNAL'],
    ],
    'm203-atelier-7-eff-evenements' => [
        'titre'       => 'Atelier 7 - EFF Dossier 1 : AdvancedEventSolutions',
        'description' => "Sujet d'EFF (12 pts) : procédure d'insertion d'un événement avec contrôle de l'expert, fonction de coût total par expert et trigger qui interdit les inscriptions en juillet de l'année en cours.",
        'tags'        => ['MySQL', 'EFF', 'Procédures', 'Fonctions', 'Triggers', 'SIGNAL'],
    ],
    'nosql-atelier-1-etudiants' => [
        'titre'       => 'Atelier 1 MongoDB - Gestion des étudiants avec Mockaroo',
        'description' => "Base gestion_etudiants : 30 étudiants générés au format Mockaroo et importés avec mongoimport, puis recherches dans un tableau, tri, filtre avec \$elemMatch, mises à jour (\$set et \$, \$push, \$addToSet, \$pop) et suppressions.",
        'tags'        => ['MongoDB', 'mongosh', 'Mockaroo', 'mongoimport', 'find', 'Tableaux'],
    ],
    'nosql-atelier-2-update-upsert' => [
        'titre'       => 'Atelier 2 MongoDB - Mise à jour, suppression et upsert',
        'description' => "Collection stagiaires : 42 opérations exécutées dans l'ordre avec updateOne, updateMany, \$set, \$unset, \$inc, \$rename, deleteOne, deleteMany et upsert, puis réponses aux questions de synthèse.",
        'tags'        => ['MongoDB', 'updateOne', 'updateMany', 'deleteMany', 'Upsert', '$inc', '$rename'],
    ],
    'nosql-atelier-3-tableaux' => [
        'titre'       => 'Atelier 3 MongoDB - Manipulation des tableaux',
        'description' => "Collection technologies : recherches avec \$in, \$nin, \$all, \$elemMatch et \$size, mises à jour de tableaux avec \$push, \$addToSet, \$pull et l'opérateur positionnel \$, upsert et mini-projet de synthèse (62 questions).",
        'tags'        => ['MongoDB', 'Arrays', '$elemMatch', '$addToSet', '$pull', 'Upsert'],
    ],
    'm203-atelier-8-eff-formactive' => [
        'titre'       => 'Atelier 8 - Examen de fin de formation SQL : FORMACTIVE',
        'description' => "Dossier 1 (10 pts) sur les instances pédagogiques : fonction du taux de réunions validées, procédure avec paramètre OUT qui compte les absences non justifiées et trigger qui bloque une absence en double avec un message explicite.",
        'tags'        => ['MySQL', 'EFF', 'Fonctions', 'Procédures', 'Triggers', 'SIGNAL'],
    ],
    'nosql-atelier-4-agregations' => [
        'titre'       => 'Atelier 4 MongoDB - Requêtes avancées et agrégations',
        'description' => "Base vente_db (clients, produits, commandes) : 19 questions avec find, sort, skip, limit, \$elemMatch, puis pipelines \$match, \$unwind, \$group, \$project, \$sort et \$lookup, et mini tableau de bord des ventes enregistré dans une vue.",
        'tags'        => ['MongoDB', 'aggregate', '$group', '$unwind', '$lookup', 'createView'],
    ],
    'nosql-atelier-5-index-vues-utilisateurs' => [
        'titre'       => 'Atelier 5 MongoDB - Index textuel, vues, utilisateurs et import / export',
        'description' => "Recherche plein texte avec score de pertinence, vues produits_disponibles et produits_cher, comptes read / readWrite testés sur un serveur avec authentification, puis mongoexport / mongoimport en JSON et CSV.",
        'tags'        => ['MongoDB', 'Index textuel', 'Vues', 'Rôles', 'mongoexport', 'mongoimport'],
    ],
    'nosql-atelier-6-python-tkinter' => [
        'titre'       => 'Atelier 6 MongoDB - Application Python Tkinter et tableau de bord',
        'description' => "Back-office des stagiaires en Tkinter connecté à MongoDB (liste, ajout, filtre par ville), tableau de bord Matplotlib, puis challenge final : CRUD complet, recherche avancée, export Excel / PDF et graphiques supplémentaires.",
        'tags'        => ['Python', 'Tkinter', 'pymongo', 'Matplotlib', 'pandas', 'MongoDB Atlas'],
    ],
    'nosql-atelier-7-eff' => [
        'titre'       => 'Atelier 7 MongoDB - EFF : gestion des données NoSQL',
        'description' => "Sujet d'EFF : requêtes sur la collection salaries (tri, comptage, suppression, regroupement) et sur 2 000 terrains avec notaire imbriqué (\$group, \$max, \$sample pour 1 %, updateMany avec \$unset).",
        'tags'        => ['MongoDB', 'EFF', 'aggregate', '$sample', '$unset', 'Documents imbriqués'],
    ],
    'nosql-sprint-quickannonces' => [
        'titre'       => 'Sprint 5 - QuickAnnonces : MongoDB Atlas et analyse Python',
        'description' => "Chaque annonce validée par l'administrateur passe de MySQL à MongoDB (PHP, upsert sans doublon), puis un script Python (pymongo, pandas, matplotlib) calcule les statistiques par ville et produit un rapport CSV et un graphique.",
        'tags'        => ['PHP', 'MongoDB', 'MySQL', 'Python', 'pandas', 'Matplotlib'],
    ],
];
