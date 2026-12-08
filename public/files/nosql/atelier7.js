// Atelier 7 MongoDB - EFF Gestion des données NoSQL
// Ali EL Habib

use('DBSalaries');


db.salaries.drop();

db.salaries.insertMany([
  { _id: "s1", nomsal: "Alami",    prenomsal: "Sara",    fonction: "Technicien", service: { codeser: "1", nomser: "informatique" } },
  { _id: "s2", nomsal: "Bennani",  prenomsal: "Omar",    fonction: "Ingénieur",  service: { codeser: "1", nomser: "informatique" } },
  { _id: "s3", nomsal: "Chraibi",  prenomsal: "Hind",    fonction: "Comptable",  service: { codeser: "2", nomser: "finance" } },
  { _id: "s4", nomsal: "Idrissi",  prenomsal: "Yassine", fonction: "Technicien", service: { codeser: "3", nomser: "maintenance" } },
  { _id: "s5", nomsal: "Fassi",    prenomsal: "Nadia",   fonction: "Technicien", service: { codeser: "1", nomser: "informatique" } },
  { _id: "s6", nomsal: "El Amrani", prenomsal: "Karim",  fonction: "Comptable",  service: { codeser: "2", nomser: "finance" } },
  { _id: "s7", nomsal: "Ghazi",    prenomsal: "Leila",   fonction: "Ingénieur",  service: { codeser: "3", nomser: "maintenance" } },
  { _id: "s8", nomsal: "Berrada",  prenomsal: "Mehdi",   fonction: "Directeur",  service: { codeser: "4", nomser: "direction" } }
]);

db.salaries.find({}, { nomsal: 1, prenomsal: 1, fonction: 1 }).sort({ nomsal: 1 });

db.salaries.countDocuments({ fonction: "Technicien" });

db.salaries.deleteOne({ _id: "s3" });

db.salaries.findOne({ _id: "s3" });

db.salaries.aggregate([
  { $group: { _id: "$fonction", nb_salaries: { $sum: 1 } } },
  { $sort: { nb_salaries: -1, _id: 1 } }
]);

use('DBFoncier');

db.terrains.drop();

const notaires = [
  { NumN: "N1", nom: "Tazi",    prenom: "Ahmed",  adresse: "12 avenue Mohammed V, Rabat",  tel: "0537100001" },
  { NumN: "N2", nom: "Kettani", prenom: "Salma",  adresse: "5 rue Ibn Sina, Casablanca",    tel: "0522100002" },
  { NumN: "N3", nom: "Alaoui",  prenom: "Rachid", adresse: "3 rue Oued Fès, Agdal, Rabat",  tel: "0537100003" },
  { NumN: "N4", nom: "Squalli", prenom: "Imane",  adresse: "20 boulevard Pasteur, Tanger",  tel: "0539100004" },
  { NumN: "N5", nom: "Bennis",  prenom: "Hamza",  adresse: "8 avenue Fal Ould Oumeir, Rabat", tel: "0537100005" }
];
const villes = ["Rabat", "Salé", "Témara", "Kénitra", "Tanger", "Casablanca"];
let graine = 42;
const alea = n => { graine = (graine * 1103515245 + 12345) % 2147483648; return Math.floor(graine / 2147483648 * n); };

const terrains = [];
for (let i = 1; i <= 2000; i++) {
  const type = alea(2) === 0 ? "agricole" : "lotissement";
  const superficie = type === "agricole" ? 2000 + alea(48000) : 120 + alea(380);
  const prixM2 = type === "agricole" ? 40 + alea(160) : 1500 + alea(3500);
  terrains.push({
    numT: "T" + i,
    type: type,
    prix: superficie * prixM2,
    titre_foncier: "TF-" + (10000 + i),
    cin: "P" + (1 + alea(10)),
    adresse: "Lot " + i + ", " + villes[alea(villes.length)],
    superficie: superficie,
    notaire: notaires[alea(notaires.length)]
  });
}
db.terrains.insertMany(terrains);
print("Terrains insérés : " + db.terrains.countDocuments());

db.terrains.findOne({ numT: "T1" });

db.terrains.aggregate([
  { $match: { "notaire.adresse": /Rabat/i } },
  { $group: { _id: "$notaire.NumN", nom: { $first: "$notaire.nom" },
              prenom: { $first: "$notaire.prenom" }, adresse: { $first: "$notaire.adresse" } } },
  { $sort: { nom: 1 } }
]);

db.terrains.distinct("notaire.nom", { "notaire.adresse": /Rabat/i });

db.terrains.aggregate([
  { $group: { _id: "$type", nombre_terrains: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);

db.terrains.aggregate([
  { $match: { type: "agricole" } },
  { $group: { _id: "$type", prix_max: { $max: "$prix" } } }
]);

db.terrains.find({ type: "agricole" }, { _id: 0, numT: 1, prix: 1 }).sort({ prix: -1 }).limit(1);

const filtre = { type: "agricole", cin: { $in: ["P1", "P4"] } };
const total = db.terrains.countDocuments(filtre);
const taille = Math.ceil(total * 0.01);
print("Terrains concernés : " + total + " -> 1 % = " + taille + " terrain(s)");
db.terrains.aggregate([
  { $match: filtre },
  { $sample: { size: taille } },
  { $project: { _id: 0, numT: 1, type: 1, cin: 1, prix: 1, superficie: 1 } }
]);

db.terrains.countDocuments({ "notaire.NumN": "N2" });

db.terrains.updateMany(
  { "notaire.NumN": "N2" },
  { $unset: { "notaire.adresse": "", "notaire.tel": "" } }
);

db.terrains.findOne({ "notaire.NumN": "N2" }, { _id: 0, numT: 1, notaire: 1 });

db.terrains.countDocuments({ "notaire.NumN": "N2", "notaire.tel": { $exists: true } });
