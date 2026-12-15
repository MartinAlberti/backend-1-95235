import { ServiceModel } from "../models/service.model.js";

export default class ServiceDao {
  async getAll() {
    return await ServiceModel.find();
  }
  async getById(id) {
    return await ServiceModel.findById(id);
  }
  async create(serviceData) {
    return await ServiceModel.create(serviceData);
  }
  async update(idService, updatedServiceData) {
    return await ServiceModel.findByIdAndUpdate(idService, updatedServiceData, {
      new: true,
      runValidator: true,
    });
  }
  async delete(idService) {
    return await ServiceModel.findByIdAndDelete(idService);
  }
}
