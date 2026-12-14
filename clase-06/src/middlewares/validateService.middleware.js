const REQUIRED_FIELDS = [
  "name",
  "description",
  "duration",
  "price",
  "category",
  "available",
];

export function validateService(req, res, next) {
  const data = req.body;
  //Completado: evitar errores si el cliente no envia un objeto.
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return res.status(400).json({ status: "NotOk", message: "El body debe ser un objeto" });
  }
  const fields = Object.keys(data);

  // POST necesita todos los campos.
  if (req.method === "POST") {
    const missingFields = REQUIRED_FIELDS.filter(
      (field) => data[field] === undefined || data[field] === null,
    );
    if (missingFields.length > 0) {
      return res.status(400).json({
        status: "NotOk",
        message: "Faltan campos obligatorios",
        missingFields,
      });
    }
  } else if (req.method === "PUT" && fields.length === 0) {
    return res.status(400).json({
      status: "NotOk",
      message: "Ingresa al menos un campo para actualizar",
    });
  }

  //Completado: solo se aceptan los campos del servicio (no id, _id ni operadores).
  if (fields.some((field) => !REQUIRED_FIELDS.includes(field))) {
    return res.status(400).json({ status: "NotOk", message: "Campos no permitidos" });
  }
  next();
}
