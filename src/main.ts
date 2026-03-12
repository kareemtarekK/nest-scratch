import { NestFactory } from '@nestjs/core';
import { AppController } from './App.controller';
import { AppModule } from './App.module';

async function bootstarp() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}

bootstarp();
