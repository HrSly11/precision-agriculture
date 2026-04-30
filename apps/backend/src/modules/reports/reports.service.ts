import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import * as PDFDocument from 'pdfkit'

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: string) {
    return this.prisma.reporte.findMany({
      where: { usuarioId: userId },
      orderBy: { fechaCreacion: 'desc' },
    })
  }

  async findOne(id: string, userId: string) {
    const reporte = await this.prisma.reporte.findFirst({
      where: { id, usuarioId: userId },
    })

    if (!reporte) {
      throw new NotFoundException('Reporte no encontrado')
    }

    return reporte
  }

  async generateDailyIrrigationReport(farmId: string, userId: string, date: Date) {
    const farm = await this.prisma.finca.findFirst({
      where: { id: farmId, usuarioPropietarioId: userId },
      include: {
        lotes: {
          include: {
            eventosRiego: {
              where: {
                fechaHoraInicio: {
                  gte: new Date(date.setHours(0, 0, 0)),
                  lte: new Date(date.setHours(23, 59, 59)),
                },
              },
            },
          },
        },
      },
    })

    if (!farm) {
      throw new NotFoundException('Finca no encontrada')
    }

    const pdfBuffer = await this.generatePDF({
      title: `Reporte Diario de Riego - ${date.toLocaleDateString('es-ES')}`,
      farm: farm.nombre,
      data: farm.lotes.map(l => ({
        lote: l.nombre,
        eventos: l.eventosRiego.length,
        aguaTotal: l.eventosRiego.reduce((sum, e) => sum + (e.cantidadAguaM3?.toNumber() || 0), 0),
      })),
    })

    return this.prisma.reporte.create({
      data: {
        usuarioId: userId,
        tipo: 'operacional',
        titulo: `Reporte Diario de Riego - ${date.toLocaleDateString('es-ES')}`,
        formato: 'pdf',
        contenido: pdfBuffer,
        parametros: { farmId, date: date.toISOString() },
      },
    })
  }

  async generateYieldComparisonReport(farmId: string, userId: string) {
    const farm = await this.prisma.finca.findFirst({
      where: { id: farmId, usuarioPropietarioId: userId },
      include: {
        lotes: {
          include: {
            cultivos: {
              include: { cultivo: true, temporada: true },
            },
          },
        },
      },
    })

    if (!farm) {
      throw new NotFoundException('Finca no encontrada')
    }

    const pdfBuffer = await this.generatePDF({
      title: 'Comparativa de Rendimiento',
      farm: farm.nombre,
      data: farm.lotes.flatMap(l =>
        l.cultivos.map(c => ({
          lote: l.nombre,
          cultivo: c.cultivo.nombre,
          temporada: c.temporada.nombre,
          esperado: c.rendimientoEsperadoKg?.toNumber() || 0,
          real: c.rendimientoRealKg?.toNumber() || 0,
          eficiencia: c.rendimientoRealKg && c.rendimientoEsperadoKg
            ? ((c.rendimientoRealKg.toNumber() / c.rendimientoEsperadoKg.toNumber()) * 100).toFixed(2)
            : 'N/A',
        }))
      ),
    })

    return this.prisma.reporte.create({
      data: {
        usuarioId: userId,
        tipo: 'gestion',
        titulo: 'Comparativa de Rendimiento',
        formato: 'pdf',
        contenido: pdfBuffer,
        parametros: { farmId },
      },
    })
  }

  async generateEfficiencyReport(farmId: string, userId: string, startDate: Date, endDate: Date) {
    const farm = await this.prisma.finca.findFirst({
      where: { id: farmId, usuarioPropietarioId: userId },
    })

    if (!farm) {
      throw new NotFoundException('Finca no encontrado')
    }

    const eventos = await this.prisma.eventoRiego.findMany({
      where: {
        lote: { fincaId: farmId },
        fechaHoraInicio: { gte: startDate, lte: endDate },
      },
      include: { lote: true },
    })

    const totalAgua = eventos.reduce((sum, e) => sum + (e.cantidadAguaM3?.toNumber() || 0), 0)

    const pdfBuffer = await this.generatePDF({
      title: 'Reporte de Eficiencia Hídrica',
      farm: farm.nombre,
      period: `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`,
      data: [
        { metric: 'Total eventos de riego', value: eventos.length.toString() },
        { metric: 'Agua total utilizada (m³)', value: totalAgua.toFixed(2) },
        { metric: 'Promedio por evento (m³)', value: (totalAgua / (eventos.length || 1)).toFixed(2) },
      ],
    })

    return this.prisma.reporte.create({
      data: {
        usuarioId: userId,
        tipo: 'gestion',
        titulo: 'Reporte de Eficiencia Hídrica',
        formato: 'pdf',
        contenido: pdfBuffer,
        parametros: { farmId, startDate: startDate.toISOString(), endDate: endDate.toISOString() },
      },
    })
  }

  private generatePDF(data: {
    title: string
    farm: string
    period?: string
    data: any[]
  }): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument()
      const chunks: Buffer[] = []

      doc.on('data', (chunk) => chunks.push(chunk))
      doc.on('end', () => resolve(Buffer.concat(chunks)))
      doc.on('error', reject)

      doc.fontSize(20).text(data.title, { align: 'center' })
      doc.fontSize(12).text(`Finca: ${data.farm}`, { align: 'center' })
      if (data.period) {
        doc.fontSize(10).text(`Periodo: ${data.period}`, { align: 'center' })
      }
      doc.moveDown()

      if (Array.isArray(data.data)) {
        if (data.data.length > 0 && typeof data.data[0] === 'object') {
          const headers = Object.keys(data.data[0])
          doc.fontSize(10).text(headers.join(' | '), { align: 'left' })
          doc.moveDown(0.5)
          data.data.forEach((row: any) => {
            doc.text(Object.values(row).join(' | '), { align: 'left' })
          })
        } else {
          data.data.forEach((item: any) => {
            if (typeof item === 'object') {
              doc.text(Object.entries(item).map(([k, v]) => `${k}: ${v}`).join(', '))
            } else {
              doc.text(String(item))
            }
          })
        }
      }

      doc.moveDown()
      doc.fontSize(8).text(`Generado: ${new Date().toLocaleString('es-ES')}`, { align: 'right' })

      doc.end()
    })
  }

  async download(id: string, userId: string) {
    const reporte = await this.prisma.reporte.findFirst({
      where: { id, usuarioId: userId },
    })

    if (!reporte) {
      throw new NotFoundException('Reporte no encontrado')
    }

    return {
      contenido: reporte.contenido?.toString('base64'),
      formato: reporte.formato,
      titulo: reporte.titulo,
    }
  }
}