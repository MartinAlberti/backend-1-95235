import ServiceDAO from "../dao/services.dao.js";

export default class ServiceRepository {
    //Completado: se utiliza el DAO recibido en el constructor.
    constructor(dao = new ServiceDAO("./src/data/services.json")) {
        this.dao = dao;
    }

    async getServices() {
        return await this.dao.getAll();
    }

    async getServiceById(idService) {
        return await this.dao.getById(idService);
    }

    async createService(serviceData) {
        return await this.dao.create(serviceData);
    }

    //Completado: unificar el nombre updateService.
    async updateService(id, updatedData) {
        return await this.dao.update(id, updatedData);
    }

    async deleteService(id) {
        return await this.dao.delete(id);
    }
}
