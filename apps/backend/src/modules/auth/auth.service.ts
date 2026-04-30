import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { PrismaService } from '../../prisma/prisma.service'
import { LoginDto } from './dto/login.dto'
import { RegisterDto } from './dto/register.dto'

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
    })

    if (existingUser) {
      throw new ConflictException('El email ya está registrado')
    }

    const passwordHash = await bcrypt.hash(dto.password, 12)

    const user = await this.prisma.usuario.create({
      data: {
        email: dto.email,
        passwordHash,
        nombre: dto.nombre,
        apellidos: dto.apellidos,
      },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellidos: true,
        activo: true,
      },
    })

    return user
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
      include: { usuarioRoles: { include: { rol: true } } },
    })

    if (!user || !user.activo) {
      throw new UnauthorizedException('Credenciales inválidas')
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash)

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas')
    }

    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.usuarioRoles.map((ur) => ur.rol.nombre),
    }

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        apellidos: user.apellidos,
        roles: user.usuarioRoles.map((ur) => ur.rol.nombre),
      },
    }
  }

  async validateUser(userId: string) {
    return this.prisma.usuario.findUnique({
      where: { id: userId },
      include: { usuarioRoles: { include: { rol: true } } },
    })
  }
}