import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

// cors: true es vital. Permite que aplicaciones externas (como un frontend en React o Angular) 
// se conecten sin que el navegador bloquee la conexión por seguridad.
@WebSocketGateway({ cors: true }) 
export class NotificationsGateway {
  
  @WebSocketServer()
  server: Server; // Esta variable guarda la instancia de nuestro servidor en tiempo real

  // Método personalizado que usaremos desde el servicio
  notificarNuevoEnvio(paquete: any) {
    // .emit() envía un mensaje a TODOS los clientes conectados
    // 'envio-registrado' es el nombre del canal/evento que el cliente debe escuchar
    this.server.emit('envio-registrado', paquete); 
  }
}

/*
 * ⚡ [PATRÓN ENTERPRISE: COMUNICACIÓN EN TIEMPO REAL (WEBSOCKETS)] ⚡
 * Mientras que REST (HTTP) es unidireccional y requiere que el cliente 
 * inicie la petición (Polling), los WebSockets abren un túnel TCP bidireccional 
 * y persistente. Usando la librería Socket.io dentro del Gateway de NestJS, 
 * el servidor gana la capacidad de hacer "Push" (empujar datos) o "Broadcast" 
 * (transmitir a múltiples clientes) en el milisegundo exacto en que ocurre 
 * un evento en el backend, siendo el pilar fundamental para arquitecturas 
 * orientadas a eventos y automatización de procesos en vivo.
 */