import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class SensorsService {
  constructor(private prisma: PrismaService) {}

  async findByPlot(plotId: string, userId: string) {
    const lote = await this.prisma.lote.findFirst({
      where: {
        id: plotId,
        finca: { usuarioPropietarioId: userId },
      },
    })

    if (!lote) {
      throw new NotFoundException('Lote no encontrado')
    }

    return this.prisma.sensor.findMany({
      where: { loteId: plotId },
      include: {
        lecturas: {
          take: 100,
          orderBy: { timestamp: 'desc' },
        },
      },
    })
  }

  async create(plotId: string, userId: string, data: {
    tipo: string
    modelo?: string
    ubicacion?: string
  }) {
    const lote = await this.prisma.lote.findFirst({
      where: {
        id: plotId,
        finca: { usuarioPropietarioId: userId },
      },
    })

    if (!lote) {
      throw new NotFoundException('Lote no encontrado')
    }

    return this.prisma.sensor.create({
      data: {
        ...data,
        loteId: plotId,
      },
    })
  }

  async getLatestReadings(sensorId: string, userId: string) {
    const sensor = await this.prisma.sensor.findFirst({
      where: {
        id: sensorId,
        lote: { finca: { usuarioPropietarioId: userId } },
      },
      include: {
        lecturas: {
          take: 1000,
          orderBy: { timestamp: 'desc' },
        },
      },
    })

    if (!sensor) {
      throw new NotFoundException('Sensor no encontrado')
    }

    return sensor.lecturas
  }

  async getHistoricalData(sensorId: string, userId: string, startDate: Date, endDate: Date) {
    const sensor = await this.prisma.sensor.findFirst({
      where: {
        id: sensorId,
        lote: { finca: { usuarioPropietarioId: userId } },
      },
    })

    if (!sensor) {
      throw new NotFoundException('Sensor no encontrado')
    }

    return this.prisma.lecturaSensor.findMany({
      where: {
        sensorId,
        timestamp: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { timestamp: 'asc' },
    })
  }
}