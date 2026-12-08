"""Atelier 6 - Partie 1 : back-office des stagiaires (Tkinter + MongoDB Atlas)."""
import tkinter as tk
from tkinter import ttk, messagebox
from pymongo import MongoClient
import config


def get_db():
    client = MongoClient(config.MONGODB_URI, serverSelectionTimeoutMS=5000)
    return client[config.DB_NAME]


class App(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Back-office des stagiaires – MongoDB Atlas")
        self.geometry("820x520")
        self.db = get_db()
        self.create_widgets()
        self.load_villes()
        self.load_stagiaires()

    def create_widgets(self):
        tk.Label(self, text="Gestion des stagiaires (MongoDB Atlas)", font=("Arial", 16, "bold")).pack(pady=10)

        form = tk.Frame(self)
        form.pack(pady=5)
        for texte, r, c in (("Nom", 0, 0), ("Email", 0, 2), ("Âge", 1, 0), ("Ville", 1, 2), ("Filière", 2, 0)):
            tk.Label(form, text=texte).grid(row=r, column=c, sticky="e")
        self.entry_nom = tk.Entry(form, width=20)
        self.entry_email = tk.Entry(form, width=25)
        self.entry_age = tk.Entry(form, width=5)
        self.entry_ville = tk.Entry(form, width=15)
        self.entry_filiere = tk.Entry(form, width=20)
        self.entry_nom.grid(row=0, column=1, padx=5, pady=2, sticky="w")
        self.entry_email.grid(row=0, column=3, padx=5, pady=2, sticky="w")
        self.entry_age.grid(row=1, column=1, padx=5, pady=2, sticky="w")
        self.entry_ville.grid(row=1, column=3, padx=5, pady=2, sticky="w")
        self.entry_filiere.grid(row=2, column=1, padx=5, pady=2, sticky="w")
        tk.Button(form, text="Ajouter stagiaire", command=self.add_stagiaire).grid(row=3, column=0, columnspan=4, pady=5)

        filter_frame = tk.Frame(self)
        filter_frame.pack(pady=5)
        tk.Label(filter_frame, text="Filtrer par ville :").pack(side=tk.LEFT)
        self.combo_ville = ttk.Combobox(filter_frame, state="readonly", values=[])
        self.combo_ville.pack(side=tk.LEFT, padx=5)
        self.combo_ville.bind("<<ComboboxSelected>>", self.on_ville_changed)
        tk.Button(filter_frame, text="Rafraîchir", command=self.load_stagiaires).pack(side=tk.LEFT, padx=10)

        columns = ("nom", "email", "age", "ville", "filiere")
        self.tree = ttk.Treeview(self, columns=columns, show="headings")
        for col, titre, largeur in (("nom", "Nom", 140), ("email", "Email", 220), ("age", "Âge", 60),
                                    ("ville", "Ville", 110), ("filiere", "Filière", 150)):
            self.tree.heading(col, text=titre)
            self.tree.column(col, width=largeur, anchor="center" if col == "age" else "w")
        self.tree.pack(expand=True, fill="both", padx=10, pady=10)
        self.status = tk.Label(self, anchor="w")
        self.status.pack(fill="x", padx=10, pady=(0, 6))

    # Villes distinctes avec distinct()
    def load_villes(self):
        villes = ["(Toutes)"] + sorted(v for v in self.db.stagiaires.distinct("ville") if v)
        self.combo_ville["values"] = villes
        if self.combo_ville.get() not in villes:
            self.combo_ville.current(0)

    def on_ville_changed(self, _event=None):
        self.load_stagiaires()

    def load_stagiaires(self):
        for row in self.tree.get_children():
            self.tree.delete(row)
        ville = self.combo_ville.get()
        # Filtre par ville avec une agregation MongoDB ($match + $sort)
        pipeline = [] if ville in ("", "(Toutes)") else [{"$match": {"ville": ville}}]
        pipeline.append({"$sort": {"nom": 1}})
        n = 0
        for s in self.db.stagiaires.aggregate(pipeline):
            self.tree.insert("", tk.END, values=(s.get("nom", ""), s.get("email", ""), s.get("age", ""),
                                                 s.get("ville", ""), s.get("filiere", "")))
            n += 1
        self.status["text"] = f"{n} stagiaire(s) affiché(s)"

    def add_stagiaire(self):
        nom, email = self.entry_nom.get().strip(), self.entry_email.get().strip()
        age, ville, filiere = self.entry_age.get().strip(), self.entry_ville.get().strip(), self.entry_filiere.get().strip()
        if not nom or not email:
            messagebox.showwarning("Champs obligatoires", "Nom et email sont obligatoires.")
            return
        try:
            age_val = int(age) if age else None
        except ValueError:
            messagebox.showwarning("Âge invalide", "L'âge doit être un nombre entier.")
            return
        self.db.stagiaires.insert_one({"nom": nom, "email": email, "age": age_val, "ville": ville, "filiere": filiere})
        for e in (self.entry_nom, self.entry_email, self.entry_age, self.entry_ville, self.entry_filiere):
            e.delete(0, tk.END)
        self.load_villes()
        self.load_stagiaires()


if __name__ == "__main__":
    db = get_db()
    print("Collections disponibles :", db.list_collection_names())  # Exercice 1 : test de connexion
    App().mainloop()
