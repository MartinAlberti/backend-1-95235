import BookingRepository from "../repositories/booking.repository.js";
import ServiceRepository from "../repositories/service.repository.js";

export default class BookingService {
    //Completado: permitir recibir el repository por constructor.
    constructor(repository = new BookingRepository(), serviceRepository = new ServiceRepository()) {
        this.repository = repository;
        this.serviceRepository = serviceRepository;
    }

    //Completado: logica de reservas separada del antiguo manager.
    async getBookings() {
        try {
            return await this.repository.getBookings();
        } catch (e) {
            console.error("Error en BookingService.getBookings:", e.message);
            throw e;
        }
    }

    //Completado: logica de reservas separada del antiguo manager.
    async getBookingById(id) {
        try {
            return await this.repository.getBookingById(id);
        } catch (e) {
            console.error("Error en BookingService.getBookingById:", e.message);
            throw e;
        }
    }

    //Completado: logica de reservas separada del antiguo manager.
    async createBooking(data) {
        try {
            const { clientName, clientEmail, date, time } = data;
            const booking = await this.repository.createBooking({
                clientName: clientName.trim(), clientEmail: clientEmail.trim(),
                date: date.trim(), time: time.trim(),
                status: "pending", services: []
            });
            return { payload: booking, status: "Ok" };
        } catch (e) {
            console.error("Error en BookingService.createBooking:", e.message);
            throw e;
        }
    }

    //Completado: logica de reservas separada del antiguo manager.
    async addServiceToBooking(bid, sid) {
        try {
            const booking = await this.repository.getBookingById(bid);
            if (!booking) return { payload: null, status: "NotOk", message: "Reserva no encontrada" };

            const service = await this.serviceRepository.getServiceById(sid);
            if (!service) return { payload: null, status: "NotOk", message: "Servicio no encontrado" };

            // IDs numericos en FileSystem.
            const existingService = booking.services.find(item => item.service.equals(service.id));
            if (existingService) {
                existingService.quantity += 1;
            } else {
                booking.services.push({ service: service._id, quantity: 1 });
            }

            const updatedBooking = await this.repository.saveBooking(booking);
            if (!updatedBooking) return { payload: null, status: "NotOk", message: "Reserva no encontrada" };
            return { payload: updatedBooking, status: "Ok" };
        } catch (e) {
            console.error("Error en BookingService.addServiceToBooking:", e.message);
            throw e;
        }
    }

}
