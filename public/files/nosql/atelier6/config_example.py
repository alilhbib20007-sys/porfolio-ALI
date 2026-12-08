# Copier ce fichier en config.py (config.py est ignore par Git).
# Le mot de passe n'est jamais ecrit dans le code : l'URI est lue
# dans la variable d'environnement MONGODB_URI.
#
#   PowerShell :  $env:MONGODB_URI = "mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/"
#   Bash       :  export MONGODB_URI="mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/"
import os

MONGODB_URI = os.environ.get("MONGODB_URI", "mongodb://127.0.0.1:27017/")
DB_NAME = os.environ.get("DB_NAME", "centre_formation")
