<?php
// Modules de la formation : chaque module contient des sections (UML, Figma, Atelier 1...)
// et chaque section des cartes "séance" avec un ou plusieurs liens.
// Un lien vers une page interne : ['texte' => '...', 'page' => 'slug']   (voir data/pages.php)
// Un lien externe            : ['texte' => '...', 'url'  => 'https://...']
return [
    [
        'id'          => 'm201',
        'code'        => 'M201',
        'titre'       => "Préparation d'un projet web",
        'sous_titre'  => 'Conception = Plan',
        'description' => "Poser les bases d'un projet web avant d'écrire la moindre ligne de code : modéliser le besoin avec UML et concevoir l'interface avec Figma.",
        'sections'    => [
            [
                'badge'  => 'UML',
                'titre'  => 'Modélisation et diagrammes de classes',
                'cartes' => [
                    ['titre' => 'Séance UML 1', 'liens' => [['texte' => 'Voir exercice 1', 'page' => 'uml-diagramme-de-classes-1']]],
                    ['titre' => 'Séance UML 2', 'liens' => [['texte' => 'Voir exercice 2', 'page' => 'uml-diagramme-de-classes-2']]],
                    ['titre' => 'Mini projet UML', 'liens' => [['texte' => 'Voir le rapport', 'page' => 'mini-projet-uml']]],
                ],
            ],
            [
                'badge'  => 'FIGMA',
                'titre'  => 'Maquettage et prototypage',
                'cartes' => [
                    ['titre' => 'Séance Figma', 'liens' => [['texte' => 'Voir le prototype', 'page' => 'figma-prototype-bruce']]],
                ],
            ],
        ],
    ],
    [
        'id'          => 'm202',
        'code'        => 'M202',
        'titre'       => 'Approche agile',
        'sous_titre'  => 'Gestion de projet et méthodologie Agile',
        'description' => "Planifier un projet, organiser le travail d'équipe avec Agile et Scrum, puis collaborer avec Git et GitHub jusqu'au déploiement.",
        'sections'    => [
            [
                'badge'  => 'Atelier 1',
                'titre'  => 'Planification : méthode des potentiels (MPM)',
                'cartes' => [
                    ['titre' => 'Séance atelier 1', 'liens' => [
                        ['texte' => 'Voir exercice 2', 'page' => 'mpm-exercice-2'],
                        ['texte' => 'Voir exercice 3', 'page' => 'mpm-exercice-3'],
                    ]],
                ],
            ],
            [
                'badge'  => 'Agile',
                'titre'  => 'Méthode Agile et framework Scrum',
                'cartes' => [
                    ['titre' => 'Fiche de cours', 'liens' => [['texte' => 'Voir la fiche', 'page' => 'agile-scrum']]],
                ],
            ],
            [
                'badge'  => 'Atelier 2',
                'titre'  => 'Gestion de projet Agile : Scrum sur Quick Annonce',
                'cartes' => [
                    ['titre' => 'Séance atelier 2', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm202-atelier-2-agile-quickannonce']]],
                    ['titre' => 'Product Backlog Jira', 'liens' => [['texte' => 'Fichier CSV', 'url' => '/files/m202/quickannonce-product-backlog-jira.csv']]],
                ],
            ],
            [
                'badge'  => 'Atelier 3',
                'titre'  => 'Les bases de Git',
                'cartes' => [
                    ['titre' => 'Séance atelier 3', 'liens' => [['texte' => 'Voir exercice', 'page' => 'atelier-3-bases-git']]],
                    ['titre' => 'Séance atelier 3', 'liens' => [['texte' => 'Voir GitHub', 'url' => 'https://github.com/alilhbib20007-sys/atelier-git']]],
                ],
            ],
            [
                'badge'  => 'Atelier 4',
                'titre'  => 'Git et GitHub : travail collaboratif',
                'cartes' => [
                    ['titre' => 'Séance atelier 4', 'liens' => [['texte' => 'Voir exercice', 'page' => 'atelier-4-git-collaboratif']]],
                    ['titre' => 'Séance atelier 4', 'liens' => [['texte' => 'Voir GitHub', 'url' => 'https://github.com/alilhbib20007-sys/atelier-collaboratif']]],
                ],
            ],
            [
                'badge'  => 'Atelier 5',
                'titre'  => 'Examen M202 : exercices Git',
                'cartes' => [
                    ['titre' => 'Séance atelier 5', 'liens' => [['texte' => 'Voir exercice', 'page' => 'atelier-5-examen-git']]],
                    ['titre' => 'Séance atelier 5', 'liens' => [['texte' => 'Voir GitHub', 'url' => 'https://github.com/alilhbib20007-sys/depot_local']]],
                ],
            ],
            [
                'badge'  => 'Atelier 6',
                'titre'  => 'PHP, MySQL Aiven, Cloudinary et Vercel',
                'cartes' => [
                    ['titre' => 'Séance atelier 6', 'liens' => [['texte' => 'Voir exercice', 'page' => 'atelier-6-stagiaires']]],
                    ['titre' => 'Séance atelier 6', 'liens' => [['texte' => "Voir l'application", 'url' => 'https://atelier-stagiaires-jade.vercel.app']]],
                    ['titre' => 'Séance atelier 6', 'liens' => [['texte' => 'Voir GitHub', 'url' => 'https://github.com/alilhbib20007-sys/atelier-stagiaires']]],
                ],
            ],
            [
                'badge'  => 'Atelier 7',
                'titre'  => 'GitLab CI/CD et SonarQube Cloud',
                'cartes' => [
                    ['titre' => 'Séance atelier 7', 'liens' => [['texte' => 'Voir exercice', 'page' => 'atelier-7-gitlab-sonarqube']]],
                    ['titre' => 'Séance atelier 7', 'liens' => [['texte' => 'Voir GitLab', 'url' => 'https://gitlab.com/alilhbib20007/atelier-sonarqube']]],
                ],
            ],
        ],
    ],
    [
        'id'          => 'm203',
        'code'        => 'M203',
        'titre'       => 'Gestion des données',
        'sous_titre'  => 'Axes 1 et 2 : SQL fondamental et avancé (MySQL)',
        'description' => "Concevoir et exploiter une base de données relationnelle MySQL : jointures, agrégations, sous-requêtes, index, vues, droits d'accès, procédures et fonctions stockées, curseurs et triggers, jusqu'aux sujets d'examen de fin de formation. La partie NoSQL (axe 3) est juste en dessous.",
        'sections'    => [
            [
                'badge'  => 'Atelier 1',
                'titre'  => 'SQL complet : gestion commerciale sur Aiven',
                'cartes' => [
                    ['titre' => 'Séance atelier 1', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-1-sql']]],
                    ['titre' => 'Script SQL', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/m203/atelier1-sql.sql']]],
                    ['titre' => 'Résultats Aiven', 'liens' => [['texte' => 'Voir les résultats', 'url' => '/files/m203/atelier1-resultats.txt']]],
                ],
            ],
            [
                'badge'  => 'Atelier 2',
                'titre'  => 'Procédures et fonctions stockées',
                'cartes' => [
                    ['titre' => 'Séance atelier 2', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-2-procedures']]],
                ],
            ],
            [
                'badge'  => 'Atelier 3',
                'titre'  => 'Centre de formation TechLearn : IN, OUT, INOUT et défis',
                'cartes' => [
                    ['titre' => 'Séance atelier 3', 'liens' => [['texte' => 'Voir le rapport', 'page' => 'm203-atelier-3-techlearn']]],
                ],
            ],
            [
                'badge'  => 'Atelier 4',
                'titre'  => 'Les curseurs en MySQL',
                'cartes' => [
                    ['titre' => 'Séance atelier 4', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-4-curseurs']]],
                    ['titre' => 'Script SQL', 'liens' => [['texte' => 'Ateliers 2, 3, 4', 'url' => '/files/m203/ateliers-2-3-4.sql']]],
                    ['titre' => 'Résultats Aiven', 'liens' => [['texte' => 'Ateliers 2, 3, 4', 'url' => '/files/m203/ateliers-2-3-4-resultats.txt']]],
                ],
            ],
            [
                'badge'  => 'Atelier 5',
                'titre'  => 'Gestion des dossiers fonciers : requête, fonction et procédure',
                'cartes' => [
                    ['titre' => 'Séance atelier 5', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-5-dossiers-fonciers']]],
                ],
            ],
            [
                'badge'  => 'Atelier 6',
                'titre'  => 'Les triggers (déclencheurs) en MySQL',
                'cartes' => [
                    ['titre' => 'Séance atelier 6', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-6-triggers']]],
                ],
            ],
            [
                'badge'  => 'Atelier 7',
                'titre'  => 'EFF Dossier 1 : procédures, fonctions et triggers',
                'cartes' => [
                    ['titre' => 'Séance atelier 7', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-7-eff-evenements']]],
                    ['titre' => 'Script SQL', 'liens' => [['texte' => 'Ateliers 5, 6, 7', 'url' => '/files/m203/ateliers-5-6-7.sql']]],
                    ['titre' => 'Résultats MySQL', 'liens' => [['texte' => 'Ateliers 5, 6, 7', 'url' => '/files/m203/ateliers-5-6-7-resultats.txt']]],
                ],
            ],
            [
                'badge'  => 'Atelier 8',
                'titre'  => 'Examen de fin de formation SQL : FORMACTIVE',
                'cartes' => [
                    ['titre' => 'Séance atelier 8', 'liens' => [['texte' => 'Voir exercice', 'page' => 'm203-atelier-8-eff-formactive']]],
                    ['titre' => 'Script SQL', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/m203/atelier8-formactive.sql']]],
                    ['titre' => 'Résultats MySQL', 'liens' => [['texte' => 'Voir les résultats', 'url' => '/files/m203/atelier8-formactive-resultats.txt']]],
                ],
            ],
        ],
    ],
    [
        'id'          => 'nosql',
        'code'        => 'NoSQL',
        'titre'       => 'Bases de données NoSQL : MongoDB',
        'sous_titre'  => 'M203 · Axe 3 : documents, agrégations, sécurité, Python et Atlas',
        'description' => "Stocker et manipuler des documents JSON avec MongoDB : CRUD, upsert, tableaux, pipelines d'agrégation, index textuel, vues, rôles, import / export, puis applications Python (Tkinter, pandas) et intégration PHP dans QuickAnnonces. Chaque requête est testée avec mongosh.",
        'sections'    => [
            [
                'badge'  => 'Atelier 1',
                'titre'  => 'Gestion des étudiants avec Mockaroo et mongoimport',
                'cartes' => [
                    ['titre' => 'Séance atelier 1', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-1-etudiants']]],
                    ['titre' => 'Script mongosh', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/nosql/atelier1.js']]],
                    ['titre' => 'Données Mockaroo', 'liens' => [['texte' => 'etudiants.json', 'url' => '/files/nosql/etudiants.json']]],
                ],
            ],
            [
                'badge'  => 'Atelier 2',
                'titre'  => 'Mise à jour, suppression et upsert',
                'cartes' => [
                    ['titre' => 'Séance atelier 2', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-2-update-upsert']]],
                    ['titre' => 'Script mongosh', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/nosql/atelier2.js']]],
                ],
            ],
            [
                'badge'  => 'Atelier 3',
                'titre'  => 'Manipulation des tableaux (arrays)',
                'cartes' => [
                    ['titre' => 'Séance atelier 3', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-3-tableaux']]],
                    ['titre' => 'Script mongosh', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/nosql/atelier3.js']]],
                ],
            ],
            [
                'badge'  => 'Atelier 4',
                'titre'  => 'Requêtes avancées et agrégations : système de vente',
                'cartes' => [
                    ['titre' => 'Séance atelier 4', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-4-agregations']]],
                    ['titre' => 'Script mongosh', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/nosql/atelier4.js']]],
                    ['titre' => 'Résultats mongosh', 'liens' => [['texte' => 'Voir les résultats', 'url' => '/files/nosql/atelier4-resultats.txt']]],
                ],
            ],
            [
                'badge'  => 'Atelier 5',
                'titre'  => 'Index textuel, vues, utilisateurs et import / export',
                'cartes' => [
                    ['titre' => 'Séance atelier 5', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-5-index-vues-utilisateurs']]],
                    ['titre' => 'Script mongosh', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/nosql/atelier5.js']]],
                    ['titre' => 'Fichiers exportés', 'liens' => [
                        ['texte' => 'produits.json', 'url' => '/files/nosql/atelier5-produits.json'],
                        ['texte' => 'produits.csv', 'url' => '/files/nosql/atelier5-produits.csv'],
                    ]],
                ],
            ],
            [
                'badge'  => 'Atelier 6',
                'titre'  => 'Application Python Tkinter + MongoDB Atlas et tableau de bord',
                'cartes' => [
                    ['titre' => 'Séance atelier 6', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-6-python-tkinter']]],
                    ['titre' => 'Challenge final', 'liens' => [['texte' => 'challenge_app.py', 'url' => '/files/nosql/atelier6/challenge_app.py']]],
                    ['titre' => 'Exports', 'liens' => [
                        ['texte' => 'Excel', 'url' => '/files/nosql/atelier6/export-stagiaires.xlsx'],
                        ['texte' => 'PDF', 'url' => '/files/nosql/atelier6/export-stagiaires.pdf'],
                    ]],
                ],
            ],
            [
                'badge'  => 'Atelier 7',
                'titre'  => 'EFF : gestion des données NoSQL (salariés et terrains)',
                'cartes' => [
                    ['titre' => 'Séance atelier 7', 'liens' => [['texte' => 'Voir exercice', 'page' => 'nosql-atelier-7-eff']]],
                    ['titre' => 'Script mongosh', 'liens' => [['texte' => 'Voir le script', 'url' => '/files/nosql/atelier7.js']]],
                ],
            ],
            [
                'badge'  => 'Sprint 5',
                'titre'  => 'QuickAnnonces : PHP + MongoDB Atlas et analyse Python',
                'cartes' => [
                    ['titre' => 'Sprint QuickAnnonces', 'liens' => [['texte' => 'Voir le sprint', 'page' => 'nosql-sprint-quickannonces']]],
                    ['titre' => 'Analyse Python', 'liens' => [['texte' => 'analyse_annonces.py', 'url' => '/files/nosql/quickannonces/analyse_annonces.py']]],
                    ['titre' => 'Rapport', 'liens' => [['texte' => 'rapport_annonces_ville.csv', 'url' => '/files/nosql/quickannonces/rapport_annonces_ville.csv']]],
                ],
            ],
        ],
    ],
];
