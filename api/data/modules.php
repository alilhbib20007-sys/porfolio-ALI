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
        'sous_titre'  => 'SQL : requêtes, calculs, optimisation et sécurité',
        'description' => "Concevoir et exploiter une base de données relationnelle MySQL : jointures, agrégations, fonctions SQL, sous-requêtes, index, vues et droits d'accès, sur un serveur distant hébergé sur Aiven.",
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
        ],
    ],
    [
        'id'          => 'nosql',
        'code'        => 'NoSQL',
        'titre'       => 'Bases de données NoSQL : MongoDB',
        'sous_titre'  => 'Documents, collections, tableaux et upsert',
        'description' => "Stocker et manipuler des documents JSON avec MongoDB : création de collections, import de données Mockaroo, recherches, mises à jour, suppressions, upsert et opérateurs de tableaux, testés avec mongosh.",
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
        ],
    ],
];
