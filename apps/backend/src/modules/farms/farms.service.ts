import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class FarmsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: string) {
    return this.prisma.finca.findMany({
      where: { usuarioPropietarioId: userId },
      include: {
        lotes: true,
        _count: { select: { lotes: true, temporadas: true } },
      },
    })
  }

  async findOne(id: string, userId: string) {
    const finca = await this.prisma.finca.findFirst({
      where: { id, usuarioPropietarioId: userId },
      include: {
        lotes: {
          include: {
            sensores: true,
            cultivos: {
              include: { cultivo: true, temporada: true },
            },
          },
        },
        temporadas: true,
        datosClimaticos: {
          take: 100,
          orderBy: { timestamp: 'desc' },
        },
      },
    })

    if (!finca) {
      throw new NotFoundException('Finca no encontrada')
    }

    return finca
  }

  async create(userId: string, data: {
    nombre: string
    ubicacion?: string
    latitud?: number
    longitud?: number
    areaTotalHectareas?: number
  }) {
    return this.prisma.finca.create({
      data: {
        ...data,
        usuarioPropietarioId: userId,
      },
    })
  }

  async update(id: string, userId: string, data: Partial<{
    nombre: string
    ubicacion: string
    latitud: number
    longitud: number
    areaTotalHectareas: number
  }>) {
    const finca = await this.prisma.finca.findFirst({
      where: { id, usuarioPropietarioId: userId },
    })

    if (!finca) {
      throw new NotFoundException('Finca no encontrada')
    }

    return this.prisma.finca.update({
      where: { id },
      data,
    })
  }

  async delete(id: string, userId: string) {
    const finca = await this.prisma.finca.findFirst({
      where: { id, usuarioPropietarioId: userId },
    })

    if (!finca) {
      throw new NotFoundException('Finca no encontrada')
    }

    return this.prisma.finca.delete({ where: { id } })
  }
}