import { Module } from '@nestjs/common'
import { PredictionsService } from './predictions.service'
import { PredictionsController } from './predictions.controller'
import { PrismaModule } from '../prisma/prisma.module'
import { HttpModule } from '@nestjs/axios'

@Module({
  imports: [PrismaModule, HttpModule],
  controllers: [PredictionsController],
  providers: [PredictionsService],
  exports: [PredictionsService],
})
export class PredictionsModule {}