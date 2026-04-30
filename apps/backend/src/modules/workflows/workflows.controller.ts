import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { WorkflowsService } from './workflows.service'

@ApiTags('workflows')
@ApiBearerAuth()
@Controller('workflows')
export class WorkflowsController {
  constructor(private workflowsService: WorkflowsService) {}

  @Get('executions')
  async getExecutions(@Request() req: { user: { id: string } }) {
    return this.workflowsService.getExecutions(req.user.id)
  }

  @Get('executions/:id')
  async getExecution(@Param('id') id: string, @Request() req: { user: { id: string } }) {
    return this.workflowsService.getExecution(id, req.user.id)
  }

  @Post('trigger/:workflowName')
  async trigger(
    @Param('workflowName') workflowName: string,
    @Body() data: any,
    @Request() req: { user: { id: string } }
  ) {
    return this.workflowsService.triggerWorkflow(workflowName, data, req.user.id)
  }

  @Post('webhook')
  async webhook(@Body() data: any) {
    return this.workflowsService.handleN8NWebhook(data)
  }
}