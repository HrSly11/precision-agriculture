'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Plus, MapPin, Droplets, Sprout, Edit2 } from 'lucide-react'

const lotesData = [
  { id: 1, nombre: 'Lote A-1', numero: 1, area: 12.5, tipoSuelo: 'Arcilloso', cultivo: 'Trigo', estado: 'crecimiento' },
  { id: 2, nombre: 'Lote A-2', numero: 2, area: 8.3, tipoSuelo: 'Arenoso', cultivo: 'Maíz', estado: 'siembra' },
  { id: 3, nombre: 'Lote A-3', numero: 3, area: 15.0, tipoSuelo: 'Francés', cultivo: 'Soja', estado: 'cosecha' },
  { id: 4, nombre: 'Lote B-1', numero: 1, area: 10.0, tipoSuelo: 'Arcilloso', cultivo: 'Trigo', estado: 'crecimiento' },
]

export default function LotesPage() {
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
            <a href="/lotes" className="text-sm font-medium text-green-600">Lotes</a>
            <a href="/reportes" className="text-sm font-medium hover:text-green-600">Reportes</a>
            <a href="/sensores" className="text-sm font-medium hover:text-green-600">Sensores</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Lotes</h1>
            <p className="text-muted-foreground">Gestión de parcelas y cultivos</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Lote
          </Button>
        </div>

        <Tabs defaultValue="activos">
          <TabsList>
            <TabsTrigger value="activos">Lotes Activos (4)</TabsTrigger>
            <TabsTrigger value="inactivos">Inactivos (2)</TabsTrigger>
            <TabsTrigger value="todos">Todos (6)</TabsTrigger>
          </TabsList>

          <TabsContent value="activos">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lotesData.map((lote) => (
                <Card key={lote.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{lote.nombre}</CardTitle>
                      <Button size="icon" variant="ghost">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Finca Principal - Lote #{lote.numero}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Área</span>
                        <span className="font-medium">{lote.area} ha</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Tipo de Suelo</span>
                        <Badge variant="secondary">{lote.tipoSuelo}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Cultivo</span>
                        <span className="font-medium flex items-center gap-1">
                          <Sprout className="h-4 w-4 text-green-600" />
                          {lote.cultivo}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Estado</span>
                        <Badge variant={
                          lote.estado === 'crecimiento' ? 'default' :
                          lote.estado === 'siembra' ? 'secondary' : 'outline'
                        }>
                          {lote.estado}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="inactivos">
            <div className="text-center py-12 text-muted-foreground">
              No hay lotes inactivos
            </div>
          </TabsContent>

          <TabsContent value="todos">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lotesData.map((lote) => (
                <Card key={lote.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{lote.nombre}</CardTitle>
                      <Button size="icon" variant="ghost">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Finca Principal - Lote #{lote.numero}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Área</span>
                        <span className="font-medium">{lote.area} ha</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Tipo de Suelo</span>
                        <Badge variant="secondary">{lote.tipoSuelo}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Cultivo</span>
                        <span className="font-medium flex items-center gap-1">
                          <Sprout className="h-4 w-4 text-green-600" />
                          {lote.cultivo}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}