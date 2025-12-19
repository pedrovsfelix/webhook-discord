import type { Request, Response } from 'express';
import type { ContactMessage } from '../../models/ContactMessage'
import { sendDiscordMessage } from './create.service'

export async function createMessage(req: Request, res: Response) {
  try {
    const { name, email, message } = req.body as ContactMessage
    if (!name || !email || !message) {
      return res.status(400).json({
        message: 'name, email and message are required',
      })
    }

    await sendDiscordMessage({ name, email, message })

    return res.status(204).send()
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Error sending message',
    })
  }
}
