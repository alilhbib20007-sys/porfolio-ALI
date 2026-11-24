-- =====================================================================
-- Module 3 (M203) - Ateliers 5, 6 et 7 : fonctions, procedures, triggers
-- Execute sur MySQL 8.0 (serveur local de test)
-- Remarques :
--  * Les noms de colonnes avec accents de l'enonce (prénom, âge, état,
--    thème...) sont ecrits sans accent : prenom, age, etat, theme...
--  * DELIMITER // pour les blocs BEGIN ... END.
--  * Les fonctions declarent READS SQL DATA : le journal binaire est
--    actif par defaut dans MySQL 8, MySQL refuse sinon (erreur 1418).
-- =====================================================================

SELECT '=== CONNEXION ===' AS etape;
SELECT VERSION() AS version_mysql, NOW() AS date_execution;

-- #####################################################################
-- ATELIER 5 : Gestion des dossiers fonciers
-- #####################################################################
SELECT '=== A5 Base et tables ===' AS etape;
DROP DATABASE IF EXISTS atelier5_foncier;
CREATE DATABASE atelier5_foncier CHARACTER SET utf8mb4;
USE atelier5_foncier;

CREATE TABLE Cabinet (
    id_cab  VARCHAR(10) PRIMARY KEY,
    nom     VARCHAR(100) NOT NULL,
    adresse VARCHAR(150),
    tel     VARCHAR(20),
    ville   VARCHAR(50)
);

CREATE TABLE Notaire (
    numn   VARCHAR(10) PRIMARY KEY,
    nom    VARCHAR(50) NOT NULL,
    prenom VARCHAR(50) NOT NULL,
    age    INT,
    tel    VARCHAR(20),
    email  VARCHAR(100),
    id_cab VARCHAR(10) NOT NULL,
    FOREIGN KEY (id_cab) REFERENCES Cabinet(id_cab)
);

CREATE TABLE Vendeur (
    cinv        VARCHAR(10) PRIMARY KEY,
    nom         VARCHAR(50) NOT NULL,
    prenom      VARCHAR(50) NOT NULL,
    adresse_ddn VARCHAR(150),
    tel         VARCHAR(20)
);

CREATE TABLE Terrain (
    numter        VARCHAR(10) PRIMARY KEY,
    typeTerrain   VARCHAR(30) NOT NULL
                  CHECK (typeTerrain IN ('Terrain agricole', 'terrain en lotissement')),
    prixvente     DECIMAL(12,2),
    cinv          VARCHAR(10) NOT NULL,
    titre_foncier VARCHAR(30),
    adresse       VARCHAR(150),
    ville         VARCHAR(50),
    superficie    DECIMAL(10,2),
    FOREIGN KEY (cinv) REFERENCES Vendeur(cinv)
);

CREATE TABLE Dossier_terrain (
    iddossier      VARCHAR(10) PRIMARY KEY,
    date_ouverture DATE NOT NULL,
    date_cloture   DATE,
    numter         VARCHAR(10) NOT NULL,
    numnotaire     VARCHAR(10) NOT NULL,
    etat           VARCHAR(15) NOT NULL CHECK (etat IN ('traité', 'non traité')),
    FOREIGN KEY (numter)     REFERENCES Terrain(numter),
    FOREIGN KEY (numnotaire) REFERENCES Notaire(numn)
);

SELECT '=== A5 Donnees de test ===' AS etape;
INSERT INTO Cabinet VALUES
('C1', 'Cabinet Al Amal', '12 bd Zerktouni', '0522000001', 'Casablanca'),
('C2', 'Cabinet Anfa',    '5 rue d''Anfa',   '0522000002', 'Casablanca'),
('C3', 'Cabinet Agdal',   '8 av. de France', '0537000003', 'Rabat'),
('C4', 'Cabinet Maarif',  '20 rue Ibnou Mounir', '0522000004', 'Casablanca');

INSERT INTO Notaire VALUES
('N1', 'Bennani', 'Karim',  45, '0661000001', 'k.bennani@notaire.ma', 'C1'),
('N2', 'Alaoui',  'Salma',  39, '0661000002', 's.alaoui@notaire.ma',  'C2'),
('N3', 'Tazi',    'Omar',   52, '0661000003', 'o.tazi@notaire.ma',    'C3'),
('N4', 'Idrissi', 'Nadia',  41, '0661000004', 'n.idrissi@notaire.ma', 'C4'),
('N5', 'Fassi',   'Youssef',33, '0661000005', 'y.fassi@notaire.ma',   'C1');

INSERT INTO Vendeur VALUES
('V1', 'Amrani', 'Hassan', 'Casablanca, 1970-03-12', '0662000001'),
('V2', 'Berrada','Leila',  'Rabat, 1982-07-25',      '0662000002');

INSERT INTO Terrain VALUES
('T1', 'Terrain agricole',       850000.00, 'V1', 'TF-1001/C', 'Route de Berrechid', 'Casablanca', 12000.00),
('T2', 'terrain en lotissement', 620000.00, 'V1', 'TF-1002/C', 'Lot. Al Wifaq n°14', 'Casablanca',   240.00),
('T3', 'Terrain agricole',       430000.00, 'V2', 'TF-2001/R', 'Douar Sidi Allal',   'Rabat',       8000.00),
('T4', 'terrain en lotissement', 510000.00, 'V2', 'TF-2002/R', 'Lot. Hay Riad n°7',  'Rabat',        300.00);

-- Dossiers "a la main" : ils servent a la question 1 (dates 2005)
INSERT INTO Dossier_terrain VALUES
('D001', '2004-11-10', '2005-02-15', 'T1', 'N1', 'traité'),      -- C1 Casablanca, dans l'intervalle
('D002', '2005-01-05', '2005-05-31', 'T2', 'N2', 'traité'),      -- C2 Casablanca, borne 31 mai
('D003', '2005-02-01', '2005-03-20', 'T3', 'N3', 'traité'),      -- C3 Rabat : exclu (ville)
('D004', '2005-03-01', '2005-06-15', 'T4', 'N4', 'traité'),      -- C4 Casablanca : exclu (juin)
('D005', '2005-06-01', NULL,         'T2', 'N4', 'non traité'),  -- pas encore cloture
('D006', '2005-04-01', '2005-04-30', 'T2', 'N1', 'traité');      -- C1 une 2e fois (DISTINCT)

-- Dossiers generes en serie (annee 2010) pour la question 3 :
-- N1 : 210 dossiers, N2 : 201 dossiers, N3 : 199 dossiers
INSERT INTO Dossier_terrain
SELECT CONCAT('G1-', LPAD(n, 3, '0')), '2010-01-01' + INTERVAL n DAY,
       '2010-01-01' + INTERVAL (n + 30) DAY, 'T1', 'N1', 'traité'
FROM (WITH RECURSIVE s (n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 210)
      SELECT n FROM s) AS seq;

INSERT INTO Dossier_terrain
SELECT CONCAT('G2-', LPAD(n, 3, '0')), '2010-01-01' + INTERVAL n DAY,
       '2010-01-01' + INTERVAL (n + 30) DAY, 'T4', 'N2', 'traité'
FROM (WITH RECURSIVE s (n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 201)
      SELECT n FROM s) AS seq;

INSERT INTO Dossier_terrain
SELECT CONCAT('G3-', LPAD(n, 3, '0')), '2010-01-01' + INTERVAL n DAY,
       '2010-01-01' + INTERVAL (n + 30) DAY, 'T3', 'N3', 'traité'
FROM (WITH RECURSIVE s (n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 199)
      SELECT n FROM s) AS seq;

SELECT n.numn, n.nom, c.ville, COUNT(d.iddossier) AS nb_dossiers
FROM Notaire n
JOIN Cabinet c ON c.id_cab = n.id_cab
LEFT JOIN Dossier_terrain d ON d.numnotaire = n.numn
GROUP BY n.numn, n.nom, c.ville
ORDER BY n.numn;

SELECT '=== A5 Q1 Cabinets de Casablanca (clotures du 2 janvier au 31 mai 2005) ===' AS etape;
SELECT DISTINCT c.id_cab, c.nom, c.adresse, c.tel, c.ville
FROM Cabinet c
JOIN Notaire n         ON n.id_cab = c.id_cab
JOIN Dossier_terrain d ON d.numnotaire = n.numn
WHERE c.ville = 'Casablanca'
  AND d.date_cloture BETWEEN '2005-01-02' AND '2005-05-31'
ORDER BY c.id_cab;

SELECT '=== A5 Q2 Fonction nb_notaires_sans_dossier ===' AS etape;
DELIMITER //
CREATE FUNCTION nb_notaires_sans_dossier(p_type VARCHAR(30))
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE v_nb INT;
    SELECT COUNT(*) INTO v_nb
    FROM Notaire n
    WHERE NOT EXISTS (
        SELECT 1
        FROM Dossier_terrain d
        JOIN Terrain t ON t.numter = d.numter
        WHERE d.numnotaire = n.numn
          AND t.typeTerrain = p_type
    );
    RETURN v_nb;
END //
DELIMITER ;

SELECT nb_notaires_sans_dossier('Terrain agricole')       AS sans_dossier_agricole,
       nb_notaires_sans_dossier('terrain en lotissement') AS sans_dossier_lotissement;

SELECT '=== A5 Q3 Procedure notaires_plus_200_dossiers ===' AS etape;
DELIMITER //
CREATE PROCEDURE notaires_plus_200_dossiers()
BEGIN
    SELECT n.nom, n.prenom, COUNT(*) AS nb_dossiers
    FROM Notaire n
    JOIN Dossier_terrain d ON d.numnotaire = n.numn
    GROUP BY n.numn, n.nom, n.prenom
    HAVING COUNT(*) > 200
    ORDER BY nb_dossiers DESC;
END //
DELIMITER ;

CALL notaires_plus_200_dossiers();

-- #####################################################################
-- ATELIER 6 : Les triggers (declencheurs)
-- #####################################################################
SELECT '=== A6 Base ===' AS etape;
DROP DATABASE IF EXISTS atelier6_triggers;
CREATE DATABASE atelier6_triggers CHARACTER SET utf8mb4;
USE atelier6_triggers;

SELECT '=== A6 Exemple 1 : historique des factures (AFTER INSERT) ===' AS etape;
CREATE TABLE facture (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    client       VARCHAR(50),
    montant      DECIMAL(10,2),
    date_facture DATE DEFAULT (CURRENT_DATE)
);

CREATE TABLE historique_facture (
    id_historique INT AUTO_INCREMENT PRIMARY KEY,
    id_facture    INT,
    montant       DECIMAL(10,2),
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELIMITER //
CREATE TRIGGER apres_insertion_facture
AFTER INSERT ON facture
FOR EACH ROW
BEGIN
    INSERT INTO historique_facture (id_facture, montant)
    VALUES (NEW.id, NEW.montant);
END //
DELIMITER ;

INSERT INTO facture (client, montant) VALUES
('Ali',    350.00),
('Sara',  1200.50),
('Khalid', 89.90);

SELECT * FROM facture;
SELECT id_historique, id_facture, montant FROM historique_facture;

SELECT '=== A6 Exemple 2 : un seul compte courant par client (BEFORE INSERT + SIGNAL) ===' AS etape;
CREATE TABLE clients (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    nom    VARCHAR(50),
    prenom VARCHAR(50)
);

CREATE TABLE comptes (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    client_id     INT,
    type_compte   ENUM('Courant', 'Épargne', 'Entreprise'),
    solde         DECIMAL(10,2),
    date_creation DATE DEFAULT (CURRENT_DATE),
    FOREIGN KEY (client_id) REFERENCES clients(id)
);

INSERT INTO clients (nom, prenom) VALUES
('Dupont', 'Alice'),
('Martin', 'Bob'),
('Leroy',  'Claire');

INSERT INTO comptes (client_id, type_compte, solde) VALUES
(1, 'Courant', 1200.50),
(2, 'Épargne', 5000.00);

DELIMITER //
CREATE TRIGGER avant_insertion_compte
BEFORE INSERT ON comptes
FOR EACH ROW
BEGIN
    IF NEW.type_compte = 'Courant' AND (SELECT COUNT(*)
            FROM comptes
            WHERE client_id = NEW.client_id
              AND type_compte = 'Courant') > 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Erreur : ce client possède déjà un compte courant.';
    END IF;
END //
DELIMITER ;

SELECT '--- Test 1 : insertion valide (Claire, premier compte courant) ---' AS test;
INSERT INTO comptes (client_id, type_compte, solde) VALUES (3, 'Courant', 800.00);

SELECT '--- Test 2 : insertion refusee (Alice, deuxieme compte courant) ---' AS test;
INSERT INTO comptes (client_id, type_compte, solde) VALUES (1, 'Courant', 2500.00);

SELECT '--- Test 3 : Alice peut ouvrir un compte Epargne ---' AS test;
INSERT INTO comptes (client_id, type_compte, solde) VALUES (1, 'Épargne', 300.00);

SELECT c.id, cl.nom, cl.prenom, c.type_compte, c.solde
FROM comptes c JOIN clients cl ON cl.id = c.client_id
ORDER BY c.id;

SELECT '=== A6 Exemple 3 : OLD et NEW sur un UPDATE (AFTER UPDATE) ===' AS etape;
CREATE TABLE historique_solde (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    compte_id     INT,
    ancien_solde  DECIMAL(10,2),
    nouveau_solde DECIMAL(10,2),
    date_modif    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELIMITER //
CREATE TRIGGER apres_modification_solde
AFTER UPDATE ON comptes
FOR EACH ROW
BEGIN
    IF OLD.solde <> NEW.solde THEN
        INSERT INTO historique_solde (compte_id, ancien_solde, nouveau_solde)
        VALUES (NEW.id, OLD.solde, NEW.solde);
    END IF;
END //
DELIMITER ;

UPDATE comptes SET solde = solde + 500 WHERE id = 1;
UPDATE comptes SET solde = solde - 1000 WHERE id = 2;
SELECT id, compte_id, ancien_solde, nouveau_solde FROM historique_solde;

SELECT TRIGGER_NAME, ACTION_TIMING, EVENT_MANIPULATION, EVENT_OBJECT_TABLE
FROM information_schema.TRIGGERS
WHERE TRIGGER_SCHEMA = 'atelier6_triggers'
ORDER BY EVENT_OBJECT_TABLE, TRIGGER_NAME;

-- #####################################################################
-- ATELIER 7 : EFF Dossier 1 - AdvancedEventSolutions
-- #####################################################################
SELECT '=== A7 Base et tables ===' AS etape;
DROP DATABASE IF EXISTS atelier7_evenements;
CREATE DATABASE atelier7_evenements CHARACTER SET utf8mb4;
USE atelier7_evenements;

CREATE TABLE Experts (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    nomExp        VARCHAR(50) NOT NULL,
    prenomExp     VARCHAR(50) NOT NULL,
    telExp        VARCHAR(20),
    specialiteExp VARCHAR(80),
    emailExp      VARCHAR(100)
);

CREATE TABLE Evenements (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    theme           VARCHAR(100) NOT NULL,
    date_debut      DATE NOT NULL,
    date_fin        DATE NOT NULL,
    description     VARCHAR(255),
    cout_journalier DECIMAL(10,2) NOT NULL,
    expert_id       INT NOT NULL,
    FOREIGN KEY (expert_id) REFERENCES Experts(id)
);

CREATE TABLE Ateliers (
    id                 INT AUTO_INCREMENT PRIMARY KEY,
    nomAtelier         VARCHAR(100) NOT NULL,
    descriptionAtelier VARCHAR(255),
    evenement_id       INT NOT NULL,
    FOREIGN KEY (evenement_id) REFERENCES Evenements(id)
);

CREATE TABLE Participants (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    nomPart    VARCHAR(50) NOT NULL,
    prenomPart VARCHAR(50) NOT NULL,
    sexePart   CHAR(1),
    telPart    VARCHAR(20),
    emailPart  VARCHAR(100)
);

CREATE TABLE Inscriptions (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    dateInscription   DATE NOT NULL,
    statutInscription VARCHAR(20),
    participant_id    INT NOT NULL,
    evenement_id      INT NOT NULL,
    FOREIGN KEY (participant_id) REFERENCES Participants(id),
    FOREIGN KEY (evenement_id)   REFERENCES Evenements(id)
);

SELECT '=== A7 Donnees de test ===' AS etape;
INSERT INTO Experts (nomExp, prenomExp, telExp, specialiteExp, emailExp) VALUES
('Chraibi', 'Mehdi', '0670000001', 'Cybersécurité',        'm.chraibi@aes.ma'),
('Lahlou',  'Imane', '0670000002', 'Intelligence artificielle', 'i.lahlou@aes.ma'),
('Kettani', 'Rachid','0670000003', 'Cloud computing',      'r.kettani@aes.ma');

INSERT INTO Evenements (theme, date_debut, date_fin, description, cout_journalier, expert_id) VALUES
('Sécurité des applications web', '2026-03-02', '2026-03-04', 'Audit OWASP Top 10',      2500.00, 1),
('Tests d''intrusion',             '2026-05-11', '2026-05-12', 'Pentest réseau et web',   3000.00, 1),
('Machine learning appliqué',     '2026-04-06', '2026-04-10', 'Modèles supervisés',      2000.00, 2),
('Déploiement cloud',             '2026-06-15', '2026-06-15', 'Conteneurs et CI/CD',     1800.00, 3);

INSERT INTO Participants (nomPart, prenomPart, sexePart, telPart, emailPart) VALUES
('El Habib', 'Ali',    'M', '0680000001', 'ali@exemple.ma'),
('Naciri',   'Hiba',   'F', '0680000002', 'hiba@exemple.ma'),
('Ouazzani', 'Anas',   'M', '0680000003', 'anas@exemple.ma');

SELECT '=== A7 Q1 Procedure ajouter_evenement ===' AS etape;
DELIMITER //
CREATE PROCEDURE ajouter_evenement(
    IN p_theme           VARCHAR(100),
    IN p_date_debut      DATE,
    IN p_date_fin        DATE,
    IN p_description     VARCHAR(255),
    IN p_cout_journalier DECIMAL(10,2),
    IN p_expert_id       INT
)
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Experts WHERE id = p_expert_id) THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Erreur : cet expert n''existe pas, événement non ajouté.';
    END IF;

    INSERT INTO Evenements (theme, date_debut, date_fin, description, cout_journalier, expert_id)
    VALUES (p_theme, p_date_debut, p_date_fin, p_description, p_cout_journalier, p_expert_id);

    SELECT CONCAT('Événement n°', LAST_INSERT_ID(), ' ajouté.') AS message;
END //
DELIMITER ;

SELECT '--- Test 1 : expert 2 existe -> insertion ---' AS test;
CALL ajouter_evenement('IA générative', '2026-09-21', '2026-09-23', 'Prompts et API', 2200.00, 2);

SELECT '--- Test 2 : expert 99 inexistant -> refus ---' AS test;
CALL ajouter_evenement('Big Data', '2026-10-05', '2026-10-06', 'Hadoop et Spark', 1500.00, 99);

SELECT id, theme, date_debut, date_fin, cout_journalier, expert_id FROM Evenements ORDER BY id;

SELECT '=== A7 Q2 Fonction cout_total_expert ===' AS etape;
-- Cout d'un evenement = cout_journalier x nombre de jours (date_debut et date_fin incluses)
DELIMITER //
CREATE FUNCTION cout_total_expert(p_nom VARCHAR(50), p_prenom VARCHAR(50))
RETURNS DECIMAL(12,2)
READS SQL DATA
BEGIN
    DECLARE v_total DECIMAL(12,2);
    SELECT IFNULL(SUM(e.cout_journalier * (DATEDIFF(e.date_fin, e.date_debut) + 1)), 0)
      INTO v_total
    FROM Evenements e
    JOIN Experts x ON x.id = e.expert_id
    WHERE x.nomExp = p_nom AND x.prenomExp = p_prenom;
    RETURN v_total;
END //
DELIMITER ;

SELECT cout_total_expert('Chraibi', 'Mehdi') AS chraibi_mehdi,
       cout_total_expert('Lahlou', 'Imane')  AS lahlou_imane,
       cout_total_expert('Kettani', 'Rachid') AS kettani_rachid,
       cout_total_expert('Inconnu', 'X')     AS expert_inconnu;

SELECT '=== A7 Q3 Trigger : pas d''inscription en juillet de l''annee actuelle ===' AS etape;
DELIMITER //
CREATE TRIGGER avant_insertion_inscription
BEFORE INSERT ON Inscriptions
FOR EACH ROW
BEGIN
    IF MONTH(NEW.dateInscription) = 7
       AND YEAR(NEW.dateInscription) = YEAR(CURDATE()) THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Erreur : les inscriptions sont interdites en juillet de l''année en cours.';
    END IF;
END //
DELIMITER ;

SELECT '--- Test 1 : inscription en mars de cette annee -> acceptee ---' AS test;
INSERT INTO Inscriptions (dateInscription, statutInscription, participant_id, evenement_id)
VALUES (CONCAT(YEAR(CURDATE()), '-03-01'), 'Confirmée', 1, 1);

SELECT '--- Test 2 : inscription le 15 juillet de cette annee -> refusee ---' AS test;
INSERT INTO Inscriptions (dateInscription, statutInscription, participant_id, evenement_id)
VALUES (CONCAT(YEAR(CURDATE()), '-07-15'), 'En attente', 2, 3);

SELECT '--- Test 3 : inscription en juillet de l''annee derniere -> acceptee ---' AS test;
INSERT INTO Inscriptions (dateInscription, statutInscription, participant_id, evenement_id)
VALUES (CONCAT(YEAR(CURDATE()) - 1, '-07-15'), 'Confirmée', 3, 2);

SELECT i.id, i.dateInscription, i.statutInscription, p.prenomPart, e.theme
FROM Inscriptions i
JOIN Participants p ON p.id = i.participant_id
JOIN Evenements e   ON e.id = i.evenement_id
ORDER BY i.id;

SELECT '=== FIN : 0 erreur inattendue (les 3 erreurs ci-dessus sont les refus attendus) ===' AS etape;
