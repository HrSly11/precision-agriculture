import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class PlotsService {
  constructor(private prisma: PrismaService) {}

  async findAll(farmId: string, userId: string) {
    const farm = await this.prisma.finca.findFirst({
      where: { id: farmId, usuarioPropietarioId: userId },
    })

    if (!farm) {
      throw new NotFoundException('Finca no encontrada')
    }

    return this.prisma.lote.findMany({
      where: { fincaId: farmId },
      include: {
        sensores: true,
        cultivos: {
          include: { cultivo: true, temporada: true },
        },
        eventosRiego: {
          take: 10,
          orderBy: { fechaHoraInicio: 'desc' },
        },
      },
    })
  }

  async create(farmId: string, userId: string, data: {
    nombre: string
    numeroLote: number
    areaHectareas?: number
    tipoSuelo?: string
    phSuelo?: number
  }) {
    const farm = await this.prisma.finca.findFirst({
      where: { id: farmId, usuarioPropietarioId: userId },
    })

    if (!farm) {
      throw new NotFoundException('Finca no encontrada')
    }

    return this.prisma.lote.create({
      data: {
        ...data,
        fincaId: farmId,
      },
    })
  }

  async update(id: string, userId: string, data: Partial<{
    nombre: string
    areaHectareas: number
    tipoSuelo: string
    phSuelo: number
  }>) {
    const lote = await this.prisma.lote.findFirst({
      where: {
        id,
        finca: { usuarioPropietarioId: userId },
      },
    })

    if (!lote) {
      throw new NotFoundException('Lote no encontrado')
    }

    return this.prisma.lote.update({
      where: { id },
      data,
    })
  }

  async getSensors(plotId: string, userId: string) {
    const lote = await this.prisma.lote.findFirst({
      where: {
        id: plotId,
        finca: { usuarioPropietarioId: userId },
      },
      include: {
        sensores: {
          include: {
            lecturas: {
              take: 100,
              orderBy: { timestamp: 'desc' },
            },
          },
        },
      },
    })

    if (!lote) {
      throw new NotFoundException('Lote no encontrado')
    }

    return lote.sensores
  }
}