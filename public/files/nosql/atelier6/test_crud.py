"""Tests du challenge : chaque fonctionnalite est executee et son resultat affiche."""
import os, sys
from pymongo import MongoClient
import config, init_stagiaires, exports
from stagiaires_repo import StagiairesRepo, ErreurValidation

SORTIE = sys.argv[1] if len(sys.argv) > 1 else "."
db = MongoClient(config.MONGODB_URI)[config.DB_NAME]
db.stagiaires.drop()
db.stagiaires.insert_many(init_stagiaires.generer())
repo = StagiairesRepo(db)
print("1. Connexion OK - collections :", db.list_collection_names())
print("   Stagiaires au depart :", repo.col.count_documents({}))

nid = repo.ajouter({"nom": "Ali El Habib", "email": "ALI.ELHABIB@test.com", "age": "19", "ville": "Tanger", "filiere": "Dev Web"})
print("2. CREATE  -> insere, _id =", nid, "| email normalise :", repo.lire(nid)["email"])
for essai in ({"nom": "Doublon", "email": "ali.elhabib@test.com", "age": 20, "ville": "Tanger", "filiere": "Dev Web"},
              {"nom": "Test", "email": "pas-un-email", "age": 20, "ville": "Rabat", "filiere": "Dev Web"},
              {"nom": "Test", "email": "test@test.com", "age": "douze", "ville": "Rabat", "filiere": "Dev Web"},
              {"nom": "", "email": "vide@test.com", "age": 20, "ville": "Rabat", "filiere": "Dev Web"}):
    try:
        repo.ajouter(essai)
    except ErreurValidation as e:
        print("   refuse :", e)

print("3. READ    ->", {k: v for k, v in repo.lire(nid).items() if k != "_id"})
print("4. UPDATE  -> modifies :", repo.modifier(nid, {"nom": "Ali El Habib", "email": "ali.elhabib@test.com",
                                                    "age": 20, "ville": "Tétouan", "filiere": "Data / IA"}))
print("   apres   ->", {k: v for k, v in repo.lire(nid).items() if k != "_id"})

print("5. RECHERCHE avancee")
r = repo.rechercher(texte="ali")
print("   texte 'ali' (nom ou email) :", len(r), "->", ", ".join(d["nom"] for d in r))
filtre = dict(ville="Tanger", filiere="Dev Web", age_min=20, age_max=25)
print("   filtre MongoDB genere :", repo.construire_filtre(**filtre))
r = repo.rechercher(tri="age", **filtre)
for d in r:
    print(f"   - {d['nom']:<18} {d['age']} ans  {d['ville']:<8} {d['filiere']}")

print("6. STATISTIQUES")
print("   par ville   :", [(d["_id"], d["total"]) for d in repo.par_champ("ville")])
print("   par filiere :", [(d["_id"], d["total"]) for d in repo.par_champ("filiere")])
print("   age moyen   :", [(d["_id"], round(d["age_moyen"], 1)) for d in repo.age_moyen_par_ville()])
print("   tranches    :", [(d["_id"], d["total"]) for d in repo.tranches_age()])

tous = repo.rechercher()
os.makedirs(SORTIE, exist_ok=True)
print("7. EXPORT Excel :", exports.exporter_excel(os.path.join(SORTIE, "stagiaires.xlsx"), tous), "lignes ->", "stagiaires.xlsx")
print("   EXPORT PDF   :", exports.exporter_pdf(os.path.join(SORTIE, "stagiaires.pdf"), tous), "lignes ->", "stagiaires.pdf")

print("8. DELETE  -> supprimes :", repo.supprimer(nid), "| existe encore :", repo.lire(nid) is not None)
print("   Stagiaires a la fin :", repo.col.count_documents({}))
