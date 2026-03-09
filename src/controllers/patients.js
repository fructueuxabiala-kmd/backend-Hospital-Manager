import PATIENTS from "../data/patients.json" with { type: "json" };
import fs from "fs";

function updateJSON(name, content) {
  try {
    fs.writeFileSync(`src/data/${name}.json`, JSON.stringify(content, null, 2));
  } catch (err) {
    console.log("erreur lors de la modification du fichier: ", err);
  }
}

export const getAll = (req, res) => {
  console.log(PATIENTS);
  return res.status(200).json({ PATIENTS: PATIENTS });
};

export const filterPatients = (req, res) => {
  const { search, specialty, page = 1, limit = 5 } = req.query;
  const start = (page - 1) * limit;

  if (page < 1 || limit < 1) {
    return res
      .status(404)
      .json({ message: "la page et la limit doivent être supérieur à 0" });
  }

  let filtered = PATIENTS;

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
    Total: PATIENTS.length,
    filtrer: filtered.length,
    items: items,
  });
};

export const getPatientsById = (req, res) => {
  const id = parseInt(req.params.id);

  const patient = PATIENTS.find((t) => t.id === id);
  if (!patient) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }

  return res.status(200).json({ patient });
};

export const addPatient = (req, res) => {
  const { patient } = req.body;
  if (!patient) {
    return res.status(400).json({ message: "Aucune donnée reçue du frontend" });
  }

  PATIENTS.push({
    id: Date.now(),
    ...patient,
  });
  updateJSON("patients", PATIENTS);
  return res.status(200).json({ message: "Nouveau patient ajouté avec succès" });
};

// supprimer un patient
export const removePatient = (req, res) => {
  const id = Number(req.params.id);
  const patient = PATIENTS.find((t) => t.id === id);

  if (!patient) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }

  const filterPatients = PATIENTS.filter((t) => t.id !== id);
  updateJSON("patients", PATIENTS);

  return res.status(200).json({ message: "patient supprimé avec succès" });
};

export const updatePatient = (req, res) => {
  const id = req.params.id;
  const { updatedpatient } = req.body;
  const index = PATIENTS.findIndex((t) => t.id === Number(id));
  if (index === -1) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }
  if (!updatedpatient) {
    return res
      .status(404)
      .json({ message: "Aucune donnée reçue du frontend" });
  }

  PATIENTS[index]= {
    ...PATIENTS[index],
    ...updatedpatient
  }

   updateJSON("patients", PATIENTS);

   return res
    .status(200)
    .json({
      message: "Docteur modifié avec succès",
      patient: PATIENTS[index]
    })
};


