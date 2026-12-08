// Sprint 5 QuickAnnonces - requêtes MongoDB (Compass / mongosh)
// Ali EL Habib

use('quickannonces');


db.annonces_validees.find({ ville: "Tanger" }, { _id: 0, annonce_id: 1, titre: 1, prix: 1 }).sort({ prix: -1 }).limit(5);

db.annonces_validees.countDocuments({ ville: "Tanger" });

db.annonces_validees.countDocuments({ prix: { $gt: 3000 } });

db.annonces_validees.find({ categorie: "Informatique" }, { _id: 0, titre: 1, ville: 1, prix: 1 }).limit(4);

db.annonces_validees.aggregate([
  { $group: { _id: "$ville", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]);

db.annonces_validees.aggregate([
  { $group: { _id: "$ville", prix_moyen: { $avg: "$prix" } } },
  { $project: { prix_moyen: { $round: ["$prix_moyen", 0] } } },
  { $sort: { prix_moyen: -1 } }
]);

db.annonces_validees.aggregate([
  { $group: { _id: "$categorie", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]);

db.annonces_validees.getIndexes().map(i => ({ name: i.name, key: i.key, unique: i.unique ?? false }));
