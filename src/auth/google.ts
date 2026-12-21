import { randomBytes } from 'node:crypto'
import { Router } from 'express'

export const router = Router()

router.get('/google', (_req, res) => {
    const token = randomBytes(16).toString('hex')
    const url = `https://example.com/oauth/google?state=${token}`

    res.json({ url })
})