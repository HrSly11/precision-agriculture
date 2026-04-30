import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { PrismaModule } from './modules/prisma/prisma.module'
import { AuthModule } from './modules/auth/auth.module'
import { UsersModule } from './modules/users/users.module'
import { FarmsModule } from './modules/farms/farms.module'
import { PlotsModule } from './modules/plots/plots.module'
import { SensorsModule } from './modules/sensors/sensors.module'
import { IrrigationModule } from './modules/irrigation/irrigation.module'
import { PredictionsModule } from './modules/predictions/predictions.module'
import { ReportsModule } from './modules/reports/reports.module'
import { WorkflowsModule } from './modules/workflows/workflows.module'
import { TrpcModule } from './modules/trpc/trpc.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    FarmsModule,
    PlotsModule,
    SensorsModule,
    IrrigationModule,
    PredictionsModule,
    ReportsModule,
    WorkflowsModule,
    TrpcModule,
  ],
})
export class AppModule {}