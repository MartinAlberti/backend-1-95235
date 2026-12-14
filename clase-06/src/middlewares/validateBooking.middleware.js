const REQUIRED_FIELDS = ["clientName", "clientEmail", "date", "time"];

export function validateBooking(req, res, next) {
  const data = req.body;
  //Completado: estos campos deben ser strings porque el service utiliza trim().
  const missingFileds = REQUIRED_FIELDS.filter(
    (field) => typeof data?.[field] !== "string" || !data[field].trim(),
  );
  if (missingFileds.length > 0) {
    return res.status(400).json({
      status: "NotOk",
      message: "Faltan campos obligatorios o invalidos",
      missingFileds,
    });
  }
  next();
}
