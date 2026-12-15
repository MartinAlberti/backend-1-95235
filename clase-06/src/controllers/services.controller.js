import ServiceService from "../services/service.service.js";

const serviceService = new ServiceService();

export const getServices = async (req, res) => {
  try {
    const result = await serviceService.getServices();
    res.status(200).json(result);
  } catch (e) {
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al obtener los servicios" });
  }
};

//Completado: comprobar el status de la respuesta, no el objeto completo.
export const getServiceById = async (req, res) => {
  try {
    const result = await serviceService.getServiceById(req.params.sid);
    if (result.status === "NotOk") return res.status(404).json(result);
    res.status(200).json(result);
  } catch (e) {
    
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al obtener el servicio" });
  }
};

//Completado: usar ServiceService en lugar del manager inexistente.
export const addService = async (req, res) => {
  try {
    const result = await serviceService.addService(req.body);
    res.status(201).json(result);
  } catch (e) {
    if (e.name === "ValidationError" || e.name === "CastError") {
      return res.status(400).json({ status: "NotOk", message: e.message });
    }
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al crear el servicio" });
  }
};

//Completado: usar ServiceService y responder 404 cuando no existe.
export const updatedService = async (req, res) => {
  try {
    const result = await serviceService.updateService(req.params.sid, req.body);
    if (result.status === "NotOk") return res.status(404).json(result);
    res.status(200).json(result);
  } catch (e) {
    if (e.name === "ValidationError" || e.name === "CastError") {
      return res.status(400).json({ status: "NotOk", message: e.message });
    }
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al actualizar el servicio" });
  }
};

//Completado: usar ServiceService y responder 404 cuando no existe.
export const deleteService = async (req, res) => {
  try {
    const result = await serviceService.deleteService(req.params.sid);
    if (result.status === "NotOk") return res.status(404).json(result);
    res.status(200).json(result);
  } catch (e) {
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al eliminar el servicio" });
  }
};
