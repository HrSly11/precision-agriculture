import { Module } from '@nestjs/common'
import { TrpcModule } from './trpc.module'
import { PredictionsModule } from '../predictions/predictions.module'
import { SensorsModule } from '../sensors/sensors.module'

@Module({
  imports: [TrpcModule, PredictionsModule, SensorsModule],
})
export class AppModule {}