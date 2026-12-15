// Nuevo: validar ObjectId en lugar de IDs numericos.
import mongoose from "mongoose";

export function validateId(req, res, next, id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ status: "NotOk", message: "Id invalido" });
    }
    next();
}
