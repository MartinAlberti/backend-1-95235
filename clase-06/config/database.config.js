import mongoose from "mongoose"
import env from "./env.config.js"

export const connectDB = async() =>{
    if (!env.mongoUri) throw new Error("Falta configurar MONGODB_URI")
        await mongoose.connect(env.mongoUri)
    console.log("Conexion a mongoDB exitosa")
}