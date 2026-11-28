// Atelier 3 MongoDB : manipulation des tableaux (arrays)
// Exécuté avec mongosh 2.5.8 sur MongoDB 8.0.16

use gestion_technologies


// ============================================================
// Préparation de la collection
// ============================================================
// p1. Créer la collection
db.createCollection("technologies");

// p2. Insérer les 8 documents
db.technologies.insertMany([
  { team: "Evan You", tags: ["vue", "js", "frontend"], skills: [{ nom: "Vue", niveau: 5 }, { nom: "Node", niveau: 4 }] },
  { team: "Evan You", tags: ["vue", "javascript", "frontend"], skills: [{ nom: "Vue", niveau: 6 }, { nom: "JavaScript", niveau: 5 }] },
  { team: "Dan Abramov", tags: ["react", "js"], skills: [{ nom: "React", niveau: 5 }, { nom: "JavaScript", niveau: 4 }] },
  { team: "Dan Abramov", tags: ["react", "frontend", "redux"], skills: [{ nom: "React", niveau: 6 }, { nom: "Redux", niveau: 4 }] },
  { team: "Angular Team", tags: ["angular", "typescript", "frontend"], skills: [{ nom: "Angular", niveau: 5 }, { nom: "TypeScript", niveau: 6 }] },
  { team: "Node Team", tags: ["node", "javascript", "backend"], skills: [{ nom: "Node", niveau: 6 }, { nom: "Express", niveau: 5 }] },
  { team: "Python Team", tags: ["python", "backend", "data"], skills: [{ nom: "Python", niveau: 6 }, { nom: "Django", niveau: 4 }] },
  { team: "DevOps Team", tags: ["docker", "devops", "cloud"], skills: [{ nom: "Docker", niveau: 5 }, { nom: "Kubernetes", niveau: 3 }] }
]);


// ============================================================
// Partie A : recherche dans les tableaux
// ============================================================
// 1. tags contient "vue"
db.technologies.find({ tags: "vue" }, { _id: 0, team: 1, tags: 1 });

// 2. tags contient "react"
db.technologies.find({ tags: "react" }, { _id: 0, team: 1, tags: 1 });

// 3. tags contient "backend"
db.technologies.find({ tags: "backend" }, { _id: 0, team: 1, tags: 1 });

// 4. "vue" ou "react" ($in)
db.technologies.find({ tags: { $in: ["vue", "react"] } }, { _id: 0, team: 1, tags: 1 });

// 5. "docker" ou "python" ($in)
db.technologies.find({ tags: { $in: ["docker", "python"] } }, { _id: 0, team: 1, tags: 1 });

// 6. "frontend", "backend" ou "data" ($in)
db.technologies.find({ tags: { $in: ["frontend", "backend", "data"] } }, { _id: 0, team: 1, tags: 1 });

// 7. ni "angular" ni "react" ($nin)
db.technologies.find({ tags: { $nin: ["angular", "react"] } }, { _id: 0, team: 1, tags: 1 });

// 8. ni "docker" ni "cloud" ($nin)
db.technologies.find({ tags: { $nin: ["docker", "cloud"] } }, { _id: 0, team: 1, tags: 1 });

// 9. ni "frontend" ni "backend" ($nin)
db.technologies.find({ tags: { $nin: ["frontend", "backend"] } }, { _id: 0, team: 1, tags: 1 });

// 10. "vue" et "frontend" ($all)
db.technologies.find({ tags: { $all: ["vue", "frontend"] } }, { _id: 0, team: 1, tags: 1 });

// 11. "react" et "js" ($all)
db.technologies.find({ tags: { $all: ["react", "js"] } }, { _id: 0, team: 1, tags: 1 });

// 12. "docker" et "cloud" ($all)
db.technologies.find({ tags: { $all: ["docker", "cloud"] } }, { _id: 0, team: 1, tags: 1 });

// 13. Compétence Vue niveau ≥ 5 ($elemMatch)
db.technologies.find({ skills: { $elemMatch: { nom: "Vue", niveau: { $gte: 5 } } } }, { _id: 0, team: 1, skills: 1 });

// 14. Compétence React niveau ≥ 6
db.technologies.find({ skills: { $elemMatch: { nom: "React", niveau: { $gte: 6 } } } }, { _id: 0, team: 1, skills: 1 });

// 15. Compétence Node niveau ≥ 4
db.technologies.find({ skills: { $elemMatch: { nom: "Node", niveau: { $gte: 4 } } } }, { _id: 0, team: 1, skills: 1 });

// 16. Compétence JavaScript niveau ≥ 5
db.technologies.find({ skills: { $elemMatch: { nom: "JavaScript", niveau: { $gte: 5 } } } }, { _id: 0, team: 1, skills: 1 });

// 17. tags contient exactement 2 éléments ($size)
db.technologies.find({ tags: { $size: 2 } }, { _id: 0, team: 1, tags: 1 });

// 18. tags contient exactement 3 éléments
db.technologies.find({ tags: { $size: 3 } }, { _id: 0, team: 1, tags: 1 });

// 19. skills contient exactement 2 compétences
db.technologies.countDocuments({ skills: { $size: 2 } });


// ============================================================
// Partie B : mise à jour des tableaux
// ============================================================
// 21. Ajouter "ai" au premier document Evan You ($push)
db.technologies.updateOne({ team: "Evan You" }, { $push: { tags: "ai" } });

// 22. Ajouter "typescript" à Dan Abramov
db.technologies.updateOne({ team: "Dan Abramov" }, { $push: { tags: "typescript" } });

// 23. Ajouter "testing" à Node Team
db.technologies.updateOne({ team: "Node Team" }, { $push: { tags: "testing" } });

// 23q. Question : $push d'un tag déjà présent ("vue" sur Evan You)
db.technologies.updateOne({ team: "Evan You" }, { $push: { tags: "vue" } });

// 23v. Le tag vue apparaît deux fois
db.technologies.find({ team: "Evan You" }, { _id: 0, team: 1, tags: 1 });

// 24. Ajouter "vue" à Evan You ($addToSet)
db.technologies.updateOne({ team: "Evan You" }, { $addToSet: { tags: "vue" } });

// 25. Ajouter "react" à Dan Abramov ($addToSet)
db.technologies.updateOne({ team: "Dan Abramov" }, { $addToSet: { tags: "react" } });

// 26. Ajouter "cloud" à DevOps Team ($addToSet)
db.technologies.updateOne({ team: "DevOps Team" }, { $addToSet: { tags: "cloud" } });

// 27. Requête 26 exécutée une 2e fois
db.technologies.updateOne({ team: "DevOps Team" }, { $addToSet: { tags: "cloud" } });

// 28. Retirer "frontend" de Evan You ($pull)
db.technologies.updateOne({ team: "Evan You" }, { $pull: { tags: "frontend" } });

// 29. Retirer "js" de Dan Abramov
db.technologies.updateOne({ team: "Dan Abramov" }, { $pull: { tags: "js" } });

// 30. Retirer "cloud" de DevOps Team
db.technologies.updateOne({ team: "DevOps Team" }, { $pull: { tags: "cloud" } });

// 31. Retirer la compétence Redux de Dan Abramov
db.technologies.updateOne({ team: "Dan Abramov", "skills.nom": "Redux" }, { $pull: { skills: { nom: "Redux" } } });

// 32. Evan You : Vue → 6 (opérateur positionnel $)
db.technologies.updateOne(
  { team: "Evan You", skills: { $elemMatch: { nom: "Vue" } } },
  { $set: { "skills.$.niveau": 6 } }
);

// 33. Dan Abramov : React → 7
db.technologies.updateOne(
  { team: "Dan Abramov", skills: { $elemMatch: { nom: "React" } } },
  { $set: { "skills.$.niveau": 7 } }
);

// 34. Node Team : Node → 8
db.technologies.updateOne(
  { team: "Node Team", skills: { $elemMatch: { nom: "Node" } } },
  { $set: { "skills.$.niveau": 8 } }
);

// 35. Python Team : Python → 7
db.technologies.updateOne(
  { team: "Python Team", skills: { $elemMatch: { nom: "Python" } } },
  { $set: { "skills.$.niveau": 7 } }
);

// Bv. État après la partie B
db.technologies.find({}, { _id: 0 });


// ============================================================
// Partie C : updateMany() avec les tableaux
// ============================================================
// 36. Ajouter "modern" à tous les documents "frontend"
db.technologies.updateMany({ tags: "frontend" }, { $addToSet: { tags: "modern" } });

// 37. Ajouter "javascript" à tous les Evan You
db.technologies.updateMany({ team: "Evan You" }, { $addToSet: { tags: "javascript" } });

// 38. Retirer "js" de tous les documents
db.technologies.updateMany({ tags: "js" }, { $pull: { tags: "js" } });

// 39. Ajouter "training" à tous les documents "backend"
db.technologies.updateMany({ tags: "backend" }, { $addToSet: { tags: "training" } });

// 40. JavaScript → 7 dans tous les documents
db.technologies.updateMany(
  { "skills.nom": "JavaScript" },
  { $set: { "skills.$[s].niveau": 7 } },
  { arrayFilters: [{ "s.nom": "JavaScript" }] }
);

// Cv. État après la partie C
db.technologies.find({}, { _id: 0 });


// ============================================================
// Partie D : suppression des documents
// ============================================================
// 41. Supprimer Python Team
db.technologies.deleteOne({ team: "Python Team" });

// 42. Supprimer UN document avec "docker"
db.technologies.deleteOne({ tags: "docker" });

// 43. Supprimer UN document avec la compétence Angular
db.technologies.deleteOne({ "skills.nom": "Angular" });

// 44a. Vérification : documents "backend"
db.technologies.find({ tags: "backend" }, { _id: 0, team: 1, tags: 1 });

// 44. Supprimer tous les documents "backend"
db.technologies.deleteMany({ tags: "backend" });

// 45a. Vérification : documents "frontend"
db.technologies.find({ tags: "frontend" }, { _id: 0, team: 1, tags: 1 });

// 45. Supprimer tous les documents "frontend"
db.technologies.deleteMany({ tags: "frontend" });

// 46a. Vérification : "react" et "js"
db.technologies.find({ tags: { $all: ["react", "js"] } }, { _id: 0, team: 1, tags: 1 });

// 46. Supprimer "react" et "js"
db.technologies.deleteMany({ tags: { $all: ["react", "js"] } });

// 47a. Vérification : une compétence de niveau ≤ 3
db.technologies.find({ "skills.niveau": { $lte: 3 } }, { _id: 0, team: 1, skills: 1 });

// 47. Supprimer ces documents
db.technologies.deleteMany({ "skills.niveau": { $lte: 3 } });

// Dv. Documents restants
db.technologies.find({}, { _id: 0 });


// ============================================================
// Partie E : upsert avec les tableaux
// ============================================================
// 48. Next.js Team
db.technologies.updateOne(
  { team: "Next.js Team" },
  { $addToSet: { tags: { $each: ["react", "frontend", "ssr"] } } },
  { upsert: true }
);

// 49. Vue Team (1re exécution)
db.technologies.updateOne(
  { team: "Vue Team" },
  { $addToSet: { tags: { $each: ["vue", "javascript", "frontend"] } } },
  { upsert: true }
);

// 49b. Vue Team (2e exécution : aucun doublon)
db.technologies.updateOne(
  { team: "Vue Team" },
  { $addToSet: { tags: { $each: ["vue", "javascript", "frontend"] } } },
  { upsert: true }
);

// Ev. Documents après la partie E
db.technologies.find({}, { _id: 0 });


// ============================================================
// Partie F : mini-projet de synthèse
// ============================================================
// F0. On repart des 8 documents de départ
db.technologies.drop();

// F0b. Réinsertion
db.technologies.insertMany([
  { team: "Evan You", tags: ["vue", "js", "frontend"], skills: [{ nom: "Vue", niveau: 5 }, { nom: "Node", niveau: 4 }] },
  { team: "Evan You", tags: ["vue", "javascript", "frontend"], skills: [{ nom: "Vue", niveau: 6 }, { nom: "JavaScript", niveau: 5 }] },
  { team: "Dan Abramov", tags: ["react", "js"], skills: [{ nom: "React", niveau: 5 }, { nom: "JavaScript", niveau: 4 }] },
  { team: "Dan Abramov", tags: ["react", "frontend", "redux"], skills: [{ nom: "React", niveau: 6 }, { nom: "Redux", niveau: 4 }] },
  { team: "Angular Team", tags: ["angular", "typescript", "frontend"], skills: [{ nom: "Angular", niveau: 5 }, { nom: "TypeScript", niveau: 6 }] },
  { team: "Node Team", tags: ["node", "javascript", "backend"], skills: [{ nom: "Node", niveau: 6 }, { nom: "Express", niveau: 5 }] },
  { team: "Python Team", tags: ["python", "backend", "data"], skills: [{ nom: "Python", niveau: 6 }, { nom: "Django", niveau: 4 }] },
  { team: "DevOps Team", tags: ["docker", "devops", "cloud"], skills: [{ nom: "Docker", niveau: 5 }, { nom: "Kubernetes", niveau: 3 }] }
]);

// 50. Mission 1 : tag "frontend"
db.technologies.find({ tags: "frontend" }, { _id: 0, team: 1, tags: 1 });

// 51. "react" ou "vue"
db.technologies.find({ tags: { $in: ["react", "vue"] } }, { _id: 0, team: 1, tags: 1 });

// 52. "javascript" et "frontend"
db.technologies.find({ tags: { $all: ["javascript", "frontend"] } }, { _id: 0, team: 1, tags: 1 });

// 53. Compétence React niveau ≥ 5
db.technologies.find({ skills: { $elemMatch: { nom: "React", niveau: { $gte: 5 } } } }, { _id: 0, team: 1, skills: 1 });

// 54. Mission 2 : "web" pour tous les "frontend"
db.technologies.updateMany({ tags: "frontend" }, { $addToSet: { tags: "web" } });

// 55. "ai" pour Evan You sans doublon
db.technologies.updateMany({ team: "Evan You" }, { $addToSet: { tags: "ai" } });

// 56. Retirer "js" partout
db.technologies.updateMany({ tags: "js" }, { $pull: { tags: "js" } });

// 57. Vue → 8 pour Evan You
db.technologies.updateMany(
  { team: "Evan You", "skills.nom": "Vue" },
  { $set: { "skills.$.niveau": 8 } }
);

// 58. Ajouter MongoDB (niveau 5) à Node Team
db.technologies.updateOne(
  { team: "Node Team" },
  { $push: { skills: { nom: "MongoDB", niveau: 5 } } }
);

// 59. Mission 3 : retirer "testing" partout
db.technologies.updateMany({ tags: "testing" }, { $pull: { tags: "testing" } });

// 60. Retirer Redux de Dan Abramov
db.technologies.updateMany({ team: "Dan Abramov" }, { $pull: { skills: { nom: "Redux" } } });

// 61. Supprimer les documents "cloud"
db.technologies.deleteMany({ tags: "cloud" });

// 62. Mission 4 : upsert AI Team
db.technologies.updateOne(
  { team: "AI Team" },
  {
    $set: {
      tags: ["ai", "python", "machine-learning"],
      skills: [{ nom: "Python", niveau: 6 }, { nom: "Machine Learning", niveau: 5 }]
    }
  },
  { upsert: true }
);

// Fv. État final
db.technologies.find({}, { _id: 0 });

