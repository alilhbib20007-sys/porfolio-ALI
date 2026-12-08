// Atelier 4 MongoDB - Requêtes avancées et agrégations (vente_db)
// Ali EL Habib

use('vente_db');


db.clients.drop(); db.produits.drop(); db.commandes.drop();

db.clients.insertMany([
  { _id: 1, nom: "Dupont",  ville: "Rabat",      email: "dupont@gmail.com" },
  { _id: 2, nom: "Martin",  ville: "Casablanca", email: "martin@gmail.com" },
  { _id: 3, nom: "Durand",  ville: "Rabat",      email: "durand@gmail.com" },
  { _id: 4, nom: "Bernard", ville: "Marrakech",  email: "bernard@gmail.com" },
  { _id: 5, nom: "Ali",     ville: "Casablanca", email: "ali@gmail.com" }
]);

db.produits.insertMany([
  { _id: 101, nom: "Laptop",     categorie: "Informatique", prix: 8500, stock: 15 },
  { _id: 102, nom: "Souris",     categorie: "Accessoires",  prix: 250,  stock: 50 },
  { _id: 103, nom: "Clavier",    categorie: "Accessoires",  prix: 450,  stock: 30 },
  { _id: 104, nom: "Smartphone", categorie: "Téléphonie",   prix: 6000, stock: 10 },
  { _id: 105, nom: "Écran",      categorie: "Informatique", prix: 2200, stock: 8 }
]);

db.commandes.insertMany([
  { _id: 1001, client_id: 1, date: ISODate("2026-11-10"), statut: "Livrée",
    produits: [ { produit_id: 101, nom: "Laptop", prix: 8500, quantite: 1 },
                { produit_id: 102, nom: "Souris", prix: 250,  quantite: 2 } ] },
  { _id: 1002, client_id: 2, date: ISODate("2026-11-12"), statut: "En cours",
    produits: [ { produit_id: 104, nom: "Smartphone", prix: 6000, quantite: 1 },
                { produit_id: 103, nom: "Clavier",    prix: 450,  quantite: 1 } ] },
  { _id: 1003, client_id: 1, date: ISODate("2026-11-15"), statut: "Livrée",
    produits: [ { produit_id: 105, nom: "Écran", prix: 2200, quantite: 2 } ] },
  { _id: 1004, client_id: 3, date: ISODate("2026-11-18"), statut: "Annulée",
    produits: [ { produit_id: 101, nom: "Laptop", prix: 8500, quantite: 1 } ] },
  { _id: 1005, client_id: 4, date: ISODate("2026-11-20"), statut: "Livrée",
    produits: [ { produit_id: 102, nom: "Souris",  prix: 250, quantite: 3 },
                { produit_id: 103, nom: "Clavier", prix: 450, quantite: 2 } ] },
  { _id: 1006, client_id: 5, date: ISODate("2026-11-22"), statut: "En cours",
    produits: [ { produit_id: 104, nom: "Smartphone", prix: 6000, quantite: 2 } ] }
]);

db.commandes.find({ statut: "Livrée" }, { client_id: 1, date: 1, statut: 1 });

db.commandes.find(
  { $expr: { $gt: [
      { $sum: { $map: { input: "$produits", as: "p",
                        in: { $multiply: ["$$p.prix", "$$p.quantite"] } } } },
      5000 ] } },
  { client_id: 1, statut: 1 }
);

db.commandes.find({ client_id: 1 }, { date: 1, statut: 1 });

db.commandes.find({ "produits.prix": { $gt: 2000 } }, { "produits.nom": 1, "produits.prix": 1 });

db.commandes.find({}, { date: 1, statut: 1 }).sort({ date: -1 });

db.commandes.find({}, { date: 1 }).sort({ _id: 1 }).limit(3);

db.commandes.find({}, { date: 1 }).sort({ _id: 1 }).skip(3);

db.commandes.find({ "produits.nom": "Laptop" }, { statut: 1, "produits.nom": 1 });

db.commandes.find({ "produits.1": { $exists: true } }, { "produits.nom": 1 });

db.commandes.find(
  { produits: { $elemMatch: { prix: { $gt: 2000 }, quantite: { $gt: 1 } } } },
  { produits: 1 }
);

db.commandes.aggregate([
  { $match: { statut: "Livrée" } },
  { $project: { client_id: 1, date: 1 } }
]);

db.commandes.aggregate([
  { $unwind: "$produits" },
  { $project: { client_id: 1, produit: "$produits.nom", quantite: "$produits.quantite" } }
]);

db.commandes.aggregate([
  { $group: { _id: "$client_id", nb_commandes: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);

db.commandes.aggregate([
  { $group: { _id: "$statut", nb_commandes: { $sum: 1 } } },
  { $sort: { nb_commandes: -1 } }
]);

db.commandes.aggregate([
  { $unwind: "$produits" },
  { $group: { _id: "$_id",
              montant_total: { $sum: { $multiply: ["$produits.prix", "$produits.quantite"] } } } },
  { $sort: { _id: 1 } }
]);

db.commandes.aggregate([
  { $match: { statut: { $ne: "Annulée" } } },
  { $unwind: "$produits" },
  { $group: { _id: "$produits.nom",
              chiffre_affaires: { $sum: { $multiply: ["$produits.prix", "$produits.quantite"] } },
              quantite_vendue:  { $sum: "$produits.quantite" } } },
  { $sort: { chiffre_affaires: -1 } }
]);

db.commandes.aggregate([
  { $project: { _id: 0, commande: "$_id", client_id: 1, statut: 1,
                nb_produits: { $size: "$produits" } } }
]);

db.commandes.aggregate([
  { $project: { statut: 1,
                montant: { $sum: { $map: { input: "$produits", as: "p",
                                           in: { $multiply: ["$$p.prix", "$$p.quantite"] } } } } } },
  { $sort: { montant: -1 } }
]);

db.commandes.aggregate([
  { $lookup: { from: "clients", localField: "client_id", foreignField: "_id", as: "client" } },
  { $unwind: "$client" },
  { $project: { _id: 1, statut: 1, "client.nom": 1, "client.ville": 1, "client.email": 1 } }
]);

db.commandes.countDocuments({ statut: "Livrée" });

db.commandes.aggregate([
  { $match: { statut: "Livrée" } },
  { $unwind: "$produits" },
  { $group: { _id: null, ca_livre: { $sum: { $multiply: ["$produits.prix", "$produits.quantite"] } } } },
  { $project: { _id: 0, ca_livre: 1 } }
]);

db.commandes.aggregate([
  { $match: { statut: { $ne: "Annulée" } } },
  { $lookup: { from: "clients", localField: "client_id", foreignField: "_id", as: "client" } },
  { $unwind: "$client" },
  { $unwind: "$produits" },
  { $group: { _id: "$client.ville",
              chiffre_affaires: { $sum: { $multiply: ["$produits.prix", "$produits.quantite"] } } } },
  { $sort: { chiffre_affaires: -1 } }
]);

db.commandes.aggregate([
  { $match: { statut: { $ne: "Annulée" } } },
  { $unwind: "$produits" },
  { $group: { _id: "$produits.nom", quantite_vendue: { $sum: "$produits.quantite" } } },
  { $sort: { quantite_vendue: -1, _id: 1 } },
  { $limit: 3 }
]);

db.commandes.aggregate([
  { $group: { _id: "$client_id", nb_commandes: { $sum: 1 } } },
  { $match: { nb_commandes: { $gte: 2 } } },
  { $lookup: { from: "clients", localField: "_id", foreignField: "_id", as: "client" } },
  { $project: { _id: 0, client_id: "$_id", nom: { $first: "$client.nom" }, nb_commandes: 1 } }
]);

db.commandes.aggregate([
  { $lookup: { from: "clients", localField: "client_id", foreignField: "_id", as: "client" } },
  { $unwind: "$client" },
  { $project: {
      _id: 0,
      numero: "$_id",
      date: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
      statut: 1,
      client: "$client.nom",
      ville: "$client.ville",
      montant_total: { $sum: { $map: { input: "$produits", as: "p",
                                       in: { $multiply: ["$$p.prix", "$$p.quantite"] } } } }
  } },
  { $sort: { numero: 1 } }
]);

db.tableau_ventes.drop();

db.createView("tableau_ventes", "commandes", [
  { $lookup: { from: "clients", localField: "client_id", foreignField: "_id", as: "client" } },
  { $unwind: "$client" },
  { $project: { _id: 0, numero: "$_id", statut: 1, client: "$client.nom", ville: "$client.ville",
                montant_total: { $sum: { $map: { input: "$produits", as: "p",
                                                 in: { $multiply: ["$$p.prix", "$$p.quantite"] } } } } } }
]);

db.tableau_ventes.find({ montant_total: { $gt: 5000 } }).sort({ montant_total: -1 });
