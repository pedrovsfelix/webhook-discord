import { Router } from 'express'
import { createMessage } from './app/useCases/contact/create'

export const router = Router()

router.post('/contact', createMessage)
