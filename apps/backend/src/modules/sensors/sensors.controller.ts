import { Controller, Get, Post, Param, Query, Body, UseGuards, Request } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { SensorsService } from './sensors.service'
import { MLService } from './ml.service'

@ApiTags('sensors')
@ApiBearerAuth()
@Controller('sensors')
export class SensorsController {
  constructor(
    private sensorsService: SensorsService,
    private mlService: MLService
  ) {}

  @Get('plot/:plotId')
  async findByPlot(@Param('plotId') plotId: string, @Request() req: { user: { id: string } }) {
    return this.sensorsService.findByPlot(plotId, req.user.id)
  }

  @Get(':id/readings')
  async getReadings(
    @Param('id') id: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Request() req: { user: { id: string } }
  ) {
    if (startDate && endDate) {
      return this.sensorsService.getHistoricalData(
        id,
        req.user.id,
        new Date(startDate),
        new Date(endDate)
      )
    }
    return this.sensorsService.getLatestReadings(id, req.user.id)
  }

  @Post('plot/:plotId')
  async create(
    @Param('plotId') plotId: string,
    @Body() data: { tipo: string; modelo?: string; ubicacion?: string },
    @Request() req: { user: { id: string } }
  ) {
    return this.sensorsService.create(plotId, req.user.id, data)
  }

  @Post('predict-yield')
  async predictYield(
    @Body() data: { cultivoLoteId: string; params: { temperatura: number[]; humedad: number[]; precipitacion: number[]; diasCrecimiento: number } },
    @Request() req: { user: { id: string } }
  ) {
    return this.mlService.predictYield(data.cultivoLoteId, data.params)
  }

  @Post('optimize-irrigation')
  async optimizeIrrigation(
    @Body() data: { loteId: string; humedadActual: number; pronosticoClima: any; tipoCultivo: string },
    @Request() req: { user: { id: string } }
  ) {
    return this.mlService.optimizeIrrigation(data.loteId, {
      humedadActual: data.humedadActual,
      pronosticoClima: data.pronosticoClima,
      tipoCultivo: data.tipoCultivo,
    })
  }

  @Get('ml/info')
  async getModelInfo() {
    return this.mlService.getModelInfo()
  }
}