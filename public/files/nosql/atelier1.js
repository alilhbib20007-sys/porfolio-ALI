// Atelier 1 MongoDB : gestion des étudiants (données Mockaroo)
// Exécuté avec mongosh 2.5.8 sur MongoDB 8.0.16

use gestion_etudiants


// ============================================================
// Création de la base et de la collection
// ============================================================
// 1. Créer la collection etudiants
db.createCollection("etudiants");


// ============================================================
// Importation des données (mongoimport)
// ============================================================
// 2. Nombre de documents importés
db.etudiants.countDocuments();


// ============================================================
// Requêtes de recherche et d'affichage
// ============================================================
// 3. Afficher tous les étudiants (5 premiers ici)
db.etudiants.find({}, { _id: 0 }).limit(5);

// 4. Étudiants inscrits en Mathématiques
db.etudiants.find({ "cours.nom": "Mathématiques" }, { _id: 0, numero_inscription: 1, nom: 1, prenom: 1 });

// 5. Trier les étudiants par nom (ordre alphabétique)
db.etudiants.find({}, { _id: 0, nom: 1, prenom: 1 }).sort({ nom: 1 });

// 6. Note supérieure à 15 en Mathématiques (requête de l'énoncé)
db.etudiants.find({ "cours.nom": "Mathématiques", "cours.note": { $gt: 15 } }, { _id: 0, numero_inscription: 1, nom: 1, cours: 1 });

// 6b. Version exacte avec $elemMatch (le même cours doit vérifier les deux conditions)
db.etudiants.find({ cours: { $elemMatch: { nom: "Mathématiques", note: { $gt: 15 } } } }, { _id: 0, numero_inscription: 1, nom: 1, cours: 1 });


// ============================================================
// Mise à jour des documents
// ============================================================
// 7. Mettre la note de Mathématiques de E123 à 19
db.etudiants.updateOne(
  { numero_inscription: "E123", "cours.nom": "Mathématiques" },
  { $set: { "cours.$.note": 19 } }
);

// 7v. Vérification
db.etudiants.find({ numero_inscription: "E123" }, { _id: 0, numero_inscription: 1, cours: 1 });

// 8. Ajouter le cours Anglais à E124
db.etudiants.updateOne(
  { numero_inscription: "E124" },
  { $push: { cours: { nom: "Anglais", code: "ENG101", note: 15 } } }
);

// 8v. Vérification
db.etudiants.find({ numero_inscription: "E124" }, { _id: 0, numero_inscription: 1, cours: 1 });

// 9. Ajouter des dates de présence à E125 sans doublon
db.etudiants.updateOne(
  { numero_inscription: "E125" },
  { $addToSet: { presences: { $each: ["2023-09-15", "2023-09-16"] } } }
);

// 9b. Relancer la même requête : rien n'est modifié
db.etudiants.updateOne(
  { numero_inscription: "E125" },
  { $addToSet: { presences: { $each: ["2023-09-15", "2023-09-16"] } } }
);

// 10. Supprimer le dernier cours de E125 ($pop: 1)
db.etudiants.updateOne(
  { numero_inscription: "E125" },
  { $pop: { cours: 1 } }
);

// 10v. Vérification
db.etudiants.find({ numero_inscription: "E125" }, { _id: 0, numero_inscription: 1, cours: 1, presences: 1 });


// ============================================================
// Suppression de documents
// ============================================================
// 11. Supprimer l'étudiant E125
db.etudiants.deleteOne({ numero_inscription: "E125" });

// 12a. Étudiants nés avant 2001 (vérification avant suppression)
db.etudiants.find({ date_naissance: { $lt: new Date("2001-01-01") } }, { _id: 0, numero_inscription: 1, nom: 1, date_naissance: 1 });

// 12. Supprimer tous les étudiants nés avant 2001
db.etudiants.deleteMany({ date_naissance: { $lt: new Date("2001-01-01") } });

// 13. Nombre d'étudiants restants
db.etudiants.countDocuments();

