import { Module } from '@nestjs/common';
import { AppController } from './App.controller';
@Module({ controllers: [AppController] })
export class AppModule {}
