import { BookingModel } from "../models/booking.model.js";

export default class BookingDAO {
  async getAll() {
    return await BookingModel.find();
  }
  async getById(id) {
    return await BookingModel.findById(id);
  }
  async create(bookingData) {
    return await BookingModel.create(bookingData);
  }

  async saveBooking(booking){
    return await BookingModel.save(booking)
  }
 

}
