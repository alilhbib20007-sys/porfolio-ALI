"""Sprint 5 - Etape 7 : analyse des annonces validees (MongoDB Atlas -> Pandas -> rapport CSV + graphique).

Installation : pip install pymongo pandas matplotlib
Lancement    : definir MONGODB_URI (jamais le mot de passe dans le code) puis  python analyse_annonces.py
"""
import os
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pymongo import MongoClient

URI = os.environ.get("MONGODB_URI")
if not URI:
    raise SystemExit("Definir la variable d'environnement MONGODB_URI")
DB_NAME = os.environ.get("MONGODB_DB", "quickannonces")
SORTIE = os.environ.get("SORTIE", ".")

# 4-5. Connexion a MongoDB et recuperation des documents
client = MongoClient(URI, serverSelectionTimeoutMS=8000)
collection = client[DB_NAME]["annonces_validees"]
documents = list(collection.find({"statut": "validee"}, {"_id": 0}))
print(f"{len(documents)} annonces validees recuperees depuis MongoDB")

# 6. Chargement dans un DataFrame Pandas
df = pd.DataFrame(documents)
print(df[["annonce_id", "titre", "categorie", "ville", "prix", "vendeur"]].head(5).to_string(index=False))

# 7-8. Nombre d'annonces et prix moyen par ville
rapport = (df.groupby("ville")
             .agg(nombre_annonces=("annonce_id", "count"),
                  prix_moyen=("prix", "mean"),
                  prix_min=("prix", "min"),
                  prix_max=("prix", "max"))
             .round(0)
             .sort_values("nombre_annonces", ascending=False)
             .reset_index())
rapport["part_pct"] = (rapport["nombre_annonces"] / rapport["nombre_annonces"].sum() * 100).round(1)
print("\nRapport par ville :")
print(rapport.to_string(index=False))

par_categorie = df.groupby("categorie")["annonce_id"].count().sort_values(ascending=False)
print("\nAnnonces par categorie :")
print(par_categorie.to_string())

# 10. Export CSV (separateur ; et BOM pour une ouverture directe dans Excel)
csv = os.path.join(SORTIE, "rapport_annonces_ville.csv")
rapport.to_csv(csv, index=False, sep=";", encoding="utf-8-sig")
print("\nRapport exporte :", csv)

# 9. Graphique : nombre d'annonces par ville (+ prix moyen)
fig, (g1, g2) = plt.subplots(1, 2, figsize=(12, 4.8))
barres = g1.bar(rapport["ville"], rapport["nombre_annonces"], color="#00a3bf")
g1.bar_label(barres)
g1.set_title("Nombre d'annonces validées par ville")
g1.set_ylabel("Annonces")
barres = g2.bar(rapport["ville"], rapport["prix_moyen"], color="#a855f7")
g2.bar_label(barres, fmt="%.0f")
g2.set_title("Prix moyen par ville (DH)")
for g in (g1, g2):
    g.tick_params(axis="x", rotation=20)
fig.suptitle(f"QuickAnnonces – {len(df)} annonces validées (MongoDB)")
fig.tight_layout()
png = os.path.join(SORTIE, "graphique_annonces_ville.png")
fig.savefig(png, dpi=110)
print("Graphique enregistre :", png)
