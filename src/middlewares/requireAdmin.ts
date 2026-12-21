import type { RequestHandler } from 'express'
import type { AuthCookie } from '../auth/AuthCookie.js'

// TODO(security): Add CSRF token validation for state-changing admin endpoints (POST/PUT/DELETE).
export function requireAdmin(authCookie: AuthCookie): RequestHandler {
    return async (req, res, next) => {
        const admin = await authCookie.verify(req)
        if (!admin) {
            res.status(401).json({ error: 'Unauthorized' })
            return
        }

        res.locals['admin'] = admin
        next()
    }
}
