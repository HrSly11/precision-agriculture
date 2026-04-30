import { Module } from '@nestjs/common'
import { IrrigationService } from './irrigation.service'
import { IrrigationController } from './irrigation.controller'
import { PrismaModule } from '../prisma/prisma.module'

@Module({
  imports: [PrismaModule],
  controllers: [IrrigationController],
  providers: [IrrigationService],
  exports: [IrrigationService],
})
export class IrrigationModule {}