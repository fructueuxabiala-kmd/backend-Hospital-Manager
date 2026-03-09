import RECEPTIONNISTS from "../data/receptionnists.json" with { type: "json" };
import fs from "fs";

function updateJSON(name, content) {
  try {
    fs.writeFileSync(`src/data/${name}.json`, JSON.stringify(content, null, 2));
  } catch (err) {
    console.log("erreur lors de la modification du fichier: ", err);
  }
}

export const getAll = (req, res) => {
  console.log(RECEPTIONNISTS);
  return res.status(200).json({ receptionnists: RECEPTIONNISTS });
};

export const filterReceptionnists= (req, res) => {
  const { search, specialty, page = 1, limit = 5 } = req.query;
  const start = (page - 1) * limit;

  if (page < 1 || limit < 1) {
    return res
      .status(404)
      .json({ message: "la page et la limit doivent être supérieur à 0" });
  }

  let filtered = RECEPTIONNISTS;

  if (search) {
    filtered = filtered.filter((t) =>
      t.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
    );
  }
  if (specialty) {
    filtered = filtered.filter((t) =>
      t.specialty.toLocaleLowerCase().includes(specialty.toLocaleLowerCase()),
    );
  }

  const items = filtered.slice(start, start + limit);
  return res.status(200).json({
    page: page,
    limit: limit,
    Total: RECEPTIONNISTS.length,
    filtrer: filtered.length,
    items: items,
  });
};

export const getReceptionnistById = (req, res) => {
  const id = parseInt(req.params.id);

  const receptionnist = RECEPTIONNISTS.find((t) => t.id === id);
  if (!receptionnist) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }

  return res.status(200).json({ receptionnist });
};

export const addReceptionnist = (req, res) => {
  const { receptionnist } = req.body;
  if (!receptionnist) {
    return res.status(400).json({ message: "Aucune donnée reçue du frontend" });
  }

  RECEPTIONNISTS.push({
    id: Date.now(),
    ...receptionnist,
  });
  updateJSON("receptionnists", RECEPTIONNISTS);
  return res.status(200).json({ message: "Nouveau receptionnist ajouté avec succès" });
};

// supprimer un receptionnist
export const removeReceptionnist = (req, res) => {
  const id = Number(req.params.id);
  const receptionnist = RECEPTIONNISTS.find((t) => t.id === id);

  if (!receptionnist) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }

  const filterRECEPTIONNISTS = RECEPTIONNISTS.filter((t) => t.id !== id);
  updateJSON("receptionnists", filterRECEPTIONNISTS);

  return res.status(200).json({ message: "receptionnist supprimé avec succès" });
};

export const updateReceptionnist = (req, res) => {
  const id = req.params.id;
  const { updatedReceptionnist } = req.body;
  const index = RECEPTIONNISTS.findIndex((t) => t.id === Number(id));
  if (index === -1) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }
  if (!updatedReceptionnist) {
    return res
      .status(404)
      .json({ message: "Aucune donnée reçue du frontend" });
  }

  RECEPTIONNISTS[index]= {
    ...RECEPTIONNISTS[index],
    ...updatedReceptionnist
  }

   updateJSON("receptionnists", RECEPTIONNISTS);

   return res
    .status(200)
    .json({
      message: "Docteur modifié avec succès",
      receptionnist: RECEPTIONNISTS[index]
    })
};


