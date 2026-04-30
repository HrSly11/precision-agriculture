import { Controller, Get, Post, Param, Query, Body, UseGuards, Request } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { PredictionsService } from './predictions.service'

@ApiTags('predictions')
@ApiBearerAuth()
@Controller('predictions')
export class PredictionsController {
  constructor(private predictionsService: PredictionsService) {}

  @Post('yield/:cultivoLoteId')
  async predictYield(
    @Param('cultivoLoteId') cultivoLoteId: string,
    @Request() req: { user: { id: string } }
  ) {
    return this.predictionsService.predictYield(cultivoLoteId, req.user.id)
  }

  @Get('yield/:cultivoLoteId/history')
  async getHistory(
    @Param('cultivoLoteId') cultivoLoteId: string,
    @Request() req: { user: { id: string } }
  ) {
    return this.predictionsService.getHistory(cultivoLoteId, req.user.id)
  }

  @Get()
  async getAll(@Request() req: { user: { id: string } }) {
    return this.predictionsService.getAllPredictions(req.user.id)
  }
}