import { Router } from 'express'
import { OAuth2Client } from 'google-auth-library'
import {
    ADMIN_EMAIL,
    FRONTEND_URL,
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI,
    IS_PRODUCTION,
    JWT_SECRET,
} from '../config/env.js'
import { validateQuery } from '../middlewares/validate.js'
import {
    googleCallbackQuerySchema,
    type GoogleCallbackQuery,
} from '../requests/googleCallback.request.js'
import { AuthCookie } from './AuthCookie.js'

const oauthClient = new OAuth2Client(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI,
)

export const authCookie = new AuthCookie(JWT_SECRET, IS_PRODUCTION)
export const router = Router()

// TODO(security): Add OAuth state CSRF validation, PKCE, and rate limiting.
router.get('/google', (_req, res) => {
    const url = oauthClient.generateAuthUrl({
        scope: ['openid', 'email'],
        prompt: 'select_account',
    })

    res.json({ url })
})

router.get(
    '/google/callback',
    validateQuery(googleCallbackQuerySchema),
    async (_req, res) => {
        const { code } = res.locals['validatedQuery'] as GoogleCallbackQuery

        try {
            const { tokens } = await oauthClient.getToken(code)
            if (!tokens.id_token) {
                res.redirect(`${FRONTEND_URL}/admin?error=auth_failed`)
                return
            }

            const ticket = await oauthClient.verifyIdToken({
                idToken: tokens.id_token,
                audience: GOOGLE_CLIENT_ID,
            })

            const payload = ticket.getPayload()
            const isAuthorized =
                ADMIN_EMAIL !== '' &&
                payload?.email_verified === true &&
                payload.email === ADMIN_EMAIL

            if (!isAuthorized || !payload?.email) {
                authCookie.clear(res)
                res.redirect(`${FRONTEND_URL}/admin?error=unauthorized`)
                return
            }

            await authCookie.set(res, payload.email)
            res.redirect(`${FRONTEND_URL}/admin`)
        } catch {
            res.redirect(`${FRONTEND_URL}/admin?error=auth_failed`)
        }
    },
)
