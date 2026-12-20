import { Room } from './Room.js'
import { RoomCode } from './RoomCode.js'

export class RoomManager {
    private readonly rooms = new Map<string, Room>()

    public createRoom(): Room {
        const code = this.generateUniqueCode()
        const room = new Room(code)
        this.rooms.set(code.value, room)

        return room
    }

    private generateUniqueCode(): RoomCode {
        let code: RoomCode

        do {
            code = RoomCode.generate()
        } while (this.rooms.has(code.value))

        return code
    }
}
