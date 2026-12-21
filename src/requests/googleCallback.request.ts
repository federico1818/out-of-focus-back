import { z } from 'zod'

export const googleCallbackQuerySchema = z.object({
    code: z.string().min(1),
})

export type GoogleCallbackQuery = z.infer<typeof googleCallbackQuerySchema>
