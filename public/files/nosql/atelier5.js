// Atelier 5 MongoDB - Index textuel, vues, utilisateurs, import / export
// Ali EL Habib

use('vente_atelier');


db.dropDatabase();

db.produits.insertMany([
  { nom: "Laptop Lenovo",     categorie: "Informatique", description: "ordinateur portable puissant", prix: 7500, stock: 12 },
  { nom: "Souris Logitech",   categorie: "Accessoires",  description: "souris sans fil ergonomique",  prix: 250,  stock: 50 },
  { nom: "Clavier mécanique", categorie: "Accessoires",  description: "clavier gaming mécanique",     prix: 650,  stock: 20 },
  { nom: "Ecran Samsung",     categorie: "Informatique", description: "écran haute résolution",       prix: 1800, stock: 8 },
  { nom: "Casque Sony",       categorie: "Audio",        description: "casque audio bluetooth",       prix: 900,  stock: 15 },
  { nom: "Webcam HD",         categorie: "Informatique", description: "webcam pour visioconférence",  prix: 400,  stock: 0 }
]);

db.produits.find({}, { _id: 0, nom: 1, prix: 1, stock: 1 });

db.produits.countDocuments();

db.produits.find({ stock: 0 }, { _id: 0, nom: 1, stock: 1 });

db.produits.createIndex({ nom: "text", description: "text" });

db.produits.find({ $text: { $search: "portable" } }, { _id: 0, nom: 1 });

db.produits.find({ $text: { $search: "gaming" } }, { _id: 0, nom: 1, description: 1 });

db.produits.find({ $text: { $search: "ordinateur bluetooth" } }, { _id: 0, nom: 1 });

db.produits.find(
  { $text: { $search: "ordinateur" } },
  { _id: 0, score: { $meta: "textScore" }, nom: 1, description: 1 }
).sort({ score: { $meta: "textScore" } });

db.produits.find({ $text: { $search: "sans fil" } }, { _id: 0, nom: 1, description: 1 });

db.produits.find({ $text: { $search: "mécanique" } }, { _id: 0, nom: 1, description: 1 });

db.produits.find({ $text: { $search: "\"haute résolution\"" } }, { _id: 0, nom: 1, description: 1 });

db.produits.find({ $text: { $search: "gaming" } })
  .explain("queryPlanner").queryPlanner.winningPlan;

db.produits.find(
  { $text: { $search: "clavier souris ergonomique" } },
  { _id: 0, nom: 1, score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } });

db.produits.getIndexes();

db.produits.dropIndex("nom_text_description_text");

db.produits.find({ $text: { $search: "gaming" } });

db.produits.createIndex({ nom: "text", description: "text" });

db.produits_disponibles.drop(); db.produits_cher.drop(); db.produits_en_stock.drop();

db.createView("produits_disponibles", "produits", [
  { $match: { stock: { $gt: 0 } } },
  { $project: { _id: 0, nom: 1, categorie: 1, prix: 1, stock: 1 } },
  { $sort: { categorie: 1, prix: 1 } }
]);

db.produits_disponibles.find();

db.produits_disponibles.find({ categorie: "Informatique" });

db.produits_disponibles.find({ prix: { $lt: 1000 } });

db.getCollectionInfos({ type: "view" });

db.createView("produits_cher", "produits", [
  { $match: { prix: { $gt: 1000 } } },
  { $project: { _id: 0, nom: 1, prix: 1, categorie: 1 } }
]);

db.produits_cher.find();

db.produits_cher.insertOne({ nom: "Test", prix: 5000 });

db.produits_disponibles.drop();

db.getCollectionNames();

db.produits.find();

db.createUser({
  user: "lecteur",
  pwd: passwordPrompt(),
  roles: [{ role: "read", db: "vente_atelier" }]
});

db.createUser({
  user: "gestionnaire",
  pwd: passwordPrompt(),
  roles: [{ role: "readWrite", db: "vente_atelier" }]
});

db.getUsers().users.map(u => ({ user: u.user, db: u.db, roles: u.roles }));

db.getUser("lecteur");

db.auth("lecteur", passwordPrompt())
db.produits.find({}, { _id: 0, nom: 1, prix: 1 });

db.auth("lecteur", passwordPrompt())
db.produits.insertOne({ nom: "Tapis de souris", prix: 80, stock: 40 });

db.auth("gestionnaire", passwordPrompt())
db.produits.insertOne({ nom: "Tapis de souris", prix: 80, stock: 40 })
db.produits.countDocuments();

db.auth("gestionnaire", passwordPrompt())
db.createUser({ user: "pirate", pwd: passwordPrompt(), roles: ["readWrite"] });

db.dropUser("lecteur");

db.getUsers().users.map(u => u.user);

// Terminal : mongoexport --db vente_atelier --collection produits --out produits.json

// Terminal : mongoexport --db vente_atelier --collection produits \
//   --type=csv --fields nom,categorie,prix,stock --out produits.csv

db.produits_backup.drop(); db.produits_csv.drop();

// Terminal : mongoimport --db vente_atelier --collection produits_backup --file produits.json

// Terminal : mongoimport --db vente_atelier --collection produits_csv \
//   --type=csv --headerline --file produits.csv

({ produits: db.produits.countDocuments(),
   produits_backup: db.produits_backup.countDocuments(),
   produits_csv: db.produits_csv.countDocuments() });

db.produits.aggregate([
  { $lookup: { from: "produits_backup", localField: "_id", foreignField: "_id", as: "copie" } },
  { $project: { _id: 0, nom: 1, identique_dans_backup: { $eq: [{ $size: "$copie" }, 1] } } }
]);

db.produits_csv.findOne({ nom: "Webcam HD" });

db.produits.getIndexes().filter(i => i.key._fts).map(i => i.name);

db.produits.find({ $text: { $search: "audio ergonomique" } }, { _id: 0, nom: 1, description: 1 });

db.createView("produits_en_stock", "produits", [
  { $match: { stock: { $gt: 0 }, prix: { $lt: 1000 } } },
  { $project: { _id: 0, nom: 1, categorie: 1, prix: 1, stock: 1 } }
]);

db.produits_en_stock.find();

db.createUser({
  user: "consultant",
  pwd: passwordPrompt(),
  roles: [{ role: "read", db: "vente_atelier" }]
});

db.getUser("consultant").roles;

// Terminal : mongoexport --db vente_atelier --collection produits_en_stock --type=csv \
//   --fields nom,categorie,prix,stock --out produits_en_stock.csv
