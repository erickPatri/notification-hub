import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotificationsModule } from './notifications/notifications.module';

/**
 * Es el equivalente a tus clases con @Configuration en Spring. NestJS no escanea todo tu proyecto mágicamente para encontrar archivos; tú debes empaquetar tu código en Módulos para decirle explícitamente qué controladores y servicios trabajan juntos.
 */
@Module({
  imports: [NotificationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
