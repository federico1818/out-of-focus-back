import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'

export function validateQuery<T>(schema: ZodType<T>): RequestHandler {
    return (req, res, next) => {
        const result = schema.safeParse(req.query)
        if (!result.success) {
            res.status(400).json({ error: 'Invalid query parameters' })
            return
        }

        res.locals['validatedQuery'] = result.data
        next()
    }
}

export function validateBody<T>(schema: ZodType<T>): RequestHandler {
    return (req, res, next) => {
        const result = schema.safeParse(req.body)
        if (!result.success) {
            res.status(400).json({ error: 'Invalid request body' })
            return
        }

        res.locals['validatedBody'] = result.data
        next()
    }
}
