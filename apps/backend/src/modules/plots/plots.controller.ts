import { Controller, Get, Post, Put, Param, Body, UseGuards, Request } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { PlotsService } from './plots.service'

@ApiTags('plots')
@ApiBearerAuth()
@Controller('plots')
export class PlotsController {
  constructor(private plotsService: PlotsService) {}

  @Get('farm/:farmId')
  async findAll(@Param('farmId') farmId: string, @Request() req: { user: { id: string } }) {
    return this.plotsService.findAll(farmId, req.user.id)
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: { user: { id: string } }) {
    return this.plotsService.getSensors(id, req.user.id)
  }

  @Post('farm/:farmId')
  async create(
    @Param('farmId') farmId: string,
    @Body() data: { nombre: string; numeroLote: number; areaHectareas?: number; tipoSuelo?: string; phSuelo?: number },
    @Request() req: { user: { id: string } }
  ) {
    return this.plotsService.create(farmId, req.user.id, data)
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: any, @Request() req: { user: { id: string } }) {
    return this.plotsService.update(id, req.user.id, data)
  }
}