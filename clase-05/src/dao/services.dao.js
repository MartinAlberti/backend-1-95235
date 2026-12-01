import { readFile, writeFile } from "node:fs/promises";

export default class ServiceDAO {
    constructor(databasePath) {
        this.databasePath = databasePath;
    }

    async #save(services) {
        await writeFile(this.databasePath, JSON.stringify(services, null, 2));
    }

    async getAll() {
        try {
            const data = await readFile(this.databasePath, "utf-8");

            return JSON.parse(data);
        } catch (error) {
            if (error.code === "ENOENT") return []
            throw new Error(`Error al leer el archivo ${error.message}`)
        }
    }

    async getById(id) {
        try {
            const services = await this.getAll();

            return services.find((service) => service.id === Number(id));
        } catch (error) {
            throw new Error(`Error al buscar el servicio con el id ${id}, ${error.message}`)
        }
    }

    async create(serviceData) {
        try {
            const services = await this.getAll();

            const id =
                services.length > 0
                    ? Math.max(...services.map((service) => service.id)) + 1
                    : 1;

            const newService = {
                ...serviceData,
                id,
            };

            services.push(newService);

            await this.#save(services);

            return {
                payload: newService,
                status: "Ok",
            };
        } catch (error) {
            return {
                payload: null,
                status: "NotOk",
                message: error.message
            };
        }
    }

    async update(idService, updatedServiceData) {
        try {
            const services = await this.getAll();

            const index = services.findIndex(
                (service) => service.id === Number(idService),
            );

            if (index === -1) {
                return {
                    payload: null,
                    status: "NotOk",
                };
            }

            const { id, ...dataToUpdate } = updatedServiceData;

            services[index] = {
                ...services[index],
                ...dataToUpdate,
                id: services[index].id,
            };

            await this.#save(services);

            return {
                payload: services[index],
                status: "Ok",
            };
        } catch (error) {
            return {
                payload: null,
                status: "NotOk",
                message: error.message
            };
        }
    }

    async delete(idService) {
        try {
            const services = await this.getAll();
            const id = Number(idService);

            const filteredServices = services.filter((service) => service.id !== id);

            if (services.length === filteredServices.length) {
                return {
                    payload: idService,
                    status: "NotOk",
                    message: "notFoundService",
                };
            }

            await this.#save(filteredServices);

            return {
                payload: idService,
                status: "Ok",
            };

        } catch (error) {
            return { payload: idService, status: "NotOK", message: error.message }
        }
    }
}