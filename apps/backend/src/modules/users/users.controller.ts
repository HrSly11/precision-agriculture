import { Controller, Get, Put, Param, Body, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { UsersService } from './users.service'

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  async findAll() {
    return this.usersService.findAll()
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id)
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: { nombre?: string; apellidos?: string; telefono?: string; activo?: boolean }) {
    return this.usersService.update(id, data)
  }
}