//Completado: rechazar IDs numericos invalidos antes de llegar al controller.
export function validateId(req, res, next, id) {
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({ status: "NotOk", message: "Id invalido" });
    }
    next();
}
