import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { create } from './app/services/contact/create'
import { toast } from 'react-toastify'

const contactFormSchema = z.object({
  name: z.string().min(3, 'Nome muito curto').max(99),
  email: z.string().email('E-mail inválido'),
  message: z.string().min(1, 'Mensagem obrigatória').max(500)
})

type ContactFormData = z.infer<typeof contactFormSchema>

export function App() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema)
  })

  async function onSubmit(data: ContactFormData) {
    try {
      await create(data)
      reset()
      toast.success("Mensagem enviada com sucesso!")
    } catch (error) {
      console.error(error)
      toast.error("Erro ao enviar mensagem!")
    }
  }

  return (
    <section className="h-screen flex items-center justify-center">
      <form
        className="mt-12 flex flex-col gap-4 w-[360px] bg-zinc-900 rounded-xl p-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <input
            {...register('name')}
            placeholder="Nome"
            className="w-full h-14 bg-black/20 rounded-lg placeholder:text-gray-500 text-gray-50 p-4"
          />
          {errors.name && (
            <span className="text-red-400 text-sm">{errors.name.message}</span>
          )}
        </div>

        <div>
          <input
            {...register('email')}
            type="email"
            placeholder="E-mail"
            className="w-full h-14 bg-black/20 rounded-lg placeholder:text-gray-500 text-gray-50 p-4"
          />
          {errors.email && (
            <span className="text-red-400 text-sm">{errors.email.message}</span>
          )}
        </div>

        <div>
          <textarea
            {...register('message')}
            placeholder="Mensagem"
            className="resize-none w-full h-[138px] bg-black/20 rounded-lg placeholder:text-gray-500 text-gray-50 p-4"
          />
          {errors.message && (
            <span className="text-red-400 text-sm">{errors.message.message}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black/30 hover:bg-black/80 disabled:opacity-50 h-12 rounded-lg cursor-pointer disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </section>
  )
}
