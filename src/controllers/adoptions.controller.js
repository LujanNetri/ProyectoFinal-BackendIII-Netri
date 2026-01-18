import { adoptionsService, petsService, usersService } from "../services/index.js"

const getAllAdoptions = async(req,res)=>{

    const result = await adoptionsService.getAll();
    
    res.send({status:"success",payload:result})
}

const getAdoption = async(req,res)=>{
    const adoptionId = req.params.aid;
    const adoption = await adoptionsService.getBy({_id:adoptionId})
    
    if(!adoption) 
        return res.status(404).send({status:"error",error:"Adoption not found"})
    
    res.send({status:"success",payload:adoption})
}

const createAdoption = async (req, res) => {
  try {
    const { uid, pid } = req.params;

    const user = await usersService.getUserById(uid);
    if (!user) {
      return res.status(404).send({
        status: "error",
        error: "User not found"
      });
    }

    const pet = await petsService.getBy({ _id: pid });
    if (!pet) {
      return res.status(404).send({
        status: "error",
        error: "Pet not found"
      });
    }

    if (pet.adopted) {
      return res.status(400).send({
        status: "error",
        error: "Pet is already adopted"
      });
    }

    const updatedPets = user.pets ? [...user.pets, pet._id] : [pet._id];

    await usersService.update(uid, { pets: updatedPets });

    await petsService.update(pid, {
      adopted: true,
      owner: uid
    });

    const adoption = await adoptionsService.create({
      owner: uid,
      pet: pid
    });

    return res.status(200).send({
      status: "success",
      payload: adoption
    });

  } catch (error) {
    console.error(error); 
    return res.status(500).send({
      status: "error",
      error: error.message
    });
  }
};

export default {
    createAdoption,
    getAllAdoptions,
    getAdoption
}