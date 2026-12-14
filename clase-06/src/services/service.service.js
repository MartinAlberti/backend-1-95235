import ServiceRepository from "../repositories/service.repository.js";

export default class ServiceService {
    //Completado: permitir recibir el repository por constructor.
    constructor(repository = new ServiceRepository()) {
        this.repository = repository;
    }

    //Completado: mantener try/catch y propagar errores reales.
    async getServices() {
        try {
            const services = await this.repository.getServices();
            return { status: "OK", payload: services };
        } catch (e) {
            console.error("Error en ServiceService.getServices:", e.message);
            throw e;
        }
    }

    //Completado: mantener try/catch y propagar errores reales.
    async getServiceById(id) {
        try {
            const service = await this.repository.getServiceById(id);
            if (!service) return { payload: null, status: "NotOk", message: "Servicio no encontrado" };
            return { status: "OK", payload: service };
        } catch (e) {
            console.error("Error en ServiceService.getServiceById:", e.message);
            throw e;
        }
    }

    //Completado: implementar el metodo que faltaba con try/catch.
    async addService(data) {
        try {
            const service = await this.repository.createService(data);
            return { payload: service, status: "Ok" };
        } catch (e) {
            console.error("Error en ServiceService.addService:", e.message);
            throw e;
        }
    }

    //Completado: implementar el metodo que faltaba con try/catch.
    async updateService(id, data) {
        try {
            const service = await this.repository.updateService(id, data);
            if (!service) return { payload: null, status: "NotOk", message: "Servicio no encontrado" };
            return { payload: service, status: "Ok" };
        } catch (e) {
            console.error("Error en ServiceService.updateService:", e.message);
            throw e;
        }
    }

    //Completado: implementar el metodo que faltaba con try/catch.
    async deleteService(id) {
        try {
            const service = await this.repository.deleteService(id);
            if (!service) return { payload: id, status: "NotOk", message: "notFoundService" };
            return { payload: id, status: "Ok" };
        } catch (e) {
            console.error("Error en ServiceService.deleteService:", e.message);
            throw e;
        }
    }
}
