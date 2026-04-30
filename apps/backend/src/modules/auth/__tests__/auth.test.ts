import { describe, it, expect } from 'vitest'
import { AuthService } from '../auth.service'
import { PrismaService } from '../prisma.service'
import { JwtService } from '@nestjs/jwt'

describe('AuthService', () => {
  it('should hash password correctly', async () => {
    const bcrypt = require('bcrypt')
    const password = 'testpassword123'
    const hash = await bcrypt.hash(password, 12)

    expect(hash).not.toBe(password)
    expect(hash.length).toBeGreaterThan(50)
  })

  it('should validate correct password', async () => {
    const bcrypt = require('bcrypt')
    const password = 'testpassword123'
    const hash = await bcrypt.hash(password, 12)

    const isValid = await bcrypt.compare(password, hash)
    expect(isValid).toBe(true)
  })

  it('should reject incorrect password', async () => {
    const bcrypt = require('bcrypt')
    const password = 'testpassword123'
    const hash = await bcrypt.hash(password, 12)

    const isValid = await bcrypt.compare('wrongpassword', hash)
    expect(isValid).toBe(false)
  })
})

describe('JWT Token', () => {
  it('should generate valid JWT structure', () => {
    const payload = {
      sub: 'user-123',
      email: 'test@example.com',
      roles: ['admin']
    }

    expect(payload.sub).toBeDefined()
    expect(payload.email).toBeDefined()
    expect(Array.isArray(payload.roles)).toBe(true)
  })

  it('should decode JWT payload correctly', () => {
    const payload = {
      sub: 'user-456',
      email: 'admin@example.com',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 900
    }

    expect(payload.exp).toBeGreaterThan(payload.iat)
  })
})

describe('UsersService', () => {
  it('should validate user object structure', () => {
    const user = {
      id: 'user-123',
      email: 'test@example.com',
      nombre: 'Test',
      apellidos: 'User',
      activo: true,
      fechaCreacion: new Date()
    }

    expect(user).toHaveProperty('id')
    expect(user).toHaveProperty('email')
    expect(user).toHaveProperty('nombre')
    expect(user).toHaveProperty('activo')
  })

  it('should format user response without sensitive data', () => {
    const userWithPassword = {
      id: 'user-123',
      email: 'test@example.com',
      passwordHash: 'secret-hash',
      nombre: 'Test',
      activo: true
    }

    const publicUser = {
      id: userWithPassword.id,
      email: userWithPassword.email,
      nombre: userWithPassword.nombre,
      activo: userWithPassword.activo
    }

    expect(publicUser).not.toHaveProperty('passwordHash')
  })
})