import DOCTORS from "../data/doctors.json" with { type: "json" };
import fs from "fs";

function updateJSON(name, content) {
  try {
    fs.writeFileSync(`src/data/${name}.json`, JSON.stringify(content, null, 2));
  } catch (err) {
    console.log("erreur lors de la modification du fichier: ", err);
  }
}

export const getAll = (req, res) => {
  console.log(DOCTORS);
  return res.status(200).json({ doctors: DOCTORS });
};

export const filterDoctors = (req, res) => {
  const { search, specialty, page = 1, limit = 5 } = req.query;
  const start = (page - 1) * limit;

  if (page < 1 || limit < 1) {
    return res
      .status(404)
      .json({ message: "la page et la limit doivent être supérieur à 0" });
  }

  let filtered = DOCTORS;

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
    Total: DOCTORS.length,
    filtrer: filtered.length,
    items: items,
  });
};

export const getDoctorsById = (req, res) => {
  const id = parseInt(req.params.id);

  const doctor = DOCTORS.find((t) => t.id === id);
  if (!doctor) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }

  return res.status(200).json({ doctor });
};

export const addDoctor = (req, res) => {
  const { doctor } = req.body;
  if (!doctor) {
    return res.status(400).json({ message: "Aucune donnée reçue du frontend" });
  }

  DOCTORS.push({
    id: Date.now(),
    ...doctor,
  });
  updateJSON("doctors", DOCTORS);
  return res.status(200).json({ message: "Nouveau doctor ajouté avec succès" });
};

// supprimer un doctor
export const removeDoctor = (req, res) => {
  const id = Number(req.params.id);
  const doctor = DOCTORS.find((t) => t.id === id);

  if (!doctor) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }

  const filterDoctors = DOCTORS.filter((t) => t.id !== id);
  
  updateJSON("doctors", filterDoctors);

  return res.status(200).json({ message: "Doctor supprimé avec succès" });
};

export const updateDoctor = (req, res) => {
  const id = req.params.id;
  const { updatedDoctor } = req.body;
  const index = DOCTORS.findIndex((t) => t.id === Number(id));
  if (index === -1) {
    return res
      .status(404)
      .json({ message: "Aucun docteur correspondant cet identifiant" });
  }
  if (!updatedDoctor) {
    return res
      .status(404)
      .json({ message: "Aucune donnée reçue du frontend" });
  }

  DOCTORS[index]= {
    ...DOCTORS[index],
    ...updatedDoctor
  }

   updateJSON("doctors", DOCTORS);

   return res
    .status(200)
    .json({
      message: "Docteur modifié avec succès",
      doctor: DOCTORS[index]
    })
};


