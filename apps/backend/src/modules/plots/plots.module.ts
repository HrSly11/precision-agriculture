import { Module } from '@nestjs/common'
import { PlotsService } from './plots.service'
import { PlotsController } from './plots.controller'
import { PrismaModule } from '../prisma/prisma.module'

@Module({
  imports: [PrismaModule],
  controllers: [PlotsController],
  providers: [PlotsService],
  exports: [PlotsService],
})
export class PlotsModule {}