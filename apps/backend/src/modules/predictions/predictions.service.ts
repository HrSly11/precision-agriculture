import { Injectable, NotFoundException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HttpService } from '@nestjs/axios'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class PredictionsService {
  private mlApiUrl: string

  constructor(
    private config: ConfigService,
    private httpService: HttpService,
    private prisma: PrismaService
  ) {
    this.mlApiUrl = this.config.get('ml.apiUrl') || 'http://localhost:8000'
  }

  async predictYield(cultivoLoteId: string, userId: string) {
    const cultivoLote = await this.prisma.cultivoLote.findFirst({
      where: {
        id: cultivoLoteId,
        lote: { finca: { usuarioPropietarioId: userId } },
      },
      include: {
        lote: true,
        cultivo: true,
        temporada: true,
        predicciones: {
          orderBy: { fechaPrediccion: 'desc' },
          take: 10,
        },
      },
    })

    if (!cultivoLote) {
      throw new NotFoundException('Cultivo-Lote no encontrado')
    }

    const lecturas = await this.prisma.lecturaSensor.findMany({
      where: {
        sensor: { loteId: cultivoLote.loteId },
      },
      orderBy: { timestamp: 'desc' },
      take: 100,
    })

    const temperaturaData = lecturas.filter(l => l.unidad === '°C').map(l => l.valor.toNumber())
    const humedadData = lecturas.filter(l => l.unidad === '%').map(l => l.valor.toNumber())

    const diasCrecimiento = cultivoLote.fechaSiembra
      ? Math.floor((Date.now() - cultivoLote.fechaSiembra.getTime()) / (1000 * 60 * 60 * 24))
      : 0

    try {
      const response = await this.httpService.post(`${this.mlApiUrl}/api/v1/predict/yield`, {
        cultivo_lote_id: cultivoLoteId,
        features: {
          temperatura: temperaturaData.length > 0 ? temperaturaData : [20, 25, 30],
          humedad: humedadData.length > 0 ? humedadData : [60, 70, 80],
          precipitacion: [0, 5, 10, 0, 0],
          dias_crecimiento: diasCrecimiento,
        },
      }).toPromise()

      const prediction = response?.data as { rendimiento_previsto_kg: number; confianza: number; modelo: string }

      const savedPrediction = await this.prisma.prediccionRendimiento.create({
        data: {
          cultivoLoteId,
          rendimientoPrevistoKg: prediction.rendimiento_previsto_kg,
          confianza: prediction.confianza,
          modeloUtilizado: prediction.modelo,
          parametrosEntrada: {
            diasCrecimiento,
            numLecturas: lecturas.length,
          },
        },
      })

      return {
        ...savedPrediction,
        cultivoLote,
      }
    } catch (error) {
      console.error('ML prediction error:', error)
      const fallbackPrediction = await this.prisma.prediccionRendimiento.create({
        data: {
          cultivoLoteId,
          rendimientoPrevistoKg: cultivoLote.rendimientoEsperadoKg?.toNumber() || 5000,
          confianza: 0.5,
          modeloUtilizado: 'fallback',
          parametrosEntrada: { error: 'ML service unavailable' },
        },
      })

      return {
        ...fallbackPrediction,
        cultivoLote,
      }
    }
  }

  async getHistory(cultivoLoteId: string, userId: string) {
    const cultivoLote = await this.prisma.cultivoLote.findFirst({
      where: {
        id: cultivoLoteId,
        lote: { finca: { usuarioPropietarioId: userId } },
      },
    })

    if (!cultivoLote) {
      throw new NotFoundException('Cultivo-Lote no encontrado')
    }

    return this.prisma.prediccionRendimiento.findMany({
      where: { cultivoLoteId },
      orderBy: { fechaPrediccion: 'desc' },
    })
  }

  async getAllPredictions(userId: string) {
    return this.prisma.prediccionRendimiento.findMany({
      where: {
        cultivoLote: {
          lote: {
            finca: { usuarioPropietarioId: userId },
          },
        },
      },
      include: {
        cultivoLote: {
          include: {
            lote: true,
            cultivo: true,
          },
        },
      },
      orderBy: { fechaPrediccion: 'desc' },
    })
  }
}