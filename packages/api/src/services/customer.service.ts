import { CustomerInput } from '@app/shared'
import { prisma } from '../lib/prisma'

export class CustomerService {
  async create(data: CustomerInput) {
    // Normaliza CPF removendo formatacao
    const cpfClean = data.cpf.replace(/\D/g, '')

    const existing = await prisma.customer.findUnique({
      where: { cpf: cpfClean },
    })

    if (existing) {
      const error = Object.assign(new Error('CPF ja cadastrado'), { status: 409 })
      throw error
    }

    return prisma.customer.create({
      data: {
        fullName: data.fullName,
        cpf: cpfClean,
        email: data.email,
        favoriteColor: data.favoriteColor,
        notes: data.notes || '',
      },
    })
  }

  async findAll() {
    return prisma.customer.findMany({
      orderBy: { createdAt: 'desc' },
    })
  }
}
