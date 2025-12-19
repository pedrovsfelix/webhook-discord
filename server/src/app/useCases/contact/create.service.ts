import axios from 'axios'
import type { ContactMessage } from '../../models/ContactMessage'

export async function sendDiscordMessage({
  name,
  email,
  message,
}: ContactMessage) {
  await axios.post(process.env.DISCORD_WEBHOOK!, {
    embeds: [
      {
        title: 'Mensagem de Contato',
        color: 0x00ffff,
        fields: [
          {
            name: 'Nome',
            value: name,
            inline: true,
          },
          {
            name: 'Email',
            value: email,
            inline: true,
          },
          {
            name: 'Mensagem',
            value: message,
          },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  })
}
