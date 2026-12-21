import express from 'express'
import { createServer } from 'node:http'
import { WebSocketServer } from 'ws'
import { router as googleAuthRouter } from './auth/google.js'
import { CORS_ORIGINS, HOST, PORT } from './config/env.js'
import { cors } from './middlewares/cors.js'
import { securityHeaders } from './middlewares/securityHeaders.js'
import { onConnection } from './ws/onConnection.js'

const app = express()

app.disable('x-powered-by')
app.use(securityHeaders)
app.use(cors)
app.use('/auth', googleAuthRouter)

const server = createServer(app)

const wss = new WebSocketServer({
    server,
    path: '/ws',
    verifyClient: ({ origin }: { origin: string }) => {
        return CORS_ORIGINS.includes(origin)
    },
})

wss.on('connection', onConnection)

server.listen(PORT, HOST, () => {
    console.log(`Server listening on ${HOST}:${PORT}`)
})
