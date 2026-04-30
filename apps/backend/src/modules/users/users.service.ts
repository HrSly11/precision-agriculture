import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import * as bcrypt from 'bcrypt'

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.usuario.findMany({
      select: {
        id: true,
        email: true,
        nombre: true,
        apellidos: true,
        telefono: true,
        activo: true,
        fechaCreacion: true,
        usuarioRoles: {
          include: { rol: true },
        },
      },
    })
  }

  async findOne(id: string) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
      include: {
        usuarioRoles: { include: { rol: true } },
        fincas: true,
      },
    })

    if (!user) {
      throw new NotFoundException('Usuario no encontrado')
    }

    return user
  }

  async update(id: string, data: { nombre?: string; apellidos?: string; telefono?: string; activo?: boolean }) {
    return this.prisma.usuario.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        nombre: true,
        apellidos: true,
        telefono: true,
        activo: true,
      },
    })
  }

  async changePassword(id: string, currentPassword: string, newPassword: string) {
    const user = await this.prisma.usuario.findUnique({ where: { id } })

    if (!user) {
      throw new NotFoundException('Usuario no encontrado')
    }

    const isValid = await bcrypt.compare(currentPassword, user.passwordHash)

    if (!isValid) {
      throw new Error('Contraseña actual incorrecta')
    }

    const newHash = await bcrypt.hash(newPassword, 12)

    return this.prisma.usuario.update({
      where: { id },
      data: { passwordHash: newHash },
    })
  }
}