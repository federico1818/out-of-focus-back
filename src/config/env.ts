import 'dotenv/config'

export const HOST = process.env['HOST']
export const PORT = Number(process.env['PORT'])
export const CORS_ORIGINS = (process.env['CORS_ORIGINS'] ?? '')
    .split(',')
    .map((origin: string): string => origin.trim())
    .filter(Boolean)
