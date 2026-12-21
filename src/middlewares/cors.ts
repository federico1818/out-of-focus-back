import type { RequestHandler } from 'express'
import { CORS_ORIGINS } from '../config/env.js'

export const cors: RequestHandler = (req, res, next) => {
    const origin = req.header('origin')
    if (origin && CORS_ORIGINS.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin)
    }

    next()
}
