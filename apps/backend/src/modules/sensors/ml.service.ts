import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { HttpService } from '@nestjs/axios'

@Injectable()
export class MLService {
  private mlApiUrl: string

  constructor(
    private config: ConfigService,
    private httpService: HttpService
  ) {
    this.mlApiUrl = this.config.get('ml.apiUrl') || 'http://localhost:8000'
  }

  async predictYield(cultivoLoteId: string, params: {
    temperatura: number[]
    humedad: number[]
    precipitacion: number[]
    diasCrecimiento: number
  }) {
    try {
      const response = await this.httpService.post(`${this.mlApiUrl}/api/v1/predict/yield`, {
        cultivo_lote_id: cultivoLoteId,
        features: params,
      }).toPromise()

      return response?.data
    } catch (error) {
      console.error('ML Service error:', error)
      throw error
    }
  }

  async optimizeIrrigation(loteId: string, params: {
    humedadActual: number
    pronosticoClima: any
    tipoCultivo: string
  }) {
    try {
      const response = await this.httpService.post(`${this.mlApiUrl}/api/v1/optimize/irrigation`, {
        lote_id: loteId,
        current_humidity: params.humedadActual,
        weather_forecast: params.pronosticoClima,
        crop_type: params.tipoCultivo,
      }).toPromise()

      return response?.data
    } catch (error) {
      console.error('ML Service error:', error)
      throw error
    }
  }

  async getModelInfo() {
    try {
      const response = await this.httpService.get(`${this.mlApiUrl}/api/v1/model/info`).toPromise()
      return response?.data
    } catch (error) {
      console.error('ML Service error:', error)
      return null
    }
  }
}