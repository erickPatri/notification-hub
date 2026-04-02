/*
 * 💉 [PATRÓN ENTERPRISE: INYECCIÓN DE DEPENDENCIAS (DI)] 💉
 * En NestJS, no instanciamos clases manualmente con la palabra 'new'. 
 * Utilizamos el patrón de Inyección de Dependencias por Constructor.
 * Al definir estrictamente el TIPO de la dependencia en los parámetros del 
 * constructor, el motor de reflexión de NestJS (Reflect Metadata) busca 
 * automáticamente la instancia Singleton (única) de ese @Injectable() en su 
 * contenedor IoC y nos la inyecta. Esto desacopla el código, facilita el 
 * testing (Mocks) y evita fugas de memoria por instanciación múltiple.
 */

import { Controller, Get, Post, Body } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

// Lo que se espera recibir en el cuerpo de la petición POST para crear un nuevo envío. Es una buena práctica definir un DTO (Data Transfer Object) para validar y tipar los datos entrantes.
interface CrearEnvioDto {
    trackingId: string;
    origen: string;
    destino: string;
    peso: number;
}

@Controller('notifications')
export class NotificationsController {
    // Voy a tener una variable interna para guardar el servicio, y solo aceptaré objetos que sean estrictamente del tipo NotificationsService". (En Java, sería como escribir private NotificationsService notificationService;).
    notificationService: NotificationsService;

    constructor(notificationService: NotificationsService) {
        this.notificationService = notificationService;
    }

    @Get('status')
    getStatus(): string {
        return this.notificationService.getWelcomeMessage();
    }

    @Post('nuevo')
    async crearNuevoEnvio(@Body() datos: CrearEnvioDto) {
        await this.notificationService.registrarNuevoEnvio(
            datos.trackingId,
            datos.origen,
            datos.destino,
            datos.peso
        );

        return {
            statuscode: 201,
            message: 'Envío registrado exitosamente en PostgreSQL',
            trackingId: datos.trackingId
        };
    }
}
