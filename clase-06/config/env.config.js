import { config } from "dotenv";
config();

export default {
    //Completado: convertir el puerto a numero y definir un valor por defecto.
    port: Number(process.env.PORT) || 8080,
    mongoUri : process.env.MONGODB_URI
};
