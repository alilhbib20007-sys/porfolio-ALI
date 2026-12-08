"""Challenge final - couche d'acces aux donnees (CRUD, recherche, statistiques)."""
import re
from bson import ObjectId
from pymongo.errors import DuplicateKeyError
from gui_atlas import get_db

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[a-z]{2,}$", re.I)


class ErreurValidation(Exception):
    pass


class StagiairesRepo:
    def __init__(self, db=None):
        self.col = (db if db is not None else get_db()).stagiaires
        self.col.create_index("email", unique=True)

    # ---------- validation ----------
    @staticmethod
    def valider(doc):
        doc = {k: (v.strip() if isinstance(v, str) else v) for k, v in doc.items()}
        if not doc.get("nom") or not doc.get("email"):
            raise ErreurValidation("Nom et email sont obligatoires.")
        if not EMAIL_RE.match(doc["email"]):
            raise ErreurValidation("Email invalide : " + doc["email"])
        doc["email"] = doc["email"].lower()
        age = doc.get("age")
        if age in ("", None):
            doc["age"] = None
        else:
            try:
                doc["age"] = int(age)
            except (TypeError, ValueError):
                raise ErreurValidation("L'âge doit être un nombre entier.")
            if not 15 <= doc["age"] <= 65:
                raise ErreurValidation("L'âge doit être compris entre 15 et 65 ans.")
        return doc

    # ---------- CRUD ----------
    def ajouter(self, doc):
        doc = self.valider(doc)
        try:
            return self.col.insert_one(doc).inserted_id
        except DuplicateKeyError:
            raise ErreurValidation("Cet email existe déjà : " + doc["email"])

    def lire(self, _id):
        return self.col.find_one({"_id": ObjectId(str(_id))})

    def modifier(self, _id, doc):
        doc = self.valider(doc)
        try:
            r = self.col.update_one({"_id": ObjectId(str(_id))}, {"$set": doc})
        except DuplicateKeyError:
            raise ErreurValidation("Cet email existe déjà : " + doc["email"])
        return r.modified_count

    def supprimer(self, _id):
        return self.col.delete_one({"_id": ObjectId(str(_id))}).deleted_count

    # ---------- recherche avancee ----------
    @staticmethod
    def construire_filtre(texte="", ville="", filiere="", age_min=None, age_max=None):
        conditions = []
        if texte:
            motif = {"$regex": re.escape(texte), "$options": "i"}
            conditions.append({"$or": [{"nom": motif}, {"email": motif}]})
        if ville and ville != "(Toutes)":
            conditions.append({"ville": ville})
        if filiere and filiere != "(Toutes)":
            conditions.append({"filiere": filiere})
        age = {}
        if age_min not in (None, ""):
            age["$gte"] = int(age_min)
        if age_max not in (None, ""):
            age["$lte"] = int(age_max)
        if age:
            conditions.append({"age": age})
        return {"$and": conditions} if conditions else {}

    def rechercher(self, tri="nom", **criteres):
        return list(self.col.find(self.construire_filtre(**criteres)).sort(tri, 1))

    def valeurs(self, champ):
        return sorted(v for v in self.col.distinct(champ) if v)

    # ---------- statistiques (agregations) ----------
    def par_champ(self, champ, filtre=None):
        return list(self.col.aggregate([{"$match": filtre or {}},
                                        {"$group": {"_id": f"${champ}", "total": {"$sum": 1}}},
                                        {"$sort": {"total": -1, "_id": 1}}]))

    def age_moyen_par_ville(self, filtre=None):
        return list(self.col.aggregate([{"$match": {**(filtre or {}), "age": {"$ne": None}}},
                                        {"$group": {"_id": "$ville", "age_moyen": {"$avg": "$age"}}},
                                        {"$sort": {"age_moyen": 1}}]))

    def tranches_age(self, filtre=None):
        return list(self.col.aggregate([{"$match": {**(filtre or {}), "age": {"$ne": None}}},
                                        {"$bucket": {"groupBy": "$age", "boundaries": [15, 20, 23, 26, 30, 66],
                                                     "default": "autre", "output": {"total": {"$sum": 1}}}}]))

    def filiere_par_ville(self, filtre=None):
        return list(self.col.aggregate([{"$match": filtre or {}},
                                        {"$group": {"_id": {"ville": "$ville", "filiere": "$filiere"}, "total": {"$sum": 1}}},
                                        {"$sort": {"_id.ville": 1, "_id.filiere": 1}}]))
