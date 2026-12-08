"""Atelier 6 - Partie 2 : tableau de bord statistique (Tkinter + Matplotlib + agregations MongoDB)."""
import tkinter as tk
from tkinter import messagebox
import matplotlib
matplotlib.use("TkAgg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
from gui_atlas import get_db

PIPELINE_VILLE = [{"$group": {"_id": "$ville", "total": {"$sum": 1}}}, {"$sort": {"total": -1}}]
PIPELINE_FILIERE = [{"$group": {"_id": "$filiere", "total": {"$sum": 1}}}, {"$sort": {"total": -1}}]
PIPELINE_AGE = [{"$match": {"age": {"$ne": None}}},
                {"$group": {"_id": "$ville", "age_moyen": {"$avg": "$age"}}},
                {"$sort": {"age_moyen": 1}}]


class Dashboard(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Tableau de Bord – Stagiaires (MongoDB Atlas)")
        self.geometry("900x600")
        self.db = get_db()
        self.create_widgets()

    def create_widgets(self):
        tk.Label(self, text="Tableau de Bord Statistique", font=("Arial", 18, "bold")).pack(pady=10)
        boutons = tk.Frame(self)
        boutons.pack(pady=10)
        for i, (texte, cmd) in enumerate((("Répartition par ville", self.stats_par_ville),
                                           ("Répartition par filière", self.stats_par_filiere),
                                           ("Âge moyen par ville", self.age_moyen_ville))):
            tk.Button(boutons, text=texte, command=cmd, width=25).grid(row=0, column=i, padx=10)
        self.frame_graph = tk.Frame(self)
        self.frame_graph.pack(expand=True, fill="both")

    def afficher_graphique(self, fig):
        for widget in self.frame_graph.winfo_children():
            widget.destroy()
        canvas = FigureCanvasTkAgg(fig, master=self.frame_graph)
        canvas.draw()
        canvas.get_tk_widget().pack(expand=True, fill="both")
        plt.close(fig)

    def stats_par_ville(self):
        result = list(self.db.stagiaires.aggregate(PIPELINE_VILLE))
        if not result:
            messagebox.showinfo("Info", "Aucune donnée pour la répartition par ville.")
            return
        fig, ax = plt.subplots()
        ax.bar([d["_id"] for d in result], [d["total"] for d in result], color="skyblue")
        ax.set_title("Répartition des stagiaires par ville")
        ax.set_xlabel("Ville")
        ax.set_ylabel("Nombre de stagiaires")
        fig.tight_layout()
        self.afficher_graphique(fig)

    def stats_par_filiere(self):
        result = list(self.db.stagiaires.aggregate(PIPELINE_FILIERE))
        if not result:
            messagebox.showinfo("Info", "Aucune donnée pour la répartition par filière.")
            return
        fig, ax = plt.subplots()
        ax.pie([d["total"] for d in result], labels=[d["_id"] or "Inconnue" for d in result],
               autopct="%1.1f%%", startangle=90)
        ax.set_title("Répartition par filière")
        ax.axis("equal")
        self.afficher_graphique(fig)

    def age_moyen_ville(self):
        result = list(self.db.stagiaires.aggregate(PIPELINE_AGE))
        if not result:
            messagebox.showinfo("Info", "Pas d'âges renseignés pour calculer la moyenne.")
            return
        fig, ax = plt.subplots()
        ax.plot([d["_id"] for d in result], [d["age_moyen"] for d in result], marker="o", color="green")
        ax.set_title("Âge moyen des stagiaires par ville")
        ax.set_xlabel("Ville")
        ax.set_ylabel("Âge moyen")
        fig.tight_layout()
        self.afficher_graphique(fig)


if __name__ == "__main__":
    Dashboard().mainloop()
