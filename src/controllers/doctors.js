import DOCTORS from "../data/doctors.json" with {type: "json"}

export const getAll = (req,res)=>{

  return  res
        .status(200)
        .json({doctors: DOCTORS})
}