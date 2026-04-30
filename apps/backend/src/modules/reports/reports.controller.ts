import { Controller, Get, Post, Param, Query, Body, UseGuards, Request, Res } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { Response } from 'express'
import { ReportsService } from './reports.service'

@ApiTags('reports')
@ApiBearerAuth()
@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get()
  async findAll(@Request() req: { user: { id: string } }) {
    return this.reportsService.findAll(req.user.id)
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: { user: { id: string } }) {
    return this.reportsService.findOne(id, req.user.id)
  }

  @Post('generate/daily-irrigation')
  async generateDailyIrrigation(
    @Body() data: { farmId: string; date: string },
    @Request() req: { user: { id: string } }
  ) {
    return this.reportsService.generateDailyIrrigationReport(data.farmId, req.user.id, new Date(data.date))
  }

  @Post('generate/yield-comparison')
  async generateYieldComparison(
    @Body() data: { farmId: string },
    @Request() req: { user: { id: string } }
  ) {
    return this.reportsService.generateYieldComparisonReport(data.farmId, req.user.id)
  }

  @Post('generate/efficiency')
  async generateEfficiency(
    @Body() data: { farmId: string; startDate: string; endDate: string },
    @Request() req: { user: { id: string } }
  ) {
    return this.reportsService.generateEfficiencyReport(
      data.farmId,
      req.user.id,
      new Date(data.startDate),
      new Date(data.endDate)
    )
  }

  @Get(':id/download')
  async download(@Param('id') id: string, @Request() req: { user: { id: string } }, @Res() res: Response) {
    const report = await this.reportsService.download(id, req.user.id)
    const buffer = Buffer.from(report.contenido, 'base64')

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', `attachment; filename="${report.titulo}.pdf"`)
    res.send(buffer)
  }
}