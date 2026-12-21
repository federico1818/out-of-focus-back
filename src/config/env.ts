import 'dotenv/config'

export const IS_PRODUCTION = process.env['NODE_ENV'] === 'production'
export const HOST = process.env['HOST']
export const PORT = Number(process.env['PORT'])
export const CORS_ORIGINS = (process.env['CORS_ORIGINS'] ?? '')
    .split(',')
    .map((origin: string): string => origin.trim())
    .filter(Boolean)

export const FRONTEND_URL = process.env['FRONTEND_URL'] ?? CORS_ORIGINS[0] ?? 'http://localhost:4200'
export const GOOGLE_CLIENT_ID = process.env['GOOGLE_CLIENT_ID'] ?? ''
export const GOOGLE_CLIENT_SECRET = process.env['GOOGLE_CLIENT_SECRET'] ?? ''
export const GOOGLE_REDIRECT_URI =
    process.env['GOOGLE_REDIRECT_URI'] ?? `http://localhost:${PORT}/auth/google/callback`
export const ADMIN_EMAIL = process.env['ADMIN_EMAIL'] ?? ''
export const JWT_SECRET = process.env['JWT_SECRET'] ?? ''