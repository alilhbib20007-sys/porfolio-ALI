"""Challenge final - application complete : CRUD + recherche avancee + export Excel/PDF + graphiques."""
import tkinter as tk
from tkinter import ttk, messagebox, filedialog
import matplotlib
matplotlib.use("TkAgg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
from stagiaires_repo import StagiairesRepo, ErreurValidation
import exports

CHAMPS = (("nom", "Nom", 22), ("email", "Email", 28), ("age", "Âge", 6), ("ville", "Ville", 16), ("filiere", "Filière", 18))


class GestionApp(tk.Tk):
    def __init__(self, repo=None):
        super().__init__()
        self.title("Gestion des stagiaires – CRUD, recherche, exports et statistiques")
        self.geometry("1000x660")
        self.repo = repo or StagiairesRepo()
        self.selection_id = None
        self.resultats = []
        onglets = ttk.Notebook(self)
        onglets.pack(expand=True, fill="both")
        self.tab_liste, self.tab_stats = tk.Frame(onglets), tk.Frame(onglets)
        onglets.add(self.tab_liste, text="  Stagiaires  ")
        onglets.add(self.tab_stats, text="  Statistiques  ")
        self.onglets = onglets
        self.creer_onglet_liste()
        self.creer_onglet_stats()
        self.rafraichir_listes()
        self.rechercher()

    # ================= Onglet 1 : CRUD + recherche =================
    def creer_onglet_liste(self):
        t = self.tab_liste
        form = ttk.LabelFrame(t, text="Fiche stagiaire")
        form.pack(fill="x", padx=10, pady=6)
        self.entrees = {}
        for i, (champ, libelle, largeur) in enumerate(CHAMPS):
            ttk.Label(form, text=libelle).grid(row=i // 3, column=(i % 3) * 2, sticky="e", padx=4, pady=3)
            e = ttk.Entry(form, width=largeur)
            e.grid(row=i // 3, column=(i % 3) * 2 + 1, sticky="w", padx=4, pady=3)
            self.entrees[champ] = e
        bt = tk.Frame(form)
        bt.grid(row=2, column=0, columnspan=6, pady=4)
        for texte, cmd in (("Ajouter", self.ajouter), ("Modifier", self.modifier),
                           ("Supprimer", self.supprimer), ("Vider le formulaire", self.vider)):
            ttk.Button(bt, text=texte, command=cmd).pack(side=tk.LEFT, padx=4)

        rech = ttk.LabelFrame(t, text="Recherche avancée")
        rech.pack(fill="x", padx=10, pady=4)
        ttk.Label(rech, text="Nom ou email").grid(row=0, column=0, padx=4)
        self.r_texte = ttk.Entry(rech, width=18)
        self.r_texte.grid(row=0, column=1, padx=4)
        ttk.Label(rech, text="Ville").grid(row=0, column=2, padx=4)
        self.r_ville = ttk.Combobox(rech, state="readonly", width=12)
        self.r_ville.grid(row=0, column=3, padx=4)
        ttk.Label(rech, text="Filière").grid(row=0, column=4, padx=4)
        self.r_filiere = ttk.Combobox(rech, state="readonly", width=14)
        self.r_filiere.grid(row=0, column=5, padx=4)
        ttk.Label(rech, text="Âge de").grid(row=0, column=6, padx=4)
        self.r_min = ttk.Spinbox(rech, from_=15, to=65, width=4)
        self.r_min.grid(row=0, column=7)
        ttk.Label(rech, text="à").grid(row=0, column=8, padx=2)
        self.r_max = ttk.Spinbox(rech, from_=15, to=65, width=4)
        self.r_max.grid(row=0, column=9)
        ttk.Button(rech, text="Rechercher", command=self.rechercher).grid(row=0, column=10, padx=6, pady=4)
        ttk.Button(rech, text="Réinitialiser", command=self.reinitialiser).grid(row=0, column=11, padx=2)
        self.r_texte.bind("<Return>", lambda _e: self.rechercher())

        cols = [c for c, _l, _w in CHAMPS]
        cadre = tk.Frame(t)
        cadre.pack(expand=True, fill="both", padx=10, pady=4)
        self.tree = ttk.Treeview(cadre, columns=cols, show="headings", selectmode="browse")
        for champ, libelle, _w in CHAMPS:
            self.tree.heading(champ, text=libelle, command=lambda c=champ: self.rechercher(tri=c))
            self.tree.column(champ, width={"email": 230, "age": 60}.get(champ, 150), anchor="center" if champ == "age" else "w")
        sb = ttk.Scrollbar(cadre, orient="vertical", command=self.tree.yview)
        self.tree.configure(yscrollcommand=sb.set)
        self.tree.pack(side=tk.LEFT, expand=True, fill="both")
        sb.pack(side=tk.RIGHT, fill="y")
        self.tree.bind("<<TreeviewSelect>>", self.on_select)

        bas = tk.Frame(t)
        bas.pack(fill="x", padx=10, pady=6)
        self.status = ttk.Label(bas)
        self.status.pack(side=tk.LEFT)
        ttk.Button(bas, text="Exporter en PDF", command=self.export_pdf).pack(side=tk.RIGHT, padx=4)
        ttk.Button(bas, text="Exporter en Excel", command=self.export_excel).pack(side=tk.RIGHT, padx=4)

    def lire_formulaire(self):
        return {c: self.entrees[c].get() for c, _l, _w in CHAMPS}

    def remplir_formulaire(self, doc):
        for champ, e in self.entrees.items():
            e.delete(0, tk.END)
            e.insert(0, "" if doc.get(champ) is None else str(doc.get(champ)))

    def vider(self):
        self.selection_id = None
        self.remplir_formulaire({})
        self.tree.selection_remove(self.tree.selection())

    def criteres(self):
        return dict(texte=self.r_texte.get().strip(), ville=self.r_ville.get(), filiere=self.r_filiere.get(),
                    age_min=self.r_min.get().strip() or None, age_max=self.r_max.get().strip() or None)

    def rechercher(self, tri="nom"):
        try:
            self.resultats = self.repo.rechercher(tri=tri, **self.criteres())
        except ValueError:
            messagebox.showwarning("Recherche", "Les âges doivent être des nombres.")
            return
        self.tree.delete(*self.tree.get_children())
        for d in self.resultats:
            self.tree.insert("", tk.END, iid=str(d["_id"]), values=[("" if d.get(c) is None else d.get(c)) for c, _l, _w in CHAMPS])
        total = self.repo.col.count_documents({})
        self.status["text"] = f"{len(self.resultats)} résultat(s) sur {total} stagiaire(s)"

    def reinitialiser(self):
        self.r_texte.delete(0, tk.END)
        for w in (self.r_min, self.r_max):
            w.delete(0, tk.END)
        self.r_ville.current(0)
        self.r_filiere.current(0)
        self.rechercher()

    def rafraichir_listes(self):
        for combo, champ in ((self.r_ville, "ville"), (self.r_filiere, "filiere")):
            valeurs = ["(Toutes)"] + self.repo.valeurs(champ)
            combo["values"] = valeurs
            if combo.get() not in valeurs:
                combo.current(0)

    def on_select(self, _e=None):
        sel = self.tree.selection()
        if sel:
            self.selection_id = sel[0]
            self.remplir_formulaire(self.repo.lire(sel[0]))

    def apres_ecriture(self, message):
        self.rafraichir_listes()
        self.rechercher()
        self.status["text"] += "  –  " + message

    def ajouter(self):
        try:
            self.repo.ajouter(self.lire_formulaire())
        except ErreurValidation as e:
            messagebox.showwarning("Ajout impossible", str(e))
            return
        self.vider()
        self.apres_ecriture("stagiaire ajouté")

    def modifier(self):
        if not self.selection_id:
            messagebox.showinfo("Modifier", "Sélectionnez d'abord un stagiaire dans la liste.")
            return
        try:
            self.repo.modifier(self.selection_id, self.lire_formulaire())
        except ErreurValidation as e:
            messagebox.showwarning("Modification impossible", str(e))
            return
        sel = self.selection_id
        self.apres_ecriture("stagiaire modifié")
        if self.tree.exists(sel):
            self.tree.selection_set(sel)

    def supprimer(self, confirmer=True):
        if not self.selection_id:
            messagebox.showinfo("Supprimer", "Sélectionnez d'abord un stagiaire dans la liste.")
            return
        doc = self.repo.lire(self.selection_id)
        if confirmer and not messagebox.askyesno("Confirmation", f"Supprimer définitivement {doc['nom']} ?"):
            return
        self.repo.supprimer(self.selection_id)
        self.vider()
        self.apres_ecriture("stagiaire supprimé")

    def export_excel(self, chemin=None):
        chemin = chemin or filedialog.asksaveasfilename(defaultextension=".xlsx", initialfile="stagiaires.xlsx",
                                                        filetypes=[("Classeur Excel", "*.xlsx")])
        if chemin:
            n = exports.exporter_excel(chemin, self.resultats)
            self.status["text"] = f"{n} stagiaire(s) exporté(s) vers {chemin}"

    def export_pdf(self, chemin=None):
        chemin = chemin or filedialog.asksaveasfilename(defaultextension=".pdf", initialfile="stagiaires.pdf",
                                                        filetypes=[("Document PDF", "*.pdf")])
        if chemin:
            n = exports.exporter_pdf(chemin, self.resultats)
            self.status["text"] = f"{n} stagiaire(s) exporté(s) vers {chemin}"

    # ================= Onglet 2 : graphiques =================
    def creer_onglet_stats(self):
        t = self.tab_stats
        bt = tk.Frame(t)
        bt.pack(pady=8)
        self.graphiques = (("Par ville", self.g_ville), ("Par filière", self.g_filiere), ("Âge moyen par ville", self.g_age),
                           ("Tranches d'âge", self.g_tranches), ("Filières par ville", self.g_empile))
        for i, (texte, cmd) in enumerate(self.graphiques):
            ttk.Button(bt, text=texte, command=cmd, width=20).grid(row=0, column=i, padx=4)
        ttk.Label(t, text="Les graphiques tiennent compte des filtres de la recherche avancée.").pack()
        self.zone = tk.Frame(t)
        self.zone.pack(expand=True, fill="both", padx=10, pady=6)

    def filtre(self):
        return self.repo.construire_filtre(**self.criteres())

    def afficher(self, fig):
        for w in self.zone.winfo_children():
            w.destroy()
        c = FigureCanvasTkAgg(fig, master=self.zone)
        c.draw()
        c.get_tk_widget().pack(expand=True, fill="both")
        plt.close(fig)

    def g_ville(self):
        r = self.repo.par_champ("ville", self.filtre())
        fig, ax = plt.subplots(figsize=(8, 4.5))
        ax.bar([d["_id"] for d in r], [d["total"] for d in r], color="#00a3bf")
        ax.set_title("Stagiaires par ville")
        ax.set_ylabel("Nombre")
        fig.tight_layout()
        self.afficher(fig)

    def g_filiere(self):
        r = self.repo.par_champ("filiere", self.filtre())
        fig, ax = plt.subplots(figsize=(8, 4.5))
        ax.pie([d["total"] for d in r], labels=[d["_id"] or "Inconnue" for d in r], autopct="%1.1f%%", startangle=90)
        ax.set_title("Répartition par filière")
        ax.axis("equal")
        self.afficher(fig)

    def g_age(self):
        r = self.repo.age_moyen_par_ville(self.filtre())
        fig, ax = plt.subplots(figsize=(8, 4.5))
        ax.plot([d["_id"] for d in r], [d["age_moyen"] for d in r], marker="o", color="green")
        ax.set_title("Âge moyen par ville")
        ax.set_ylabel("Âge moyen")
        fig.tight_layout()
        self.afficher(fig)

    def g_tranches(self):
        r = self.repo.tranches_age(self.filtre())
        bornes = {15: "15-19", 20: "20-22", 23: "23-25", 26: "26-29", 30: "30+"}
        fig, ax = plt.subplots(figsize=(8, 4.5))
        ax.bar([bornes.get(d["_id"], str(d["_id"])) for d in r], [d["total"] for d in r], color="#a855f7")
        ax.set_title("Stagiaires par tranche d'âge ($bucket)")
        ax.set_ylabel("Nombre")
        fig.tight_layout()
        self.afficher(fig)

    def g_empile(self):
        r = self.repo.filiere_par_ville(self.filtre())
        villes = sorted({d["_id"]["ville"] for d in r})
        filieres = sorted({d["_id"]["filiere"] for d in r})
        val = {(d["_id"]["ville"], d["_id"]["filiere"]): d["total"] for d in r}
        fig, ax = plt.subplots(figsize=(8, 4.5))
        bas = [0] * len(villes)
        for f in filieres:
            h = [val.get((v, f), 0) for v in villes]
            ax.bar(villes, h, bottom=bas, label=f)
            bas = [a + b for a, b in zip(bas, h)]
        ax.set_title("Filières par ville")
        ax.legend(fontsize=8)
        fig.tight_layout()
        self.afficher(fig)


if __name__ == "__main__":
    GestionApp().mainloop()
