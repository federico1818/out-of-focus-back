import 'dotenv/config'
import express from 'express'
import { createServer } from 'node:http'
import { WebSocketServer } from 'ws'
import { router as googleAuthRouter } from './auth/google.js'

const HOST = process.env['HOST']
const PORT = Number(process.env['PORT'])
const CORS_ORIGINS = (process.env['CORS_ORIGINS'] ?? '')
    .split(',')
    .map((origin: string): string => origin.trim())
    .filter(Boolean)

const app = express()

app.disable('x-powered-by')
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'DENY')
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'")

    const origin = req.header('origin')
    if (origin && CORS_ORIGINS.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin)
    }

    next()
})

app.use('/auth', googleAuthRouter)

const server = createServer(app)

const wss = new WebSocketServer({
    server,
    path: '/ws',
    verifyClient: ({ origin }: { origin: string }) => {
        return CORS_ORIGINS.includes(origin)
    },
})

wss.on('connection', (socket) => {
    console.log('WebSocket client connected')

    socket.on('close', () => {
        console.log('WebSocket client disconnected')
    })

    socket.on('error', () => {
        console.error('WebSocket connection error')
    })
})

server.listen(PORT, HOST, () => {
    console.log(`Server listening on ${HOST}:${PORT}`)
})
