import { Injectable, NotFoundException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HttpService } from '@nestjs/axios'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class WorkflowsService {
  private n8nWebhookUrl: string

  constructor(
    private config: ConfigService,
    private httpService: HttpService,
    private prisma: PrismaService
  ) {
    this.n8nWebhookUrl = this.config.get('n8n.webhookUrl') || 'http://localhost:5678'
  }

  async triggerWorkflow(workflowName: string, data: any, userId?: string) {
    const execution = await this.prisma.workflowEjecucion.create({
      data: {
        workflowId: workflowName,
        nombre: workflowName,
        usuarioId: userId,
        startedAt: new Date(),
        estado: 'running',
      },
    })

    try {
      await this.httpService.post(`${this.n8nWebhookUrl}/webhook/${workflowName}`, data).toPromise()

      await this.prisma.workflowEjecucion.update({
        where: { id: execution.id },
        data: {
          finishedAt: new Date(),
          estado: 'success',
          resultado: { triggered: true },
        },
      })

      return { success: true, executionId: execution.id }
    } catch (error) {
      await this.prisma.workflowEjecucion.update({
        where: { id: execution.id },
        data: {
          finishedAt: new Date(),
          estado: 'failed',
          resultado: { error: String(error) },
        },
      })

      return { success: false, executionId: execution.id, error: String(error) }
    }
  }

  async getExecutions(userId: string, limit = 50) {
    return this.prisma.workflowEjecucion.findMany({
      where: { usuarioId },
      orderBy: { startedAt: 'desc' },
      take: limit,
    })
  }

  async getExecution(id: string, userId: string) {
    const execution = await this.prisma.workflowEjecucion.findFirst({
      where: { id, usuarioId },
    })

    if (!execution) {
      throw new NotFoundException('Ejecución no encontrada')
    }

    return execution
  }

  async handleN8NWebhook(data: any) {
    console.log('n8n webhook received:', data)

    if (data.type === 'climate_data') {
      await this.ingestClimateData(data)
    } else if (data.type === 'prediction_complete') {
      await this.handlePredictionComplete(data)
    } else if (data.type === 'alert') {
      await this.createAlert(data)
    }

    return { received: true }
  }

  private async ingestClimateData(data: any) {
    const { fincaId, weather } = data

    await this.prisma.datosClimaticos.create({
      data: {
        fincaId,
        timestamp: new Date(),
        temperaturaC: weather.temperature,
        humedadRelativa: weather.humidity,
        precipitacionMm: weather.precipitation,
        velocidadVientoKmh: weather.windSpeed,
        fuente: weather.source || 'n8n',
      },
    })
  }

  private async handlePredictionComplete(data: any) {
    const { cultivoLoteId, prediction } = data

    await this.prisma.prediccionRendimiento.create({
      data: {
        cultivoLoteId,
        rendimientoPrevistoKg: prediction.rendimiento,
        confianza: prediction.confianza,
        modeloUtilizado: prediction.modelo || 'n8n-triggered',
        parametrosEntrada: prediction.params,
      },
    })
  }

  private async createAlert(data: any) {
    const { loteId, tipo, nivel, mensaje } = data

    await this.prisma.alerta.create({
      data: {
        loteId,
        tipo,
        nivel,
        mensaje,
      },
    })
  }
}