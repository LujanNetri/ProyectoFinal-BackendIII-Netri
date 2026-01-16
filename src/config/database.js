import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config()

export const connectDB = async () =>{
    try {
        mongoose.connect(process.env.MONGO_URI)
        console.log("Conectado a DB")
    } catch (error) {
        console.log("Error al conectar DB: ", error)
        process.exit(1)
    }
}