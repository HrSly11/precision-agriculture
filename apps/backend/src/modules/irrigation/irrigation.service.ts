import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class IrrigationService {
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

    return this.prisma.eventoRiego.findMany({
      where: { loteId: plotId },
      orderBy: { fechaHoraInicio: 'desc' },
      include: { ejecutadoPor: { select: { nombre: true, apellidos: true } } },
    })
  }

  async create(plotId: string, userId: string, data: {
    fechaHoraInicio: Date
    fechaHoraFin?: Date
    cantidadAguaM3?: number
    metodo?: string
    observaciones?: string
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

    return this.prisma.eventoRiego.create({
      data: {
        ...data,
        loteId: plotId,
        ejecutadoPorId: userId,
      },
    })
  }

  async getEfficiencyReport(farmId: string, userId: string, startDate: Date, endDate: Date) {
    const farm = await this.prisma.finca.findFirst({
      where: { id: farmId, usuarioPropietarioId: userId },
    })

    if (!farm) {
      throw new NotFoundException('Finca no encontrada')
    }

    const eventos = await this.prisma.eventoRiego.findMany({
      where: {
        lote: { fincaId: farmId },
        fechaHoraInicio: { gte: startDate, lte: endDate },
      },
      include: {
        lote: { select: { nombre: true, areaHectareas: true } },
      },
    })

    const totalAgua = eventos.reduce((sum, e) => sum + (e.cantidadAguaM3?.toNumber() || 0), 0)
    const totalEventos = eventos.length
    const areaTotal = farm.areaTotalHectareas?.toNumber() || 1

    return {
      totalEventos,
      totalAguaM3: totalAgua,
      promedioAguaM3PorHectarea: totalAgua / areaTotal,
      eficiencia: totalEventos > 0 ? (areaTotal * 100) / totalEventos : 0,
      detalle: eventos,
    }
  }
}