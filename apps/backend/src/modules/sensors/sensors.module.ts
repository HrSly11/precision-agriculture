import { Module } from '@nestjs/common'
import { SensorsService } from './sensors.service'
import { SensorsController } from './sensors.controller'
import { PrismaModule } from '../prisma/prisma.module'
import { HttpModule } from '@nestjs/axios'
import { MLService } from './ml.service'

@Module({
  imports: [PrismaModule, HttpModule],
  controllers: [SensorsController],
  providers: [SensorsService, MLService],
  exports: [SensorsService],
})
export class SensorsModule {}