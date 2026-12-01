import ServiceDAO from '../dao/services.dao.js'

const DATA_PATH = './src/data/services.json'

export default class ServiceRepository {
    constructor(dao) {
        this.dao = new ServiceDAO(DATA_PATH)
    }
    async getServices() {
        return await this.dao.getAll()
    }
    async getServiceById(idService) {
        return await this.dao.getById(idService)
    }
    async createService(serviceData) {
        return await this.dao.create(serviceData)
    }
    async updateservice(id, updatedData) {
        return this.dao.update(id, updatedData)
    }
    async deleteService(id){
        return await this.dao.delete(id)
    }
}