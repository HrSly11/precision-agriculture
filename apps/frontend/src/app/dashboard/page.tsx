'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { Droplets, Sprout, AlertTriangle, TrendingUp, Calendar, Download } from 'lucide-react'

const rendimientoData = [
  { mes: 'Ene', trigo: 2400, maiz: 1800, soja: 1200 },
  { mes: 'Feb', trigo: 2600, maiz: 2000, soja: 1400 },
  { mes: 'Mar', trigo: 2800, maiz: 2200, soja: 1600 },
  { mes: 'Abr', trigo: 2500, maiz: 1900, soja: 1300 },
]

const humedadData = [
  { hora: '00:00', humedad: 65 },
  { hora: '04:00', humedad: 72 },
  { hora: '08:00', humedad: 58 },
  { hora: '12:00', humedad: 45 },
  { hora: '16:00', humedad: 52 },
  { hora: '20:00', humedad: 60 },
]

const distributionData = [
  { name: 'Trigo', value: 45 },
  { name: 'Maíz', value: 30 },
  { name: 'Soja', value: 25 },
]

const COLORS = ['#16a34a', '#eab308', '#84cc16']

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-white dark:bg-gray-900">
        <div className="container flex h-16 items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold">AgriPrecision</span>
          </div>
          <nav className="flex items-center gap-6">
            <a href="/dashboard" className="text-sm font-medium text-green-600">Dashboard</a>
            <a href="/lotes" className="text-sm font-medium hover:text-green-600">Lotes</a>
            <a href="/reportes" className="text-sm font-medium hover:text-green-600">Reportes</a>
            <a href="/sensores" className="text-sm font-medium hover:text-green-600">Sensores</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Resumen de operaciones agrícolas</p>
          </div>
          <div className="flex items-center gap-4">
            <Select defaultValue="2024">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Temporada" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">Temporada 2024</SelectItem>
                <SelectItem value="2023">Temporada 2023</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Rendimiento Estimado</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12,450 kg</div>
              <p className="text-xs text-muted-foreground">+12.5% vs temporada anterior</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Estado Hídrico</CardTitle>
              <Droplets className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">Humedad promedio del suelo</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Alertas Activas</CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">2 warnings, 1 critical</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Lotes Activos</CardTitle>
              <Sprout className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">De 10 lotes disponibles</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="rendimiento" className="mt-8">
          <TabsList>
            <TabsTrigger value="rendimiento">Rendimiento</TabsTrigger>
            <TabsTrigger value="riego">Riego</TabsTrigger>
            <TabsTrigger value="alertas">Alertas</TabsTrigger>
          </TabsList>

          <TabsContent value="rendimiento" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Rendimiento por Cultivo</CardTitle>
                <CardDescription>Comparativa mensual de rendimiento por tipo de cultivo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rendimientoData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="trigo" fill="#16a34a" name="Trigo" />
                      <Bar dataKey="maiz" fill="#eab308" name="Maíz" />
                      <Bar dataKey="soja" fill="#84cc16" name="Soja" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Distribución de Cultivos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={distributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {distributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recomendaciones de Riego</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Droplets className="h-5 w-5 text-blue-600" />
                        <span className="text-sm font-medium">Lote A-3: Maíz</span>
                      </div>
                      <Badge variant="default">Riego necesario</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Droplets className="h-5 w-5 text-green-600" />
                        <span className="text-sm font-medium">Lote B-1: Trigo</span>
                      </div>
                      <Badge variant="secondary">Humedad adecuada</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="riego">
            <Card>
              <CardHeader>
                <CardTitle>Humedad del Suelo - Últimas 24h</CardTitle>
                <CardDescription>Lecturas promedio por hora</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={humedadData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hora" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="humedad" stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alertas">
            <Card>
              <CardHeader>
                <CardTitle>Alertas Recientes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-red-100 rounded-full">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium">Bajo nivel de humedad - Lote A-3</p>
                        <p className="text-sm text-muted-foreground">Humedad actual: 32% (mínimo: 40%)</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Hace 2 horas</span>
                      <Button size="sm" variant="outline">Ver</Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-amber-100 rounded-full">
                        <Calendar className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium">Riego programado mañana</p>
                        <p className="text-sm text-muted-foreground">Lote B-2: Soja - 8:00 AM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Hace 5 horas</span>
                      <Button size="sm" variant="outline">Ver</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}