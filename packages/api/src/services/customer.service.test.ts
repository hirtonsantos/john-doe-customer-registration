import { describe, it, expect, vi, beforeEach } from 'vitest'
import { CustomerService } from './customer.service'

// Mock do Prisma
vi.mock('../lib/prisma', () => ({
  prisma: {
    customer: {
      findUnique: vi.fn(),
      create: vi.fn(),
      findMany: vi.fn(),
    },
  },
}))

import { prisma } from '../lib/prisma'
import { vi as viInstance } from 'vitest'

const mockPrisma = prisma as unknown as {
  customer: {
    findUnique: ReturnType<typeof viInstance.fn>
    create: ReturnType<typeof viInstance.fn>
    findMany: ReturnType<typeof viInstance.fn>
  }
}

const validInput = {
  fullName: 'Maria da Silva',
  cpf: '529.982.247-25',
  email: 'maria@email.com',
  favoriteColor: 'Azul' as const,
  notes: 'Teste',
}

describe('CustomerService', () => {
  let service: CustomerService

  beforeEach(() => {
    service = new CustomerService()
    vi.clearAllMocks()
  })

  describe('create', () => {
    it('deve criar cliente com CPF normalizado', async () => {
      mockPrisma.customer.findUnique.mockResolvedValue(null)
      mockPrisma.customer.create.mockResolvedValue({
        id: '1',
        ...validInput,
        cpf: '52998224725',
        createdAt: new Date(),
      })

      const result = await service.create(validInput)

      expect(mockPrisma.customer.findUnique).toHaveBeenCalledWith({
        where: { cpf: '52998224725' },
      })
      expect(mockPrisma.customer.create).toHaveBeenCalledWith({
        data: {
          fullName: 'Maria da Silva',
          cpf: '52998224725',
          email: 'maria@email.com',
          favoriteColor: 'Azul',
          notes: 'Teste',
        },
      })
      expect(result.id).toBe('1')
    })

    it('deve rejeitar CPF duplicado com status 409', async () => {
      mockPrisma.customer.findUnique.mockResolvedValue({ id: '1' })

      await expect(service.create(validInput)).rejects.toThrow('CPF ja cadastrado')
    })
  })

  describe('findAll', () => {
    it('deve retornar lista ordenada por data', async () => {
      mockPrisma.customer.findMany.mockResolvedValue([])

      const result = await service.findAll()

      expect(mockPrisma.customer.findMany).toHaveBeenCalledWith({
        orderBy: { createdAt: 'desc' },
      })
      expect(result).toEqual([])
    })
  })
})
