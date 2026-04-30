import { Controller, Get, Post, Param, Query, Body, UseGuards, Request } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { IrrigationService } from './irrigation.service'

@ApiTags('irrigation')
@ApiBearerAuth()
@Controller('irrigation')
export class IrrigationController {
  constructor(private irrigationService: IrrigationService) {}

  @Get('plot/:plotId')
  async findByPlot(@Param('plotId') plotId: string, @Request() req: { user: { id: string } }) {
    return this.irrigationService.findByPlot(plotId, req.user.id)
  }

  @Post('plot/:plotId')
  async create(
    @Param('plotId') plotId: string,
    @Body() data: { fechaHoraInicio: Date; fechaHoraFin?: Date; cantidadAguaM3?: number; metodo?: string; observaciones?: string },
    @Request() req: { user: { id: string } }
  ) {
    return this.irrigationService.create(plotId, req.user.id, data)
  }

  @Get('report/farm/:farmId')
  async getReport(
    @Param('farmId') farmId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Request() req: { user: { id: string } }
  ) {
    return this.irrigationService.getEfficiencyReport(farmId, req.user.id, new Date(startDate), new Date(endDate))
  }
}