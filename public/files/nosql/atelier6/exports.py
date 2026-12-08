"""Challenge final - export Excel (pandas + openpyxl) et PDF (matplotlib, sans dependance supplementaire)."""
from datetime import datetime
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.backends.backend_pdf import PdfPages

COLONNES = ["nom", "email", "age", "ville", "filiere"]
TITRES = ["Nom", "Email", "Âge", "Ville", "Filière"]


def dataframe(docs):
    df = pd.DataFrame([{c: d.get(c) for c in COLONNES} for d in docs], columns=COLONNES)
    df.columns = TITRES
    return df


def exporter_excel(chemin, docs, repo=None):
    df = dataframe(docs)
    with pd.ExcelWriter(chemin, engine="openpyxl") as xl:
        df.to_excel(xl, sheet_name="Stagiaires", index=False)
        if len(df):
            stats = df.groupby("Ville").agg(Stagiaires=("Nom", "count"), Age_moyen=("Âge", "mean")).round(1)
            stats.sort_values("Stagiaires", ascending=False).to_excel(xl, sheet_name="Stats par ville")
            df["Filière"].value_counts().rename("Stagiaires").to_excel(xl, sheet_name="Stats par filière")
        for feuille in xl.book.worksheets:
            for col in feuille.columns:
                feuille.column_dimensions[col[0].column_letter].width = max(len(str(c.value or "")) for c in col) + 2
    return len(df)


def exporter_pdf(chemin, docs, titre="Liste des stagiaires"):
    df = dataframe(docs).fillna("")
    par_page = 28
    with PdfPages(chemin) as pdf:
        for debut in range(0, max(len(df), 1), par_page):
            bloc = df.iloc[debut:debut + par_page]
            fig, ax = plt.subplots(figsize=(8.27, 11.69))  # A4
            ax.axis("off")
            ax.set_title(f"{titre} ({len(df)} stagiaires) – {datetime.now():%d/%m/%Y}", fontsize=12, pad=12)
            if len(bloc):
                t = ax.table(cellText=bloc.values, colLabels=list(bloc.columns), loc="upper center",
                             colWidths=[0.2, 0.36, 0.08, 0.16, 0.2])
                t.auto_set_font_size(False)
                t.set_fontsize(8)
                t.scale(1, 1.35)
            pdf.savefig(fig)
            plt.close(fig)
        if len(df):
            fig, (a1, a2) = plt.subplots(2, 1, figsize=(8.27, 11.69))
            v = df["Ville"].value_counts()
            a1.bar(v.index, v.values, color="#00a3bf")
            a1.set_title("Stagiaires par ville")
            f = df["Filière"].value_counts()
            a2.pie(f.values, labels=f.index, autopct="%1.0f%%", startangle=90)
            a2.set_title("Répartition par filière")
            fig.tight_layout()
            pdf.savefig(fig)
            plt.close(fig)
    return len(df)
