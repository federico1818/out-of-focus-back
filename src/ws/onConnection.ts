import type { WebSocket } from 'ws'

export function onConnection(socket: WebSocket): void {
    console.log('WebSocket client connected')

    socket.on('close', () => {
        console.log('WebSocket client disconnected')
    })

    socket.on('error', () => {
        console.error('WebSocket connection error')
    })
}
