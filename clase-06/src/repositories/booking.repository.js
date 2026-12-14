//Completado: repository de reservas que faltaba en la clase anterior.
import BookingDAO from "../dao/bookings.dao.js";

export default class BookingRepository {
    constructor(dao = new BookingDAO("./src/data/bookings.json")) {
        this.dao = dao;
    }

    async getBookings() {
        return await this.dao.getAll();
    }

    async getBookingById(id) {
        return await this.dao.getById(id);
    }

    async createBooking(data) {
        return await this.dao.create(data);
    }

    async saveBooking(booking) {
        return await this.dao.save(booking);
    }

}
