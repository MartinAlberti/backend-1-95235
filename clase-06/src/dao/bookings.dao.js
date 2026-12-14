//Completado: se separa la persistencia de reservas que estaba en BookingManager.
import { readFile, writeFile } from "node:fs/promises";

export default class BookingDAO {
    constructor(databasePath) {
        this.databasePath = databasePath;
    }

    async #save(bookings) {
        await writeFile(this.databasePath, JSON.stringify(bookings, null, 2));
    }

    async getAll() {
        try {
            const data = await readFile(this.databasePath, "utf-8");
            return JSON.parse(data);
        } catch (e) {
            if (e.code === "ENOENT") return [];
            throw e;
        }
    }

    async getById(id) {
        const bookings = await this.getAll();
        return bookings.find(booking => booking.id === Number(id)) || null;
    }

    async create(bookingData) {
        const bookings = await this.getAll();
        const id = bookings.length > 0
            ? Math.max(...bookings.map(booking => booking.id)) + 1
            : 1;
        const newBooking = { ...bookingData, id };
        bookings.push(newBooking);
        await this.#save(bookings);
        return newBooking;
    }

    async save(booking) {
        const bookings = await this.getAll();
        const index = bookings.findIndex(item => item.id === booking.id);
        if (index === -1) return null;
        bookings[index] = booking;
        await this.#save(bookings);
        return booking;
    }
}
