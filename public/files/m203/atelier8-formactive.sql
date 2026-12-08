-- Atelier 8 (M203) - Examen de fin de formation : FORMACTIVE
-- Ali EL Habib

DROP DATABASE IF EXISTS atelier8_formactive;
CREATE DATABASE atelier8_formactive CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE atelier8_formactive;

CREATE TABLE users (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,
    email    VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role     ENUM('admin', 'responsable_instance', 'personnel') NOT NULL
);

CREATE TABLE annees (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    libelle VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE personnel (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    nom       VARCHAR(50) NOT NULL,
    prenom    VARCHAR(50) NOT NULL,
    email     VARCHAR(150) NOT NULL UNIQUE,
    fonction  ENUM('Technicien', 'Agent', 'Cadre', 'Responsable') NOT NULL,
    telephone VARCHAR(20),
    user_id   INT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE instances_pedagogiques (
    id                       INT AUTO_INCREMENT PRIMARY KEY,
    intitule                 VARCHAR(150) NOT NULL,
    mission                  VARCHAR(255),
    type_instance            VARCHAR(50),
    periodicite              VARCHAR(30),
    statut                   ENUM('Planifiée', 'en_cours', 'clôturée') NOT NULL DEFAULT 'Planifiée',
    annee_id                 INT NOT NULL,
    responsable_personnel_id INT NOT NULL,
    FOREIGN KEY (annee_id) REFERENCES annees(id),
    FOREIGN KEY (responsable_personnel_id) REFERENCES personnel(id)
);

CREATE TABLE membres_instance (
    id                       INT AUTO_INCREMENT PRIMARY KEY,
    instance_pedagogique_id  INT NOT NULL,
    personnel_id             INT NOT NULL,
    role_membre              VARCHAR(50) NOT NULL,
    UNIQUE (instance_pedagogique_id, personnel_id),
    FOREIGN KEY (instance_pedagogique_id) REFERENCES instances_pedagogiques(id),
    FOREIGN KEY (personnel_id) REFERENCES personnel(id)
);

CREATE TABLE reunions_instance (
    id                      INT AUTO_INCREMENT PRIMARY KEY,
    date_reunion            DATE NOT NULL,
    heure_debut             TIME NOT NULL,
    heure_fin               TIME NOT NULL,
    mode_reunion            ENUM('presentiel', 'distanciel') NOT NULL,
    lien                    VARCHAR(255) NULL,
    reunion_valide          ENUM('Oui', 'Non') NOT NULL DEFAULT 'Non',
    compte_rendu            TEXT,
    instance_pedagogique_id INT NOT NULL,
    FOREIGN KEY (instance_pedagogique_id) REFERENCES instances_pedagogiques(id),
    -- Règle de gestion : une réunion à distance doit avoir un lien
    CONSTRAINT chk_lien_distanciel CHECK (mode_reunion = 'presentiel' OR lien IS NOT NULL),
    CONSTRAINT chk_heures CHECK (heure_fin > heure_debut)
);

CREATE TABLE absences (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    personnel_id        INT NOT NULL,
    reunion_instance_id INT NOT NULL,
    motif               ENUM('Maladie', 'Congé', 'Autorisation', 'Non justifiée') NOT NULL,
    justifiee           ENUM('Oui', 'Non') NOT NULL,
    FOREIGN KEY (personnel_id) REFERENCES personnel(id),
    FOREIGN KEY (reunion_instance_id) REFERENCES reunions_instance(id)
);

INSERT INTO users (name, email, password, role) VALUES
('Administrateur',  'admin@formactive.ma',   '$2y$10$hashFictifPourLeTP000000000000000000000000000000000', 'admin'),
('Karim Bennani',   'k.bennani@formactive.ma', '$2y$10$hashFictifPourLeTP000000000000000000000000000000001', 'responsable_instance'),
('Salma Idrissi',   's.idrissi@formactive.ma', '$2y$10$hashFictifPourLeTP000000000000000000000000000000002', 'responsable_instance'),
('Youssef Amrani',  'y.amrani@formactive.ma',  '$2y$10$hashFictifPourLeTP000000000000000000000000000000003', 'personnel');

INSERT INTO annees (libelle) VALUES ('2025-2026'), ('2026-2027');

INSERT INTO personnel (nom, prenom, email, fonction, telephone, user_id) VALUES
('Bennani', 'Karim',   'k.bennani@formactive.ma', 'Responsable', '0661000001', 2),
('Idrissi', 'Salma',   's.idrissi@formactive.ma', 'Cadre',       '0661000002', 3),
('Amrani',  'Youssef', 'y.amrani@formactive.ma',  'Technicien',  '0661000003', 4),
('Tazi',    'Nadia',   'n.tazi@formactive.ma',    'Agent',       '0661000004', NULL),
('Alaoui',  'Omar',    'o.alaoui@formactive.ma',  'Cadre',       '0661000005', NULL);

INSERT INTO instances_pedagogiques (intitule, mission, type_instance, periodicite, statut, annee_id, responsable_personnel_id) VALUES
('Conseil pédagogique Dev Digital', 'Suivi des programmes et des évaluations', 'Conseil', 'Mensuelle', 'en_cours', 1, 1),
('Comité qualité des formations',   'Amélioration continue de la qualité',     'Comité',  'Trimestrielle', 'en_cours', 1, 2),
('Cellule insertion des lauréats',  'Stages et insertion professionnelle',     'Cellule', 'Mensuelle', 'Planifiée', 2, 2);

INSERT INTO membres_instance (instance_pedagogique_id, personnel_id, role_membre) VALUES
(1, 1, 'Président'), (1, 3, 'Membre'), (1, 4, 'Secrétaire'), (1, 5, 'Membre'),
(2, 2, 'Présidente'), (2, 3, 'Membre'), (2, 5, 'Rapporteur'),
(3, 2, 'Présidente'), (3, 4, 'Membre');

INSERT INTO reunions_instance (date_reunion, heure_debut, heure_fin, mode_reunion, lien, reunion_valide, compte_rendu, instance_pedagogique_id) VALUES
('2025-10-06', '09:00', '11:00', 'presentiel', NULL,                          'Oui', 'Validation du planning annuel', 1),
('2025-11-03', '09:00', '10:30', 'distanciel', 'https://meet.example.com/cp1', 'Oui', 'Bilan des contrôles continus', 1),
('2025-12-01', '14:00', '16:00', 'presentiel', NULL,                          'Non', NULL,                            1),
('2026-01-05', '09:00', '11:00', 'distanciel', 'https://meet.example.com/cp2', 'Oui', 'Préparation des EFM',          1),
('2026-02-02', '09:00', '10:00', 'presentiel', NULL,                          'Non', NULL,                            1),
('2025-12-15', '10:00', '12:00', 'presentiel', NULL,                          'Oui', 'Indicateurs qualité T1',       2),
('2026-03-16', '10:00', '12:00', 'distanciel', 'https://meet.example.com/cq1', 'Non', NULL,                            2),
('2026-06-15', '10:00', '12:00', 'presentiel', NULL,                          'Non', NULL,                            2),
('2026-09-14', '10:00', '12:00', 'presentiel', NULL,                          'Non', NULL,                            2);

-- Absences (personnel 3 = Youssef Amrani, membre des instances 1 et 2)
INSERT INTO absences (personnel_id, reunion_instance_id, motif, justifiee) VALUES
(3, 1, 'Non justifiée', 'Non'),
(3, 3, 'Maladie',       'Oui'),
(3, 4, 'Non justifiée', 'Non'),
(3, 5, 'Non justifiée', 'Non'),
(4, 2, 'Congé',         'Oui'),
(5, 3, 'Non justifiée', 'Non'),
(3, 7, 'Non justifiée', 'Non'),
(5, 6, 'Autorisation',  'Oui');

DELIMITER //
CREATE FUNCTION fn_taux_reunions_valides_instance(idInstance INT)
RETURNS DECIMAL(5,2)
READS SQL DATA
BEGIN
    DECLARE v_total   INT DEFAULT 0;
    DECLARE v_valides INT DEFAULT 0;

    SELECT COUNT(*), COALESCE(SUM(reunion_valide = 'Oui'), 0)
      INTO v_total, v_valides
      FROM reunions_instance
     WHERE instance_pedagogique_id = idInstance;

    -- Pas de réunion : on évite la division par zéro
    IF v_total = 0 THEN
        RETURN 0;
    END IF;

    RETURN ROUND(v_valides * 100 / v_total, 2);
END //
DELIMITER ;

SELECT i.id, i.intitule,
       COUNT(r.id)                                  AS nb_reunions,
       COALESCE(SUM(r.reunion_valide = 'Oui'), 0)   AS nb_valides,
       fn_taux_reunions_valides_instance(i.id)      AS taux_valides_pct
FROM instances_pedagogiques i
LEFT JOIN reunions_instance r ON r.instance_pedagogique_id = i.id
GROUP BY i.id, i.intitule
ORDER BY i.id;

DELIMITER //
CREATE PROCEDURE sp_indicateur_personnel_instance(
    IN  idInstance      INT,
    IN  idPersonnel     INT,
    OUT nbTotalAbsences INT
)
BEGIN
    SELECT COUNT(*)
      INTO nbTotalAbsences
      FROM absences a
      JOIN reunions_instance r ON r.id = a.reunion_instance_id
     WHERE r.instance_pedagogique_id = idInstance
       AND a.personnel_id            = idPersonnel
       AND a.justifiee               = 'Non';
END //
DELIMITER ;

SELECT a.id, p.nom, r.id AS reunion, r.date_reunion, r.instance_pedagogique_id AS instance,
       a.motif, a.justifiee
FROM absences a
JOIN personnel p          ON p.id = a.personnel_id
JOIN reunions_instance r  ON r.id = a.reunion_instance_id
WHERE a.personnel_id = 3
ORDER BY r.date_reunion;

CALL sp_indicateur_personnel_instance(1, 3, @nb);
SELECT @nb AS absences_non_justifiees_youssef_instance_1;

CALL sp_indicateur_personnel_instance(2, 3, @nb);
SELECT @nb AS absences_non_justifiees_youssef_instance_2;

CALL sp_indicateur_personnel_instance(1, 4, @nb);
SELECT @nb AS absences_non_justifiees_nadia_instance_1;

DELIMITER //
CREATE TRIGGER trg_absence_unique
BEFORE INSERT ON absences
FOR EACH ROW
BEGIN
    DECLARE v_nom VARCHAR(110);
    DECLARE v_msg VARCHAR(255);

    IF EXISTS (SELECT 1
                 FROM absences
                WHERE personnel_id        = NEW.personnel_id
                  AND reunion_instance_id = NEW.reunion_instance_id) THEN

        SELECT CONCAT(prenom, ' ', nom) INTO v_nom
          FROM personnel WHERE id = NEW.personnel_id;

        SET v_msg = CONCAT('Absence refusée : ', v_nom,
                           ' est déjà déclaré(e) absent(e) pour la réunion n°',
                           NEW.reunion_instance_id, '.');

        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = v_msg;
    END IF;
END //
DELIMITER ;

-- Youssef (3) est déjà absent à la réunion 1 : doublon
INSERT INTO absences (personnel_id, reunion_instance_id, motif, justifiee)
VALUES (3, 1, 'Maladie', 'Oui');

-- Nadia (4) n'est pas encore absente à la réunion 4 : accepté
INSERT INTO absences (personnel_id, reunion_instance_id, motif, justifiee)
VALUES (4, 4, 'Autorisation', 'Oui');
SELECT COUNT(*) AS nb_absences_reunion_4 FROM absences WHERE reunion_instance_id = 4;

-- Deuxième essai pour la même personne et la même réunion : refusé
INSERT INTO absences (personnel_id, reunion_instance_id, motif, justifiee)
VALUES (4, 4, 'Congé', 'Oui');

SELECT personnel_id, reunion_instance_id, COUNT(*) AS nb
FROM absences
GROUP BY personnel_id, reunion_instance_id
HAVING COUNT(*) > 1;

-- Règle : une réunion à distance sans lien est refusée par la contrainte CHECK
INSERT INTO reunions_instance (date_reunion, heure_debut, heure_fin, mode_reunion, lien, instance_pedagogique_id)
VALUES ('2026-10-05', '09:00', '10:00', 'distanciel', NULL, 3);
