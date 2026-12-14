import { readFile, writeFile } from "node:fs/promises";

export default class ServiceDAO {
    constructor(databasePath) {
        this.databasePath = databasePath;
    }

    async #save(services) {
        await writeFile(this.databasePath, JSON.stringify(services, null, 2));
    }

    //Completado: propagar errores reales de lectura sin perder su tipo.
    async getAll() {
        try {
            const data = await readFile(this.databasePath, "utf-8");
            return JSON.parse(data);
        } catch (e) {
            if (e.code === "ENOENT") return [];
            throw e;
        }
    }

    //Completado: devolver null si no existe, igual que el contrato del DAO.
    async getById(id) {
        const services = await this.getAll();
        return services.find(service => service.id === Number(id)) || null;
    }

    //Completado: el DAO devuelve datos, no respuestas HTTP ni estados de negocio.
    // Si falla la escritura, el error llega al service y al controller.
    async create(serviceData) {
        const services = await this.getAll();
        const id = services.length > 0
            ? Math.max(...services.map(service => service.id)) + 1
            : 1;
        const newService = { ...serviceData, id };
        services.push(newService);
        await this.#save(services);
        return newService;
    }

    //Completado: un registro inexistente devuelve null; el ID no se modifica.
    async update(idService, updatedServiceData) {
        const services = await this.getAll();
        const index = services.findIndex(service => service.id === Number(idService));
        if (index === -1) return null;
        services[index] = { ...services[index], ...updatedServiceData, id: services[index].id };
        await this.#save(services);
        return services[index];
    }

    //Completado: devolver el registro eliminado, o null si no existe.
    async delete(idService) {
        const services = await this.getAll();
        const index = services.findIndex(service => service.id === Number(idService));
        if (index === -1) return null;
        const deletedService = services[index];
        services.splice(index, 1);
        await this.#save(services);
        return deletedService;
    }
}
