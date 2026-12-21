import { Router } from 'express'
import { OAuth2Client } from 'google-auth-library'
import {
    ADMIN_EMAIL,
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI,
} from '../config/env.js'
import { validateQuery } from '../middlewares/validate.js'
import {
    googleCallbackQuerySchema,
    type GoogleCallbackQuery,
} from '../requests/googleCallback.request.js'

const oauthClient = new OAuth2Client(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    GOOGLE_REDIRECT_URI,
)

export const router = Router()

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
                console.log('failed')
                res.status(401).send('failed')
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

            if (!isAuthorized) {
                console.log('failed')
                res.status(403).send('failed')
                return
            }

            console.log('success')
            res.send('success')
        } catch {
            console.log('failed')
            res.status(401).send('failed')
        }
    },
)