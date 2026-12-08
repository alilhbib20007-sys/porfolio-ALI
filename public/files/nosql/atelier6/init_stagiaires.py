"""Remplit la collection stagiaires avec 40 stagiaires de test (resultat reproductible)."""
import random
from pymongo import MongoClient
import config

NOMS = ["Ali", "Sara", "Youssef", "Imane", "Omar", "Hiba", "Mehdi", "Salma", "Anas", "Kawtar",
        "Hamza", "Nora", "Ayoub", "Meryem", "Bilal", "Lina", "Adam", "Rania", "Ilyas", "Aya"]
FAMILLES = ["Alami", "Bennani", "Tazi", "Idrissi", "Fassi", "Berrada", "Chraibi", "Amrani", "Ghazi", "Naciri"]
VILLES = ["Tanger", "Tanger", "Tanger", "Tétouan", "Tétouan", "Rabat", "Casablanca", "Larache"]
FILIERES = ["Dev Web", "Dev Web", "Dev Mobile", "Infrastructure", "Data / IA", "Cybersécurité"]


def generer(n=40, graine=7):
    random.seed(graine)
    vus, docs = set(), []
    while len(docs) < n:
        prenom, nom = random.choice(NOMS), random.choice(FAMILLES)
        email = f"{prenom}.{nom}@test.com".lower()
        if email in vus:
            continue
        vus.add(email)
        docs.append({"nom": f"{prenom} {nom}", "email": email, "age": random.randint(18, 30),
                     "ville": random.choice(VILLES), "filiere": random.choice(FILIERES)})
    return docs


if __name__ == "__main__":
    db = MongoClient(config.MONGODB_URI)[config.DB_NAME]
    db.stagiaires.drop()
    db.stagiaires.insert_many(generer())
    db.stagiaires.create_index("email", unique=True)
    print("Stagiaires inseres :", db.stagiaires.count_documents({}))
