import { Router, type Router as RouterType } from 'express'
import { customerSchema } from '@app/shared'
import { validate } from '../middleware/validate'
import { CustomerService } from '../services/customer.service'

const router: RouterType = Router()
const customerService = new CustomerService()

// POST /api/customers — Cadastrar novo cliente
router.post('/', validate(customerSchema), async (req, res, next) => {
  try {
    const result = await customerService.create(req.body)
    res.status(201).json({ success: true, data: result })
  } catch (err) {
    next(err)
  }
})

// GET /api/customers — Listar clientes (util para debug/admin)
router.get('/', async (_req, res, next) => {
  try {
    const result = await customerService.findAll()
    res.json({ success: true, data: result })
  } catch (err) {
    next(err)
  }
})

export { router as customerRouter }
