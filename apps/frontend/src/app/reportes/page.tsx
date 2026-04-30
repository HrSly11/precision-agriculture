'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Download, Calendar, Filter, TrendingUp, Droplets, Sprout } from 'lucide-react'

const reportesData = [
  { id: 1, titulo: 'Reporte Diario de Riego - 15 Enero 2024', tipo: 'operacional', fecha: '2024-01-15', estado: 'completado' },
  { id: 2, titulo: 'Monitoreo de Cultivos - Enero 2024', tipo: 'operacional', fecha: '2024-01-14', estado: 'completado' },
  { id: 3, titulo: 'Comparativa de Rendimiento - Temporada 2023', tipo: 'gestion', fecha: '2024-01-10', estado: 'completado' },
  { id: 4, titulo: 'Eficiencia Hídrica - Dic 2023', tipo: 'gestion', fecha: '2024-01-05', estado: 'completado' },
  { id: 5, titulo: 'Predicción de Rendimiento - Maíz Lote A-3', tipo: 'prediccion', fecha: '2024-01-03', estado: 'completado' },
]

export default function ReportesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-white dark:bg-gray-900">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold">AgriPrecision</span>
          </div>
          <nav className="flex items-center gap-6">
            <a href="/dashboard" className="text-sm font-medium hover:text-green-600">Dashboard</a>
            <a href="/lotes" className="text-sm font-medium hover:text-green-600">Lotes</a>
            <a href="/reportes" className="text-sm font-medium text-green-600">Reportes</a>
            <a href="/sensores" className="text-sm font-medium hover:text-green-600">Sensores</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reportes</h1>
            <p className="text-muted-foreground">Gestión y descarga de reportes del sistema</p>
          </div>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Generar Nuevo Reporte
          </Button>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <Select defaultValue="todos">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Tipo de reporte" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los tipos</SelectItem>
              <SelectItem value="operacional">Operacional</SelectItem>
              <SelectItem value="gestion">Gestión</SelectItem>
              <SelectItem value="prediccion">Predicción</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="30d">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Periodo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Últimos 7 días</SelectItem>
              <SelectItem value="30d">Últimos 30 días</SelectItem>
              <SelectItem value="90d">Últimos 90 días</SelectItem>
              <SelectItem value="all">Todo</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtros Avanzados
          </Button>
        </div>

        <div className="grid gap-4">
          {reportesData.map((reporte) => (
            <Card key={reporte.id} className="hover:shadow-md transition-shadow">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${
                    reporte.tipo === 'operacional' ? 'bg-blue-100' :
                    reporte.tipo === 'gestion' ? 'bg-green-100' : 'bg-purple-100'
                  }`}>
                    {reporte.tipo === 'operacional' ? (
                      <Droplets className="h-6 w-6 text-blue-600" />
                    ) : reporte.tipo === 'gestion' ? (
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    ) : (
                      <Sprout className="h-6 w-6 text-purple-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{reporte.titulo}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {reporte.fecha}
                      </span>
                      <Badge variant="outline">{reporte.tipo}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{reporte.estado}</Badge>
                  <Button size="sm" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Anterior</Button>
            <span className="px-4 py-2">Página 1 de 5</span>
            <Button variant="outline" size="sm">Siguiente</Button>
          </div>
        </div>
      </main>
    </div>
  )
}