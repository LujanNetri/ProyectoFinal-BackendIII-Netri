import { usersService } from "../services/index.js";
import { createHash, passwordValidation } from "../utils/index.js";
import jwt from 'jsonwebtoken';
import UserDTO from '../dto/User.dto.js';

const register = async (req, res) => {
    try {
        const { first_name, last_name, email, password } = req.body;

        if (!first_name || !last_name || !email || !password) 
          return res.status(400).send({ status: "error", error: "Incomplete values" });

        const exists = await usersService.getUserByEmail(email);

        if (exists) 
          return res.status(400).send({ status: "error", error: "User already exists" });

        const hashedPassword = await createHash(password);
        const user = {
            first_name,
            last_name,
            email,
            password: hashedPassword
        }
        let result = await usersService.create(user);
        console.log(result);
        res.send({ status: "success", payload: result._id });
    } catch (error) {

    }
}

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) 
      return res.status(400).send({ status: "error", error: "Incomplete values" });
    
    const user = await usersService.getUserByEmail(email);
    if(!user) 
      return res.status(404).send({status:"error",error:"User doesn't exist"});
    
    const isValidPassword = await passwordValidation(user,password);
    if(!isValidPassword) return res.status(400).send({status:"error",error:"Incorrect password"});
    
    await usersService.update(user._id, {
        last_connection: new Date()
    })

    const userDto = UserDTO.getUserTokenFrom(user);
    const token = jwt.sign(userDto,'tokenSecretJWT',{expiresIn:"1h"});

    res.cookie('coderCookie',token,{maxAge:3600000}).send({status:"success",message:"Logged in"})
}

const logout = async (req,res) =>{
    const cookie = req.cookies['coderCookie'];
    if(!cookie) return res.status(401).send({status: "error", error: "Not authenticated"});
    
    const user = jwt.verify(cookie, 'tokenSecretJWT');

    await usersService.update(user.id, {
        last_connection: new Date()
    })

    res.clearCookie('coderCookie');
    res.send({status: "success", message:"Logged out"})
}

const current = async (req, res) => {
  const token = req.cookies.coderCookie;

  if (!token) {
    return res.status(401).send({
      status: "error",
      message: "No hay token, usuario no autenticado"
    });
  }

  try {
    const user = jwt.verify(token, "tokenSecretJWT");

    return res.send({
      status: "success",
      payload: user
    });

  } catch (error) {
    return res.status(401).send({
      status: "error",
      message: "Token inválido o expirado"
    });
  }
};

const unprotectedLogin = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).send({ status: "error", error: "Incomplete values" });
    }

    const user = await usersService.getUserByEmail(email);
    if (!user) {
        return res.status(404).send({ status: "error", error: "User doesn't exist" });
    }

    const isValidPassword = await passwordValidation(user, password);
    if (!isValidPassword) {
        return res.status(400).send({ status: "error", error: "Incorrect password" });
    }

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
            role: user.role
        },
        'tokenSecretJWT',
        { expiresIn: "1h" }
    );

    res.cookie("unprotectedCookie", token, { maxAge: 3600000 })
       .send({ status: "success", message: "Unprotected Logged in" });
};

const unprotectedCurrent = async (req, res) => {
    try {
        const cookie = req.cookies["unprotectedCookie"];
        if (!cookie) {
            return res.status(401).send({ status: "error", error: "Not authenticated" });
        }

        const user = jwt.verify(cookie, "tokenSecretJWT");
        res.send({ status: "success", payload: user });
    } catch (error) {
        res.status(401).send({ status: "error", error: "Invalid token" });
    }
};

export default {
    current,
    login,
    logout,
    register,
    unprotectedLogin,
    unprotectedCurrent
}