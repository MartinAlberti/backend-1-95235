//Completado: reemplazar BookingManager por BookingService.
import BookingService from "../services/booking.service.js";

const bookingService = new BookingService();

//Completado: implementar el GET que estaba pendiente.
export const getBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getBookings();
    res.status(200).json({ status: "Ok", payload: bookings });
  } catch (e) {
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al obtener las reservas" });
  }
};

//Completado: retornar despues de responder 404 y evitar doble respuesta.
export const getBookingById = async (req, res) => {
  try {
    const booking = await bookingService.getBookingById(req.params.bid);
    if (!booking)
      return res
        .status(404)
        .json({ status: "NotOk", message: "Reserva no encontrada" });
    res.status(200).json({ status: "Ok", payload: booking });
  } catch (e) {
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al obtener la reserva" });
  }
};

//Completado: delegar al BookingService.
export const createBooking = async (req, res) => {
  try {
    const result = await bookingService.createBooking(req.body);
    res.status(201).json(result);
  } catch (e) {
    if (e.name === "ValidationError" || e.name === "CastError") {
      return res.status(400).json({ status: "NotOk", message: e.message });
    }
    res
      .status(500)
      .json({ status: "NotOk", message: "Error al crear la reserva" });
  }
};

//Completado: delegar al BookingService y comprobar result.status.
export const addServiceToBooking = async (req, res) => {
  try {
    const { bid, sid } = req.params;
    const result = await bookingService.addServiceToBooking(bid, sid);
    if (result.status === "NotOk") return res.status(404).json(result);
    res.status(200).json(result);
  } catch (e) {
    if (e.name === "ValidationError" || e.name === "CastError") {
      return res.status(400).json({ status: "NotOk", message: e.message });
    }
    res
      .status(500)
      .json({
        status: "NotOk",
        message: "Error al agregar el servicio a la reserva",
      });
  }
};
