import ServiceRepository from "../repositories/service.repository.js"

export default class ServiceService {
    constructor() {
        this.repository = new ServiceRepository()
    }
    async getServices() {
        try {
            const services = await this.repository.getServices()
            return { status: "OK", payload: services }
        } catch (error) {
            return {
                payload: null, status: "Not OK", message: error.message
            }
        }
    }
    async getServiceById(id) {
        try {
            if (!id) return { payload: null, status: "Not OK", message: "Id invalido" }

            const service = await this.repository.getServiceById(id)
            if (!service) return { payload: null, status: "Not OK", message: "Servicio no encontrado" }

            return { payload: service, status: "OK" }
        } catch (error) {
            return {
                payload: null, status: "Not OK", message: error.message
            }
        }
    }
} 