// Atelier 2 MongoDB : mise à jour, suppression et upsert
// Exécuté avec mongosh 2.5.8 sur MongoDB 8.0.16

use gestion_stagiaires


// ============================================================
// Préparation de la collection
// ============================================================
// p1. Créer la collection
db.createCollection("stagiaires");

// p2. Insérer les 8 stagiaires
db.stagiaires.insertMany([
  { _id: 1, nom: "Amine", prenom: "El Fassi", ville: "Rabat", age: 24, niveau: "Junior", formation: "Full Stack", email: "amine@gmail.com", actif: true, notes: [14, 16, 12] },
  { _id: 2, nom: "Sara", prenom: "Benali", ville: "Casablanca", age: 22, niveau: "Junior", formation: "Full Stack", email: "sara@gmail.com", actif: true, notes: [15, 17, 18] },
  { _id: 3, nom: "Youssef", prenom: "Alaoui", ville: "Rabat", age: 27, niveau: "Senior", formation: "Data", email: "youssef@gmail.com", actif: true, notes: [10, 12, 13] },
  { _id: 4, nom: "Meryem", prenom: "Idrissi", ville: "Fès", age: 23, niveau: "Junior", formation: "Full Stack", email: "meryem@gmail.com", actif: true, notes: [16, 18, 17] },
  { _id: 5, nom: "Omar", prenom: "Bennani", ville: "Casablanca", age: 29, niveau: "Senior", formation: "Data", email: "omar@gmail.com", actif: false, notes: [9, 11, 10] },
  { _id: 6, nom: "Salma", prenom: "Tazi", ville: "Rabat", age: 21, niveau: "Junior", formation: "Full Stack", email: "salma@gmail.com", actif: true, notes: [13, 14, 15] },
  { _id: 7, nom: "Karim", prenom: "Mahdi", ville: "Tanger", age: 26, niveau: "Junior", formation: "DevOps", email: "karim@gmail.com", actif: true, notes: [12, 13, 14] },
  { _id: 8, nom: "Nadia", prenom: "Saidi", ville: "Fès", age: 25, niveau: "Senior", formation: "Full Stack", email: "nadia@gmail.com", actif: true, notes: [18, 17, 19] }
]);


// ============================================================
// Partie A : updateOne()
// ============================================================
// 1. Ville de _id 1 → Marrakech
db.stagiaires.updateOne({ _id: 1 }, { $set: { ville: "Marrakech" } });

// 2. Niveau de _id 2 → Intermédiaire
db.stagiaires.updateOne({ _id: 2 }, { $set: { niveau: "Intermédiaire" } });

// 3. Formation de _id 7 → Full Stack
db.stagiaires.updateOne({ _id: 7 }, { $set: { formation: "Full Stack" } });

// 4. Ajouter telephone à _id 1
db.stagiaires.updateOne({ _id: 1 }, { $set: { telephone: "0612345678" } });

// 5. Ajouter certifie: false à _id 3
db.stagiaires.updateOne({ _id: 3 }, { $set: { certifie: false } });

// 6. Ajouter dateInscription à _id 4
db.stagiaires.updateOne({ _id: 4 }, { $set: { dateInscription: "2026-09-15" } });

// 6q. Question : $set sur un champ qui existe déjà (telephone de _id 1)
db.stagiaires.updateOne({ _id: 1 }, { $set: { telephone: "0699999999" } });

// 6v. Vérification : la valeur est remplacée, pas dupliquée
db.stagiaires.find({ _id: 1 }, { telephone: 1 });

// 7. Supprimer telephone de _id 1
db.stagiaires.updateOne({ _id: 1 }, { $unset: { telephone: "" } });

// 8. Supprimer certifie de _id 3
db.stagiaires.updateOne({ _id: 3 }, { $unset: { certifie: "" } });

// 9. Supprimer dateInscription de _id 4
db.stagiaires.updateOne({ _id: 4 }, { $unset: { dateInscription: "" } });

// 10. Âge de _id 1 : +1
db.stagiaires.updateOne({ _id: 1 }, { $inc: { age: 1 } });

// 11. Âge de _id 2 : +2
db.stagiaires.updateOne({ _id: 2 }, { $inc: { age: 2 } });

// 12. Âge de _id 5 : −1
db.stagiaires.updateOne({ _id: 5 }, { $inc: { age: -1 } });

// 13. Renommer niveau en grade (_id 1)
db.stagiaires.updateOne({ _id: 1 }, { $rename: { niveau: "grade" } });

// 14. Renommer formation en specialite (_id 2)
db.stagiaires.updateOne({ _id: 2 }, { $rename: { formation: "specialite" } });

// Av. État après la partie A
db.stagiaires.find({}, { notes: 0, email: 0 });


// ============================================================
// Partie B : updateMany()
// ============================================================
// 15. Tous les stagiaires de Rabat → Marrakech
db.stagiaires.updateMany({ ville: "Rabat" }, { $set: { ville: "Marrakech" } });

// 16. Tous les Junior → Intermédiaire
db.stagiaires.updateMany({ niveau: "Junior" }, { $set: { niveau: "Intermédiaire" } });

// 17. promotion: "2026" pour la formation Full Stack
db.stagiaires.updateMany({ formation: "Full Stack" }, { $set: { promotion: "2026" } });

// 18. statut: "En formation" pour les actifs
db.stagiaires.updateMany({ actif: true }, { $set: { statut: "En formation" } });

// 19. Supprimer niveau pour la formation Data
db.stagiaires.updateMany({ formation: "Data" }, { $unset: { niveau: "" } });

// 20. Supprimer actif pour la ville de Fès
db.stagiaires.updateMany({ ville: "Fès" }, { $unset: { actif: "" } });

// 21. Supprimer promotion pour la formation DevOps
db.stagiaires.updateMany({ formation: "DevOps" }, { $unset: { promotion: "" } });

// 22. Âge +1 pour Full Stack
db.stagiaires.updateMany({ formation: "Full Stack" }, { $inc: { age: 1 } });

// 23. Âge +2 pour Casablanca
db.stagiaires.updateMany({ ville: "Casablanca" }, { $inc: { age: 2 } });

// 24. Âge −1 pour les Senior
db.stagiaires.updateMany({ niveau: "Senior" }, { $inc: { age: -1 } });

// 25. Renommer formation en specialite pour tous
db.stagiaires.updateMany({}, { $rename: { formation: "specialite" } });

// 26. Renommer ville en localisation pour Fès
db.stagiaires.updateMany({ ville: "Fès" }, { $rename: { ville: "localisation" } });

// Bv. État après la partie B
db.stagiaires.find({}, { notes: 0, email: 0 });


// ============================================================
// Partie C : suppression des documents
// ============================================================
// 27. Supprimer _id 7
db.stagiaires.deleteOne({ _id: 7 });

// 28. Supprimer omar@gmail.com
db.stagiaires.deleteOne({ email: "omar@gmail.com" });

// 29a. Stagiaires Senior avant la question 29
db.stagiaires.find({ niveau: "Senior" }, { nom: 1, niveau: 1 });

// 29. Supprimer UN stagiaire Senior
db.stagiaires.deleteOne({ niveau: "Senior" });

// 30. Supprimer les inactifs
db.stagiaires.deleteMany({ actif: false });

// 31. Supprimer les moins de 22 ans
db.stagiaires.deleteMany({ age: { $lt: 22 } });

// 32. Supprimer les stagiaires de Fès (champ ville)
db.stagiaires.deleteMany({ ville: "Fès" });

// 32b. Même filtre sur localisation (renommé à la question 26)
db.stagiaires.deleteMany({ localisation: "Fès" });

// 33. Supprimer Senior + Data (formation renommée en specialite)
db.stagiaires.deleteMany({ niveau: "Senior", specialite: "Data" });

// 34. Supprimer les plus de 28 ans
db.stagiaires.deleteMany({ age: { $gt: 28 } });

// Cv. État après la partie C
db.stagiaires.find({}, { notes: 0, email: 0 });


// ============================================================
// Partie D : upsert
// ============================================================
// 35. Upsert sur _id 10 (Karim, Marrakech, Full Stack)
db.stagiaires.updateOne(
  { _id: 10 },
  { $set: { nom: "Karim", ville: "Marrakech" }, $setOnInsert: { formation: "Full Stack" } },
  { upsert: true }
);

// 36. Upsert sur l'email alex@gmail.com (1re exécution)
db.stagiaires.updateOne(
  { email: "alex@gmail.com" },
  { $set: { ville: "Casablanca", formation: "DevOps" }, $setOnInsert: { nom: "Alex" } },
  { upsert: true }
);

// 37. Même requête, 2e exécution
db.stagiaires.updateOne(
  { email: "alex@gmail.com" },
  { $set: { ville: "Casablanca", formation: "DevOps" }, $setOnInsert: { nom: "Alex" } },
  { upsert: true }
);

// 37v. Combien de documents alex@gmail.com ?
db.stagiaires.countDocuments({ email: "alex@gmail.com" });

// 38. Upsert sur fatima@gmail.com
db.stagiaires.updateOne(
  { email: "fatima@gmail.com" },
  {
    $set: { ville: "Rabat", formation: "Full Stack", niveau: "Junior" },
    $setOnInsert: { nom: "Fatima", prenom: "Zahra", actif: true }
  },
  { upsert: true }
);

// Dv. État après la partie D
db.stagiaires.find({}, { notes: 0 });


// ============================================================
// Partie E : mini-projet de synthèse
// ============================================================
// E0. Nouvelle promotion : on repart des 8 stagiaires de départ
db.stagiaires.drop();

// E0b. Réinsertion
db.stagiaires.insertMany([
  { _id: 1, nom: "Amine", prenom: "El Fassi", ville: "Rabat", age: 24, niveau: "Junior", formation: "Full Stack", email: "amine@gmail.com", actif: true, notes: [14, 16, 12] },
  { _id: 2, nom: "Sara", prenom: "Benali", ville: "Casablanca", age: 22, niveau: "Junior", formation: "Full Stack", email: "sara@gmail.com", actif: true, notes: [15, 17, 18] },
  { _id: 3, nom: "Youssef", prenom: "Alaoui", ville: "Rabat", age: 27, niveau: "Senior", formation: "Data", email: "youssef@gmail.com", actif: true, notes: [10, 12, 13] },
  { _id: 4, nom: "Meryem", prenom: "Idrissi", ville: "Fès", age: 23, niveau: "Junior", formation: "Full Stack", email: "meryem@gmail.com", actif: true, notes: [16, 18, 17] },
  { _id: 5, nom: "Omar", prenom: "Bennani", ville: "Casablanca", age: 29, niveau: "Senior", formation: "Data", email: "omar@gmail.com", actif: false, notes: [9, 11, 10] },
  { _id: 6, nom: "Salma", prenom: "Tazi", ville: "Rabat", age: 21, niveau: "Junior", formation: "Full Stack", email: "salma@gmail.com", actif: true, notes: [13, 14, 15] },
  { _id: 7, nom: "Karim", prenom: "Mahdi", ville: "Tanger", age: 26, niveau: "Junior", formation: "DevOps", email: "karim@gmail.com", actif: true, notes: [12, 13, 14] },
  { _id: 8, nom: "Nadia", prenom: "Saidi", ville: "Fès", age: 25, niveau: "Senior", formation: "Full Stack", email: "nadia@gmail.com", actif: true, notes: [18, 17, 19] }
]);

// 39a. Junior → Intermédiaire
db.stagiaires.updateMany({ niveau: "Junior" }, { $set: { niveau: "Intermédiaire" } });

// 39b. promotion: "2026" pour Full Stack
db.stagiaires.updateMany({ formation: "Full Stack" }, { $set: { promotion: "2026" } });

// 39c. Âge +1 pour les actifs
db.stagiaires.updateMany({ actif: true }, { $inc: { age: 1 } });

// 40a. Renommer ville en localisation pour tous
db.stagiaires.updateMany({}, { $rename: { ville: "localisation" } });

// 40b. Supprimer le champ actif des inactifs
db.stagiaires.updateMany({ actif: false }, { $unset: { actif: "" } });

// 41a. Supprimer les moins de 21 ans
db.stagiaires.deleteMany({ age: { $lt: 21 } });

// 41b. Supprimer les inactifs (champ actif supprimé en 40b → on cherche actif absent)
db.stagiaires.deleteMany({ actif: { $exists: false } });

// 41c. Supprimer Data + Senior
db.stagiaires.deleteMany({ formation: "Data", niveau: "Senior" });

// 42a. Upsert Ines (ines@gmail.com)
db.stagiaires.updateOne(
  { email: "ines@gmail.com" },
  { $set: { nom: "Ines", prenom: "Amrani", localisation: "Rabat", formation: "Full Stack", niveau: "Junior" } },
  { upsert: true }
);

// 42b. Upsert Mehdi (mehdi@gmail.com)
db.stagiaires.updateOne(
  { email: "mehdi@gmail.com" },
  { $set: { nom: "Mehdi", prenom: "Bennis", localisation: "Casablanca", formation: "DevOps", niveau: "Intermédiaire" } },
  { upsert: true }
);

// Ev. Résultat final du mini-projet
db.stagiaires.find({}, { notes: 0 });

