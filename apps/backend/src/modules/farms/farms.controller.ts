import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Request } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { FarmsService } from './farms.service'

@ApiTags('farms')
@ApiBearerAuth()
@Controller('farms')
export class FarmsController {
  constructor(private farmsService: FarmsService) {}

  @Get()
  async findAll(@Request() req: { user: { id: string } }) {
    return this.farmsService.findAll(req.user.id)
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: { user: { id: string } }) {
    return this.farmsService.findOne(id, req.user.id)
  }

  @Post()
  async create(@Body() data: { nombre: string; ubicacion?: string; latitud?: number; longitud?: number; areaTotalHectareas?: number }, @Request() req: { user: { id: string } }) {
    return this.farmsService.create(req.user.id, data)
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: any, @Request() req: { user: { id: string } }) {
    return this.farmsService.update(id, req.user.id, data)
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Request() req: { user: { id: string } }) {
    return this.farmsService.delete(id, req.user.id)
  }
}