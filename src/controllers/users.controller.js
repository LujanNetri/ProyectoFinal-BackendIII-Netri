import { usersService } from "../services/index.js"

const getAllUsers = async(req,res)=>{
    const users = await usersService.getAll();
    res.send({status:"success",payload:users})
}

const getUser = async(req,res)=> {
    const userId = req.params.uid;
    const user = await usersService.getUserById(userId);
    if(!user) return res.status(404).send({status:"error",error:"User not found"})
    res.send({status:"success",payload:user})
}

const updateUser =async(req,res)=>{
    const updateBody = req.body;
    const userId = req.params.uid;
    const user = await usersService.getUserById(userId);
    if(!user) return res.status(404).send({status:"error", error:"User not found"})
    const result = await usersService.update(userId,updateBody);
    res.send({status:"success",message:"User updated"})
}

const deleteUser = async (req, res) => {
    const userId = req.params.uid;

    const user = await usersService.getUserById(userId);
    if (!user) {
        return res.status(404).send({
            status: "error",
            error: "User not found"
        });
    }

    await usersService.delete(userId);

    res.send({
        status: "success",
        message: "User deleted"
    });
};

const uploadDocuments = async (req, res) =>{
    const {uid} = req.params;
    const files = req.files;

    const user = await usersService.getUserById(uid)
    if(!user) return res.status(404).send({status: "error", error: "User not found"});

    const newDocuments = files.map(file => ({
        name: file.originalname,
        reference: `/documents/${file.filename}`
    }));

    user.documents.push(...newDocuments);

    await usersService.update(uid, {
        documents: user.documents
    });

    res.send({
        status: "success",
        message: "Documents uploaded",
        payload: user.documents
    });    
}

export default {
    deleteUser,
    getAllUsers,
    getUser,
    updateUser,
    uploadDocuments
}