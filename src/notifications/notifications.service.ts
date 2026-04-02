import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { NotificationsGateway } from './notifications.gateway';

@Injectable()
export class NotificationsService {
    getWelcomeMessage(): string {
        return 'Motor de notificaciones en linea!';
    }

    notificationsGateway: NotificationsGateway; // se declara el gateway
    prismaService: PrismaService;
    // se inyectan ambas dependencias
    constructor(prismaService: PrismaService, notificationsGateway: NotificationsGateway) {
        this.prismaService = prismaService;
        this.notificationsGateway = notificationsGateway;
    }

    async registrarNuevoEnvio(trackingId: string, origen: string, destino: string, peso: number) {
        // se guarda en la base de datos
        const nuevoPaquete = await this.prismaService.envio.create({
            data: {
                trackingId,
                origen,
                destino,
                peso
            }
        });

        // EN TIEMPO REAL: Emitimos el evento con los datos recién guardados
        this.notificationsGateway.notificarNuevoEnvio(nuevoPaquete);

        return nuevoPaquete;
    }

    /*
    Prisma lee los modelos en mayúscula del schema.prisma y genera automáticamente propiedades en minúscula (camelCase) en el PrismaClient. Esto permite manipular las tablas como propiedades de un objeto JavaScript estándar, garantizando el autocompletado y respetando las convenciones de Clean Code.
    */
}
