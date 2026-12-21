import 'dotenv/config'

export const HOST = process.env['HOST']
export const PORT = Number(process.env['PORT'])
export const CORS_ORIGINS = (process.env['CORS_ORIGINS'] ?? '')
    .split(',')
    .map((origin: string): string => origin.trim())
    .filter(Boolean)

export const GOOGLE_CLIENT_ID = process.env['GOOGLE_CLIENT_ID'] ?? ''
export const GOOGLE_CLIENT_SECRET = process.env['GOOGLE_CLIENT_SECRET'] ?? ''
export const GOOGLE_REDIRECT_URI =
    process.env['GOOGLE_REDIRECT_URI'] ?? `http://localhost:${PORT}/auth/google/callback`
export const ADMIN_EMAIL = process.env['ADMIN_EMAIL'] ?? ''
